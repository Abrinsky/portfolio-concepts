"use strict";

// Each rotation repeats the same seeded motif. Only numeric coordinates enter the SVG.
function sigil(seed, fold) {
  let state = 1;
  for (const char of seed)
    state = (Math.imul(state, 31) + char.codePointAt(0)) >>> 0;
  function pick(n) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((state / 4294967296) * n);
  }
  const ring = (r, extra = "") => `<circle r="${r}" ${extra}/>`;
  const repeat = (n, shape) =>
    Array.from(
      { length: n },
      (_, i) => `<g transform="rotate(${(360 * i) / n})">${shape}</g>`,
    ).join("");
  const star = (radius, turn = 0) =>
    `<polygon transform="rotate(${turn})" points="${Array.from(
      { length: fold },
      (_, i) => {
        const angle = (i * 2 * Math.PI) / fold;
        return [radius * Math.sin(angle), -radius * Math.cos(angle)];
      },
    ).join(" ")}"/>`;
  const inner = 45 + pick(30),
    wide = 14 + pick(22),
    tip = 126 + pick(24);
  const marks = [
    "M-8 0H8M0-8V8",
    "M0-9 8 5H-8Z",
    "M0-9 7 0 0 9 -7 0Z",
    "M-6-6 6 6M-6 6 6-6",
  ];
  const motif = `<path d="M0 -${inner} L-${wide} -103 0 -${tip} ${wide} -103Z M0 -${inner}V-154"/>
    <g transform="translate(0 -173)" fill="var(--paper)" stroke="var(--orange)">${ring(19)}${ring(15)}<path d="${marks[pick(4)]}" fill="none"/></g>
    <circle cy="-103" r="${4 + pick(7)}" fill="var(--orange)" stroke="var(--paper)"/>
    <g transform="rotate(${180 / fold})"><path d="M0 -124V-166M-6 -158H6"/><circle cy="-173" r="6" fill="var(--ink)"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-222 -222 444 444" role="img" aria-label="${fold}-fold sigil">
    <g stroke="var(--ink)" stroke-width="1.6" fill="none" stroke-linejoin="round">
    ${ring(207)}${ring(201)}${ring(173)}${ring(150)}${ring(inner)}
    <g stroke="var(--orange)">${repeat(fold * 12, '<path d="M0 -196v5"/>')}${star(149)}${star(149, 180 / fold)}</g>
    ${repeat(fold, motif)}${star(inner)}${ring(31)}${ring(26)}
    <g stroke="var(--orange)" stroke-width="3">${star(22, (pick(2) * 180) / fold)}${ring(6, 'fill="var(--orange)"')}</g></g></svg>`;
}

function dice(expression) {
  const input = expression.trim().toLowerCase();
  if (!/^[+-]?(?:\d*d\d+|\d+)(?:\s*[+-]\s*(?:\d*d\d+|\d+))*$/.test(input))
    throw Error("Use dice and whole numbers separated by + or -.");
  const diceList = [];
  let modifier = 0;
  for (const [term] of input
    .replace(/\s/g, "")
    .matchAll(/[+-]?(?:\d*d\d+|\d+)/g)) {
    if (!term.includes("d")) {
      if (Math.abs(Number(term)) > 9999)
        throw Error("Use modifiers from -9999 to 9999.");
      modifier += Number(term);
      continue;
    }
    const [count, sides] = term
      .replace(/^[+-]/, "")
      .split("d")
      .map((n) => (n ? Number(n) : 1));
    if (count < 1 || count + diceList.length > 20 || sides < 2 || sides > 100)
      throw Error("Use 1 to 20 dice with 2 to 100 sides each.");
    for (let i = 0; i < count; i++)
      diceList.push({ sides, sign: term.startsWith("-") ? -1 : 1 });
  }
  if (!diceList.length) throw Error("Include at least one die, such as d20.");
  // Convolve uniform distributions. A subtracted die has the same shape, shifted down.
  let min = modifier,
    probabilities = [1];
  const rolls = diceList.map(({ sign, sides }) => {
    min += sign === 1 ? 1 : -sides;
    const next = Array(probabilities.length + sides - 1).fill(0);
    probabilities.forEach((p, i) => {
      for (let face = 0; face < sides; face++) next[i + face] += p / sides;
    });
    probabilities = next;
    return sign * (1 + Math.floor(Math.random() * sides));
  });
  const total = rolls.reduce((sum, r) => sum + r, modifier);
  return { probabilities, min, total, rolls, modifier };
}

function initToys() {
  function draw() {
    $("#art").innerHTML = sigil($("#seed").value, Number($("#fold").value));
  }
  $("#seed").oninput = $("#fold").onchange = draw;
  $("#randomize").onclick = () => {
    $("#seed").value = crypto.getRandomValues(new Uint32Array(1))[0];
    draw();
  };
  $("#export").onclick = () => {
    const palette = getComputedStyle(document.documentElement);
    const xml = $("#art svg").outerHTML.replace(/var\((--\w+)\)/g, (_, key) =>
      palette.getPropertyValue(key).trim(),
    );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml" }));
    link.download = "sigil-" + $("#fold").value + "-fold.svg";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  draw();

  function roll(event) {
    event?.preventDefault();
    $("#error").textContent = "";
    let sample;
    try {
      sample = dice($("#expression").value);
    } catch (error) {
      $("#error").textContent = error.message;
      $("#result").textContent = $("#distribution").textContent = "";
      return;
    }
    const { probabilities, min, total, rolls, modifier } = sample;
    const pct = (p) => (p < 0.0001 ? "<0.01%" : (100 * p).toFixed(2) + "%");
    $("#result").innerHTML =
      `<strong>${total}</strong><span>Rolls: ${rolls.join(", ")}${modifier ? ` · Modifier: ${modifier}` : ""}</span>`;
    // Group long ranges into legible bars while reporting the exact total separately.
    const step = Math.ceil(probabilities.length / 40);
    const bars = [];
    for (let i = 0; i < probabilities.length; i += step) {
      const group = probabilities.slice(i, i + step);
      bars.push({
        start: i + min,
        end: i + min + group.length - 1,
        p: group.reduce((a, b) => a + b),
      });
    }
    const peak = Math.max(...bars.map((b) => b.p));
    const showLabels =
      bars.length <= 12 && bars.every((bar) => Math.abs(bar.start) < 1000);
    $("#distribution").innerHTML =
      `<figcaption>Chance of rolling ${total} · ${pct(probabilities[total - min])}</figcaption>
      <div class="histogram">${bars.map(({ start, end, p }) => `<div title="${start}${start === end ? "" : " to " + end}: ${pct(p)}" style="height:${(100 * p) / peak}%" class="${total >= start && total <= end ? "hit" : ""}">${showLabels ? `<small>${start}</small>` : ""}</div>`).join("")}</div>
      ${!showLabels ? `<div class="bounds"><span>${min}</span><span>${min + probabilities.length - 1}</span></div>` : ""}`;
  }
  $("#roll").onsubmit = roll;
  roll();
}
