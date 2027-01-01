(() => {
  "use strict";

  const DATA = window.ROADMAP_DATA;
  const SVG_NS = "http://www.w3.org/2000/svg";

  const STATUS_LABEL = {
    done: "✓ Erledigt",
    "ready-ai": "Sofort (KI)",
    "ready-human": "Du bist dran",
    blocked: "Geblockt",
    later: "Später"
  };

  const CARD_W = 224;
  const CARD_H = 82;
  const COL_W = 224;
  const COL_GAP = 64;
  const ROW_GAP = 16;
  const TOP_PAD = 82;
  const SIDE_PAD = 28;

  const state = {
    view: "graph",
    statusFilter: "all",
    phaseFilter: "all",
    showDone: true,
    showLater: false,
    search: "",
    selectedId: null,
    hoveredId: null,
    simulated: new Set(),
    collapsedRoots: new Set(["root-done", "root-later"]),
    collapsedNodes: new Set(),
    pan: { x: 24, y: 12 },
    zoom: 0.85,
    didInitialFit: false
  };

  const nodesById = new Map(DATA.nodes.map((n) => [n.id, n]));
  const dependentsById = new Map();
  for (const n of DATA.nodes) dependentsById.set(n.id, []);
  for (const n of DATA.nodes) {
    for (const d of n.deps || []) {
      if (dependentsById.has(d)) dependentsById.get(d).push(n.id);
    }
  }

  // DOM helpers (always textContent — zero innerHTML)
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  };

  const svgEl = (tag, attrs) => {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      node.setAttribute(k, String(v));
    }
    return node;
  };

  const clear = (node) => {
    while (node.firstChild) node.removeChild(node.firstChild);
  };

  // Effective status calculation with what-if simulation
  function isEffectivelyDone(id) {
    const n = nodesById.get(id);
    if (!n) return true;
    return n.baseStatus === "done" || state.simulated.has(id);
  }

  function getEffectiveStatus(n) {
    if (n.baseStatus === "done" || state.simulated.has(n.id)) return "done";
    if (n.baseStatus === "later") return "later";
    const unmet = (n.deps || []).filter((d) => !isEffectivelyDone(d));
    if (unmet.length > 0) return "blocked";
    return n.owner === "human" ? "ready-human" : "ready-ai";
  }

  function getUnmetDeps(n) {
    return (n.deps || []).filter((d) => !isEffectivelyDone(d));
  }

  function matchesSearch(n) {
    const q = state.search.trim().toLowerCase();
    if (!q) return true;
    const hay = [
      n.id,
      n.code,
      n.title,
      n.summary,
      n.source,
      n.phase,
      ...(n.items || [])
    ].join(" ").toLowerCase();
    return hay.includes(q);
  }

  function isNodeVisible(n) {
    const st = getEffectiveStatus(n);
    if (!state.showDone && st === "done" && state.statusFilter !== "done") return false;
    if (!state.showLater && st === "later" && state.statusFilter !== "later") return false;
    if (state.statusFilter !== "all" && st !== state.statusFilter) return false;
    if (state.phaseFilter !== "all" && n.phase !== state.phaseFilter) return false;
    return matchesSearch(n);
  }

  function collectChain(startId, direction) {
    const visited = new Set();
    const stack = [startId];
    while (stack.length > 0) {
      const cur = stack.pop();
      const nexts = direction === "up"
        ? (nodesById.get(cur)?.deps || [])
        : (dependentsById.get(cur) || []);
      for (const nx of nexts) {
        if (!visited.has(nx) && nodesById.has(nx)) {
          visited.add(nx);
          stack.push(nx);
        }
      }
    }
    return visited;
  }

  // Header KPIs & progress
  function renderHeader() {
    const counts = { done: 0, "ready-ai": 0, "ready-human": 0, blocked: 0, later: 0 };
    let activeTotal = 0;
    let activeDone = 0;
    for (const n of DATA.nodes) {
      const st = getEffectiveStatus(n);
      counts[st] = (counts[st] || 0) + 1;
      if (n.baseStatus !== "later") {
        activeTotal += 1;
        if (st === "done") activeDone += 1;
      }
    }
    const pct = activeTotal === 0 ? 0 : Math.round((activeDone / activeTotal) * 100);
    document.getElementById("progress-label").textContent = `${activeDone} / ${activeTotal} (${pct} %)`;
    document.getElementById("progress-fill").style.width = `${pct}%`;
    document.getElementById("progress-track").setAttribute("aria-valuenow", String(pct));

    const kpiRow = document.getElementById("kpi-row");
    clear(kpiRow);
    const defs = [
      ["done", "Erledigt", "var(--done)"],
      ["ready-ai", "Sofort (KI)", "var(--ready-ai)"],
      ["ready-human", "Du bist dran", "var(--ready-human)"],
      ["blocked", "Geblockt", "var(--blocked)"],
      ["later", "Später", "var(--later)"]
    ];
    for (const [key, label, color] of defs) {
      const pill = el("button", "kpi-pill" + (state.statusFilter === key ? " active" : ""));
      pill.type = "button";
      const dot = el("span", "dot");
      dot.style.background = color;
      pill.appendChild(dot);
      pill.appendChild(el("span", "", label));
      pill.appendChild(el("strong", "", String(counts[key])));
      pill.addEventListener("click", () => {
        state.statusFilter = state.statusFilter === key ? "all" : key;
        if (key === "later" && !state.showLater) {
          state.showLater = true;
          document.getElementById("toggle-later").checked = true;
        }
        if (key === "done" && !state.showDone) {
          state.showDone = true;
          document.getElementById("toggle-done").checked = true;
        }
        syncFilterUI();
        render();
      });
      kpiRow.appendChild(pill);
    }

    const simBtn = document.getElementById("sim-reset-btn");
    if (state.simulated.size > 0) {
      simBtn.classList.remove("hidden");
      simBtn.textContent = `Simulation zurücksetzen (${state.simulated.size})`;
    } else {
      simBtn.classList.add("hidden");
    }
  }

  function syncFilterUI() {
    document.querySelectorAll("#status-chips .chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.status === state.statusFilter);
    });
    document.querySelectorAll(".view-tabs .tab").forEach((btn) => {
      const active = btn.dataset.view === state.view;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.getElementById("graph-toolbar").classList.toggle("hidden", state.view !== "graph");
    document.getElementById("tree-toolbar").classList.toggle("hidden", state.view !== "tree");
    document.getElementById("graph-viewport").classList.toggle("hidden", state.view !== "graph");
    document.getElementById("lanes-view").classList.toggle("hidden", state.view !== "lanes");
    document.getElementById("tree-view").classList.toggle("hidden", state.view !== "tree");
  }

  // Reusable card builder
  function buildCardContent(card, n) {
    const st = getEffectiveStatus(n);
    const isSim = state.simulated.has(n.id);

    const top = el("div", "node-top");
    top.appendChild(el("span", "node-code", n.code));

    const tags = el("span", "node-tags");
    if (isSim) tags.appendChild(el("span", "mini-tag sim", "SIM"));
    tags.appendChild(el("span", `mini-tag owner-${n.owner}`, n.owner === "human" ? "DU" : "KI"));
    if (n.effort && n.effort !== "–") tags.appendChild(el("span", "mini-tag", n.effort));
    top.appendChild(tags);
    card.appendChild(top);

    card.appendChild(el("div", "node-title", n.title));

    const footer = el("div", "node-footer");
    footer.appendChild(el("span", "status-pill", STATUS_LABEL[st]));
    const unmet = getUnmetDeps(n);
    if (st === "blocked" && unmet.length > 0) {
      footer.appendChild(el("span", "", `wartet: ${unmet.length}`));
    } else if (n.needsOrder && st !== "done") {
      footer.appendChild(el("span", "", "auf Go"));
    } else if ((dependentsById.get(n.id) || []).length > 0) {
      footer.appendChild(el("span", "", `→ ${dependentsById.get(n.id).length}`));
    }
    card.appendChild(footer);
  }

  // Graph layout & rendering
  let lastGraphBounds = { width: 1200, height: 800 };
  let lastPositions = new Map();

  function columnKeyFor(n) {
    if (n.phase === "done") return "done";
    if (n.phase === "0.3.1") return "0.3.1";
    if (n.phase === "0.4") return "0.4";
    if (n.phase === "0.5") return "0.5";
    if (n.phase === "1.0") return "1.0";
    return "release";
  }

  function renderGraph() {
    const columnsContainer = document.getElementById("graph-columns");
    const nodesContainer = document.getElementById("graph-nodes");
    const edgesSvg = document.getElementById("graph-edges");
    const canvas = document.getElementById("graph-canvas");
    clear(columnsContainer);
    clear(nodesContainer);
    clear(edgesSvg);

    const visibleNodes = DATA.nodes.filter(isNodeVisible);
    if (visibleNodes.length === 0) {
      nodesContainer.appendChild(el("div", "empty-state", "Keine Knoten passen zu den aktuellen Filtern."));
      return;
    }

    const activeCols = DATA.columns.filter((c) => visibleNodes.some((n) => columnKeyFor(n) === c.id));
    const colIndexMap = new Map(activeCols.map((c, idx) => [c.id, idx]));

    const grouped = activeCols.map(() => []);
    for (const n of visibleNodes) {
      grouped[colIndexMap.get(columnKeyFor(n))].push(n);
    }

    // Sort within columns: ready-human -> ready-ai -> blocked -> done -> later
    const orderRank = { "ready-human": 0, "ready-ai": 1, blocked: 2, done: 3, later: 4 };
    const positions = new Map();
    let maxColBottom = 400;

    grouped.forEach((list, cIdx) => {
      list.sort((a, b) => {
        const ra = orderRank[getEffectiveStatus(a)];
        const rb = orderRank[getEffectiveStatus(b)];
        if (ra !== rb) return ra - rb;
        if (a.owner !== b.owner) return a.owner === "human" ? -1 : 1;
        return a.code.localeCompare(b.code, "de", { numeric: true });
      });

      const x = SIDE_PAD + cIdx * (COL_W + COL_GAP);
      const colHeader = el("div", "graph-col-header" + (activeCols[cIdx].id === "done" ? " col-done" : ""));
      colHeader.style.left = `${x}px`;
      colHeader.style.width = `${COL_W}px`;
      colHeader.appendChild(el("div", "col-title", activeCols[cIdx].title));
      colHeader.appendChild(el("div", "col-sub", `${activeCols[cIdx].sub} · ${list.length}`));
      columnsContainer.appendChild(colHeader);

      let y = TOP_PAD;
      for (const n of list) {
        positions.set(n.id, { x, y, w: CARD_W, h: CARD_H });
        y += CARD_H + ROW_GAP;
      }
      if (y > maxColBottom) maxColBottom = y;
    });

    const totalW = SIDE_PAD * 2 + activeCols.length * COL_W + Math.max(0, activeCols.length - 1) * COL_GAP;
    const totalH = maxColBottom + 48;
    lastGraphBounds = { width: totalW, height: totalH };
    lastPositions = positions;

    canvas.style.width = `${totalW}px`;
    canvas.style.height = `${totalH}px`;
    edgesSvg.setAttribute("width", String(totalW));
    edgesSvg.setAttribute("height", String(totalH));
    edgesSvg.setAttribute("viewBox", `0 0 ${totalW} ${totalH}`);

    const defs = svgEl("defs");
    for (const [id, color] of [
      ["arrow-default", "#8ea0bf"],
      ["arrow-done", "#4ade80"],
      ["arrow-up", "#f59e0b"],
      ["arrow-down", "#38bdf8"]
    ]) {
      const marker = svgEl("marker", {
        id,
        viewBox: "0 0 10 10",
        refX: 8.5,
        refY: 5,
        markerWidth: 6,
        markerHeight: 6,
        orient: "auto-start-reverse"
      });
      marker.appendChild(svgEl("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: color }));
      defs.appendChild(marker);
    }
    edgesSvg.appendChild(defs);

    const focusId = state.hoveredId || state.selectedId;
    const upSet = focusId && positions.has(focusId) ? collectChain(focusId, "up") : new Set();
    const downSet = focusId && positions.has(focusId) ? collectChain(focusId, "down") : new Set();

    // Render edges
    for (const n of visibleNodes) {
      const target = positions.get(n.id);
      if (!target) continue;
      for (const depId of n.deps || []) {
        const src = positions.get(depId);
        if (!src) continue;
        const srcNode = nodesById.get(depId);
        const sameCol = Math.abs(src.x - target.x) < 2;
        let d;
        if (sameCol) {
          const sx = src.x + src.w;
          const sy = src.y + src.h / 2;
          const tx = target.x + target.w;
          const ty = target.y + target.h / 2;
          const curve = 28 + Math.min(28, Math.abs(ty - sy) * 0.14);
          d = `M ${sx} ${sy} C ${sx + curve} ${sy}, ${tx + curve} ${ty}, ${tx} ${ty}`;
        } else {
          const sx = src.x + src.w;
          const sy = src.y + src.h / 2;
          const tx = target.x;
          const ty = target.y + target.h / 2;
          const dx = Math.max(36, Math.abs(tx - sx) * 0.45);
          d = `M ${sx} ${sy} C ${sx + dx} ${sy}, ${tx - dx} ${ty}, ${tx} ${ty}`;
        }

        const classes = ["edge-path"];
        let marker = "url(#arrow-default)";
        const isDoneEdge = srcNode && getEffectiveStatus(srcNode) === "done" && getEffectiveStatus(n) === "done";
        if (n.needsOrder || srcNode?.phase === "done") classes.push("edge-dashed");
        if (isDoneEdge) {
          classes.push("edge-done");
          marker = "url(#arrow-done)";
        }

        if (focusId && positions.has(focusId)) {
          const onUp = (n.id === focusId || upSet.has(n.id)) && upSet.has(depId);
          const onDown = (depId === focusId || downSet.has(depId)) && downSet.has(n.id);
          if (onUp) {
            classes.push("edge-upstream");
            marker = "url(#arrow-up)";
          } else if (onDown) {
            classes.push("edge-downstream");
            marker = "url(#arrow-down)";
          } else {
            classes.push("edge-dim");
          }
        }

        const edgePath = svgEl("path", { d, class: classes.join(" "), "marker-end": marker });
    edgePath.dataset.src = depId;
    edgePath.dataset.target = n.id;
    edgePath.dataset.done = isDoneEdge ? "1" : "0";
    edgePath.dataset.dashed = (n.needsOrder || srcNode?.phase === "done") ? "1" : "0";
    edgesSvg.appendChild(edgePath);
      }
    }

    // Render nodes
    for (const n of visibleNodes) {
      const pos = positions.get(n.id);
      const st = getEffectiveStatus(n);
      const card = el("div", `node-card status-${st}`);
      card.dataset.nodeId = n.id;
      card.style.left = `${pos.x}px`;
      card.style.top = `${pos.y}px`;
      card.style.height = `${pos.h}px`;
      if (state.selectedId === n.id) card.classList.add("node-selected");
      if (focusId && positions.has(focusId) && focusId !== n.id) {
        if (upSet.has(n.id)) card.classList.add("node-upstream");
        else if (downSet.has(n.id)) card.classList.add("node-downstream");
        else card.classList.add("node-dim");
      }
      buildCardContent(card, n);

      card.addEventListener("click", (ev) => {
        ev.stopPropagation();
        selectNode(n.id);
      });
      card.addEventListener("mouseenter", () => {
        state.hoveredId = n.id;
        applyGraphHighlights();
      });
      card.addEventListener("mouseleave", () => {
        state.hoveredId = null;
        applyGraphHighlights();
      });
      nodesContainer.appendChild(card);
    }

    applyTransform();
    if (!state.didInitialFit) {
      fitGraph();
      state.didInitialFit = true;
    }
  }

  function applyGraphHighlights() {
    if (state.view !== "graph") return;
    const focusId = state.hoveredId || state.selectedId;
    const hasFocus = Boolean(focusId && lastPositions.has(focusId));
    const upSet = hasFocus ? collectChain(focusId, "up") : new Set();
    const downSet = hasFocus ? collectChain(focusId, "down") : new Set();

    document.querySelectorAll("#graph-nodes .node-card").forEach((card) => {
      const id = card.dataset.nodeId;
      card.classList.toggle("node-selected", state.selectedId === id);
      card.classList.toggle("node-upstream", hasFocus && id !== focusId && upSet.has(id));
      card.classList.toggle("node-downstream", hasFocus && id !== focusId && downSet.has(id));
      card.classList.toggle("node-dim", hasFocus && id !== focusId && !upSet.has(id) && !downSet.has(id));
    });

    document.querySelectorAll("#graph-edges .edge-path").forEach((edge) => {
      const depId = edge.dataset.src;
      const targetId = edge.dataset.target;
      const isDone = edge.dataset.done === "1";
      let marker = isDone ? "url(#arrow-done)" : "url(#arrow-default)";
      let isUp = false;
      let isDown = false;
      let isDim = false;

      if (hasFocus) {
        isUp = (targetId === focusId || upSet.has(targetId)) && upSet.has(depId);
        isDown = (depId === focusId || downSet.has(depId)) && downSet.has(targetId);
        if (isUp) marker = "url(#arrow-up)";
        else if (isDown) marker = "url(#arrow-down)";
        else isDim = true;
      }

      edge.classList.toggle("edge-upstream", isUp);
      edge.classList.toggle("edge-downstream", isDown);
      edge.classList.toggle("edge-dim", isDim);
      edge.setAttribute("marker-end", marker);
    });
  }

  function applyTransform() {
    const canvas = document.getElementById("graph-canvas");
    canvas.style.transform = `translate(${state.pan.x}px, ${state.pan.y}px) scale(${state.zoom})`;
    document.getElementById("zoom-readout").textContent = `${Math.round(state.zoom * 100)} %`;
  }

  function fitGraph() {
    const vp = document.getElementById("graph-viewport");
    const vw = vp.clientWidth || 1100;
    const vh = vp.clientHeight || 650;
    const sx = (vw - 24) / Math.max(1, lastGraphBounds.width);
    const sy = (vh - 24) / Math.max(1, lastGraphBounds.height);
    state.zoom = Math.max(0.32, Math.min(1.05, Math.min(sx, sy)));
    state.pan.x = Math.max(10, (vw - lastGraphBounds.width * state.zoom) / 2);
    state.pan.y = Math.max(10, (vh - lastGraphBounds.height * state.zoom) / 2);
    applyTransform();
  }

  function panToNode(id) {
    if (state.view !== "graph") return;
    const pos = lastPositions.get(id);
    if (!pos) return;
    const vp = document.getElementById("graph-viewport");
    const vw = vp.clientWidth || 900;
    const vh = vp.clientHeight || 600;
    state.pan.x = vw / 2 - (pos.x + pos.w / 2) * state.zoom;
    state.pan.y = vh / 2 - (pos.y + pos.h / 2) * state.zoom;
    applyTransform();
  }

  // Parallel Swimlanes View
  function renderLanes() {
    const container = document.getElementById("lanes-view");
    clear(container);

    const visibleNodes = DATA.nodes.filter(isNodeVisible);
    const doneVisible = visibleNodes.filter((n) => getEffectiveStatus(n) === "done");
    if (doneVisible.length > 0) {
      const strip = el("details", "built-strip");
      strip.open = state.statusFilter === "done" || state.phaseFilter === "done";
      strip.appendChild(el("summary", "", `▸ Was wir schon haben (${doneVisible.length} erledigte Meilensteine · 0.1 bis 0.3.1 / ${ROADMAP_DATA.snapshotCommit})`));
      const grid = el("div", "built-grid");
      for (const n of doneVisible) {
        const card = el("div", "node-card lane-card status-done");
        if (state.selectedId === n.id) card.classList.add("node-selected");
        buildCardContent(card, n);
        card.addEventListener("click", () => selectNode(n.id));
        grid.appendChild(card);
      }
      strip.appendChild(grid);
      container.appendChild(strip);
    }

    const lanesGrid = el("div", "lanes-grid");
    const orderRank = { "ready-human": 0, "ready-ai": 1, blocked: 2, later: 3, done: 4 };
    for (const lane of DATA.lanes) {
      const items = visibleNodes
        .filter((n) => n.track === lane.id && getEffectiveStatus(n) !== "done")
        .sort((a, b) => {
          const ra = orderRank[getEffectiveStatus(a)];
          const rb = orderRank[getEffectiveStatus(b)];
          if (ra !== rb) return ra - rb;
          return a.code.localeCompare(b.code, "de", { numeric: true });
        });
      if (items.length === 0) continue;

      const col = el("div", "lane-col");
      const head = el("div", "lane-header");
      head.appendChild(el("h3", "", lane.title));
      head.appendChild(el("span", "lane-count", `${items.filter((x) => getEffectiveStatus(x).startsWith("ready")).length} sofort / ${items.length}`));
      col.appendChild(head);
      col.appendChild(el("p", "lane-sub", lane.sub));

      for (const n of items) {
        const st = getEffectiveStatus(n);
        const card = el("div", `node-card lane-card status-${st}`);
        if (state.selectedId === n.id) card.classList.add("node-selected");
        buildCardContent(card, n);

        const unmet = getUnmetDeps(n);
        if (unmet.length > 0 && st === "blocked") {
          const row = el("div", "blocker-row");
          for (const dId of unmet) {
            const dn = nodesById.get(dId);
            if (!dn) continue;
            row.appendChild(el("span", "blocker-chip", `wartet: ${dn.code}`));
          }
          card.appendChild(row);
        }

        card.addEventListener("click", () => selectNode(n.id));
        col.appendChild(card);
      }
      lanesGrid.appendChild(col);
    }

    if (lanesGrid.children.length === 0 && doneVisible.length === 0) {
      container.appendChild(el("div", "empty-state", "Keine Knoten passen zu den aktuellen Filtern."));
    } else {
      container.appendChild(lanesGrid);
    }
  }

  // Hierarchical Tree View
  function renderTree() {
    const container = document.getElementById("tree-view");
    clear(container);

    const visibleSet = new Set(DATA.nodes.filter(isNodeVisible).map((n) => n.id));
    let anyShown = false;

    for (const root of DATA.treeRoots) {
      const rootItems = root.nodes.filter((id) => visibleSet.has(id));
      if (rootItems.length === 0) continue;
      anyShown = true;

      const card = el("div", "tree-root-card");
      const head = el("div", "tree-root-head");
      const isCollapsed = state.collapsedRoots.has(root.id);
      head.appendChild(el("h3", "", `${isCollapsed ? "▸" : "▾"} ${root.title} (${rootItems.length})`));
      head.appendChild(el("span", "tree-root-desc", root.desc));
      head.addEventListener("click", () => {
        if (state.collapsedRoots.has(root.id)) state.collapsedRoots.delete(root.id);
        else state.collapsedRoots.add(root.id);
        renderTree();
      });
      card.appendChild(head);

      if (!isCollapsed) {
        const children = el("div", "tree-children");
        for (const id of rootItems) {
          children.appendChild(buildTreeNode(id, 0, new Set([id])));
        }
        card.appendChild(children);
      }
      container.appendChild(card);
    }

    if (!anyShown) {
      container.appendChild(el("div", "empty-state", "Keine Knoten passen zu den aktuellen Filtern."));
    }
  }

  function buildTreeNode(id, depth, ancestors) {
    const n = nodesById.get(id);
    const wrap = el("div", `tree-node tree-depth-${Math.min(depth, 4)}`);
    if (!n) return wrap;
    const st = getEffectiveStatus(n);

    // Show unmet or same-tree prerequisites as nested children up to depth 2
    const depIds = depth < 2 ? (n.deps || []).filter((d) => !ancestors.has(d) && nodesById.has(d) && nodesById.get(d).baseStatus !== "done") : [];
    const nodeKey = `${id}@${depth}`;
    const hasKids = depIds.length > 0;
    const isCollapsed = state.collapsedNodes.has(nodeKey);

    const row = el("div", `tree-row status-${st}` + (state.selectedId === id ? " selected" : ""));
    if (hasKids) {
      const btn = el("button", "tree-toggle", isCollapsed ? "▸" : "▾");
      btn.type = "button";
      btn.title = "Voraussetzungen auf-/zuklappen";
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (state.collapsedNodes.has(nodeKey)) state.collapsedNodes.delete(nodeKey);
        else state.collapsedNodes.add(nodeKey);
        renderTree();
      });
      row.appendChild(btn);
    } else {
      row.appendChild(el("span", "tree-toggle-spacer", ""));
    }

    const dot = el("span", `dot dot-${st}`);
    row.appendChild(dot);
    row.appendChild(el("span", "node-code", n.code));
    row.appendChild(el("span", "tree-title", n.title));
    row.appendChild(el("span", `badge badge-${st}`, STATUS_LABEL[st]));
    row.appendChild(el("span", `mini-tag owner-${n.owner}`, n.owner === "human" ? "DU" : "KI"));
    if (n.effort && n.effort !== "–") row.appendChild(el("span", "mini-tag", n.effort));
    if (depth > 0) row.appendChild(el("span", "tree-ref", "Voraussetzung"));

    row.addEventListener("click", () => selectNode(n.id));
    wrap.appendChild(row);

    if (hasKids && !isCollapsed) {
      for (const dId of depIds) {
        const nextAnc = new Set(ancestors);
        nextAnc.add(dId);
        wrap.appendChild(buildTreeNode(dId, depth + 1, nextAnc));
      }
    }
    return wrap;
  }

  // Detail Drawer
  function selectNode(id) {
    state.selectedId = id;
    renderDrawer();
    if (state.view === "graph") {
      renderGraph();
      panToNode(id);
    } else if (state.view === "lanes") {
      renderLanes();
    } else {
      renderTree();
    }
  }

  function closeDrawer() {
    state.selectedId = null;
    document.getElementById("detail-drawer").classList.add("closed");
    if (state.view === "graph") renderGraph();
    else if (state.view === "lanes") renderLanes();
    else renderTree();
  }

  function renderDrawer() {
    const drawer = document.getElementById("detail-drawer");
    if (!state.selectedId || !nodesById.has(state.selectedId)) {
      drawer.classList.add("closed");
      return;
    }

    const n = nodesById.get(state.selectedId);
    const st = getEffectiveStatus(n);
    const isSim = state.simulated.has(n.id);
    drawer.classList.remove("closed");

    const badges = document.getElementById("drawer-badges");
    clear(badges);
    badges.appendChild(el("span", "badge", n.code));
    badges.appendChild(el("span", `badge badge-${st}`, STATUS_LABEL[st]));
    if (isSim) badges.appendChild(el("span", "mini-tag sim", "SIMULIERT"));
    if (n.needsOrder && st !== "done") badges.appendChild(el("span", "badge", "Wartet auf Go"));
    document.getElementById("drawer-title").textContent = n.title;

    const body = document.getElementById("drawer-body");
    clear(body);

    body.appendChild(el("p", "drawer-summary", n.summary));

    // Meta grid
    const meta = el("div", "drawer-meta");
    const addMeta = (label, val) => {
      const box = el("div", "meta-box");
      box.appendChild(el("div", "meta-label", label));
      box.appendChild(el("div", "meta-val", val));
      meta.appendChild(box);
    };
    addMeta("Phase / Patch", n.phase === "done" ? "Erledigt (0.1–0.3.1)" : n.phase === "later" ? "Später / Auf Eis" : n.phase);
    addMeta("Wer", n.owner === "human" ? "Du (Mensch)" : "KI / Team");
    addMeta("Aufwand", n.effort || "–");
    addMeta("Quelle", n.source || "–");
    body.appendChild(meta);

    // What-if simulator toggle for non-done nodes
    if (n.baseStatus !== "done") {
      const simBtn = el("button", "sim-toggle" + (isSim ? " is-simulated" : ""));
      simBtn.type = "button";
      simBtn.textContent = isSim
        ? "✓ Als erledigt simuliert — Rückgängig machen"
        : "▶ Als erledigt simulieren (zeigt, was frei wird)";
      simBtn.addEventListener("click", () => {
        if (state.simulated.has(n.id)) state.simulated.delete(n.id);
        else state.simulated.add(n.id);
        render();
      });
      body.appendChild(simBtn);
    }

    // Items / sub-points
    if (n.items && n.items.length > 0) {
      const sec = el("div", "drawer-section");
      sec.appendChild(el("h4", "", "Inhalt / Einzelpunkte"));
      const ul = el("ul", "drawer-list");
      for (const item of n.items) ul.appendChild(el("li", "", item));
      sec.appendChild(ul);
      body.appendChild(sec);
    }

    // Upstream dependencies
    const depSec = el("div", "drawer-section");
    depSec.appendChild(el("h4", "", `Hängt ab von (${(n.deps || []).length})`));
    if (!n.deps || n.deps.length === 0) {
      depSec.appendChild(el("div", "drawer-summary", "Keine offenen Voraussetzungen — unabhängig startbar."));
    } else {
      const list = el("div", "link-list");
      for (const dId of n.deps) {
        const dn = nodesById.get(dId);
        if (!dn) continue;
        const dst = getEffectiveStatus(dn);
        const btn = el("button", "dep-link dep-upstream");
        btn.type = "button";
        btn.appendChild(el("span", "", `${dn.code} · ${dn.title}`));
        btn.appendChild(el("span", `badge badge-${dst}`, STATUS_LABEL[dst]));
        btn.addEventListener("click", () => selectNode(dn.id));
        list.appendChild(btn);
      }
      depSec.appendChild(list);
    }
    body.appendChild(depSec);

    // Downstream unlocked items
    const nextIds = dependentsById.get(n.id) || [];
    const nextSec = el("div", "drawer-section");
    nextSec.appendChild(el("h4", "", `Schaltet frei (${nextIds.length})`));
    if (nextIds.length === 0) {
      nextSec.appendChild(el("div", "drawer-summary", "Endpunkt — blockiert nichts Weiteres."));
    } else {
      const list = el("div", "link-list");
      for (const nid of nextIds) {
        const nn = nodesById.get(nid);
        if (!nn) continue;
        const nst = getEffectiveStatus(nn);
        const btn = el("button", "dep-link dep-downstream");
        btn.type = "button";
        btn.appendChild(el("span", "", `${nn.code} · ${nn.title}`));
        btn.appendChild(el("span", `badge badge-${nst}`, STATUS_LABEL[nst]));
        btn.addEventListener("click", () => selectNode(nn.id));
        list.appendChild(btn);
      }
      nextSec.appendChild(list);
    }
    body.appendChild(nextSec);
  }

  function render() {
    renderHeader();
    syncFilterUI();
    if (state.view === "graph") renderGraph();
    else if (state.view === "lanes") renderLanes();
    else renderTree();
    renderDrawer();
  }

  // Event bindings
  document.querySelectorAll(".view-tabs .tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      state.hoveredId = null;
      render();
      if (state.view === "graph" && !state.didInitialFit) {
        fitGraph();
        state.didInitialFit = true;
      }
    });
  });

  document.querySelectorAll("#status-chips .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.statusFilter = btn.dataset.status;
      if (state.statusFilter === "later" && !state.showLater) {
        state.showLater = true;
        document.getElementById("toggle-later").checked = true;
      }
      if (state.statusFilter === "done" && !state.showDone) {
        state.showDone = true;
        document.getElementById("toggle-done").checked = true;
      }
      render();
    });
  });

  document.getElementById("phase-filter").addEventListener("change", (ev) => {
    state.phaseFilter = ev.target.value;
    if (state.phaseFilter === "later" && !state.showLater) {
      state.showLater = true;
      document.getElementById("toggle-later").checked = true;
    }
    if (state.phaseFilter === "done" && !state.showDone) {
      state.showDone = true;
      document.getElementById("toggle-done").checked = true;
    }
    render();
  });

  document.getElementById("toggle-done").addEventListener("change", (ev) => {
    state.showDone = ev.target.checked;
    render();
  });

  document.getElementById("toggle-later").addEventListener("change", (ev) => {
    state.showLater = ev.target.checked;
    render();
  });

  document.getElementById("search-input").addEventListener("input", (ev) => {
    state.search = ev.target.value;
    render();
  });

  document.getElementById("sim-reset-btn").addEventListener("click", () => {
    state.simulated.clear();
    render();
  });

  document.getElementById("drawer-close").addEventListener("click", closeDrawer);

  document.getElementById("zoom-in").addEventListener("click", () => {
    state.zoom = Math.min(1.6, state.zoom * 1.15);
    applyTransform();
  });

  document.getElementById("zoom-out").addEventListener("click", () => {
    state.zoom = Math.max(0.28, state.zoom / 1.15);
    applyTransform();
  });

  document.getElementById("zoom-fit").addEventListener("click", fitGraph);

  document.getElementById("tree-expand-all").addEventListener("click", () => {
    state.collapsedRoots.clear();
    state.collapsedNodes.clear();
    renderTree();
  });

  document.getElementById("tree-collapse-all").addEventListener("click", () => {
    for (const r of DATA.treeRoots) state.collapsedRoots.add(r.id);
    renderTree();
  });

  // Graph pan & zoom interactions
  const viewport = document.getElementById("graph-viewport");
  let dragging = false;
  let dragStart = { x: 0, y: 0, panX: 0, panY: 0 };

  viewport.addEventListener("pointerdown", (ev) => {
    if (ev.target.closest(".node-card")) return;
    dragging = true;
    dragStart = { x: ev.clientX, y: ev.clientY, panX: state.pan.x, panY: state.pan.y };
    viewport.classList.add("dragging");
    viewport.setPointerCapture(ev.pointerId);
  });

  viewport.addEventListener("pointermove", (ev) => {
    if (!dragging) return;
    state.pan.x = dragStart.panX + (ev.clientX - dragStart.x);
    state.pan.y = dragStart.panY + (ev.clientY - dragStart.y);
    applyTransform();
  });

  const endDrag = () => {
    dragging = false;
    viewport.classList.remove("dragging");
  };
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);

  viewport.addEventListener("click", (ev) => {
    if (!ev.target.closest(".node-card")) closeDrawer();
  });

  viewport.addEventListener("wheel", (ev) => {
    ev.preventDefault();
    const rect = viewport.getBoundingClientRect();
    const mx = ev.clientX - rect.left;
    const my = ev.clientY - rect.top;
    const prevZoom = state.zoom;
    const factor = ev.deltaY < 0 ? 1.1 : 1 / 1.1;
    state.zoom = Math.max(0.28, Math.min(1.6, state.zoom * factor));
    state.pan.x = mx - ((mx - state.pan.x) / prevZoom) * state.zoom;
    state.pan.y = my - ((my - state.pan.y) / prevZoom) * state.zoom;
    applyTransform();
  }, { passive: false });

  window.addEventListener("resize", () => {
    if (state.view === "graph") {
      if (!state.selectedId) fitGraph();
      else applyTransform();
    }
  });

  // Initial render
  render();
})();
