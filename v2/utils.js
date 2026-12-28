"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];

function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeHref(url) {
  const value = String(url || "").trim();
  if (/^(https?:|mailto:|#)/i.test(value)) return value;
  return "#";
}

function resolveAsset(src) {
  const value = String(src || "").trim();
  if (value.startsWith("./assets/")) return "../" + value.slice(2);
  if (value.startsWith("assets/")) return "../" + value;
  return value;
}

const dialog = $("dialog");
const arrowIcon = $("#contact svg").outerHTML;

let activeLightbox = null;

function showDetail(title, content, type = "") {
  activeLightbox = null;
  dialog.className = type;
  $("#detail").innerHTML = `<h2 id="dialog-title">${esc(title)}</h2>${content}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function openLightbox(items, index) {
  if (!Array.isArray(items) || !items.length) return;
  activeLightbox = { items, index };
  renderLightbox();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function renderLightbox() {
  if (!activeLightbox) return;
  const { items, index } = activeLightbox;
  const item = items[index];
  const src = resolveAsset(item.src);
  const label = esc(item.label);
  const total = items.length;
  dialog.className = "lightbox";
  $("#detail").innerHTML = `
    <div class="lightbox-head">
      <h2 id="dialog-title">${label}</h2>
      <span class="mono lightbox-count">${index + 1} / ${total}</span>
    </div>
    <figure class="lightbox-stage">
      <img src="${esc(src)}" alt="${label}" />
    </figure>
    <div class="lightbox-nav">
      <button type="button" class="pill" data-lb-step="-1" aria-label="Previous image">Previous</button>
      <span class="mono lightbox-hint">Use arrow keys to browse</span>
      <button type="button" class="pill" data-lb-step="1" aria-label="Next image">Next</button>
    </div>`;
  all("[data-lb-step]", $("#detail")).forEach((btn) => {
    btn.onclick = () => stepLightbox(Number(btn.dataset.lbStep));
  });
}

function stepLightbox(delta) {
  if (!activeLightbox) return;
  const len = activeLightbox.items.length;
  activeLightbox.index = (activeLightbox.index + delta + len) % len;
  renderLightbox();
}

$(".close").onclick = () => {
  activeLightbox = null;
  dialog.close();
};

dialog.addEventListener("close", () => {
  activeLightbox = null;
});

dialog.onclick = (event) => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom
  ) {
    dialog.close();
  }
};

window.addEventListener("keydown", (event) => {
  if (!dialog.open || !activeLightbox) return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    stepLightbox(1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    stepLightbox(-1);
  }
});
