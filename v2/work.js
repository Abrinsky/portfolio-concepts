"use strict";

function isSigilHighlight(item) {
  return String(item?.title || "").toLowerCase().includes("sigil forge");
}

function adaptHighlightSummary(item) {
  const summary = String(item?.summary || "");
  if (!isSigilHighlight(item)) return summary;
  return summary.replace(
    /\s*Try the live mini-generator in the Gadgets tab\./i,
    " Try the live generator in Lab > Sigil Forge.",
  );
}

function renderChipList(items, cls = "chip static") {
  if (!Array.isArray(items) || !items.length) return "";
  return `<div class="chip-row">${items
    .map((item) => `<span class="${cls}">${esc(item)}</span>`)
    .join("")}</div>`;
}

function renderExternalLinks(links) {
  if (!Array.isArray(links) || !links.length) return "";
  return `<div class="link-row">${links
    .map(
      ({ label, href }) =>
        `<a class="textlink" href="${esc(safeHref(href))}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`,
    )
    .join("")}</div>`;
}

function renderSystems(portfolio) {
  const roles = Array.isArray(portfolio.roles) ? portfolio.roles : [];
  const highlights = (Array.isArray(portfolio.highlights) ? portfolio.highlights : []).filter(
    (item) => !isSigilHighlight(item),
  );
  const featured = roles[0];
  const otherRoles = roles.slice(1);

  const featuredHtml = featured
    ? `<section class="feature alt">
        <div class="visual diagram">
          <svg viewBox="0 0 96 100" aria-hidden="true"><use href="#art-systems"/></svg>
        </div>
        <div class="feature-copy">
          <span class="mono">${esc(featured.badge || "Role")} / ${esc(featured.dates)}</span>
          <h2>${esc(featured.org)}</h2>
          <p>${esc(featured.summary)}</p>
          <button type="button" class="pill" data-role-idx="0">Role details ${arrowIcon}</button>
        </div>
      </section>`
    : "";

  const highlightsHtml = highlights.length
    ? `<section class="work-section">
        <div class="section-title">
          <h2>Selected builds</h2>
          <span class="mono section-count">${highlights.length} highlights</span>
        </div>
        <div class="card-grid">
          ${highlights
            .map(
              (item, idx) => `<article class="work-card">
                <span class="mono card-tag">${esc(item.tag)}</span>
                <button type="button" class="card-title-btn" data-hl-idx="${idx}">
                  <span>${esc(item.title)}</span>${arrowIcon}
                </button>
                <p>${esc(item.summary)}</p>
                ${renderChipList(item.stack)}
                ${
                  item.links?.length
                    ? renderExternalLinks(item.links)
                    : String(item.tag || "").toLowerCase().includes("ai")
                      ? `<div class="link-row"><a class="textlink" href="#lab/bench">Open Model Bench ${arrowIcon}</a></div>`
                      : ""
                }
              </article>`,
            )
            .join("")}
        </div>
      </section>`
    : "";

  const rolesHtml = otherRoles.length
    ? `<section class="work-section">
        <div class="section-title">
          <h2>Experience &amp; systems</h2>
          <span class="mono section-count">${otherRoles.length} roles</span>
        </div>
        <div class="card-grid">
          ${otherRoles
            .map(
              (role, i) => `<article class="work-card">
                <span class="mono card-tag">${esc(role.badge || "Experience")} / ${esc(role.dates)}</span>
                <button type="button" class="card-title-btn" data-role-idx="${i + 1}">
                  <span>${esc(role.org)}</span>${arrowIcon}
                </button>
                <div class="card-subtitle">${esc(role.title)}</div>
                <p>${esc(role.summary)}</p>
                ${renderChipList(role.tags)}
              </article>`,
            )
            .join("")}
        </div>
      </section>`
    : "";

  $("#projects").innerHTML = featuredHtml + highlightsHtml + rolesHtml;

  all("[data-role-idx]", $("#projects")).forEach((btn) => {
    btn.onclick = () => {
      const role = roles[Number(btn.dataset.roleIdx)];
      if (!role) return;
      showDetail(
        role.org,
        `<span class="mono">${esc(role.badge || "Role")} / ${esc(role.dates)} / ${esc(role.location)}</span>
         <p class="modal-lead"><strong>${esc(role.title)}</strong></p>
         <p>${esc(role.summary)}</p>
         <ul class="detail-list">${role.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
         ${renderChipList(role.tags)}`,
      );
    };
  });

  all("[data-hl-idx]", $("#projects")).forEach((btn) => {
    btn.onclick = () => {
      const item = highlights[Number(btn.dataset.hlIdx)];
      if (!item) return;
      const extraLink = String(item.tag || "").toLowerCase().includes("ai")
        ? `<a class="textlink" href="#lab/bench">Open Model Bench ${arrowIcon}</a>`
        : "";
      showDetail(
        item.title,
        `<span class="mono">${esc(item.tag)}</span>
         <p>${esc(item.summary)}</p>
         ${renderChipList(item.stack)}
         ${renderExternalLinks(item.links)}
         ${extraLink}`,
      );
    };
  });
}

function renderGames(portfolio) {
  const highlights = Array.isArray(portfolio.highlights) ? portfolio.highlights : [];
  const sigil = highlights.find(isSigilHighlight);
  const videos = Array.isArray(portfolio.lab?.videos) ? portfolio.lab.videos : [];
  const engines = ["All", ...new Set(videos.map((v) => v.engine).filter(Boolean))];
  let activeEngine = "All";

  const heroHtml = sigil
    ? `<section class="feature alt">
        <div class="visual diagram">
          <svg viewBox="0 0 96 100" aria-hidden="true"><use href="#art-games"/></svg>
        </div>
        <div class="feature-copy">
          <span class="mono">${esc(sigil.tag)}</span>
          <h2>${esc(sigil.title)}</h2>
          <p>${esc(adaptHighlightSummary(sigil))}</p>
          ${renderChipList(sigil.stack)}
          <button type="button" class="pill" id="open-sigil">Open Sigil Forge ${arrowIcon}</button>
        </div>
      </section>`
    : "";

  $("#projects").innerHTML = `${heroHtml}
    <section class="work-section">
      <div class="section-title video-head">
        <div>
          <h2>Game dev clips</h2>
          <p class="section-lead">Recorded engine prototype clips. Clips start muted; press play to inspect mechanics.</p>
        </div>
        <div class="chip-row" id="engine-filters" role="group" aria-label="Filter clips by engine"></div>
      </div>
      <div class="video-grid" id="video-grid"></div>
    </section>`;

  const openSigil = $("#open-sigil");
  if (openSigil) {
    openSigil.onclick = () => {
      location.hash = "lab/sigils";
    };
  }

  function renderVideos() {
    const shown =
      activeEngine === "All"
        ? videos
        : videos.filter((v) => v.engine === activeEngine);
    $("#engine-filters").innerHTML = engines
      .map((engine) => {
        const count =
          engine === "All"
            ? videos.length
            : videos.filter((v) => v.engine === engine).length;
        return `<button type="button" class="chip${activeEngine === engine ? " active" : ""}" data-engine="${esc(engine)}" aria-pressed="${activeEngine === engine}">${esc(engine)} (${count})</button>`;
      })
      .join("");
    $("#video-grid").innerHTML = shown
      .map(
        (clip) => `<article class="video-card">
          <div class="video-meta">
            <span class="tag-pill">${esc(clip.engine)}</span>
            <a class="mono clip-link" href="${esc(safeHref(clip.src))}" target="_blank" rel="noopener noreferrer">Open clip</a>
          </div>
          <video muted loop playsinline controls preload="metadata" aria-label="${esc(clip.label)}">
            <source src="${esc(safeHref(clip.src))}" type="video/mp4" />
          </video>
          <div class="video-label">${esc(clip.label)}</div>
        </article>`,
      )
      .join("");

    all("[data-engine]", $("#engine-filters")).forEach((btn) => {
      btn.onclick = () => {
        activeEngine = btn.dataset.engine;
        renderVideos();
      };
    });
  }

  renderVideos();
}

function renderGalleryCards(items, group) {
  return items
    .map(
      (item, idx) => `<button type="button" class="project" data-gallery="${group}" data-index="${idx}">
        <span class="thumb"><img src="${esc(resolveAsset(item.src))}" alt="${esc(item.label)}" loading="lazy" /></span>
        <span class="project-title">${esc(item.label)}${arrowIcon}</span>
        <small>${group === "art" ? "Blender 3D Art" : "3D Printing"}</small>
      </button>`,
    )
    .join("");
}

function renderMaker({ art = [], printing = [] }) {
  const heroIndex = Math.max(
    0,
    art.findIndex((item) => item.src.endsWith("/Broken_Cube.png")),
  );
  const hero = art[heroIndex];

  const heroHtml = hero
    ? `<section class="feature" data-gallery="art" data-index="${heroIndex}">
        <div class="visual"><img src="${esc(resolveAsset(hero.src))}" alt="${esc(hero.label)}" /></div>
        <div>
          <span class="mono">Blender Art Workshop / ${art.length} renders &middot; ${printing.length} 3D prints</span>
          <h2>${esc(hero.label)}</h2>
          <p>Browse both the Blender Art Workshop and 3D Printing galleries directly below. Select any piece to open the lightbox.</p>
          <button type="button" class="pill" data-gallery="art" data-index="${heroIndex}">View render ${arrowIcon}</button>
        </div>
      </section>`
    : "";

  $("#projects").innerHTML = `${heroHtml}
    <nav class="gallery-jump" aria-label="Maker galleries">
      <button type="button" class="pill" data-jump="gallery-art">Blender Art Workshop (${art.length})</button>
      <button type="button" class="pill" data-jump="gallery-printing">3D Printing Gallery (${printing.length})</button>
    </nav>
    <section class="work-section" id="gallery-art">
      <div class="section-title">
        <div>
          <h2>Blender Art Workshop</h2>
          <p class="section-lead">Renders, material studies, lighting tests, and scene compositions.</p>
        </div>
        <span class="mono section-count">${art.length} pieces</span>
      </div>
      <div class="gallery">${renderGalleryCards(art, "art")}</div>
    </section>
    <section class="work-section" id="gallery-printing">
      <div class="section-title">
        <div>
          <h2>3D Printing Gallery</h2>
          <p class="section-lead">Functional prints, infill cutaways, calibration suites, and bench photos.</p>
        </div>
        <span class="mono section-count">${printing.length} pieces</span>
      </div>
      <div class="gallery">${renderGalleryCards(printing, "printing")}</div>
    </section>`;

  const openFromEvent = (target) => {
    const el = target.closest("[data-gallery]");
    if (!el) return;
    const list = el.dataset.gallery === "art" ? art : printing;
    openLightbox(list, Number(el.dataset.index));
  };

  all("[data-jump]", $("#projects")).forEach((btn) => {
    btn.onclick = () => {
      const target = document.getElementById(btn.dataset.jump);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    };
  });

  $("#projects").onclick = (event) => {
    if (event.target.closest("[data-jump]")) return;
    openFromEvent(event.target);
  };
}

function renderProjects(tab, portfolio) {
  $("#projects").onclick = null;
  if (tab === "systems") return renderSystems(portfolio);
  if (tab === "games") return renderGames(portfolio);
  return renderMaker(portfolio.lab || {});
}
