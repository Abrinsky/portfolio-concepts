"use strict";

function initBench(benchData) {
  const {
    stats = [],
    models = [],
    updatedAt = "",
    cadence = "",
    scaleAnchor = "",
    pricingSources = {},
  } = benchData;
  const helper = window.ModelBench;
  if (!helper || !models.length) return;

  const modelLabel = (m) => m.displayName || m.name || m.id;
  const rawValues = (m) => stats.map((s) => m.stats?.[s.key]);
  const scaleMax = helper.computeScaleMax(models, stats);

  const provenSorted = [...models]
    .filter((m) => helper.confidenceLabel(m) === "Proven")
    .sort((a, b) => (helper.computeLevel(b, stats) ?? -1) - (helper.computeLevel(a, stats) ?? -1));
  const fallbackSorted = [...models].sort(
    (a, b) => (helper.computeLevel(b, stats) ?? -1) - (helper.computeLevel(a, stats) ?? -1),
  );
  const initialPool = provenSorted.length >= 2 ? provenSorted : fallbackSorted;
  const pair = [initialPool[0], initialPool[1] || initialPool[0]];

  const providers = ["All", ...new Set(models.map((m) => m.provider).filter(Boolean))];
  const statuses = ["All", ...new Set(models.map((m) => m.status).filter(Boolean))];
  let filterProvider = "All";
  let filterStatus = "All";
  let order = 1; // LVL column
  let direction = -1;

  const selects = [$("#first"), $("#second")];
  selects.forEach((select, idx) => {
    select.innerHTML = "";
    models.forEach((model) => select.add(new Option(modelLabel(model), model.id)));
    select.onchange = () => choose(idx, select.value);
  });

  function choose(idx, id) {
    const next = models.find((m) => m.id === id);
    if (!next) return;
    if (pair[1 - idx].id === id && pair.length > 1) {
      pair.reverse();
    } else {
      pair[idx] = next;
    }
    compare();
  }

  function renderSummary() {
    const counts = { Proven: 0, Forming: 0, Tentative: 0 };
    models.forEach((m) => {
      const conf = helper.confidenceLabel(m);
      counts[conf] = (counts[conf] || 0) + 1;
    });
    $("#bench-summary").innerHTML = `
      <div class="stat-tile"><small>Models tracked</small><strong>${models.length}</strong></div>
      <div class="stat-tile"><small>Proven (n &gt;= 8)</small><strong>${counts.Proven}</strong></div>
      <div class="stat-tile"><small>Forming / Tentative</small><strong>${counts.Forming} / ${counts.Tentative}</strong></div>
      <div class="stat-tile"><small>Scale ceiling</small><strong>${scaleMax.toFixed(1)}${scaleMax > 10 ? " (uncapped)" : " anchor"}</strong></div>`;
    $("#bench-cadence").textContent = cadence;
    $("#bench-anchor").textContent = scaleAnchor;
    $("#updated").textContent = "Updated " + helper.formatDate(updatedAt);
  }

  function openStatblock(model) {
    if (!model) return;
    const pricingSource = model.pricing?.sourceKey
      ? pricingSources[model.pricing.sourceKey]
      : null;
    const lvl = helper.formatLevel(model, stats);
    const conf = helper.confidenceLabel(model);
    const statRows = stats
      .map((s) => {
        const val = model.stats?.[s.key];
        const pct = helper.isNumber(val) ? Math.min(100, (val / scaleMax) * 100) : 0;
        return `<div class="statblock-row">
          <div><strong>${esc(s.key)}</strong> <span class="muted">${esc(s.name)} (${esc(s.rpg)})</span></div>
          <span class="track"><i style="width:${pct}%"></i></span>
          <span class="mono">${esc(helper.formatScore(val))}</span>
        </div>`;
      })
      .join("");
    const listBlock = (heading, items) =>
      Array.isArray(items) && items.length
        ? `<article><h3>${esc(heading)}</h3><ul class="detail-list">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></article>`
        : "";
    showDetail(
      modelLabel(model),
      `<div class="modal-badges">
        <span class="tag-pill">${esc(model.provider)}</span>
        <span class="tag-pill">${esc(model.status)}</span>
        <span class="badge ${esc(conf)}">${esc(conf)} (n=${esc(model.n)})</span>
        <span class="mono">${esc(lvl)}</span>
      </div>
      <p class="modal-lead"><strong>${esc(model.role)}</strong></p>
      <p>${esc(model.summary)}</p>
      <div class="statblock-grid">${statRows}</div>
      ${listBlock("Traits", model.traits)}
      ${listBlock("Quirks", model.quirks)}
      ${listBlock("Best lanes", model.bestLanes)}
      ${model.playbook ? `<article><h3>Playbook</h3><p>${esc(model.playbook)}</p></article>` : ""}
      ${
        model.pricing
          ? `<article><h3>Pricing &amp; quota notes</h3>
              <p><strong>${esc(model.pricing.costProfile || "")}</strong></p>
              <p>${esc(model.pricing.tierNote || "")}</p>
              ${
                pricingSource
                  ? `<a class="textlink" href="${esc(safeHref(pricingSource.url))}" target="_blank" rel="noopener noreferrer">${esc(pricingSource.label)} ${arrowIcon}</a>`
                  : ""
              }
            </article>`
          : ""
      }`,
      "statblock-dialog",
    );
  }

  $("#scoring").onclick = () =>
    showDetail(
      "Scoring guide",
      `<p>${esc(scaleAnchor)}</p>
       <p>${esc(cadence)}. LVL is the uncapped mean of tested skills multiplied by 10. Confidence is Tentative below 3 runs (LVL ?), Forming from 3 to 7 runs, and Proven from 8 runs.</p>
       ${stats
         .map(
           (s) =>
             `<article><strong>${esc(s.name)} (${esc(s.key)} / ${esc(s.rpg)})</strong><p>${esc(s.description)}</p></article>`,
         )
         .join("")}`,
    );

  function compare() {
    pair.forEach((model, idx) => (selects[idx].value = model.id));
    const pairScale = helper.computeScaleMax(pair, stats);
    $("#chart").innerHTML = helper.renderRadarSvg(pair[0], pair[1], stats);

    $("#scores").innerHTML = stats
      .map((s) => {
        const numbers = pair.map((m) => m.stats?.[s.key]);
        return `<div class="metric" title="${esc(s.description)}">
          <span>${esc(s.name)} <small class="rpg-inline">${esc(s.rpg)}</small></span>
          <div class="tracks">${numbers
            .map(
              (n) =>
                `<span class="track"><i style="width:${helper.isNumber(n) ? Math.min(100, (100 * n) / pairScale) : 0}%"></i></span>`,
            )
            .join("")}</div>
          ${numbers.map((n) => `<span class="num">${esc(helper.formatScore(n))}</span>`).join("")}
        </div>`;
      })
      .join("");

    $("#samples").innerHTML = pair
      .map(
        (m, idx) =>
          `<span><i class="key ${idx ? "second" : ""}"></i>${esc(modelLabel(m))} &middot; ${esc(helper.formatLevel(m, stats))} &middot; ${m.n} ${m.n === 1 ? "run" : "runs"}</span>`,
      )
      .join("");

    $("#comment").innerHTML = pair
      .map(
        (m, idx) =>
          `<div class="take-card">
            <div class="take-head">
              <span class="take-name"><i class="key ${idx ? "second" : ""}"></i><strong>${esc(modelLabel(m))}</strong> <span class="mono muted">${esc(m.role)}</span></span>
              <button type="button" class="pill sm" data-inspect="${esc(m.id)}">Statblock</button>
            </div>
            <p>${esc(m.summary)}</p>
          </div>`,
      )
      .join("");

    all("[data-inspect]", $("#comment")).forEach((btn) => {
      btn.onclick = () => openStatblock(models.find((m) => m.id === btn.dataset.inspect));
    });

    all("tbody tr", $("#bench-table")).forEach((row) => {
      row.dataset.slot = pair.findIndex((m) => m.id === row.dataset.model);
    });
  }

  const columns = [
    ["Model", modelLabel, "Model"],
    ["LVL", (m) => helper.computeLevel(m, stats), "Uncapped level"],
    ...stats.map((s) => [s.key, (m) => m.stats?.[s.key], `${s.name} (${s.rpg})`]),
    ["Runs", (m) => m.n, "Sample runs"],
    ["Confidence", (m) => ["Tentative", "Forming", "Proven"].indexOf(helper.confidenceLabel(m)), "Confidence"],
    ["Detail", null, "Inspect statblock"],
  ];

  $("thead", $("#bench-table")).innerHTML = `<tr>${columns
    .map(([title, getter, tip]) =>
      getter
        ? `<th scope="col"><button type="button" title="${esc(tip)}">${esc(title)}</button></th>`
        : `<th scope="col">${esc(title)}</th>`,
    )
    .join("")}</tr>`;

  all("th button", $("#bench-table")).forEach((button, index) => {
    button.onclick = () => {
      direction = index === order ? -direction : index === 0 ? 1 : -1;
      order = index;
      renderTable();
    };
  });

  function renderFilters() {
    $("#bench-provider-filters").innerHTML = providers
      .map(
        (p) =>
          `<button type="button" class="chip${filterProvider === p ? " active" : ""}" data-provider="${esc(p)}" aria-pressed="${filterProvider === p}">${esc(p)}</button>`,
      )
      .join("");
    $("#bench-status-filters").innerHTML = statuses
      .map(
        (st) =>
          `<button type="button" class="chip${filterStatus === st ? " active" : ""}" data-status="${esc(st)}" aria-pressed="${filterStatus === st}">${esc(st)}</button>`,
      )
      .join("");
    all("[data-provider]", $("#bench-provider-filters")).forEach((btn) => {
      btn.onclick = () => {
        filterProvider = btn.dataset.provider;
        renderFilters();
        renderTable();
      };
    });
    all("[data-status]", $("#bench-status-filters")).forEach((btn) => {
      btn.onclick = () => {
        filterStatus = btn.dataset.status;
        renderFilters();
        renderTable();
      };
    });
  }

  function renderTable() {
    all("th", $("#bench-table")).forEach((th, i) => {
      if (!columns[i][1]) return;
      th.setAttribute(
        "aria-sort",
        i !== order ? "none" : direction === 1 ? "ascending" : "descending",
      );
    });
    const filtered = models.filter(
      (m) =>
        (filterProvider === "All" || m.provider === filterProvider) &&
        (filterStatus === "All" || m.status === filterStatus),
    );
    const get = columns[order][1];
    const sorted = [...filtered].sort((a, b) => {
      const x = get(a);
      const y = get(b);
      if (x == null || y == null) return Number(x == null) - Number(y == null);
      return direction * (typeof x === "string" ? x.localeCompare(y) : x - y);
    });
    const tbody = $("tbody", $("#bench-table"));
    if (!sorted.length) {
      tbody.innerHTML = `<tr><td colspan="${columns.length}" class="empty-cell">No models match the active filters.</td></tr>`;
      return;
    }
    tbody.innerHTML = sorted
      .map((m) => {
        const conf = helper.confidenceLabel(m);
        const lvl = helper.computeLevel(m, stats);
        return `<tr data-model="${esc(m.id)}" data-slot="${pair.findIndex((p) => p.id === m.id)}">
          <td>
            <button type="button" class="model-pick">${esc(modelLabel(m))}</button>
            <div class="row-sub">${esc(m.provider)} &middot; ${esc(m.role)}</div>
          </td>
          <td><strong title="${esc(helper.levelTooltip(m, stats))}">${lvl == null ? "LVL ?" : "LVL " + lvl}</strong></td>
          ${rawValues(m)
            .map((v) => `<td>${esc(helper.formatScore(v))}</td>`)
            .join("")}
          <td>${esc(m.n)}</td>
          <td><span class="badge ${esc(conf)}">${esc(conf)}</span></td>
          <td><button type="button" class="pill sm" data-open-model="${esc(m.id)}">View</button></td>
        </tr>`;
      })
      .join("");
  }

  $("tbody", $("#bench-table")).onclick = (event) => {
    const inspectBtn = event.target.closest("[data-open-model]");
    if (inspectBtn) {
      event.stopPropagation();
      openStatblock(models.find((m) => m.id === inspectBtn.dataset.openModel));
      return;
    }
    const row = event.target.closest("tr[data-model]");
    if (!row) return;
    choose(0, row.dataset.model);
    selects[0].focus({ preventScroll: true });
    $(".panel").scrollIntoView({ block: "start", behavior: "smooth" });
  };

  function renderFooterMeta() {
    $("#bench-stat-defs").innerHTML = stats
      .map(
        (s) => `<div class="stat-def">
          <div class="stat-def-head">
            <span class="mono key-code">${esc(s.key)}</span>
            <strong>${esc(s.name)}</strong>
            <span class="tag-pill">${esc(s.rpg)}</span>
          </div>
          <p>${esc(s.description)}</p>
        </div>`,
      )
      .join("");
    $("#bench-pricing-sources").innerHTML = Object.entries(pricingSources)
      .map(
        ([, src]) =>
          `<a class="pricing-link" href="${esc(safeHref(src.url))}" target="_blank" rel="noopener noreferrer">${esc(src.label)}${arrowIcon}</a>`,
      )
      .join("");
  }

  renderSummary();
  renderFilters();
  renderTable();
  renderFooterMeta();
  compare();
}
