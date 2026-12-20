/* Abe Galinsky - Portfolio Concepts Interactive App (Alpine.js)
 * Features:
 * - Carbon high-contrast dark default + 5 additional Dark/Light themes
 * - Workbench vs Terminal-Hero layout toggle (?layout=workbench|console)
 * - Real interactive terminal (history, Tab autocomplete, working chrome, 14+ commands)
 * - Ctrl+K Command Palette
 * - Hosted Print-to-PDF Resume with skill-chip role filtering
 * - AI Model Bench scoreboard with 7-axis SVG radar charts & compare overlay
 * - Live Gadgets: Procedural Geometric Array Toy, Dice & Probability Sandbox, Theme Lab
 * - Keyboard-navigable Maker Lab Lightbox
 */

function portfolioApp() {
  var THEME_KEY = "abe_concept_theme_v1";
  var LAYOUT_KEY = "abe_concept_layout_v2";

  var themes = [
    { id: "carbon", label: "Carbon (Default)", group: "dark", swatch: "#34d399" },
    { id: "foundry", label: "Foundry Amber", group: "dark", swatch: "#f09a3e" },
    { id: "phosphor", label: "Phosphor CRT", group: "dark", swatch: "#7ce374" },
    { id: "synth", label: "Synth Slate", group: "dark", swatch: "#c084fc" },
    { id: "paper", label: "Drafting Paper", group: "light", swatch: "#1d5bbf" },
    { id: "fog", label: "Soft Fog", group: "light", swatch: "#0f766e" }
  ];

  function initialParam(name, key, allowed, fallback) {
    var q = new URLSearchParams(window.location.search).get(name);
    if (q && allowed.indexOf(q) >= 0) {
      try { localStorage.setItem(key, q); } catch (e) {}
      return q;
    }
    try {
      var saved = localStorage.getItem(key);
      if (saved && allowed.indexOf(saved) >= 0) return saved;
    } catch (e) {}
    return fallback;
  }

  var themeIds = themes.map(function (t) { return t.id; });
  var initTheme = initialParam("theme", THEME_KEY, themeIds, "carbon");
  var initLayout = initialParam("layout", LAYOUT_KEY, ["workbench", "console"], "console");

  return {
    data: null,
    section: "overview",
    layout: initLayout,
    theme: initTheme,
    themes: themes,
    themeMenuOpen: false,
    navOpen: false,
    showGrid: true,
    compact: false,
    toastMsg: "",
    toastTimer: null,

    // Resume skill highlight filter
    activeSkill: "",

    // Terminal state
    dockOpen: false,
    termMinimized: false,
    termExpanded: false,
    termInput: "",
    termHistory: [],
    termHistIdx: -1,
    termLines: [
      { cls: "dim", text: "abe@workbench shell v2.0 - type 'help' or click a command below." },
      { cls: "ok", text: "status: shipping systems, ISO 9001 QMS, Godot tools & multi-agent workflows" }
    ],

    // Command palette
    paletteOpen: false,
    paletteQuery: "",
    paletteIdx: 0,

    // Sigil Array Toy
    sigilSeed: "409",
    sigilSym: 6,
    sigilMode: "accent",
    sigilRing: true,
    sigilLattice: true,
    sigilNodes: true,

    // Dice & Probability Sandbox (Gadget 02)
    diceCount: 2,
    diceSides: 6,
    diceMod: 0,
    diceMode: "normal",
    lastRoll: { total: 7, rolls: [3, 4], dropped: null, label: "2d6" },
    rollLog: [],

    // Maker Lab & Lightbox
    labTab: "art",
    lbOpen: false,
    lbItems: [],
    lbIndex: 0,

    // AI Model Bench
    modelBench: null,
    modelBenchError: "",
    mbProvider: "All",
    mbStatus: "All",
    mbSort: "LVL",
    mbModalOpen: false,
    mbSelectedId: "",
    mbCompareId: "",

    init() {
      this.applyTheme(this.theme);
      this.applyBodyFlags();
      fetch("./data/portfolio.json")
        .then((r) => r.json())
        .then((d) => {
          this.data = d;
        });

      fetch("./data/model-bench.json?v=5")
        .then((r) => {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        })
        .then((d) => {
          this.modelBench = d;
          this.modelBenchError = "";
        })
        .catch(() => {
          this.modelBenchError = "Unable to load model bench data from ./data/model-bench.json.";
        });

      var validSections = ["overview", "resume", "gadgets", "models", "lab", "contact"];
      var hash = (window.location.hash || "").replace("#", "");
      if (validSections.indexOf(hash) >= 0) {
        this.section = hash;
      }

      window.addEventListener("hashchange", () => {
        var nextHash = (window.location.hash || "").replace("#", "");
        if (validSections.indexOf(nextHash) >= 0) {
          this.section = nextHash;
        }
      });

      window.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          this.openPalette();
          return;
        }
        if (e.key === "`" && !this.isTypingField(e.target)) {
          e.preventDefault();
          this.dockOpen = !this.dockOpen;
          if (this.dockOpen) this.$nextTick(() => this.focusTerminal());
          return;
        }
        if (e.key === "Escape") {
          if (this.paletteOpen) { this.paletteOpen = false; return; }
          if (this.mbModalOpen) { this.mbCloseModel(); return; }
          if (this.lbOpen) { this.lbOpen = false; return; }
          if (this.themeMenuOpen) { this.themeMenuOpen = false; return; }
          if (this.dockOpen) { this.dockOpen = false; return; }
        }
        if (this.lbOpen) {
          if (e.key === "ArrowRight") this.lbNext();
          if (e.key === "ArrowLeft") this.lbPrev();
        }
      });
    },

    isTypingField(el) {
      if (!el) return false;
      var tag = (el.tagName || "").toLowerCase();
      return tag === "input" || tag === "textarea" || tag === "select";
    },

    notify(msg) {
      this.toastMsg = msg;
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => { this.toastMsg = ""; }, 2400);
    },

    get currentTheme() {
      return this.themes.find((t) => t.id === this.theme) || this.themes[0];
    },
    get darkThemes() { return this.themes.filter((t) => t.group === "dark"); },
    get lightThemes() { return this.themes.filter((t) => t.group === "light"); },

    applyTheme(id) {
      this.theme = id;
      document.documentElement.setAttribute("data-theme", id);
      var meta = this.currentTheme;
      document.documentElement.style.colorScheme = meta.group;
      try { localStorage.setItem(THEME_KEY, id); } catch (e) {}
    },

    setTheme(id) {
      this.applyTheme(id);
      this.themeMenuOpen = false;
      this.notify("Theme: " + this.currentTheme.label);
    },

    setLayout(mode) {
      this.layout = mode;
      try { localStorage.setItem(LAYOUT_KEY, mode); } catch (e) {}
      this.notify(mode === "console" ? "Layout: Terminal Hero" : "Layout: Workbench Overview");
    },

    applyBodyFlags() {
      document.body.classList.toggle("show-grid", this.showGrid);
      document.body.classList.toggle("compact", this.compact);
    },

    toggleGrid() {
      this.showGrid = !this.showGrid;
      this.applyBodyFlags();
    },

    toggleCompact() {
      this.compact = !this.compact;
      this.applyBodyFlags();
    },

    go(sec) {
      this.section = sec;
      this.navOpen = false;
      window.history.replaceState(null, "", "#" + sec);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    // Resume helpers
    toggleSkill(s) {
      this.activeSkill = this.activeSkill === s ? "" : s;
    },
    roleMatches(role) {
      if (!this.activeSkill) return false;
      return (role.tags || []).indexOf(this.activeSkill) >= 0;
    },
    printResume() {
      this.section = "resume";
      this.$nextTick(() => {
        setTimeout(() => window.print(), 120);
      });
    },
    copyPlainResume() {
      if (!this.data) return;
      var out = [
        this.data.profile.name + " - " + this.data.profile.location,
        this.data.profile.headline,
        "Email: abrahamgalinsky@gmail.com | GitHub: github.com/Abrinsky | LinkedIn: linkedin.com/in/amg001",
        "",
        "SUMMARY",
        this.data.profile.summary,
        "",
        "EXPERIENCE"
      ];
      this.data.roles.forEach((r) => {
        out.push(r.title + " | " + r.org + " (" + r.dates + ")");
        r.bullets.forEach((b) => out.push("  - " + b));
        out.push("");
      });
      out.push("SKILLS: " + this.data.skills.join(", "));
      var text = out.join("\n");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => this.notify("Plain-text resume copied"));
      }
    },

    // Sigil Array Toy
    get sigilSvg() {
      if (!window.SigilToy) return "";
      return window.SigilToy.generate({
        seed: this.sigilSeed,
        symmetry: this.sigilSym,
        mode: this.sigilMode,
        ringBand: this.sigilRing,
        innerLattice: this.sigilLattice,
        nodes: this.sigilNodes
      });
    },
    get sigilMiniSvg() {
      return this.sigilSvg.replace('width="220" height="220"', 'width="124" height="124"');
    },
    randomSigil() {
      this.sigilSeed = String(Math.floor(100 + Math.random() * 9899));
      var syms = [3, 4, 5, 6, 8];
      this.sigilSym = syms[Math.floor(Math.random() * syms.length)];
    },
    downloadSigil() {
      var svg = this.sigilSvg.replace(/var\(--accent,[^)]+\)/g, this.currentTheme.swatch).replace(/var\(--accent-2,[^)]+\)/g, "#60a5fa");
      var blob = new Blob([svg], { type: "image/svg+xml" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "array-seed-" + this.sigilSeed + ".svg";
      a.click();
      this.notify("Downloaded array-seed-" + this.sigilSeed + ".svg");
    },

    // Tabletop Dice & Probability Sandbox
    get diceStats() {
      var n = Math.max(1, Math.min(10, parseInt(this.diceCount, 10) || 1));
      var s = Math.max(2, Math.min(100, parseInt(this.diceSides, 10) || 6));
      var mod = parseInt(this.diceMod, 10) || 0;
      var minV = n + mod;
      var maxV = n * s + mod;
      var avgV = n * ((s + 1) / 2) + mod;
      // Exact distribution for up to 4 dice (sampled for larger pools)
      var counts = {};
      if (n <= 4 && s <= 20) {
        var dist = { 0: 1 };
        for (var d = 0; d < n; d++) {
          var next = {};
          Object.keys(dist).forEach((k) => {
            var kv = parseInt(k, 10);
            for (var f = 1; f <= s; f++) {
              next[kv + f] = (next[kv + f] || 0) + dist[k];
            }
          });
          dist = next;
        }
        var totalComb = Math.pow(s, n);
        Object.keys(dist).forEach((k) => {
          counts[parseInt(k, 10) + mod] = dist[k] / totalComb;
        });
      } else {
        var buckets = 12;
        var span = Math.max(1, maxV - minV);
        for (var b = 0; b <= buckets; b++) {
          var x = minV + (span * b) / buckets;
          var z = (x - avgV) / Math.max(1, Math.sqrt(n * ((s * s - 1) / 12)));
          counts[Math.round(x)] = Math.exp(-0.5 * z * z);
        }
      }
      var keys = Object.keys(counts).map((k) => parseInt(k, 10)).sort((a, b) => a - b);
      var peak = Math.max.apply(null, keys.map((k) => counts[k])) || 1;
      var bars = keys.map((k) => ({
        val: k,
        pct: Math.round((counts[k] / peak) * 100),
        isHit: this.lastRoll && this.lastRoll.total === k
      }));
      return {
        min: minV,
        max: maxV,
        avg: avgV.toFixed(1),
        bars: bars.slice(0, 28)
      };
    },
    rollDiceGadget() {
      var n = Math.max(1, Math.min(10, parseInt(this.diceCount, 10) || 1));
      var s = Math.max(2, Math.min(100, parseInt(this.diceSides, 10) || 6));
      var mod = parseInt(this.diceMod, 10) || 0;
      var rolls = [];
      var dropped = null;
      var sum = 0;
      if (n === 1 && (this.diceMode === "adv" || this.diceMode === "dis")) {
        var r1 = 1 + Math.floor(Math.random() * s);
        var r2 = 1 + Math.floor(Math.random() * s);
        var kept = this.diceMode === "adv" ? Math.max(r1, r2) : Math.min(r1, r2);
        dropped = this.diceMode === "adv" ? Math.min(r1, r2) : Math.max(r1, r2);
        rolls = [kept];
        sum = kept;
      } else {
        for (var i = 0; i < n; i++) {
          var v = 1 + Math.floor(Math.random() * s);
          rolls.push(v);
          sum += v;
        }
      }
      var total = sum + mod;
      var label = n + "d" + s + (mod > 0 ? "+" + mod : mod < 0 ? String(mod) : "") + (n === 1 && this.diceMode !== "normal" ? " (" + this.diceMode + ")" : "");
      this.lastRoll = { total: total, rolls: rolls, dropped: dropped, label: label };
      this.rollLog.unshift(label + " -> " + total + " [" + rolls.join(", ") + (dropped !== null ? ", drop " + dropped : "") + "]");
      if (this.rollLog.length > 5) this.rollLog.pop();
    },

    // Command Palette
    get paletteCommands() {
      var base = [
        { label: "Go to Overview", hint: "Section", run: () => this.go("overview") },
        { label: "Open Hosted Resume", hint: "Section", run: () => this.go("resume") },
        { label: "Print / Save Resume as PDF", hint: "Action", run: () => this.printResume() },
        { label: "Open Interactive Gadgets (Sigil Array + Dice Probability)", hint: "Section", run: () => this.go("gadgets") },
        { label: "Open AI Model Bench (Scoreboard & Radar Charts)", hint: "Section", run: () => this.go("models") },
        { label: "Open Maker Lab (3D Art, Print, Game Dev)", hint: "Section", run: () => this.go("lab") },
        { label: "Open Contact Links", hint: "Section", run: () => this.go("contact") },
        { label: "Toggle Slide-Up Dev Console (~)", hint: "Terminal", run: () => { this.dockOpen = !this.dockOpen; } },
        { label: "Switch Layout: Workbench Overview", hint: "Layout", run: () => this.setLayout("workbench") },
        { label: "Switch Layout: Terminal Hero", hint: "Layout", run: () => this.setLayout("console") },
        { label: "Toggle Dot Grid Background", hint: "Display", run: () => this.toggleGrid() },
        { label: "Randomize Sigil Array Toy Seed", hint: "Gadget", run: () => { this.randomSigil(); this.go("gadgets"); } }
      ];
      this.themes.forEach((t) => {
        base.push({ label: "Theme: " + t.label, hint: t.group, run: () => this.setTheme(t.id) });
      });
      var q = this.paletteQuery.trim().toLowerCase();
      if (!q) return base;
      return base.filter((c) => (c.label + " " + c.hint).toLowerCase().indexOf(q) >= 0);
    },
    openPalette() {
      this.paletteOpen = true;
      this.paletteQuery = "";
      this.paletteIdx = 0;
      this.$nextTick(() => {
        var el = document.getElementById("palette-input");
        if (el) el.focus();
      });
    },
    runPaletteItem(item) {
      this.paletteOpen = false;
      item.run();
    },

    // Interactive Terminal Engine
    focusTerminal() {
      var el = document.querySelector(".term-input:not([disabled])");
      if (el) el.focus();
    },
    pushTerm(text, cls) {
      this.termLines.push({ text: text, cls: cls || "" });
      if (this.termLines.length > 90) this.termLines.shift();
      this.$nextTick(() => {
        document.querySelectorAll(".term-log").forEach((box) => {
          box.scrollTop = box.scrollHeight;
        });
      });
    },
    runCmd(raw) {
      var input = (raw !== undefined ? raw : this.termInput).trim();
      this.termInput = "";
      if (!input) return;
      this.termHistory.unshift(input);
      this.termHistIdx = -1;
      this.pushTerm("abe:~$ " + input, "cmd");

      var parts = input.split(/\s+/);
      var cmd = parts[0].toLowerCase();
      var arg = parts.slice(1).join(" ").trim();

      if (cmd === "help" || cmd === "?") {
        this.pushTerm("Commands:", "ok");
        this.pushTerm("  whoami          short profile & current focus", "dim");
        this.pushTerm("  resume [--print] open hosted resume (or launch print PDF)", "dim");
        this.pushTerm("  work            list core roles & active projects", "dim");
        this.pushTerm("  skills          print technical skill stack", "dim");
        this.pushTerm("  theme <name>    carbon | foundry | phosphor | synth | paper | fog", "dim");
        this.pushTerm("  layout <mode>   workbench | console", "dim");
        this.pushTerm("  sigil [seed]    generate geometric array & open Gadgets", "dim");
        this.pushTerm("  models | bench  open AI Model Bench scoreboard & stats", "dim");
        this.pushTerm("  lab             open Blender, 3D Print & Game Dev gallery", "dim");
        this.pushTerm("  neofetch        system & stack specs", "dim");
        this.pushTerm("  roll [NdM]      roll tabletop dice (e.g., roll 2d20)", "dim");
        this.pushTerm("  clear           clear terminal log", "dim");
        return;
      }
      if (cmd === "clear") {
        this.termLines = [];
        return;
      }
      if (cmd === "whoami") {
        this.pushTerm("Abe Galinsky (Abrinsky) - Sioux City, IA", "ok");
        this.pushTerm("Systems & Compliance Manager @ Sioux City Foundry Co.");
        this.pushTerm("Lead Engineer (Equity) @ Kanga Booking");
        this.pushTerm("Full-stack builder (C#, Go, Godot, AI orchestration) + 3D/print maker.");
        return;
      }
      if (cmd === "resume") {
        this.pushTerm("Opening Hosted Resume view...", "ok");
        if (arg.indexOf("--print") >= 0) {
          this.printResume();
        } else {
          this.go("resume");
        }
        return;
      }
      if (cmd === "work" || cmd === "projects") {
        this.pushTerm("[1] Sioux City Foundry Co. - Systems & Compliance Manager (ISO 9001 QMS + internal tools)");
        this.pushTerm("[2] Kanga Booking - Lead Engineer (multi-repo delivery & stabilization)");
        this.pushTerm("[3] ProCam Services LLC - Full-Stack Dev (Go, C#, React TS, Flutter, kiosks)");
        this.pushTerm("[4] Lab - Sigil Forge procedural arrays, Godot/Blender/3D print, web concepts");
        return;
      }
      if (cmd === "skills") {
        if (this.data) this.pushTerm(this.data.skills.join(" | "), "ok");
        return;
      }
      if (cmd === "theme") {
        var t = arg.toLowerCase();
        if (themeIds.indexOf(t) >= 0) {
          this.setTheme(t);
          this.pushTerm("Theme switched to '" + t + "'.", "ok");
        } else {
          this.pushTerm("Available themes: " + themeIds.join(", "), "warn");
        }
        return;
      }
      if (cmd === "layout") {
        if (arg === "workbench" || arg === "console") {
          this.setLayout(arg);
          this.pushTerm("Layout switched to '" + arg + "'.", "ok");
        } else {
          this.pushTerm("Usage: layout workbench | layout console", "warn");
        }
        return;
      }
      if (cmd === "sigil") {
        if (arg) this.sigilSeed = arg;
        else this.randomSigil();
        this.go("gadgets");
        this.pushTerm("Generated geometric array for seed '" + this.sigilSeed + "' (symmetry " + this.sigilSym + ").", "ok");
        return;
      }
      if (cmd === "models" || cmd === "bench") {
        this.go("models");
        this.pushTerm("Opening AI Model Bench scoreboard...", "ok");
        if (this.modelBench && Array.isArray(this.modelBench.models) && window.ModelBench) {
          var ranked = this.modelBench.models.slice().sort((a, b) => {
            var la = window.ModelBench.computeLevel(a, this.mbStats);
            var lb = window.ModelBench.computeLevel(b, this.mbStats);
            if (la === null && lb === null) return (b.n || 0) - (a.n || 0);
            if (la === null) return 1;
            if (lb === null) return -1;
            return lb - la;
          });
          this.pushTerm("Updated: " + this.mbUpdatedLabel + " | " + ranked.length + " models tracked", "dim");
          ranked.slice(0, 4).forEach((m) => {
            this.pushTerm("  " + this.mbLevelText(m) + " | " + (m.displayName || m.name) + " (" + m.role + ", n=" + m.n + ")", "dim");
          });
        }
        return;
      }
      if (cmd === "lab") {
        this.go("lab");
        this.pushTerm("Opening Maker Lab (Blender, 3D Print, Game Dev)...", "ok");
        return;
      }
      if (cmd === "contact") {
        this.go("contact");
        this.pushTerm("Email: abrahamgalinsky@gmail.com | GitHub: github.com/Abrinsky", "ok");
        return;
      }
      if (cmd === "neofetch") {
        this.pushTerm("  ___  ___  ___    abe@workbench", "ok");
        this.pushTerm(" / _ \\| _ )| __|   OS: Windows + Linux / Docker", "dim");
        this.pushTerm("| (_) | _ \\| _|    Stack: C#, Go, GDScript, JS, SQL", "dim");
        this.pushTerm(" \\___/|___/|___|   Theme: " + this.currentTheme.label + " | Layout: " + this.layout, "dim");
        this.pushTerm("                   Focus: Ops Systems + AI Orchestration", "dim");
        return;
      }
      if (cmd === "roll") {
        var m = (arg || "1d20").match(/^(\d+)d(\d+)$/i);
        var count = m ? Math.min(20, Math.max(1, parseInt(m[1], 10))) : 1;
        var sides = m ? Math.min(1000, Math.max(2, parseInt(m[2], 10))) : 20;
        var rolls = [];
        var sum = 0;
        for (var i = 0; i < count; i++) {
          var v = 1 + Math.floor(Math.random() * sides);
          rolls.push(v);
          sum += v;
        }
        this.pushTerm("Rolled " + count + "d" + sides + ": [" + rolls.join(", ") + "] = " + sum + (count === 1 && sides === 20 && sum === 20 ? " (NAT 20!)" : ""), "ok");
        return;
      }
      this.pushTerm("Unknown command: '" + cmd + "'. Type 'help' to see available commands.", "warn");
    },

    histUp() {
      if (this.termHistory.length === 0) return;
      this.termHistIdx = Math.min(this.termHistory.length - 1, this.termHistIdx + 1);
      this.termInput = this.termHistory[this.termHistIdx];
    },
    histDown() {
      if (this.termHistIdx <= 0) {
        this.termHistIdx = -1;
        this.termInput = "";
        return;
      }
      this.termHistIdx -= 1;
      this.termInput = this.termHistory[this.termHistIdx];
    },
    tabComplete() {
      var cmds = ["help", "whoami", "resume", "work", "skills", "theme", "layout", "sigil", "models", "bench", "lab", "contact", "neofetch", "roll", "clear"];
      var v = this.termInput.trim().toLowerCase();
      if (!v) return;
      var hit = cmds.find((c) => c.indexOf(v) === 0);
      if (hit) this.termInput = hit;
    },

    // AI Model Bench helpers
    get mbStats() {
      if (this.modelBench && Array.isArray(this.modelBench.stats) && this.modelBench.stats.length) {
        return this.modelBench.stats;
      }
      return window.ModelBench ? window.ModelBench.DEFAULT_STATS : [];
    },
    get mbProviders() {
      var out = ["All"];
      var list = (this.modelBench && this.modelBench.models) || [];
      list.forEach((m) => {
        if (m.provider && out.indexOf(m.provider) < 0) out.push(m.provider);
      });
      return out;
    },
    get mbStatuses() {
      var preferred = ["Incumbent", "Specialist", "Challenger"];
      var out = ["All"];
      var list = (this.modelBench && this.modelBench.models) || [];
      preferred.forEach((st) => {
        if (list.some((m) => m.status === st)) out.push(st);
      });
      list.forEach((m) => {
        if (m.status && out.indexOf(m.status) < 0) out.push(m.status);
      });
      return out;
    },
    get mbUpdatedLabel() {
      if (!this.modelBench || !this.modelBench.updatedAt || !window.ModelBench) return "";
      return window.ModelBench.formatDate(this.modelBench.updatedAt);
    },
    get mbSummary() {
      var list = (this.modelBench && this.modelBench.models) || [];
      var proven = 0;
      var forming = 0;
      var tentative = 0;
      list.forEach((m) => {
        var c = this.mbConfidence(m);
        if (c === "Proven") proven += 1;
        else if (c === "Forming") forming += 1;
        else tentative += 1;
      });
      var scaleMax = window.ModelBench ? window.ModelBench.computeScaleMax(list, this.mbStats) : 10;
      return {
        total: list.length,
        proven: proven,
        forming: forming,
        tentative: tentative,
        scaleMax: scaleMax,
        hasUncapped: scaleMax > 10
      };
    },
    get mbFilteredModels() {
      var list = ((this.modelBench && this.modelBench.models) || []).filter((m) => {
        if (this.mbProvider !== "All" && m.provider !== this.mbProvider) return false;
        if (this.mbStatus !== "All" && m.status !== this.mbStatus) return false;
        return true;
      });
      var sortKey = this.mbSort;
      var defs = this.mbStats;
      return list.slice().sort((a, b) => {
        var va = null;
        var vb = null;
        if (sortKey === "LVL") {
          va = window.ModelBench ? window.ModelBench.computeLevel(a, defs) : null;
          vb = window.ModelBench ? window.ModelBench.computeLevel(b, defs) : null;
          if (va === vb) {
            var na = a.n || 0;
            var nb = b.n || 0;
            if (na !== nb) return nb - na;
            var ra = window.ModelBench ? (window.ModelBench.computeRawLevel(a, defs) || 0) : 0;
            var rb = window.ModelBench ? (window.ModelBench.computeRawLevel(b, defs) || 0) : 0;
            return rb - ra;
          }
        } else if (sortKey === "n") {
          va = typeof a.n === "number" ? a.n : null;
          vb = typeof b.n === "number" ? b.n : null;
        } else {
          va = a.stats && typeof a.stats[sortKey] === "number" ? a.stats[sortKey] : null;
          vb = b.stats && typeof b.stats[sortKey] === "number" ? b.stats[sortKey] : null;
        }
        if (va === null && vb === null) return String(a.displayName || a.name).localeCompare(String(b.displayName || b.name));
        if (va === null) return 1;
        if (vb === null) return -1;
        if (vb !== va) return vb - va;
        return (b.n || 0) - (a.n || 0);
      });
    },
    get mbSelected() {
      var list = (this.modelBench && this.modelBench.models) || [];
      return list.find((m) => m.id === this.mbSelectedId) || null;
    },
    get mbCompare() {
      if (!this.mbCompareId || this.mbCompareId === this.mbSelectedId) return null;
      var list = (this.modelBench && this.modelBench.models) || [];
      return list.find((m) => m.id === this.mbCompareId) || null;
    },
    get mbCompareOptions() {
      var list = (this.modelBench && this.modelBench.models) || [];
      return list.filter((m) => m.id !== this.mbSelectedId);
    },
    get mbModalScaleMax() {
      var active = [];
      if (this.mbSelected) active.push(this.mbSelected);
      if (this.mbCompare) active.push(this.mbCompare);
      return window.ModelBench ? window.ModelBench.computeScaleMax(active, this.mbStats) : 10;
    },
    get mbRadarSvg() {
      if (!this.mbSelected || !window.ModelBench) return "";
      return window.ModelBench.renderRadarSvg(this.mbSelected, this.mbCompare, this.mbStats);
    },
    get mbPricingEntries() {
      if (!this.modelBench || !this.modelBench.pricingSources) return [];
      return Object.keys(this.modelBench.pricingSources).map((k) => ({
        key: k,
        label: this.modelBench.pricingSources[k].label,
        url: this.modelBench.pricingSources[k].url
      }));
    },
    mbOpenModel(model) {
      if (!model) return;
      this.mbSelectedId = model.id;
      if (this.mbCompareId === model.id) this.mbCompareId = "";
      this.mbModalOpen = true;
    },
    mbCloseModel() {
      this.mbModalOpen = false;
    },
    mbSortBy(key) {
      this.mbSort = key;
    },
    mbLevel(model) {
      return window.ModelBench ? window.ModelBench.computeLevel(model, this.mbStats) : null;
    },
    mbLevelText(model) {
      return window.ModelBench ? window.ModelBench.formatLevel(model, this.mbStats) : "LVL ?";
    },
    mbLevelTooltip(model) {
      return window.ModelBench ? window.ModelBench.levelTooltip(model, this.mbStats) : "";
    },
    mbConfidence(model) {
      return window.ModelBench ? window.ModelBench.confidenceLabel(model) : "Tentative";
    },
    mbTestedCount(model) {
      return window.ModelBench ? window.ModelBench.testedCount(model, this.mbStats) : 0;
    },
    mbFormatScore(val) {
      return window.ModelBench ? window.ModelBench.formatScore(val) : "--";
    },
    mbBarPct(val, scaleMax) {
      if (typeof val !== "number" || !isFinite(val)) return 0;
      var max = scaleMax || 10;
      return Math.min(100, Math.max(0, (val / max) * 100));
    },
    mbAnchorPct(scaleMax) {
      var max = scaleMax || 10;
      return (10 / max) * 100;
    },
    mbScoreClass(val) {
      if (typeof val !== "number" || !isFinite(val)) return "is-null";
      if (val >= 9.0) return "is-peak";
      if (val >= 8.0) return "is-strong";
      if (val >= 6.5) return "is-solid";
      return "is-low";
    },
    mbStatusClass(status) {
      var s = String(status || "").toLowerCase();
      if (s === "incumbent" || s === "specialist" || s === "challenger") return "status-" + s;
      return "";
    },
    mbConfClass(model) {
      var c = String(this.mbConfidence(model) || "").toLowerCase();
      if (c === "proven" || c === "forming" || c === "tentative") return "conf-" + c;
      return "";
    },
    mbPricingSource(model) {
      if (!model || !model.pricing || !this.modelBench || !this.modelBench.pricingSources) return null;
      return this.modelBench.pricingSources[model.pricing.sourceKey] || null;
    },

    // Lightbox
    openLightbox(items, idx) {
      this.lbItems = items;
      this.lbIndex = idx;
      this.lbOpen = true;
    },
    lbNext() {
      if (!this.lbItems.length) return;
      this.lbIndex = (this.lbIndex + 1) % this.lbItems.length;
    },
    lbPrev() {
      if (!this.lbItems.length) return;
      this.lbIndex = (this.lbIndex - 1 + this.lbItems.length) % this.lbItems.length;
    }
  };
}
