/* AI Model Bench Helpers (pure vanilla JS + SVG)
 * Powers dynamic uncapped LVL calculation, date formatting, filtering/sorting,
 * and the 7-axis SVG spider / radar chart with optional compare overlay.
 */

window.ModelBench = (function () {
  var DEFAULT_STATS = [
    { key: "PRC", name: "Precision", rpg: "DEX", description: "" },
    { key: "ARC", name: "Architecture", rpg: "INT", description: "" },
    { key: "VIG", name: "Vigilance", rpg: "WIS", description: "" },
    { key: "CRE", name: "Creativity", rpg: "CHA", description: "" },
    { key: "SPD", name: "Speed", rpg: "AGI", description: "" },
    { key: "ECO", name: "Economy", rpg: "UPKEEP", description: "" },
    { key: "GRT", name: "Grit", rpg: "CON", description: "" }
  ];

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function escapeXml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(isoDate) {
    if (!isoDate) return "Unknown";
    var m = String(isoDate).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return String(isoDate);
    var year = m[1];
    var monthIdx = parseInt(m[2], 10) - 1;
    var day = parseInt(m[3], 10);
    if (monthIdx < 0 || monthIdx > 11 || isNaN(day)) return String(isoDate);
    return MONTHS[monthIdx] + " " + day + ", " + year;
  }

  function isNumber(v) {
    return typeof v === "number" && isFinite(v);
  }

  function statKeysFromMeta(statDefs) {
    var defs = Array.isArray(statDefs) && statDefs.length ? statDefs : DEFAULT_STATS;
    return defs.map(function (s) { return s.key; });
  }

  function testedValues(model, statDefs) {
    if (!model || !model.stats) return [];
    var keys = statKeysFromMeta(statDefs);
    var vals = [];
    for (var i = 0; i < keys.length; i++) {
      var v = model.stats[keys[i]];
      if (isNumber(v)) vals.push(v);
    }
    return vals;
  }

  function computeRawLevel(model, statDefs) {
    var vals = testedValues(model, statDefs);
    if (!vals.length) return null;
    var sum = 0;
    for (var i = 0; i < vals.length; i++) sum += vals[i];
    return Math.round((sum / vals.length) * 10);
  }

  function computeLevel(model, statDefs) {
    var n = model && isNumber(model.n) ? model.n : 0;
    if (n < 3) return null;
    return computeRawLevel(model, statDefs);
  }

  function confidenceLabel(model) {
    if (model && model.confidence) return model.confidence;
    var n = model && isNumber(model.n) ? model.n : 0;
    if (n >= 8) return "Proven";
    if (n >= 3) return "Forming";
    return "Tentative";
  }

  function testedCount(model, statDefs) {
    return testedValues(model, statDefs).length;
  }

  function formatScore(v) {
    if (!isNumber(v)) return "--";
    return v.toFixed(1);
  }

  function formatLevel(model, statDefs) {
    var lvl = computeLevel(model, statDefs);
    return lvl === null ? "LVL ?" : "LVL " + lvl;
  }

  function levelTooltip(model, statDefs) {
    var n = model && isNumber(model.n) ? model.n : 0;
    if (n < 3) {
      return "Tentative: needs n >= 3 runs to unlock level";
    }
    var count = testedCount(model, statDefs);
    var total = statKeysFromMeta(statDefs).length;
    return "Uncapped mean of " + count + "/" + total + " tested stats x 10";
  }

  // Dynamic upper scale: anchored at 10.0, expands cleanly if any stat exceeds 10.0.
  function computeScaleMax(models, statDefs) {
    var peak = 10;
    var list = Array.isArray(models) ? models : [];
    for (var i = 0; i < list.length; i++) {
      var vals = testedValues(list[i], statDefs);
      for (var j = 0; j < vals.length; j++) {
        if (vals[j] > peak) peak = vals[j];
      }
    }
    if (peak <= 10) return 10;
    return Math.ceil(peak / 2) * 2;
  }

  function polarPoint(cx, cy, radius, idx, count) {
    var angle = -Math.PI / 2 + (Math.PI * 2 * idx) / count;
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
      angle: angle
    };
  }

  function ringPolygonPoints(cx, cy, radius, count) {
    var pts = [];
    for (var i = 0; i < count; i++) {
      var p = polarPoint(cx, cy, radius, i, count);
      pts.push(p.x.toFixed(2) + "," + p.y.toFixed(2));
    }
    return pts.join(" ");
  }

  function buildSeriesSvg(model, statDefs, opts) {
    if (!model || !model.stats) return "";
    var cx = opts.cx;
    var cy = opts.cy;
    var maxR = opts.maxR;
    var scaleMax = opts.scaleMax;
    var stroke = opts.stroke;
    var fill = opts.fill;
    var fillOpacity = opts.fillOpacity;
    var strokeWidth = opts.strokeWidth;
    var vertexFill = opts.vertexFill;
    var dashPrimary = opts.dashPrimary || "";
    var dotR = opts.dotR || 4.2;
    var labelPrefix = model.displayName || model.name || "Model";

    var count = statDefs.length;
    var tested = [];
    for (var i = 0; i < count; i++) {
      var def = statDefs[i];
      var raw = model.stats[def.key];
      if (isNumber(raw)) {
        var r = (Math.max(0, raw) / scaleMax) * maxR;
        var pt = polarPoint(cx, cy, r, i, count);
        tested.push({
          idx: i,
          key: def.key,
          name: def.name,
          val: raw,
          x: pt.x,
          y: pt.y
        });
      }
    }

    if (!tested.length) return "";
    var parts = [];

    // Filled polygon spanning tested vertices in angular order.
    if (tested.length >= 3) {
      var polyPts = tested.map(function (t) { return t.x.toFixed(2) + "," + t.y.toFixed(2); }).join(" ");
      parts.push(
        '<polygon points="' + polyPts + '" fill="' + fill + '" fill-opacity="' + fillOpacity + '" stroke="none" />'
      );
    }

    // Perimeter edges: solid when adjacent axes are tested, dashed when bridging untested (null) axes.
    if (tested.length >= 2) {
      var segCount = tested.length === 2 ? 1 : tested.length;
      for (var s = 0; s < segCount; s++) {
        var a = tested[s];
        var b = tested[(s + 1) % tested.length];
        var gap = (b.idx - a.idx + count) % count;
        var hasMissing = gap !== 1;
        var dashAttr = hasMissing ? ' stroke-dasharray="4 4"' : (dashPrimary ? ' stroke-dasharray="' + dashPrimary + '"' : "");
        var edgeOpacity = hasMissing ? "0.72" : "1";
        parts.push(
          '<line x1="' + a.x.toFixed(2) + '" y1="' + a.y.toFixed(2) + '" x2="' + b.x.toFixed(2) + '" y2="' + b.y.toFixed(2) + '" stroke="' + stroke + '" stroke-width="' + strokeWidth + '" stroke-linecap="round"' + dashAttr + ' opacity="' + edgeOpacity + '" />'
        );
      }
    }

    // Vertex dots with hover titles.
    for (var k = 0; k < tested.length; k++) {
      var v = tested[k];
      var tip = escapeXml(labelPrefix + " - " + v.key + " (" + v.name + "): " + v.val.toFixed(1));
      parts.push(
        '<circle cx="' + v.x.toFixed(2) + '" cy="' + v.y.toFixed(2) + '" r="' + dotR + '" fill="' + vertexFill + '" stroke="' + stroke + '" stroke-width="2">' +
        "<title>" + tip + "</title></circle>"
      );
    }

    return parts.join("");
  }

  function renderRadarSvg(primary, compare, statDefs) {
    var defs = Array.isArray(statDefs) && statDefs.length ? statDefs : DEFAULT_STATS;
    var count = defs.length;
    var w = 380;
    var h = 340;
    var cx = 190;
    var cy = 172;
    var maxR = 112;

    var activeModels = [primary];
    if (compare) activeModels.push(compare);
    var scaleMax = computeScaleMax(activeModels, defs);

    var parts = [];
    // Concentric grid rings
    var ringCount = 5;
    var step = scaleMax / ringCount;
    for (var rIdx = 1; rIdx <= ringCount; rIdx++) {
      var val = step * rIdx;
      var rad = (val / scaleMax) * maxR;
      var isOuter = rIdx === ringCount;
      parts.push(
        '<polygon points="' + ringPolygonPoints(cx, cy, rad, count) + '" fill="' + (isOuter ? "var(--bg-code)" : "none") + '" fill-opacity="' + (isOuter ? "0.28" : "0") + '" stroke="var(--border-strong)" stroke-width="' + (isOuter ? "1.25" : "0.85") + '" stroke-opacity="' + (isOuter ? "0.85" : "0.52") + '" />'
      );
      if (rIdx % 1 === 0 && (isOuter || rIdx === 3 || rIdx === 1)) {
        var tickLabel = Math.abs(val - Math.round(val)) < 0.01 ? String(Math.round(val)) : val.toFixed(1);
        parts.push(
          '<text x="' + (cx + 4) + '" y="' + (cy - rad + 10) + '" font-family="var(--font-mono)" font-size="9.5" fill="var(--ink-muted)" opacity="0.82">' + escapeXml(tickLabel) + "</text>"
        );
      }
    }

    // Highlight the 10.0 anchor ring distinctly when scale grows past 10.0.
    if (scaleMax > 10) {
      var anchorR = (10 / scaleMax) * maxR;
      parts.push(
        '<polygon points="' + ringPolygonPoints(cx, cy, anchorR, count) + '" fill="none" stroke="var(--warn)" stroke-width="1.35" stroke-dasharray="5 3" opacity="0.9">' +
        "<title>10.0 peak 2026 flagship anchor</title></polygon>"
      );
    }

    // Axis spokes + outer labels
    for (var i = 0; i < count; i++) {
      var def = defs[i];
      var outer = polarPoint(cx, cy, maxR, i, count);
      var pVal = primary && primary.stats ? primary.stats[def.key] : null;
      var cVal = compare && compare.stats ? compare.stats[def.key] : null;
      var primaryUntested = !isNumber(pVal);

      parts.push(
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + outer.x.toFixed(2) + '" y2="' + outer.y.toFixed(2) + '" stroke="var(--border-strong)" stroke-width="' + (primaryUntested ? "0.9" : "1") + '"' + (primaryUntested ? ' stroke-dasharray="3 3" opacity="0.45"' : ' opacity="0.65"') + " />"
      );

      // Subtle hollow marker on the outer rim for primary untested axes.
      if (primaryUntested) {
        parts.push(
          '<circle cx="' + outer.x.toFixed(2) + '" cy="' + outer.y.toFixed(2) + '" r="3.6" fill="var(--bg-elev)" stroke="var(--ink-muted)" stroke-width="1.3" stroke-dasharray="2 2">' +
          "<title>" + escapeXml(def.key + " (" + def.name + "): untested (--)") + "</title></circle>"
        );
      }

      var labelPt = polarPoint(cx, cy, maxR + 28, i, count);
      var anchor = "middle";
      if (Math.cos(labelPt.angle) > 0.28) anchor = "start";
      else if (Math.cos(labelPt.angle) < -0.28) anchor = "end";

      var labelX = labelPt.x;
      if (anchor === "start") labelX = outer.x + 12;
      if (anchor === "end") labelX = outer.x - 12;
      var labelY = labelPt.y;

      var subLine = isNumber(pVal) ? pVal.toFixed(1) : "--";
      if (compare) {
        subLine += " / " + (isNumber(cVal) ? cVal.toFixed(1) : "--");
      }

      parts.push(
        '<g class="radar-axis-label">' +
        "<title>" + escapeXml(def.key + " - " + def.name + " (" + def.rpg + "): " + def.description) + "</title>" +
        '<text x="' + labelX.toFixed(1) + '" y="' + (labelY - 2).toFixed(1) + '" text-anchor="' + anchor + '" font-family="var(--font-mono)" font-size="11.5" font-weight="600" fill="' + (primaryUntested ? "var(--ink-muted)" : "var(--ink)") + '">' + escapeXml(def.key) + "</text>" +
        '<text x="' + labelX.toFixed(1) + '" y="' + (labelY + 12).toFixed(1) + '" text-anchor="' + anchor + '" font-family="var(--font-mono)" font-size="10" fill="' + (primaryUntested ? "var(--ink-muted)" : "var(--accent)") + '">' + escapeXml(subLine) + "</text>" +
        "</g>"
      );
    }

    // Compare overlay drawn beneath primary so primary remains readable on top.
    if (compare) {
      parts.push(buildSeriesSvg(compare, defs, {
        cx: cx,
        cy: cy,
        maxR: maxR,
        scaleMax: scaleMax,
        stroke: "var(--accent-2)",
        fill: "var(--accent-2)",
        fillOpacity: "0.14",
        strokeWidth: "2",
        vertexFill: "var(--bg-elev)",
        dashPrimary: "6 3",
        dotR: 3.6
      }));
    }

    // Primary model polygon.
    if (primary) {
      parts.push(buildSeriesSvg(primary, defs, {
        cx: cx,
        cy: cy,
        maxR: maxR,
        scaleMax: scaleMax,
        stroke: "var(--accent)",
        fill: "var(--accent)",
        fillOpacity: "0.24",
        strokeWidth: "2.4",
        vertexFill: "var(--accent)",
        dotR: 4.4
      }));
    }

    // Center hub dot
    parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="2.2" fill="var(--ink-muted)" opacity="0.65" />');

    var aria = (primary ? (primary.displayName || primary.name) : "Model") + " 7-axis capability radar chart";
    if (compare) aria += " compared with " + (compare.displayName || compare.name);
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + h + '" class="radar-svg" role="img" aria-label="' + escapeXml(aria) + '">' +
      parts.join("") +
      "</svg>"
    );
  }

  return {
    DEFAULT_STATS: DEFAULT_STATS,
    formatDate: formatDate,
    isNumber: isNumber,
    computeLevel: computeLevel,
    computeRawLevel: computeRawLevel,
    confidenceLabel: confidenceLabel,
    testedCount: testedCount,
    formatScore: formatScore,
    formatLevel: formatLevel,
    levelTooltip: levelTooltip,
    computeScaleMax: computeScaleMax,
    renderRadarSvg: renderRadarSvg
  };
})();
