/* Deterministic Seeded Geometric Array Toy (Inspired by Sigil Forge)
 * Generates crisp monochrome or accent-tinted SVG geometric arrays in-browser.
 */

window.SigilToy = (function () {
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashSeed(input) {
    var s = String(input || "409");
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function pt(cx, cy, r, deg) {
    var rad = ((deg - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function polyPoints(cx, cy, r, sides, rot) {
    var out = [];
    for (var i = 0; i < sides; i++) {
      var p = pt(cx, cy, r, rot + (360 / sides) * i);
      out.push(p[0].toFixed(2) + "," + p[1].toFixed(2));
    }
    return out.join(" ");
  }

  function escapeAttr(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function generate(opts) {
    var rng = mulberry32(hashSeed(opts.seed));
    var sym = Math.max(3, Math.min(12, parseInt(opts.symmetry || 6, 10)));
    var cx = 130;
    var cy = 130;
    var stroke = opts.mode === "ink" ? "#111111" : opts.mode === "accent" ? "var(--accent, #34d399)" : "#e8edf2";
    var secondary = opts.mode === "ink" ? "#555555" : opts.mode === "accent" ? "var(--accent-2, #60a5fa)" : "#8b95a5";
    var parts = [];

    // Outer frame rings
    parts.push('<circle cx="130" cy="130" r="112" stroke="' + stroke + '" stroke-width="2.6" fill="none" />');
    parts.push('<circle cx="130" cy="130" r="105" stroke="' + stroke + '" stroke-width="1.2" fill="none" opacity="0.85" />');

    // Segmented inscription / gate track
    if (opts.ringBand !== false) {
      var dash = (12 + Math.floor(rng() * 14)) + " " + (5 + Math.floor(rng() * 8));
      parts.push('<circle cx="130" cy="130" r="94" stroke="' + secondary + '" stroke-width="1.5" stroke-dasharray="' + dash + '" fill="none" />');
      parts.push('<circle cx="130" cy="130" r="83" stroke="' + stroke + '" stroke-width="1.7" fill="none" />');

      // Radial tick notches in band
      var ticks = sym * 4;
      for (var t = 0; t < ticks; t++) {
        var a = (360 / ticks) * t;
        var p1 = pt(cx, cy, 85, a);
        var p2 = pt(cx, cy, t % 4 === 0 ? 103 : 91, a);
        parts.push('<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '" stroke="' + stroke + '" stroke-width="' + (t % 4 === 0 ? "1.8" : "1.0") + '" opacity="0.92" />');
      }
    }

    // Inscribed polygon & star bracing
    var rot1 = rng() > 0.5 ? 0 : 180 / sym;
    parts.push('<polygon points="' + polyPoints(cx, cy, 82, sym, rot1) + '" stroke="' + stroke + '" stroke-width="2.0" fill="none" />');
    if (opts.innerLattice !== false) {
      parts.push('<polygon points="' + polyPoints(cx, cy, 82, sym, rot1 + 180 / sym) + '" stroke="' + secondary + '" stroke-width="1.4" fill="none" opacity="0.92" />');
      // Chord bracing
      var step = sym >= 6 ? 2 : 1;
      for (var i = 0; i < sym; i++) {
        var a1 = rot1 + (360 / sym) * i;
        var a2 = rot1 + (360 / sym) * ((i + step) % sym);
        var pa = pt(cx, cy, 54, a1);
        var pb = pt(cx, cy, 54, a2);
        parts.push('<line x1="' + pa[0].toFixed(1) + '" y1="' + pa[1].toFixed(1) + '" x2="' + pb[0].toFixed(1) + '" y2="' + pb[1].toFixed(1) + '" stroke="' + stroke + '" stroke-width="1.2" opacity="0.85" />');
      }
    }

    // Focus center slot (hollow nexus vs emblem core)
    var innerR = 30 + Math.floor(rng() * 14);
    parts.push('<circle cx="130" cy="130" r="' + innerR + '" stroke="' + stroke + '" stroke-width="2.1" fill="none" />');
    if (rng() > 0.35) {
      parts.push('<polygon points="' + polyPoints(cx, cy, innerR - 7, Math.max(3, sym % 2 === 0 ? sym / 2 : sym), rot1) + '" stroke="' + secondary + '" stroke-width="1.5" fill="none" />');
    }
    parts.push('<circle cx="130" cy="130" r="5" fill="' + stroke + '" />');

    // Satellite nodes & directional output spear
    if (opts.nodes !== false) {
      for (var k = 0; k < sym; k++) {
        var ang = rot1 + (360 / sym) * k;
        var sp = pt(cx, cy, 82, ang);
        parts.push('<circle cx="' + sp[0].toFixed(1) + '" cy="' + sp[1].toFixed(1) + '" r="6.2" fill="' + (opts.mode === "ink" ? "#ffffff" : "#0d121a") + '" stroke="' + stroke + '" stroke-width="1.7" />');
        if (k % 2 === 0) {
          parts.push('<circle cx="' + sp[0].toFixed(1) + '" cy="' + sp[1].toFixed(1) + '" r="2.5" fill="' + stroke + '" />');
        }
      }
      // Output directional throw-line
      var head = pt(cx, cy, 122, 0);
      var base = pt(cx, cy, innerR, 0);
      parts.push('<line x1="' + base[0].toFixed(1) + '" y1="' + base[1].toFixed(1) + '" x2="' + head[0].toFixed(1) + '" y2="' + head[1].toFixed(1) + '" stroke="' + stroke + '" stroke-width="1.8" />');
      parts.push('<polygon points="130,3 125,13 135,13" fill="' + stroke + '" />');
    }

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 260" width="220" height="220" role="img" aria-label="Procedural geometric array seed ' + escapeAttr(opts.seed) + '">' + parts.join("") + "</svg>";
  }

  return { generate: generate };
})();
