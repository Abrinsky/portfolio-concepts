"use strict";
const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const dialog = $("dialog");
const arrow = $("#contact svg").outerHTML;

function showDetail(title, content, type = "") {
  dialog.className = type;
  $("#detail").innerHTML = `<h2 id="dialog-title">${title}</h2>${content}`;
  dialog.showModal();
  dialog.scrollTop = 0;
}
$(".close").onclick = () => dialog.close();
dialog.onclick = (event) => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom
  )
    dialog.close();
};

function themeLabel() {
  $("#theme").title = $("#theme").ariaLabel =
    document.documentElement.dataset.theme === "paper"
      ? "Switch to Obsidian Dark"
      : "Switch to Warm Paper Light";
}
themeLabel();
$("#theme").onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "paper" ? "obsidian" : "paper";
  themeLabel();
  try {
    localStorage.setItem("portfolio-theme", root.dataset.theme);
  } catch {
    /* Storage can be disabled. */
  }
};

async function loadData() {
  if (location.protocol !== "file:") {
    try {
      return await Promise.all(
        ["portfolio", "model-bench"].map(async (name) => {
          const response = await fetch(`../data/${name}.json`);
          if (!response.ok) throw new Error(response.statusText);
          return response.json();
        }),
      );
    } catch {
      /* Use the same snapshot as the local edition. */
    }
  }
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "offline.js";
    script.onload = () => resolve(window.offlineData);
    script.onerror = reject;
    document.head.append(script);
  });
}

function resume({ profile, roles, skills }) {
  const links = profile.links.slice(0, 4);
  $("#contact").onclick = () =>
    showDetail(
      "Get in touch",
      links
        .map(
          ({ label, href, text }) =>
            `<a class="contact-link" href="${href}"><strong>${label.split(" / ")[0]}</strong><span>${text}</span>${arrow}</a>`,
        )
        .join(""),
      "contacts",
    );
  $("#print").onclick = () => window.print();
  $("#cv").innerHTML = `<div class="byline">${profile.location} ${links
    .slice(0, 3)
    .map(({ text, href }) => `<a href="${href}">${text}</a>`)
    .join("")}</div>
  <p>${profile.summary}</p><h2>Experience</h2>
  ${roles
    .map(
      (
        role,
      ) => `<article><div><h3>${role.org}</h3>${role.dates}<br>${role.location}</div>
  <div><strong>${role.title}</strong><ul>${role.bullets.map((line) => `<li>${line}</li>`).join("")}</ul></div></article>`,
    )
    .join("")}
  <h2>Skills</h2><p>${skills.join(" · ")}</p>`;
}

function maker({ art, printing }) {
  const images = [...art, ...printing];
  const picks = [
    ["Broken_Cube.png", "Broken Cube", "Blender / Lighting study"],
    ["BlockPeopleRenderDark.jpg", "Block People", "Blender / Character design"],
    ["dicetower.jpg", "Dice Tower", "3D print / Tabletop"],
    ["Pottery2.png", "Ceramic Pottery", "Blender / Materials"],
    ["foxcomplete.jpg", "Low-Poly Fox", "3D print / Figurine"],
    ["Fuegoh1.png", "Fuegoh", "Blender / Stylized render"],
    ["calibration.jpg", "Calibration Suite", "3D print / Tolerances"],
    ["Vox1.png", "Voxel Study", "Blender / Voxels"],
    ["mechanicalcar.jpg", "Mechanical Car", "3D print / Print in place"],
  ].map(([file, label, medium]) => ({
    ...images.find((image) => image.src.endsWith("/" + file)),
    label,
    medium,
  }));
  const archive = images.filter(
    (image) => !picks.some((item) => item.src === image.src),
  );
  const pieces = [...picks, ...archive];
  const photo = ({ src, label }) => `<img src=".${src}" alt="${label}">`;
  const card = (
    item,
  ) => `<button class="project" data-piece="${pieces.indexOf(item)}">
    <span class="thumb">${photo(item)}</span><span class="project-title">${item.label}${arrow}</span>
    <small>${item.medium || (item.src.includes("blender") ? "Blender" : "3D print")}</small></button>`;
  const next = $(".actions svg").outerHTML;
  $("#projects").innerHTML = `<section class="feature" data-piece="0">
    <div class="visual">${photo(picks[0])}</div><div><span class="mono">Blender / Lighting study</span>
    <h2>Broken Cube</h2><p>A study in contrast. I split a dark cube into pieces and let cyan light spill through the gaps.</p>
    <button class="pill">View render ${arrow}</button></div></section>
    <section class="more"><div class="section-title"><h2>From the workshop</h2>
    <div class="row controls"><button class="circle" id="prev" aria-label="Previous pieces">${next}</button>
    <button class="circle" id="next" aria-label="Next pieces">${next}</button></div></div>
    <div id="gallery" class="gallery" aria-live="polite"></div>
    <details><summary>Workshop archive <span>${archive.length} studies, drafts and process photos</span></summary>
    <div class="gallery" id="archive"></div></details></section>`;
  let offset = 0;
  function page(step) {
    offset = (offset + step + picks.length - 1) % (picks.length - 1);
    $("#gallery").innerHTML = picks
      .slice(1 + offset, 5 + offset)
      .map(card)
      .join("");
  }
  page(0);
  $("#prev").onclick = () => page(-4);
  $("#next").onclick = () => page(4);
  $("details").ontoggle = () => {
    if ($("details")?.open && !$("#archive").children.length)
      $("#archive").innerHTML = archive.map(card).join("");
  };
  $("#projects").onclick = (event) => {
    const target = event.target.closest("[data-piece]");
    if (target) {
      const item = pieces[target.dataset.piece];
      showDetail(item.label, photo(item), "lightbox");
    }
  };
}

function projects(tab, portfolio) {
  $("#projects").onclick = null;
  if (tab === "maker") return maker(portfolio.lab);
  const systems = tab === "systems";
  const role = (id) => portfolio.roles.find((r) => r.id === id);
  const clips = (engine) =>
    portfolio.lab.videos
      .filter((clip) => clip.engine === engine)
      .map(
        ({ src, label }) =>
          `<a class="textlink" href="${src}">${label} ${arrow}</a>`,
      )
      .join("");
  const entries = systems
    ? [
        [
          "Sioux City Foundry",
          "Quality systems / FileMaker ERP",
          "I lead the ISO 9001:2015 quality systems revival for the castings division. In an earlier role, I built FileMaker ERP tools for production and finance.",
          role("scf-current").bullets,
        ],
        [
          "Kanga Booking",
          "Lead engineer / Marketplace",
          role("kanga").summary,
          role("kanga").bullets,
        ],
        [
          "ProCam Services",
          "Shop floor / Full stack",
          role("procam").summary,
          role("procam").bullets,
        ],
        [
          "Multi-Agent AI Orchestration",
          "Developer tools / AI",
          portfolio.highlights.find((h) => h.tag === "AI Systems").summary,
          role("independent").bullets.slice(0, 1),
          '<a class="textlink" href="#lab">Compare models ' + arrow + "</a>",
        ],
      ]
    : [
        [
          "Sigil Forge",
          "Godot 4 / Procedural design",
          "I built a generator that turns a seed and a set of rules into repeatable geometric symbols in Godot and SVG.",
          [
            "Every spell shares the same visual grammar. Change the symmetry to see how a single motif can form different arrays.",
          ],
          '<a class="textlink" href="#lab/sigils">Try the generator ' +
            arrow +
            "</a>",
        ],
        [
          "Ventworks",
          "Minecraft / NeoForge",
          "An atmospheric simulation for caves and workshops. A safety lamp tells players which invisible gases are nearby.",
          [
            "A blue cap on the flame signals methane. Carbon dioxide makes the flame shrink.",
            "Hand bellows move gas through a space, and flues route smoke around beams.",
          ],
        ],
        [
          "Glob's Villager Tweaks",
          "Minecraft / Java",
          "Villagers share knowledge of nearby resources and adapt their jobs and daily routines to the town.",
          [
            "A bell anchors the town registry. Villagers share a cache of fields, beds and workstations.",
            "Farming, fishing and cooking form a connected food supply.",
          ],
        ],
        ...["Unity", "Unreal"].map((engine) => [
          engine + " studies",
          "Game engine / Prototypes",
          "A collection of " +
            engine +
            " gameplay experiments recorded during development.",
          [],
          clips(engine),
        ]),
      ];
  const [title, label, summary] = entries[0];
  $("#projects").innerHTML = `<section class="feature alt">
    <div class="visual diagram"><svg viewBox="0 0 96 100" aria-hidden="true"><use href="#art-${tab}"/></svg></div>
    <div><span class="mono">${label}</span><h2>${title}</h2><p>${summary}</p>
    <button class="pill" data-entry="0">${systems ? "Project details" : "Try the generator"} ${arrow}</button></div></section>
    <div class="stories">${entries
      .slice(1)
      .map(
        ([name, tag, description], i) =>
          `<button data-entry="${i + 1}"><span class="mono">${tag}</span><span class="project-title">${name}${arrow}</span>${description}</button>`,
      )
      .join("")}</div>`;
  all("[data-entry]").forEach(
    (button) =>
      (button.onclick = () => {
        const i = Number(button.dataset.entry);
        if (!systems && !i) {
          location.hash = "lab/sigils";
          return;
        }
        const [name, tag, description, notes, links = ""] = entries[i];
        showDetail(
          name,
          `<span class="mono">${tag}</span><p>${description}</p>${notes.map((note) => `<p>${note}</p>`).join("")}${links}`,
        );
      }),
  );
}

function route(portfolio) {
  dialog.close();
  const [view, sub] = location.hash.slice(1).split("/");
  const page = ["work", "lab", "resume"].includes(view) ? view : "home";
  const section =
    page === "work"
      ? ["systems", "games"].includes(sub)
        ? sub
        : "maker"
      : ["sigils", "dice"].includes(sub)
        ? sub
        : "bench";
  document.title = "Abe Galinsky | " + page[0].toUpperCase() + page.slice(1);
  all("[data-view]").forEach((el) => (el.hidden = el.dataset.view !== page));
  all("[data-tool]").forEach((el) => (el.hidden = el.dataset.tool !== section));
  all("nav a, .tabs a").forEach((a) => {
    if (a.hash === "#" + page || a.hash === `#${page}/${section}`)
      a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (page === "work") projects(section, portfolio);
  window.scrollTo(0, 0);
}

loadData().then(([portfolio, bench]) => {
  resume(portfolio);
  initBench(bench);
  initToys();
  route(portfolio);
  window.addEventListener("hashchange", () => {
    route(portfolio);
    $("main").focus({ preventScroll: true });
  });
});
