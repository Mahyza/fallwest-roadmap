window.ROADMAP_DATA = {
  snapshotDate: "02.01.2027",
  snapshotCommit: "41f3b62",
  columns: [
    { id: "done", title: "Erledigt (0.1–0.3.1)", sub: "Bereits im Spiel" },
    { id: "0.3.1", title: "Sofort / Blocker", sub: "Release & erste Tests" },
    { id: "0.4", title: "Technik & 0.4", sub: "Parallel umsetzbar" },
    { id: "0.5", title: "Patch 0.5", sub: "Solmarca abrunden" },
    { id: "1.0", title: "Patch 1.0", sub: "Puerta del Rey" },
    { id: "release", title: "Release & Später", sub: "Early Access & Ideen" }
  ],
  lanes: [
    { id: "human", title: "Du bist dran", sub: "Tests, Build-Vorlagen & Entscheidungen" },
    { id: "ai-arch", title: "KI: Architektur & Code", sub: "Refactoring & Slice-Grenzen" },
    { id: "ai-sys", title: "KI: Audio, Netzwerk & QA", sub: "Tests, Stabilität & Sicherheit" },
    { id: "ai-05", title: "KI: Inhalte 0.5", sub: "Entschieden — wartet auf Go" },
    { id: "ai-10", title: "KI: Werkzeuge, Doku & 1.0", sub: "Tools, Doku & Hauptstadt" },
    { id: "release", title: "Release & Später", sub: "Vor Veröffentlichung / Auf Eis" }
  ],
  treeRoots: [
    {
      id: "root-done",
      title: "Was wir schon haben (0.1–0.3.1)",
      desc: "Stand 01.01.2027 nach Commit aae3372 — alle erledigten Meilensteine",
      nodes: [
        "done-01-core", "done-01-combat", "done-01-world",
        "done-02-world", "done-02-story", "done-02-sys",
        "done-03-coop", "done-03-combat", "done-03-prog", "done-03-plat",
        "done-04-loot", "done-04-ux", "done-04-audio",
        "done-031-w1", "done-031-w2", "done-031-w3"
      ]
    },
    {
      id: "root-test",
      title: "Interner Test & Rückmeldungen",
      desc: "Erster echter Test zu zweit/dritt über Steam + Entscheidungen",
      nodes: ["p-13-3", "p-2-1", "p-2-3", "p-2-4", "p-2-8", "p-2-2", "p-2-6", "p-1-direct", "p-1-10"]
    },
    {
      id: "root-tech",
      title: "0.4 Technik, Audio, Netzwerk & QA",
      desc: "Größtenteils sofort und parallel von der KI umsetzbar",
      nodes: ["p-12-2", "p-12-3", "p-12-1", "p-9-3", "p-13-9", "p-13-10", "p-3-29", "p-13-6", "p-10-3", "p-10-4", "p-10-6", "p-11-1", "p-11-6", "p-15-5", "p-15-7"]
    },
    {
      id: "root-05",
      title: "Patch 0.5 — Solmarca abrunden",
      desc: "Komplett umgesetzt (Wellen 5a–5c)",
      nodes: ["p-6-1", "p-16-1", "p-4-4", "p-16-3", "p-16-4", "p-16-5", "p-16-6", "p-16-7", "p-16-8", "p-9-7"]
    },
    {
      id: "root-10",
      title: "Patch 1.0 — Puerta del Rey & Spielabend",
      desc: "Akt 1b inkl. Finale, Englisch-Review und Spielabend mit Freunden",
      nodes: ["p-6-3", "p-6-5", "p-9-11", "p-16-9", "p-16-10", "p-16-11", "p-8-3", "p-1-1", "p-2-9"]
    },
    {
      id: "root-release",
      title: "Veröffentlichung / Early Access",
      desc: "Rechtliche & gestalterische Prüfungen vor externem Release",
      nodes: ["p-9-8", "p-1-8", "p-14-6", "p-14-8", "p-release"]
    },
    {
      id: "root-later",
      title: "Später & Auf Eis",
      desc: "Vorgemerkte Ideen nach Akt 1",
      nodes: ["later-combat", "later-prog", "later-quests", "later-visuals", "later-net", "later-ideas"]
    }
  ],
  nodes: [
    // --- ERLEDIGT (0.1 - 0.3.1 Wellen 1-3) ---
    {
      id: "done-01-core", code: "0.1", title: "Charaktere, Editor & sichtbare Ausrüstung",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: [],
      summary: "Eigener Charakter pro Spieler mit Editor, sichtbarer Ausrüstung an der Figur und Können-Grundsystem.",
      items: ["Eigener Charakter pro Spieler mit Editor", "Ausrüstung an der Figur sichtbar & Figur im Inventar", "Können verbessert Skills und Werte"],
      source: "Roadmap 0.1"
    },
    {
      id: "done-01-combat", code: "0.1", title: "Waffen, Aktionsleisten & Lehrer",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: [],
      summary: "Waffentypen bestimmen Skills, zwei Aktionsleisten mit Wechsel, Mana/Wut/Fokus/Glut-Grundlagen, Lehrbücher und Lehrer.",
      items: ["Skills brauchen passenden Waffentyp", "Zwei Aktionsleisten mit Waffenwechsel", "Mana für alle, Passive für Wut/Fokus/Glut", "Lehrbücher und Lehrer"],
      source: "Roadmap 0.1"
    },
    {
      id: "done-01-world", code: "0.1", title: "Puerto Nuevo, Küste, Höhle & Händler",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: [],
      summary: "Erste spielbare Version von Stadt, Küste, Höhle sowie Gold- und Handelssystem.",
      items: ["Puerto Nuevo, Küste und Höhle (Erstfassung)", "Gold und Händler"],
      source: "Roadmap 0.1"
    },
    {
      id: "done-02-world", code: "0.2", title: "Umland, Trigales, Kutsche & Karte (M)",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: ["done-01-world"],
      summary: "Nahtlose Nachbarkarten, gleichzeitiges Mehrkarten-Hosting, Trigales mit Kutsche, 3 feste Höhlenebenen + Endlosmodus und Karte.",
      items: ["Umland & Übergänge zu Fuß", "Mehrere Karten gleichzeitig offen", "Trigales mit Kutsche", "Küstenhöhle (3 feste Ebenen + Endlosmodus)", "Karte auf Taste M"],
      source: "Roadmap 0.2"
    },
    {
      id: "done-02-story", code: "0.2", title: "Figuren, Gespräche, Quests & Ruf",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: ["done-01-core"],
      summary: "Bewegliche Gesichter, 6 Sippen Beastfolk, Dialoge mit Emotionen, Quests/Questbuch/Tutorial sowie Ruf- & Sympathiesystem.",
      items: ["6 Sippen Beastfolk & Gesichts-Blendshapes", "Gespräche mit Emotionen & Dialog-Checks", "Quests, Questbuch und Tutorial mit Gornova", "Ruf und Sympathie wirken auf Preise und Lehrer"],
      source: "Roadmap 0.2"
    },
    {
      id: "done-02-sys", code: "0.2", title: "7 Stats, Affixe, Rüstung, Schlösser & Brauen",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: ["done-01-core", "done-01-combat"],
      summary: "Sieben Stats, Itemlevel, Affixe, Leder-/Stoffset, Schmuck, verschlossene Truhen mit Dietrichen sowie Kräuterkunde und Tränkebrauen.",
      items: ["Sieben Stats, Itemlevel & Kampfformel", "Affixe (inzwischen 29+)", "Leder-/Stoffset, Ringe und Amulette", "Verschlossene Truhen & Dietriche", "Kräuterkunde und Tränke brauen"],
      source: "Roadmap 0.2"
    },
    {
      id: "done-03-coop", code: "0.3", title: "Koop-Härtung, Kick, Kutschen-Einladung & Pings",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: ["done-02-world"],
      summary: "6 Koop-Bugs behoben, Protokoll gehärtet, Gäste entfernen, Host-Rückfrage, Kutschen-Einladung, Ping-System & Mehrspieler-HP-Skalierung.",
      items: ["6 Koop-Fehler behoben (lan_stability)", "Netzwerk-Protokoll gehärtet", "Einzelne Gäste entfernen & Host-Warnung", "Kutschen-Einladung & Ping-System", "+60 % Gegner-HP je weiterem Spieler"],
      source: "Roadmap 0.3"
    },
    {
      id: "done-03-combat", code: "0.3", title: "Neues Kampfsystem & 10 neue Skills",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: ["done-02-sys"],
      summary: "Haupthand/Nebenhand, Blocken/Parieren mit Standfestigkeit, 3-Phasen-Gegner, Rolle, Dolch/Axt/Bihänder, Kampf-HUD, Tarnung & 10 neue Skills.",
      items: ["LMB/RMB je Hand, Blocken & Parieren", "3-Phasen-Telegrafie & MAX_ATTACKERS=2", "Ausweichrolle, Dolch, Axt & Bihänder", "Wut-, Fokus-, Schildstoß- & Revive-Skills", "Verblassen, Trefferbögen & Posen"],
      source: "Roadmap 0.3"
    },
    {
      id: "done-03-prog", code: "0.3", title: "XP-Kurve, Tod/Revive, Beute & Rückkauf",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: ["done-02-story", "done-02-sys"],
      summary: "Eigener Ressourcen-Slot, 15 Min/Level XP-Kurve, Können = Level×5, Arena-Tod/Zuschauen, persönliche Beute, Contributors & Handelsschutz.",
      items: ["Eigener Ressourcen-Slot (Wut/Fokus/Glut)", "XP-Kurve & Können bis Level×5", "Tod/Zuschauen im Dungeon & Respawn", "Persönliche Beute & Contributors", "Rückkauf, Item-Sperre & Sortieren"],
      source: "Roadmap 0.3"
    },
    {
      id: "done-03-plat", code: "0.3", title: "Controller, Linux, Saves & 3-Stufen-Tests",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: ["done-02-world"],
      summary: "64 Controller-Glyphen (Xbox/PS/Nintendo/Deck), Linux-Build, Name „A Tale From Fallwest“, Save-Backups & 3-Stufen-Testrunner.",
      items: ["Controller-Support & PadPointer", "Natives Linux-Paket (Ubuntu geprüft)", "Umbenennung + OldUserFolder-Migration", "Atomare Saves & .v2.bak-Sicherung", "3-Stufen-Tests (C#, Godot, LAN)"],
      source: "Roadmap 0.3"
    },
    {
      id: "done-04-loot", code: "0.4 / 0.5", title: "Beute, Kochen, Elviras Ring & Kern-Baum",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: ["done-03-prog"],
      summary: "28 aktive Proficiencies mit Soft-Cap, gegnerspezifische Beute + 3 Legendaries, Händler-Rollen, Umschmieden/Aufwerten, Kochen & Elviras Ring (16.2).",
      items: ["28 aktive Können-Einträge + Diminishing Returns", "Eigene Gegner-Drops & 3 Boss-Legendaries", "Händler-Rollen, Umschmieden & Aufwerten", "Kochen als Beruf & Gold-Skalierung", "Elviras Ring (16.2): erste dauerhafte Entscheidung"],
      source: "Stand 31.12.2026"
    },
    {
      id: "done-04-ux", code: "0.4", title: "Questmarker, Lagertruhe, DE/EN & Optionen",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: ["done-03-plat"],
      summary: "3D-Questmarker, Kompass, Lagertruhe, Kräuterbeutel, große Taschen, Karte mit Nebel, freie Tastenbelegung, DE/EN komplett, Tooltip-Vergleich & Barbier.",
      items: ["Questmarker, Kompass & F1-Kurzhilfe", "Lagertruhe, Kräuterbeutel & Taschen 20/28/36", "Karte mit NPCs, Questmarkern & Nebel", "DE/EN vollständig + Sprachschalter", "Freie Tastenbelegung, FOV, Y-Invert & Barbier"],
      source: "Stand 31.12.2026"
    },
    {
      id: "done-04-audio", code: "0.4", title: "Musik, Skill-Embleme & Altlasten weg",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: ["done-03-combat"],
      summary: "4 prozedurale Musikschleifen + Audio-Busse, neue SVG-Skill-Embleme, bewegte Bewohner, Prototype2D entfernt & Netzwerkverkehr stark gesenkt.",
      items: ["4 Musik-Tracks (Titel, Stadt, Trigales, Höhle)", "Audio-Busse & Lautstärkeregler", "Neue Gold/Obsidian-Skill-Embleme", "Bewegte Bewohner (atmen, schauen)", "Prototype2D gelöscht & 30-Hz-ON_CHANGE-Sync"],
      source: "Stand 31.12.2026"
    },
    {
      id: "done-031-w1", code: "0.3.1 W1", title: "Welle 1: Cinzel, CI, PWA-Schutz & 0.3.1",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: ["done-04-ux", "done-04-audio"],
      summary: "Commit 55713e3: Cinzel-Bold (OFL) eingebettet, GitHub Actions CI (Win+Ubuntu), PWA CSP/Merge, Audio-Exit-Fixes, Quest-Kartenfilter, Amulett-Modell & Export-Metadaten.",
      items: ["9.6 Cinzel-Bold.ttf eingebettet + OFL", "13.2 GitHub Actions CI (.github/workflows/ci.yml)", "14.4 / 15.1 PWA CSP, sessionStorage & Pre-Commit-Merge", "3.28, 3.34, 3.35, 3.37, 3.38, 3.39", "13.4 Version 0.3.1 & 13.5 icon.ico / LIESMICH ohne BOM"],
      source: "Commit 55713e3"
    },
    {
      id: "done-031-w2", code: "0.3.1 W2", title: "Welle 2: Netzwerk, Guards, Tooltips & Tools",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: ["done-031-w1"],
      summary: "Commit 7583905: NetworkManager/Latency/Cast gehärtet, 5 Defensiv-Guards, beam.gdshader instance uniform, Buff-/Stat-Tooltips, Ruf-Balken & Werkzeug-Fixes.",
      items: ["10.7, 10.8, 10.9 Netzwerk- & RPC-Härtung", "12.7 Fünf Defensiv-Guards & 11.4 beam.gdshader", "3.36 Ladebildschirm zeigt nächste Ebene", "6.4, 7.7, 7.8 Ruf-Balken, Tooltips & Sofort-Speichern", "14.5, 15.2, 15.4 server.py, sync.py, sw.js v8, skinned.py"],
      source: "Commit 7583905"
    },
    {
      id: "done-031-w3", code: "0.3.1 W3", title: "Welle 3: WorldMap-Split, Alt-Bilder & QA",
      phase: "done", track: "done", owner: "ai", effort: "–", baseStatus: "done", needsOrder: false, deps: ["done-031-w2"],
      summary: "Commit 3f80882: WorldMap in 4 Klassen geteilt, letzte 3 Alt-Bilder ersetzt, build_assets.ps1, DRY-Basis, 5 entkoppelte Rechenkerne, 862 C#-Tests & coverlet.",
      items: ["12.1 WorldMap → WorldLayout, WorldAtmosphere, AreaStreamer", "12.6 ServiceWindow, ResourceFolder & SecondaryStatNameMapper", "12.10 Lange Methoden, Tabs, .csproj & Chest-Guard", "14.3 Letzte 3 Alt-Bilder ersetzt (build_ui_sprites.py)", "15.3 build_assets.ps1 + common.ps1", "12.4, 13.7–13.9 Rechenkerne, coverlet (3,33 %), run-tests.ps1"],
      source: "Commit 3f80882"
    },

    // --- SOFORT / BLOCKER (Mensch) ---
    {
      id: "p-13-3", code: "13.3", title: "Release-Pakete 0.3.1 bauen (Exportvorlagen)",
      phase: "0.3.1", track: "human", owner: "human", effort: "S", baseStatus: "open", needsOrder: false, deps: ["done-031-w3"],
      summary: "Einziger technischer Blocker für alle echten Spieltests: Godot-Exportvorlagen 4.8.stable.mono lokal installieren und tools/build/build_release.ps1 ausführen.",
      items: ["Exportvorlagen 4.8.stable.mono installieren (aktuell nur 4.7.1)", "Windows- & Linux-Pakete für Version 0.3.1 bauen", "Optional rcedit prüfen, falls für Windows-Icon/Version nötig"],
      source: "offene-punkte.md · 13.3"
    },
    {
      id: "p-2-1", code: "2.1", title: "Steam-Prüfliste (2–3 Rechner/Konten)",
      phase: "0.3.1", track: "human", owner: "human", effort: "M", baseStatus: "open", needsOrder: false, deps: ["p-13-3"],
      summary: "Einladen, Entfernen, Wiederbeitritt, Abbruch, Host-Wechsel sowie die neuen Meldungen bei abgebrochener Lobby / unerreichbarem Host testen.",
      items: ["2 Rechner + 2 Konten (für Host-Wechsel 3)", "Abgebrochene Lobby & unerreichbarer Host (am 31.12. geändert, ungetestet)", "Ergebnisse in docs/testbuild.md festhalten"],
      source: "offene-punkte.md · 2.1"
    },
    {
      id: "p-2-3", code: "2.3", title: "Interner Test (1–2 Std. mit Ton)",
      phase: "0.3.1", track: "human", owner: "human", effort: "M", baseStatus: "open", needsOrder: false, deps: ["p-2-1"],
      summary: "Gemeinsamer Test zu zweit oder dritt über Steam anhand der Checkliste „Beim Spielen“ in der Grill-Me-App.",
      items: ["1–2 Stunden über Steam mit Ton", "Liste „Beim Spielen“ durchgehen"],
      source: "offene-punkte.md · 2.3"
    },
    {
      id: "p-2-4", code: "2.4 / 2.5 / 2.10", title: "Spielgefühl, Balance, Klänge & Musik prüfen",
      phase: "0.3.1", track: "human", owner: "human", effort: "M", baseStatus: "open", needsOrder: false, deps: ["p-2-3"],
      summary: "Fast alle Kampf-, XP-, Klang- und Musikwerte sind bisher nur gerechnet oder gemessen — im echten Spiel anhören und bewerten.",
      items: ["2.4 Kampfgefühl, Balance & ~15 Min/Level", "2.5 Kampf-/Umgebungsklänge anhören", "2.10 Vier Musikstücke anhören + Laufen/Blinzeln/Rolle/Haken über Steam"],
      source: "offene-punkte.md · 2.4, 2.5, 2.10"
    },
    {
      id: "p-2-8", code: "2.8 / 1.7", title: "Bildrate auf schwachem Rechner (4 Spieler)",
      phase: "0.4", track: "human", owner: "human", effort: "S", baseStatus: "open", needsOrder: false, deps: ["p-13-3"],
      summary: "Messen, wie gut das Spiel mit 4 Spielern auf dem schwächsten Rechner der Gruppe läuft. Entscheidend für 11.1.",
      items: ["2.8 Bildrate mit 4 Spielern messen", "1.7 Mindestleistung eines Hosts festlegen"],
      source: "offene-punkte.md · 2.8, 1.7"
    },
    {
      id: "p-2-2", code: "2.2 / 2.7", title: "Steam Deck & Linux-Prüfung",
      phase: "1.0", track: "human", owner: "human", effort: "S", baseStatus: "open", needsOrder: false, deps: ["p-13-3"],
      summary: "Titelmenü, Controller, Bildrate, Bildschirmtastatur, Cinzel, fokussierte Eingabe sowie Startbild/Icon auf Linux/Steam Deck prüfen.",
      items: ["2.2 Start auf echtem Steam Deck (ggf. Proton)", "2.7 Startbild und Icon unter Linux ansehen"],
      source: "offene-punkte.md · 2.2, 2.7"
    },
    {
      id: "p-2-6", code: "2.6", title: "Echte Sony- & Nintendo-Controller testen",
      phase: "1.0", track: "human", owner: "human", effort: "S", baseStatus: "open", needsOrder: false, deps: ["p-13-3"],
      summary: "Wenn vorhanden, PlayStation- und Nintendo-Controller direkt im Spiel auf Glyphen, Stick-Verhalten und Belegung prüfen.",
      items: ["Sony-Controller prüfen", "Nintendo-Controller prüfen"],
      source: "offene-punkte.md · 2.6"
    },
    {
      id: "p-1-10", code: "1.10", title: "Happen & „Neues“ in die Handy-App hochladen",
      phase: "0.3.1", track: "human", owner: "human", effort: "S", baseStatus: "done", needsOrder: false, deps: [],
      summary: "Grill-Me Runde 5 (14 Fragen), 127 Happen, News und die Verknüpfung zur Projekt-Landkarte sind nach Mahyza/grill-me-data hochgeladen.",
      items: ["Runde 5 (Q5-001 bis Q5-014) veröffentlicht", "127 Happen, News & Projekt-Landkarte-Link synchronisiert"],
      source: "offene-punkte.md · 1.10"
    },
    {
      id: "p-1-direct", code: "1.3, 1.4, 1.11…", title: "Direkt entscheidbare Design-Fragen",
      phase: "0.3.1", track: "human", owner: "human", effort: "S", baseStatus: "open", needsOrder: false, deps: [],
      summary: "Kleine Regel-Entscheidungen, die du jederzeit festlegen kannst (alle live in Grill-Me Runde 5, ohne auf den Playtest warten zu müssen).",
      items: [
        "1.3 Kostenersparnis bei SpendsAll-Skills (G2-003, M)",
        "1.4 Wuchtschlag/Schwerer Schlag/Schildstoß: betäuben vs. wanken (G1-004)",
        "1.11 Portal nach unten im Kampf sperren? (S1-001 Rest)",
        "1.13 Gesperrte Items auch in Gesprächen sperren? (G4-007 Rest)",
        "1.14 XP für „Der Rest der Bande“ (klein vs. groß)",
        "1.16 Können-Baum 28 Einträge ok?",
        "1.17 Soll Glut auch Arkankunde trainieren?",
        "1.22–1.23 Namen auf Weltkarte & Standardsprache",
        "1.34 Eigener UI-Audio-Regler erst mit 9.3?"
      ],
      source: "offene-punkte.md · Abschnitt 1"
    },
    {
      id: "p-1-play", code: "1.5, 1.9, 1.12…", title: "Zahlen & Regeln nach Playtest bestätigen",
      phase: "0.4", track: "human", owner: "human", effort: "S", baseStatus: "open", needsOrder: false, deps: ["p-2-4"],
      summary: "Gesammelte Balance-, Preis- und Komfort-Entscheidungen („Vorschlag, schon so gebaut“), die erst nach echtem Spielen sinnvoll zu entscheiden sind.",
      items: [
        "1.5 Einstieg Endlosmodus (Level 6?)",
        "1.9 Viele Zahlen/Regeln beim Spielen bestätigen",
        "1.12 Krabben-Eingang am Wrack (15 m vs. 14 m)",
        "1.15 Übungspuppe ohne Aufladung ok?",
        "1.18–1.21 Baltasar, Feuerball, Dual-Wield-Affixe, Wegstoßen",
        "1.24–1.33 Kompass, Kurzhilfe, Preise, Karte, Schmuck, Umschmieden, Tasten, CR 15, Barbier",
        "1.35–1.41 Legendaries, Drops, Kochen, Elviras Ring, Freunde-Items, Musik, Stein-Farben"
      ],
      source: "offene-punkte.md · Abschnitt 1"
    },

    // --- PARALLELE KI-TRACKS (0.4 Technik, Audio, Netzwerk, QA, Doku) ---
    {
      id: "p-12-2", code: "12.2", title: "Common & Services von Features entkoppeln",
      phase: "0.4", track: "ai-arch", owner: "ai", effort: "M", baseStatus: "done", needsOrder: false, deps: ["done-031-w3"],
      summary: "Erledigt am 01.01.2027: Common/ und Services/ über Interfaces und Delegate von Features/ entkoppelt, ShareTeam verschoben und per C#-Architekturtest abgesichert.",
      items: ["AttackSignalKind / IFigureAction / IFigureCaster / IFigureHealth", "ShareTeam → Features/Combat/TeamUtils", "LanDiscovery.CleanName Delegate", "ArchitectureRulesTests.cs"],
      source: "offene-punkte.md · 12.2 (Q1-001)"
    },
    {
      id: "p-12-3", code: "12.3", title: "Alle 61 gegenseitigen Slice-Zyklen abbauen",
      phase: "0.4", track: "ai-arch", owner: "ai", effort: "M", baseStatus: "done", needsOrder: false, deps: ["done-031-w3"],
      summary: "Erledigt am 02.01.2027: Alle 61 gegenseitigen Abhängigkeiten zwischen Feature-Slices vollständig auf 0 abgebaut (Wellen 8a–8c).",
      items: ["Welle 8a: 37 → 18 (Stats-Basisschicht, AffixEffects, MapBroadcast)", "Welle 8b: 18 → 5 (Player-Leaf-Slices, World, Quests, Characters, Combat)", "Welle 8c: 5 → 0 (Common/Stats/Ui-Primitiven, ICombatSkill, ISkillCharacter, IEquipmentOwner, SkillTome, Player-Interfaces)", "SliceCycleTests.cs (MAX_MUTUAL_CYCLES = 0 + Richtungs-Guards)"],
      source: "offene-punkte.md · 12.3 (Q1-002)"
    },
    {
      id: "p-12-1", code: "12.1 (Rest)", title: "Weitere große Klassen teilen",
      phase: "0.4", track: "ai-arch", owner: "ai", effort: "M", baseStatus: "done", needsOrder: false, deps: ["done-031-w3"],
      summary: "Erledigt am 01.01.2027: WorldMap sowie alle 5 verbliebenen großen Klassen (CharacterModel, SaveManager, Controls, Player, InventoryComponent) in Hilfsklassen aufgeteilt.",
      items: ["CharacterModel → CharacterPoseBlender (360 Z.)", "SaveManager → CharacterSaveSerializer (381 Z.)", "Controls → ControlMap (428 Z.)", "Player → PlayerMovementGuard (509 Z.)", "InventoryComponent → InventoryRules (556 Z.)"],
      source: "offene-punkte.md · 12.1 (Q2-001)"
    },
    {
      id: "p-9-3", code: "9.3", title: "UI-Klänge, Regler & Stimmenlimit",
      phase: "0.4", track: "ai-sys", owner: "ai", effort: "M", baseStatus: "done", needsOrder: false, deps: ["done-04-audio"],
      summary: "Erledigt am 01.01.2027: 6 prozedurale UI-Sounds (Ui/Sounds/), eigener Audio-Bus Ui mit Regler im OptionsPanel und VoiceLimiter (24 Welt / 12 lokal / 8 UI).",
      items: ["tools/sounds/build_ui_sounds.py & 6 WAVs", "Ui-Audio-Bus & Regler in OptionsPanel", "VoiceLimiter<T> + VoiceLimiterTests.cs"],
      source: "offene-punkte.md · 9.3 (E4-002)"
    },
    {
      id: "p-13-9", code: "13.9 (Rest)", title: "Letzte White-Box-Zugriffe in map_window.gd",
      phase: "0.4", track: "ai-sys", owner: "ai", effort: "S", baseStatus: "done", needsOrder: false, deps: ["done-031-w3"],
      summary: "Erledigt am 01.01.2027: private Feldzugriffe durch ShownArea, Drawing.Parts und ExploredParts ersetzt.",
      items: ["DungeonRegion.ShownArea", "DungeonPicture.Parts", "DungeonMap.ExploredParts"],
      source: "offene-punkte.md · 13.9 (T2-004)"
    },
    {
      id: "p-13-10", code: "13.10", title: "Mehr Prüfungen für Daten & Koordinaten",
      phase: "0.4", track: "ai-sys", owner: "ai", effort: "S", baseStatus: "done", needsOrder: false, deps: ["done-031-w3"],
      summary: "Erledigt am 01.01.2027: DataConsistencyTests prüft .tres-Pfade (Case-sensitiv), 83 Item-IDs/Keys, Dungeon-Szenen & Weltkarten-Rects.",
      items: ["DataConsistencyTests.cs (4 Tests, 0 Fehler)", "Localization/*.csv & MapWindow.tscn abgeglichen"],
      source: "offene-punkte.md · 13.10"
    },
    {
      id: "p-3-29", code: "3.29", title: "Drei schwankende Tests stabilisieren",
      phase: "0.4", track: "ai-sys", owner: "ai", effort: "M", baseStatus: "done", needsOrder: false, deps: ["done-031-w3"],
      summary: "Erledigt am 01.01.2027: skills_mage (3 Stichproben gegen Crits), lan_characters & lan_inventory (deterministische Signale/waits).",
      items: ["lan_characters (83/83 stabil)", "lan_inventory (37/37 stabil)", "skills_mage (14/14 stabil)"],
      source: "offene-punkte.md · 3.29"
    },
    {
      id: "p-13-6", code: "13.6", title: "Tests für Steam-Verbindungen & Linux",
      phase: "0.4", track: "ai-sys", owner: "ai", effort: "L", baseStatus: "done", needsOrder: false, deps: ["done-031-w3"],
      summary: "Erledigt am 01.01.2027: SteamPeerCore & SteamLobbyCore hinter Transport-Interfaces mit xUnit-Tests sowie Linux-Runner tests/run-tests.sh.",
      items: ["SteamPeerCore & SteamLobbyCore", "SteamPeerCoreTests & SteamLobbyCoreTests", "Linux-Runner tests/run-tests.sh (--smoke / --filter)"],
      source: "offene-punkte.md · 13.6 (T1-002)"
    },
    {
      id: "p-10-3", code: "10.3", title: "Gast-Charaktere an SteamID / LAN-Code binden",
      phase: "0.4", track: "ai-sys", owner: "ai", effort: "M", baseStatus: "done", needsOrder: false, deps: ["done-03-coop"],
      summary: "Erledigt am 01.01.2027: SteamID serverseitig aus Handshake, exportierbarer LAN-Code & Einmal-Übertragungscode (XXXX-XXXX).",
      items: ["GuestIdentityRules.cs + 27 Tests", "Einmal-Übertragungscode LAN→Steam", "Warnung bei doppelter ID"],
      source: "offene-punkte.md · 10.3 (Q-019, Q2-017)"
    },
    {
      id: "p-10-4", code: "10.4", title: "Host-Plausibilitätsprüfung (Bewegung & LOS)",
      phase: "0.4", track: "ai-sys", owner: "ai", effort: "M", baseStatus: "done", needsOrder: false, deps: ["done-03-coop"],
      summary: "Erledigt am 01.01.2027: Karten-Check, Höhen-/Sprunggrenze (200 m) und 2-Strahl-Terrain-Sichtlinie bei Interaktionen.",
      items: ["GuestPlausibilityRules.cs + Tests", "IsPositionAllowedFor & 200 m Sprunggrenze", "2-Strahl-Sichtlinie bei Interaktionen"],
      source: "offene-punkte.md · 10.4 (Q-020)"
    },
    {
      id: "p-10-6", code: "10.6", title: "Drosselung im LAN",
      phase: "0.4", track: "ai-sys", owner: "ai", effort: "S", baseStatus: "done", needsOrder: false, deps: ["done-03-coop"],
      summary: "Erledigt am 01.01.2027: ENet BandwidthLimit/ThrottleConfigure und RpcRateLimiter (120 Anfragen / 1 s).",
      items: ["RpcRateLimiter.cs + 5 Tests", "ENet ThrottleConfigure(5000, 2, 2)"],
      source: "offene-punkte.md · 10.6"
    },
    {
      id: "p-11-1", code: "11.1", title: "Hot-Loop-Allokationen (7 Pfade)",
      phase: "0.4", track: "ai-sys", owner: "ai", effort: "M", baseStatus: "done", needsOrder: false, deps: ["p-2-8"],
      summary: "Erledigt am 02.01.2027 (Welle 7): 7 Hot-Loop-Pfade allokationsarm umgebaut, per HotLoopRulesTests abgesichert; OpenMenus/Sounds-Teardown-Guard ergänzt.",
      items: ["Erledigt: CharacterModel (15 gecachte Knochen & !IsVisibleInTree)", "Erledigt: BuffServer & WorldMap (wiederverwendbare Puffer)", "Erledigt: Hud, PotionSlotComponent, RangedEnemy & AttackSnapshot", "Erledigt: HotLoopRulesTests.cs (8 Tests)"],
      source: "offene-punkte.md · 11.1 (Q6-001)"
    },
    {
      id: "p-11-6", code: "11.6", title: "Host-Hänger beim Höhleneintritt (1–2 Frames)",
      phase: "0.4", track: "ai-sys", owner: "ai", effort: "S", baseStatus: "done", needsOrder: false, deps: ["done-031-w3"],
      summary: "Erledigt am 01.01.2027: Fackeln & Deko werden mit 2 ms/Bild verteilt eingesetzt, wenn ein Gast die Höhle öffnet.",
      items: ["DungeonBuilder.BuildWithDeferredTorches", "DungeonDecorator.PlanDecorations"],
      source: "offene-punkte.md · 11.6"
    },
    {
      id: "p-15-5", code: "15.5", title: "Doppelten Code in Werkzeugen aufräumen",
      phase: "0.4", track: "ai-10", owner: "ai", effort: "S", baseStatus: "done", needsOrder: false, deps: ["done-031-w3"],
      summary: "Erledigt am 01.01.2027: TestPaths & alle vier Find-Godot-Stellen (inkl. neighbours/run.ps1) in common.ps1 gebündelt; Desktop-HTML bleibt bewusst lokal für server.py.",
      items: ["TestPaths in 7 Testdateien gebündelt", "Find-Godot nur noch in tools/common.ps1", "Desktop-HTML lokal / PWA primär abgegrenzt"],
      source: "offene-punkte.md · 15.5 (Q3-002)"
    },
    {
      id: "p-15-7", code: "15.7", title: "Ideensammlung & Vergleich kürzen",
      phase: "0.4", track: "ai-10", owner: "ai", effort: "M", baseStatus: "done", needsOrder: false, deps: [],
      summary: "Erledigt am 01.01.2027: Vergleichsdokument als abgeschlossen markiert und konsolidierte Statustabelle in docs/ideensammlung.md ergänzt.",
      items: ["docs/vergleich-mahyza-quest.md Abschlussbanner", "docs/ideensammlung.md konsolidierte Statustabelle"],
      source: "offene-punkte.md · 15.7 (O1-002)"
    },

    // --- PATCH 0.5: SOLMARCA ABRUNDEN (Entschieden, wartet auf Auftrag) ---
    {
      id: "p-6-1", code: "6.1", title: "Quest-Reihenfolge & Umzug nach beiden Quests",
      phase: "0.5", track: "ai-05", owner: "ai", effort: "S", baseStatus: "done", needsOrder: true, deps: ["done-04-loot"],
      summary: "Erledigt am 01.01.2027: bandits setzt coast_cave voraus; Umzug von Gornova & Mahyza, Esperanzas Spende und Ramiros Dialog folgen derselben Bedingung.",
      items: ["coast_cave → bandits Reihenfolge", "Umzug erst nach beiden Quests", "Ramiros Wartedialog & Esperanzas Spende"],
      source: "offene-punkte.md · 6.1 (Q-065)"
    },
    {
      id: "p-16-1", code: "16.1", title: "Dungeon „Die Kornstollen“ (Trigales)",
      phase: "0.5", track: "ai-05", owner: "ai", effort: "L", baseStatus: "done", needsOrder: true, deps: ["done-031-w3", "p-6-1"],
      summary: "Erledigt am 01.01.2027: Multi-Dungeon-Architektur (DungeonCatalog), 3 feste Ebenen (Lv 6–8, ohne Endlosmodus) in den Westhügeln von Trigales mit 5 neuen Gegnern, Fallenmeister Don Zorro und Boss-Legendary.",
      items: ["Multi-Dungeon über DungeonCatalog (MapKind unverändert)", "5 neue Gegner inkl. Fallenmeister Don Zorro", "Boss-Legendary Handschuhe des Fallenmeisters (+2 Fallen)", "Eingang in Trigales & Jimenas Nachtlichter-Quest"],
      source: "offene-punkte.md · 16.1 (Q-056, Q2-021)"
    },
    {
      id: "p-4-4", code: "4.4", title: "Gegner-Zauber unterbrechen & Buffs bannen",
      phase: "0.5", track: "ai-05", owner: "ai", effort: "M", baseStatus: "done", needsOrder: true, deps: ["done-03-combat"],
      summary: "Erledigt am 01.01.2027: Gegner-Zauber unterbrechen & Buffs bannen, neuer Skill Läuterung sowie 2 Affixe (Interrupt/Dispel).",
      items: ["Unterbrechbare Gegner-Zauber & CastComponent.TryInterrupt", "BuffServer.RemoveBuffs & Dispel", "Skill Läuterung (Esperanza) & 2 Affixe"],
      source: "offene-punkte.md · 4.4 (G1-006, Q-017)"
    },
    {
      id: "p-16-3", code: "16.3", title: "Quest: Catalina & Marisols Orangenkisten",
      phase: "0.5", track: "ai-05", owner: "ai", effort: "S", baseStatus: "done", needsOrder: true, deps: ["done-04-loot"],
      summary: "Erledigt am 01.01.2027: Quest orange_crates im Umland mit Dialogen für Catalina & Marisol.",
      items: ["Dialoge, Quest-Ziel & Belohnung (165 XP)", "OrangeGrove QuestPlace im Umland"],
      source: "offene-punkte.md · 16.3 (Q-070)"
    },
    {
      id: "p-16-4", code: "16.4", title: "Spur am verfallenen Wachturm",
      phase: "0.5", track: "ai-05", owner: "ai", effort: "S", baseStatus: "done", needsOrder: true, deps: ["done-02-world"],
      summary: "Erledigt am 01.01.2027: Quest watchtower_clue am verfallenen Wachturm im Umland, integriert in Álvaros Dialog.",
      items: ["Watchtower QuestPlace & Truhen-Spur", "Verknüpft mit álvaro_dialog.tres (165 XP)"],
      source: "offene-punkte.md · 16.4 (Q-070)"
    },
    {
      id: "p-16-5", code: "16.5", title: "Diegos Taverne mit Essen & Gerüchten",
      phase: "0.5", track: "ai-05", owner: "ai", effort: "S", baseStatus: "done", needsOrder: true, deps: ["done-04-loot"],
      summary: "Erledigt am 01.01.2027: Drei weltbauende Gerüchte in Diegos Tavernen-Dialog ergänzt.",
      items: ["3 Gerüchte-Gespräche in diego_dialog.tres", "Tavernen-Essen war bereits angebunden"],
      source: "offene-punkte.md · 16.5 (Q-070)"
    },
    {
      id: "p-16-6", code: "16.6", title: "Pilars Chroniken der Welt",
      phase: "0.5", track: "ai-05", owner: "ai", effort: "S", baseStatus: "done", needsOrder: true, deps: ["done-02-story"],
      summary: "Erledigt am 01.01.2027: Neuer Dialog pilar_dialog.tres mit Handel und 4 Chroniken (Kernland, Frostmark, Chlanbärge, Zarindascht).",
      items: ["4 Chronik-Dialoge in Puerto Nuevo"],
      source: "offene-punkte.md · 16.6 (Q-070)"
    },
    {
      id: "p-16-7", code: "16.7", title: "Alte Schreine statt Buff-Statuen",
      phase: "0.5", track: "ai-05", owner: "ai", effort: "M", baseStatus: "done", needsOrder: true, deps: ["done-02-sys"],
      summary: "Erledigt am 01.01.2027: Alter Schrein mit 3 Optionen (Gold, Arkankunde-Probe, riskanter Pakt mit doppeltem Segen & Fluch) samt ShrineWindow & Tests.",
      items: ["ShrineRules & ShrineWindow", "shrine_pact_curse.tres (DE/EN)", "ShrineRulesTests"],
      source: "offene-punkte.md · 16.7 (Q-017, Q-069)"
    },
    {
      id: "p-16-8", code: "16.8", title: "Truhen füllen sich nach ~2 Std. wieder",
      phase: "0.5", track: "ai-05", owner: "ai", effort: "S", baseStatus: "done", needsOrder: true, deps: ["done-03-prog"],
      summary: "Erledigt am 01.01.2027: Host-Spielzeit (PlayTimeSeconds) und OpenedChestTimes füllen gespeicherte Truhen nach 2 Stunden wieder auf.",
      items: ["ChestRespawnRules (7200 s)", "Abwärtskompatibel mit alten Saves", "ChestRespawnRulesTests"],
      source: "offene-punkte.md · 16.8 (Q2-008, Q3-007)"
    },
    {
      id: "p-9-7", code: "9.7", title: "Vielfältigere Stadtbevölkerung & Grimbarts Bart",
      phase: "0.5", track: "ai-05", owner: "ai", effort: "S", baseStatus: "done", needsOrder: true, deps: ["done-04-audio"],
      summary: "Erledigt am 01.01.2027: eigenes boatswain.glb mit Vollbart; Rodrigo (Ork), Elvira (Elfe), Tomás (Zwerg) und Paco (Katze ohne Bart) inkl. Arbeitskleidung.",
      items: ["boatswain.glb mit Vollbart", "Arbeitskleidung für dwarf/elf/orc/cat", "Puerto Nuevo vielfältiger besetzt"],
      source: "offene-punkte.md · 9.7 (Q-063)"
    },

    // --- PATCH 1.0: PUERTA DEL REY & SPIELABEND ---
    {
      id: "p-6-3", code: "6.3", title: "Fraktionen erst bei Kontakt & „Solmarca“",
      phase: "1.0", track: "ai-10", owner: "ai", effort: "M", baseStatus: "done", needsOrder: true, deps: ["done-04-loot"],
      summary: "Erledigt am 01.01.2027: Fraktionen im Ruffenster erst ab != 0 (GetKnownFactions, NoFactions-Hinweis), Anzeige auf „Solmarca“ umgestellt (Enum unverändert), Deeds.RespectFortressOrcs & Ork-Optionen bei Rodrigo.",
      items: ["GetKnownFactions() & NoFactions-Label", "KEY_FACTION_PUERTO_NUEVO = Solmarca", "Deeds.RespectFortressOrcs() & Rodrigo"],
      source: "offene-punkte.md · 6.3 (G5-002, Q-068)"
    },
    {
      id: "p-6-5", code: "6.5 / 6.6", title: "Mehr Gespräche & Volksreaktionen",
      phase: "1.0", track: "ai-10", owner: "ai", effort: "M", baseStatus: "done", needsOrder: true, deps: ["done-02-story"],
      summary: "Erledigt am 01.01.2027: Alle 9 letzten Bewohner ohne Dialog ausgebaut (20 → 29 Dateien inkl. DE/EN) sowie RaceCondition (HidesAnswer) in 5 Dialogen (Ork, Elf, Zwerg, Beastfolk, Nicht-Mensch).",
      items: ["9 neue Dialoge (Tomás bis Fermín)", "RaceCondition.cs + RaceConditionTests.cs"],
      source: "offene-punkte.md · 6.5, 6.6 (G5-006, Q-067)"
    },
    {
      id: "p-9-11", code: "9.11", title: "Weltkarten-Maßstab & Ortslagen angleichen",
      phase: "1.0", track: "ai-10", owner: "ai", effort: "S", baseStatus: "done", needsOrder: true, deps: ["done-031-w3"],
      summary: "Erledigt am 01.01.2027: Weltkarte skaliert auf FIELD_KM = 15 (~480 km Breite); Puerta del Rey (X19) und Trigales (Z21) an der Kutschenroute in build_world_map.py, MapWindow.tscn & weltkarte.md angeglichen.",
      items: ["FIELD_KM = 15 (~480 km)", "Puerta del Rey X19 / Trigales Z21"],
      source: "offene-punkte.md · 9.11 (Q-064)"
    },
    {
      id: "p-16-9", code: "16.9", title: "Straße nach Puerta del Rey",
      phase: "1.0", track: "ai-10", owner: "ai", effort: "L", baseStatus: "done", needsOrder: true, deps: ["done-031-w3", "p-9-11"],
      summary: "Erledigt am 01.01.2027: RoadToCapital (Lv 9) mit nahtloser CapitalBorder bei CAPITAL_EAST = -128, Río-Claro-Zollbrücke, 3 Lagern inkl. Boss CustomsChief (Don Rodrigo de la Grano) & Legendary Waagschalen-Zepter.",
      items: ["RoadToCapital.tscn & Trigales-Ausgang", "CustomsChief & scepter_scales.tres"],
      source: "offene-punkte.md · 16.9 (Q-047)"
    },
    {
      id: "p-16-10", code: "16.10", title: "Hauptstadt Puerta del Rey",
      phase: "1.0", track: "ai-10", owner: "ai", effort: "L", baseStatus: "done", needsOrder: true, deps: ["p-16-9", "p-6-5"],
      summary: "Erledigt am 01.01.2027: PuertaDelRey (Lv 10) mit Königspalast, Gildenplatz, Flusskai/Kornspeicher, capital_stock.tres, 5 vertonten Bewohnern (inkl. Ork-Bürgermeister Grashak) & MapWindow-Region Capital.",
      items: ["PuertaDelRey.tscn & capital_stock.tres", "5 Bewohner, capital.webp & MapWindow"],
      source: "offene-punkte.md · 16.10 (Q-047)"
    },
    {
      id: "p-16-11", code: "16.11", title: "Solmarca-Finale (Schmuggel & Korn)",
      phase: "1.0", track: "ai-10", owner: "ai", effort: "L", baseStatus: "done", needsOrder: true, deps: ["p-16-10", "p-16-1", "p-16-3", "p-16-4"],
      summary: "Erledigt am 01.01.2027: Questkette rio_claro_road → solmarca_finale & grashak_tolls mit 3 zweiseitigen Entscheidungen bei Elena bis Rufstufe 5 (König Alonso, Kaiserreich, Handelsgilde).",
      items: ["3 Quests & 5 Hauptstadt-Dialoge", "3 Endings bis Rufstufe 5 (+3300 / -400)"],
      source: "offene-punkte.md · 16.11 (Q2-020)"
    },
    {
      id: "p-8-3", code: "8.3", title: "Englische Texte im Zusammenhang lesen",
      phase: "1.0", track: "human", owner: "human", effort: "M", baseStatus: "open", needsOrder: false, deps: ["p-16-11"],
      summary: "Alle englischen Übersetzungen (~170 neue Strings vom 31.12. + neue Akt-1-Texte) einmal vollständig auf Ton & Konsistenz prüfen.",
      items: ["Vollständiges Korrekturlesen EN"],
      source: "offene-punkte.md · 8.3 (Q-052 Rest)"
    },
    {
      id: "p-1-1", code: "1.1", title: "Datum für Spielabend festlegen",
      phase: "1.0", track: "human", owner: "human", effort: "S", baseStatus: "open", needsOrder: false, deps: ["p-2-3"],
      summary: "Festgelegt am 31.12.2026: Das Datum für den Spielabend wird erst gesetzt, wenn 0.4 abgeschlossen ist.",
      items: ["Termin am Umfang von 0.5 und 1.0 festmachen"],
      source: "offene-punkte.md · 1.1"
    },
    {
      id: "p-2-9", code: "2.9", title: "Spielabend mit Freunden (Version 1.0)",
      phase: "1.0", track: "human", owner: "human", effort: "M", baseStatus: "open", needsOrder: false, deps: ["p-1-1", "p-2-2", "p-10-3", "p-16-11"],
      summary: "Der große gemeinsame Abend mit Freunden — erst mit Version 1.0, nachdem Solmarca komplett und Steam Deck geprüft ist.",
      items: ["Vollständiges Akt-1-Erlebnis zu dritt/viert"],
      source: "offene-punkte.md · 2.9"
    },

    // --- VERÖFFENTLICHUNG / RELEASE ---
    {
      id: "p-9-8", code: "9.8", title: "Abstand zu WoW-Silhouetten prüfen",
      phase: "release", track: "release", owner: "human", effort: "S", baseStatus: "open", needsOrder: false, deps: ["done-031-w3"],
      summary: "Gornova, Mahyza und die sechs Tiervölker visuell auf klaren Abstand zu WoW-Vorbildern prüfen.",
      items: ["Figuren-Check vor Veröffentlichung"],
      source: "offene-punkte.md · 9.8 (Q-050)"
    },
    {
      id: "p-1-8", code: "1.8", title: "Godot Foundation: Startbild & Roboter-NPC",
      phase: "release", track: "release", owner: "human", effort: "S", baseStatus: "open", needsOrder: false, deps: [],
      summary: "Vor einer Veröffentlichung kurz abklären, ob das Mahyza-Godot-Startbild und der geplante Roboter-NPC so in Ordnung sind.",
      items: ["Rückfrage bei Godot Foundation"],
      source: "offene-punkte.md · 1.8"
    },
    {
      id: "p-14-6", code: "14.6", title: "Eigene Steam-App-ID & Steam-Bedingungen",
      phase: "release", track: "release", owner: "human", effort: "M", baseStatus: "open", needsOrder: false, deps: [],
      summary: "Test-ID 480 (Spacewar) vor Store-Release durch eine eigene Steam-App-ID ersetzen und Verteilbedingungen prüfen.",
      items: ["steam_appid.txt tauschen", "SDK-Bedingungen prüfen"],
      source: "offene-punkte.md · 14.6 (Q-057)"
    },
    {
      id: "p-14-8", code: "14.8", title: ".NET Library License & Valve SDK-Version prüfen",
      phase: "release", track: "release", owner: "human", effort: "S", baseStatus: "open", needsOrder: false, deps: [],
      summary: "Prüfen, ob Bedingungen der .NET Library License (Windows) erfüllt sind und aus welcher SDK-Version die Steam-Dateien stammen.",
      items: ["coreclr.dll / DiaSymReader Bedingungen prüfen", "Valve-SDK-Version dokumentieren"],
      source: "offene-punkte.md · 14.8"
    },
    {
      id: "p-release", code: "EA", title: "Veröffentlichung / Early Access",
      phase: "release", track: "release", owner: "human", effort: "–", baseStatus: "open", needsOrder: false, deps: ["p-2-9", "p-8-3", "p-9-8", "p-1-8", "p-14-6", "p-14-8"],
      summary: "Öffentlicher Release von „A Tale From Fallwest“ nach abgeschlossenem Spielabend, EN-Lektorat und geklärten Lizenzen.",
      items: ["Alle Gate-Prüfungen abgeschlossen"],
      source: "umsetzungsplan.md"
    },

    // --- SPÄTER & AUF EIS ---
    {
      id: "later-combat", code: "4.5 / 4.6", title: "Element-Affixe & Waffenwechsel-Komfort",
      phase: "later", track: "release", owner: "ai", effort: "–", baseStatus: "later", needsOrder: false, deps: ["p-release"],
      summary: "Affixe für Eis, Gift, Blitz und Dunkelheit (sobald Inhalte da sind) sowie Skill-Wiederholung nach Waffenwechsel.",
      items: ["4.5 Eis/Gift/Blitz/Dunkelheit-Affixe", "4.6 Gehaltene Taste nach Waffenwechsel"],
      source: "offene-punkte.md · Abschnitt 4"
    },
    {
      id: "later-prog", code: "5.12–5.14", title: "Skillcheck-Boni, höhere Rüstungen, Trankplätze",
      phase: "later", track: "release", owner: "ai", effort: "–", baseStatus: "later", needsOrder: false, deps: ["p-release"],
      summary: "Verschlossene Türen, Ausrüstungs-Boni auf Skillchecks, Bronze-/Eisen-/Stahl-Stufen, weitere 2H-Waffen und Trankplätze 3–4.",
      items: ["5.12 Skillcheck-Boni & Türen", "5.13 Höhere Rüstungsstufen & 2H-Waffen", "5.14 Dritter & vierter Trankplatz"],
      source: "offene-punkte.md · Abschnitt 5"
    },
    {
      id: "later-quests", code: "6.7", title: "Quests zur Wiedergutmachung",
      phase: "later", track: "release", owner: "ai", effort: "–", baseStatus: "later", needsOrder: false, deps: ["p-release"],
      summary: "Eigene Quests, um schlechten Ruf wieder auszubügeln.",
      items: ["Wiedergutmachungs-Quests"],
      source: "offene-punkte.md · 6.7"
    },
    {
      id: "later-visuals", code: "9.9 / 9.10", title: "Figuren-Politur & bewegliche Ohren",
      phase: "later", track: "release", owner: "ai", effort: "–", baseStatus: "later", needsOrder: false, deps: ["p-release"],
      summary: "Kleinere Schönheitsfehler (Bärte auf Schnauzen, Quaste, Muschelkette, Handschuh, Schürze, Schnurrbart) & bewegliche Ohren.",
      items: ["9.9 Sechs Detail-Schönheitsfehler", "9.10 Bewegliche Ohren für Tiervölker"],
      source: "offene-punkte.md · 9.9, 9.10"
    },
    {
      id: "later-net", code: "10.10", title: "Dungeon-Save & LAN-Passwort",
      phase: "later", track: "release", owner: "ai", effort: "–", baseStatus: "later", needsOrder: false, deps: ["p-release"],
      summary: "Laufender Dungeon wird aktuell nicht gespeichert, LAN-Spiele haben kein Passwort (bekannt, kein Beschluss).",
      items: ["Dungeon-Zustand speichern?", "LAN-Passwort?"],
      source: "offene-punkte.md · 10.10"
    },
    {
      id: "later-ideas", code: "17.1–17.10", title: "Später & Auf Eis (Emotes, Frostmark, Housing…)",
      phase: "later", track: "release", owner: "ai", effort: "–", baseStatus: "later", needsOrder: false, deps: ["p-release"],
      summary: "Vorgemerkte Inhalte und Ideen nach Akt 1.",
      items: [
        "17.1 Emotes, Bestiarium, Fotomodus (Q-058)",
        "17.2 Region Frostmark & 6 Heimatregionen (Q-066)",
        "17.3 Vibration & Zielhilfe Controller (siehe 1.6)",
        "17.4 Godot-Roboter-NPC (siehe 1.8)",
        "17.5 Boss „Seelentauscher“",
        "17.6 Kazuma an anderem Ort",
        "17.7 Völker lernen manches Können schneller",
        "17.8 Feuer-Boss für Sonnenfeuer-Klinge",
        "17.9 Weitere begehbare Häuser",
        "17.10 Begleiter, Reittiere, eigenes Haus (auf Eis)"
      ],
      source: "offene-punkte.md · Abschnitt 17"
    }
  ]
};
