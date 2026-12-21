"use strict";
function initBench({ stats, models, updatedAt }) {
  const names = {
    "gemini-4-neon": "Gemini 4 Neon",
    "gemini-helium": "Gemini Helium",
    "gpt-6.3-astra": "GPT-6.3 Astra",
    "grok-4.7": "Grok 4.7",
  };
  const notes = {
    "gemini-4-neon-low":
      "I use low-effort Neon for small, well-defined changes.",
    "gemini-4-neon-medium":
      "Medium-effort Neon is my pick for day-to-day feature work.",
    "gemini-4-neon-high":
      "I reach for high-effort Neon when a change spans several systems.",
    "gemini-helium-medium":
      "I need more trials with medium-effort Helium before drawing conclusions.",
    "gemini-helium-high":
      "High-effort Helium has been quick and economical in my tests.",
    "gpt-6.3-astra-medium":
      "I use medium-effort Astra for focused diff reviews.",
    "gpt-6.3-astra-high":
      "I use high-effort Astra to look for regressions and edge cases before merging.",
    "grok-4.7-high": "Grok gives me a quick second opinion on risky changes.",
  };
  const label = (m) =>
    names[m.name] ? `${names[m.name]} (${m.effort})` : m.displayName;
  const values = (m) => stats.map((s) => m.stats[s.key]);
  function level(m) {
    const tested = values(m).filter(Number.isFinite);
    if (m.n < 3 || !tested.length) return null;
    return (
      Math.round((10 * tested.reduce((a, b) => a + b, 0)) / tested.length) / 10
    );
  }
  const score = (value) => (value == null ? "--" : value.toFixed(1));
  const limit = Math.max(
    10,
    Math.ceil(Math.max(...models.flatMap(values).filter(Number.isFinite))),
  );
  let pair = ["gemini-4-neon-high", "gpt-6.3-astra-high"].map(
    (id, i) => models.find((m) => m.id === id) || models[i],
  );
  const selects = [$("#first"), $("#second")];
  selects.forEach((select, i) => {
    models.forEach((model) => select.add(new Option(label(model), model.id)));
    select.onchange = () => choose(i, select.value);
  });
  function choose(i, id) {
    if (pair[1 - i].id === id) pair.reverse();
    else pair[i] = models.find((m) => m.id === id);
    compare();
  }
  $("#updated").textContent =
    "Updated " +
    new Date(updatedAt).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
  $("#scoring").onclick = () =>
    showDetail(
      "Scoring guide",
      `<p>These are my ratings from engineering tasks, scored separately for each effort setting. I use 10.0 as the 2026 flagship reference. Scores can go higher.</p>
    <p>LVL is the mean of tested skills. Untested skills have no marker and are excluded. Confidence is tentative below 3 runs, forming from 3 to 7, and proven from 8.</p>
    ${stats.map((s) => `<article><strong>${s.name} (${s.key})</strong><p>${s.description}</p></article>`).join("")}`,
    );

  function radar() {
    function point(i, r) {
      const angle = (2 * Math.PI * i) / stats.length;
      return [260 + r * Math.sin(angle), 208 - r * Math.cos(angle)];
    }
    function polygon(r) {
      return `<polygon points="${stats.map((_, i) => point(i, r)).join(" ")}"/>`;
    }
    const axes = stats
      .map(({ name }, i) => {
        const [x, y] = point(i, 164);
        const [tx, ty] = point(i, 185);
        return `<path d="M260 208 L${x} ${y}" stroke="var(--light)"/>
        <text x="${tx}" y="${ty + 5}" text-anchor="${i === 0 ? "middle" : tx < 260 ? "end" : "start"}">${name}</text>`;
      })
      .join("");
    const series = pair
      .map((m, i) => {
        const points = values(m).flatMap((value, j) =>
          value == null ? [] : [point(j, (164 * value) / limit)],
        );
        return `<g stroke="currentColor" color="var(--${i ? "teal" : "orange"})" fill="currentColor" stroke-width="2">
        <polygon points="${points.join(" ")}" fill-opacity=".13"/>
        ${points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.7" stroke="var(--surface)" stroke-width="1.4"/>`).join("")}</g>`;
      })
      .join("");
    $("#chart").innerHTML =
      `<svg viewBox="0 0 540 424" aria-hidden="true" fill="var(--ink)">
      <g fill="none" stroke="var(--light)">${[1, 2, 3, 4, 5].map((i) => polygon((164 * i) / 5)).join("")}</g>${axes}${series}</svg>`;
  }
  function compare() {
    pair.forEach((model, i) => (selects[i].value = model.id));
    radar();
    $("#scores").innerHTML = stats
      .map((s) => {
        const numbers = pair.map((m) => m.stats[s.key]);
        return `<div class="metric" title="${s.description}"><span>${s.name}</span><div class="tracks">
        ${numbers.map((n) => `<span class="track"><i style="width:${(100 * (n ?? 0)) / limit}%"></i></span>`).join("")}</div>
        ${numbers.map((n) => `<span class="num">${score(n)}</span>`).join("")}</div>`;
      })
      .join("");
    $("#samples").innerHTML = pair
      .map(
        (m, i) =>
          `<span><i class="key ${i ? "second" : ""}"></i>${label(m)} · ${m.n} ${m.n === 1 ? "run" : "runs"}</span>`,
      )
      .join("");
    $("#comment").textContent =
      pair.map((m) => m.id).join() === "gemini-4-neon-high,gpt-6.3-astra-high"
        ? "I use Gemini 4 Neon to plan changes across several systems, then ask GPT-6.3 Astra to find the edge cases I missed."
        : pair.map((m) => notes[m.id] || m.summary).join(" ");
    all("tbody tr").forEach(
      (row) =>
        (row.dataset.slot = pair.findIndex((m) => m.id === row.dataset.model)),
    );
  }

  const columns = [
    ["Model", label],
    ["LVL", level],
    ...stats.map((s) => [s.key, (m) => m.stats[s.key], s.name]),
    ["Runs", (m) => m.n],
    [
      "Confidence",
      (m) => ["Tentative", "Forming", "Proven"].indexOf(m.confidence),
    ],
  ];
  let order = 1,
    direction = -1;
  $("thead").innerHTML =
    `<tr>${columns.map(([title, , name]) => `<th scope="col"><button title="${name || title}">${title}</button></th>`).join("")}</tr>`;
  all("th button").forEach(
    (button, index) =>
      (button.onclick = () => {
        direction = index === order ? -direction : index === 0 ? 1 : -1;
        order = index;
        renderTable();
      }),
  );
  function renderTable() {
    all("th").forEach((th, i) =>
      th.setAttribute(
        "aria-sort",
        i !== order ? "none" : direction === 1 ? "ascending" : "descending",
      ),
    );
    const get = columns[order][1];
    const sorted = [...models].sort((a, b) => {
      const x = get(a),
        y = get(b);
      if (x == null || y == null) return Number(x == null) - Number(y == null);
      return direction * (typeof x === "string" ? x.localeCompare(y) : x - y);
    });
    $("tbody").innerHTML = sorted
      .map(
        (m) => `<tr data-model="${m.id}" data-slot="${pair.indexOf(m)}">
      <td><button>${label(m)}</button></td><td><strong>${level(m) == null ? "?" : score(level(m))}</strong></td>
      ${values(m)
        .map((v) => `<td>${score(v)}</td>`)
        .join("")}<td>${m.n}</td>
      <td><span class="badge ${m.confidence}">${m.confidence}</span></td></tr>`,
      )
      .join("");
  }
  $("tbody").onclick = (event) => {
    const row = event.target.closest("tr");
    if (!row) return;
    choose(0, row.dataset.model);
    selects[0].focus({ preventScroll: true });
    $(".panel").scrollIntoView({ block: "start" });
  };
  renderTable();
  compare();
}
