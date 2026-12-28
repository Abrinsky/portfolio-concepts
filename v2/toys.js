"use strict";

function rollDiceExpression(expression) {
  const input = expression.trim().toLowerCase();
  if (!/^[+-]?(?:\d*d\d+|\d+)(?:\s*[+-]\s*(?:\d*d\d+|\d+))*$/.test(input)) {
    throw Error("Use dice and whole numbers separated by + or -.");
  }
  const diceList = [];
  let modifier = 0;
  for (const [term] of input.replace(/\s/g, "").matchAll(/[+-]?(?:\d*d\d+|\d+)/g)) {
    if (!term.includes("d")) {
      if (Math.abs(Number(term)) > 9999) {
        throw Error("Use modifiers from -9999 to 9999.");
      }
      modifier += Number(term);
      continue;
    }
    const [count, sides] = term
      .replace(/^[+-]/, "")
      .split("d")
      .map((n) => (n ? Number(n) : 1));
    if (count < 1 || count + diceList.length > 20 || sides < 2 || sides > 100) {
      throw Error("Use 1 to 20 dice with 2 to 100 sides each.");
    }
    for (let i = 0; i < count; i++) {
      diceList.push({ sides, sign: term.startsWith("-") ? -1 : 1 });
    }
  }
  if (!diceList.length) {
    throw Error("Include at least one die, such as d20.");
  }
  // Convolve uniform distributions; subtracted dice shift down with the same shape.
  let min = modifier;
  let probabilities = [1];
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

function initSigilForge() {
  const artEl = $("#art");
  const stageEl = $("#sigil-stage");
  const seedEl = $("#seed");
  const foldEl = $("#fold");
  const modeEl = $("#sigil-mode");
  const ringEl = $("#sigil-ring");
  const latticeEl = $("#sigil-lattice");
  const nodesEl = $("#sigil-nodes");
  const exportEl = $("#export");
  const randomizeEl = $("#randomize");
  const statusEl = $("#sigil-status");

  if (!window.SigilToy || !artEl) {
    if (artEl) artEl.textContent = "Sigil Forge generator script failed to load.";
    return;
  }

  function currentOptions() {
    return {
      seed: seedEl.value.trim() || "409",
      symmetry: Number(foldEl.value),
      mode: modeEl.value,
      ringBand: ringEl.checked,
      innerLattice: latticeEl.checked,
      nodes: nodesEl.checked,
    };
  }

  function draw() {
    const opts = currentOptions();
    stageEl.dataset.mode = opts.mode;
    artEl.innerHTML = window.SigilToy.generate(opts);
    statusEl.textContent = `Seed "${opts.seed}" | ${opts.symmetry}-fold array | FNV-1a + Mulberry32`;
  }

  [seedEl, foldEl, modeEl, ringEl, latticeEl, nodesEl].forEach((el) => {
    el.addEventListener(el.type === "text" ? "input" : "change", draw);
  });

  randomizeEl.onclick = () => {
    const symChoices = [3, 4, 5, 6, 8, 10];
    seedEl.value = String(100 + (crypto.getRandomValues(new Uint32Array(1))[0] % 9899));
    foldEl.value = String(
      symChoices[crypto.getRandomValues(new Uint32Array(1))[0] % symChoices.length],
    );
    draw();
  };

  exportEl.onclick = () => {
    const opts = currentOptions();
    const svg = artEl.querySelector("svg");
    if (!svg) return;
    const palette = getComputedStyle(stageEl);
    const accent = palette.getPropertyValue("--accent").trim() || "#df8b4f";
    const accent2 = palette.getPropertyValue("--accent-2").trim() || "#7da4be";
    const xml = svg.outerHTML
      .replace(/var\(--accent,\s*[^)]+\)/g, accent)
      .replace(/var\(--accent-2,\s*[^)]+\)/g, accent2);
    const safeSlug = opts.seed.replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "seed";
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml" }));
    link.download = `array-${safeSlug}-${opts.symmetry}-fold.svg`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  draw();
}

function initDiceSandbox() {
  const form = $("#roll");
  const input = $("#expression");
  const errorEl = $("#error");
  const resultEl = $("#result");
  const distEl = $("#distribution");

  function roll(event) {
    event?.preventDefault();
    errorEl.textContent = "";
    let sample;
    try {
      sample = rollDiceExpression(input.value);
    } catch (error) {
      errorEl.textContent = error.message;
      resultEl.textContent = "";
      distEl.textContent = "";
      return;
    }
    const { probabilities, min, total, rolls, modifier } = sample;
    const pct = (p) => (p < 0.0001 ? "<0.01%" : (100 * p).toFixed(2) + "%");
    resultEl.innerHTML = `<strong>${total}</strong><span>Rolls: ${rolls.join(", ")}${
      modifier ? ` | Modifier: ${modifier > 0 ? "+" + modifier : modifier}` : ""
    }</span>`;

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
    const showLabels = bars.length <= 12 && bars.every((bar) => Math.abs(bar.start) < 1000);
    distEl.innerHTML = `<figcaption>Chance of rolling ${total}: ${pct(probabilities[total - min])}</figcaption>
      <div class="histogram">${bars
        .map(
          ({ start, end, p }) =>
            `<div title="${start}${start === end ? "" : " to " + end}: ${pct(p)}" style="height:${
              (100 * p) / peak
            }%" class="${total >= start && total <= end ? "hit" : ""}">${
              showLabels ? `<small>${start}</small>` : ""
            }</div>`,
        )
        .join("")}</div>
      ${
        !showLabels
          ? `<div class="bounds"><span>${min}</span><span>${min + probabilities.length - 1}</span></div>`
          : ""
      }`;
  }

  all("[data-dice-preset]").forEach((btn) => {
    btn.onclick = () => {
      input.value = btn.dataset.dicePreset;
      roll();
    };
  });

  form.onsubmit = roll;
  roll();
}

function initToys() {
  initSigilForge();
  initDiceSandbox();
}
