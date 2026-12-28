"use strict";

function initResume({ profile, roles, skills }) {
  const links = Array.isArray(profile.links) ? profile.links : [];
  let activeSkill = "";

  $("#contact").onclick = () =>
    showDetail(
      "Get in touch",
      links
        .map(
          ({ label, href, text }) =>
            `<a class="contact-link" href="${esc(safeHref(href))}"${
              /^https?:/i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ""
            }><strong>${esc(label)}</strong><span>${esc(text)}</span>${arrowIcon}</a>`,
        )
        .join(""),
      "contacts",
    );

  const footerLinks = $("#footer-links");
  if (footerLinks && links.length) {
    footerLinks.innerHTML = links
      .slice(0, 3)
      .map(
        ({ label, href }) =>
          `<a href="${esc(safeHref(href))}"${
            /^https?:/i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ""
          }>${esc(label)} ${arrowIcon}</a>`,
      )
      .join("");
  }

  function buildPlainText() {
    const lines = [
      `${profile.name} - ${profile.location}`,
      profile.headline,
      links.map((l) => `${l.label}: ${l.text}`).join(" | "),
      "",
      "SUMMARY",
      profile.summary,
      "",
      "EXPERIENCE",
    ];
    roles.forEach((role) => {
      lines.push(`${role.title} | ${role.org} (${role.location}) | ${role.dates}`);
      if (role.summary) lines.push(role.summary);
      role.bullets.forEach((b) => lines.push(`  - ${b}`));
      lines.push("");
    });
    lines.push("SKILLS: " + skills.join(", "));
    return lines.join("\n");
  }

  function render() {
    const matchCount = activeSkill
      ? roles.filter((r) => (r.tags || []).includes(activeSkill)).length
      : 0;
    $("#cv").innerHTML = `
      <div class="cv-headline">${esc(profile.headline)}</div>
      <div class="byline">
        <span>${esc(profile.location)}</span>
        ${links
          .map(
            ({ label, text, href }) =>
              `<a href="${esc(safeHref(href))}"${
                /^https?:/i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ""
              } aria-label="${esc(label)}">${esc(text)}</a>`,
          )
          .join("")}
      </div>
      <p class="cv-summary">${esc(profile.summary)}</p>
      <div class="cv-skills-head">
        <h2>Skills</h2>
        <div class="cv-filter-status no-print">
          ${
            activeSkill
              ? `<span class="mono">${matchCount} matching ${matchCount === 1 ? "role" : "roles"}</span>
                 <button type="button" class="pill sm" id="clear-skill">Clear filter</button>`
              : `<span class="mono">Select a skill to highlight matching roles</span>`
          }
        </div>
      </div>
      <div class="chip-row cv-skill-chips" role="group" aria-label="Filter roles by skill">
        ${skills
          .map(
            (skill) =>
              `<button type="button" class="chip${activeSkill === skill ? " active" : ""}" data-skill="${esc(skill)}" aria-pressed="${activeSkill === skill}">${esc(skill)}</button>`,
          )
          .join("")}
      </div>
      <p class="cv-skills-print">${esc(skills.join(" | "))}</p>
      <h2>Experience</h2>
      ${roles
        .map((role) => {
          const matched = activeSkill && (role.tags || []).includes(activeSkill);
          return `<article class="${matched ? "role-match" : ""}">
            <div class="role-meta">
              <h3>${esc(role.org)}</h3>
              <div class="mono role-dates">${esc(role.dates)}</div>
              <div class="role-loc">${esc(role.location)}</div>
              ${role.badge ? `<span class="tag-pill no-print">${esc(role.badge)}</span>` : ""}
            </div>
            <div>
              <strong>${esc(role.title)}</strong>
              ${role.summary ? `<p class="role-summary">${esc(role.summary)}</p>` : ""}
              <ul>${role.bullets.map((line) => `<li>${esc(line)}</li>`).join("")}</ul>
              ${
                Array.isArray(role.tags) && role.tags.length
                  ? `<div class="chip-row role-tags no-print">${role.tags
                      .map(
                        (tag) =>
                          `<span class="chip static${activeSkill === tag ? " active" : ""}">${esc(tag)}</span>`,
                      )
                      .join("")}</div>`
                  : ""
              }
            </div>
          </article>`;
        })
        .join("")}`;

    all("[data-skill]", $("#cv")).forEach((btn) => {
      btn.onclick = () => {
        activeSkill = activeSkill === btn.dataset.skill ? "" : btn.dataset.skill;
        render();
      };
    });
    const clearBtn = $("#clear-skill");
    if (clearBtn) {
      clearBtn.onclick = () => {
        activeSkill = "";
        render();
      };
    }
  }

  $("#print").onclick = () => window.print();
  const copyBtn = $("#copy-cv");
  if (copyBtn) {
    copyBtn.onclick = () => {
      const text = buildPlainText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => {
            const prev = copyBtn.textContent;
            copyBtn.textContent = "Copied!";
            setTimeout(() => {
              copyBtn.textContent = prev;
            }, 1800);
          })
          .catch(() => {
            showDetail("Plain-text resume", `<pre class="plain-cv">${esc(text)}</pre>`);
          });
      } else {
        showDetail("Plain-text resume", `<pre class="plain-cv">${esc(text)}</pre>`);
      }
    };
  }

  render();
}
