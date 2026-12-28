# Engineering Standards

This repository hosts static HTML, CSS, and vanilla JavaScript portfolio builds (`index.html` at the root and the `v2/` edition) backed by shared JSON data in `data/`.

## Single Source of Truth

- Keep all public profile, role, highlight, gallery, and video content in `data/portfolio.json`.
- Keep all AI Model Bench definitions, scores, notes, confidence metadata, and pricing source links in `data/model-bench.json`.
- Do not hardcode private, unpublished, or internal project names or duplicate summary/stat data in HTML or JS.
- After editing either JSON file, run `node v2/snapshot.cjs` to refresh `v2/offline.js` for `file://` and offline fallback loading.

## Code Organization

- Keep files focused and modular (soft cap around 600 to 800 lines). Extract cohesive helpers instead of growing a single script or stylesheet indefinitely.
- Reuse shared browser modules in `js/` (such as `js/sigil-toy.js` and `js/model-bench.js`) where logic overlaps between versions.
- Escape user-controlled strings and JSON-sourced text before inserting into HTML or SVG attributes.

## Copy & Terminology

- Do not use em dashes or en dashes in code, copy, or comments. Use hyphens, colons, or parentheses instead.
- In Sigil Forge copy, labels, comments, and exports, always refer to generated graphics as "arrays", never "circles".

## Verification

Before opening a pull request:
- Parse `data/portfolio.json` and `data/model-bench.json` to confirm valid JSON.
- Run `node --check` on every modified JavaScript file.
- Verify all referenced local asset paths exist on disk.
- Check modified files for unintended em/en dashes, private project names, or incorrect Sigil Forge terminology.
