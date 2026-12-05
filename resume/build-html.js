const fs = require('fs');
const path = require('path');
const c = require('./content');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const list = (items) => `<ul>${items.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`;

const contact = c.contactLines
  .map(
    (items) =>
      `<div>${items
        .map((i) => (i.url ? `<a href="${i.url}">${esc(i.text)}</a>` : `<span>${esc(i.text)}</span>`))
        .join('<span class="sep">•</span>')}</div>`,
  )
  .join('');

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Anuj Rana - Resume</title>
<style>
  @page { size: A4; margin: 0.35in 0.5in; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Inter, 'Segoe UI', Arial, sans-serif; font-size: 9.5pt; line-height: 1.27; color: #1f2937; }
  a { color: #2563eb; text-decoration: none; }
  h1 { font-size: 20pt; margin: 0; letter-spacing: 0.5px; }
  .headline { color: #2563eb; font-weight: 700; font-size: 11.5pt; margin: 2px 0 4px; }
  .contact { font-size: 9.5pt; padding-bottom: 6px; border-bottom: 2.5px solid #1f2937; }
  .sep { color: #9ca3af; margin: 0 7px; }
  h2 { font-size: 11pt; letter-spacing: 1px; margin: 8px 0 3px; padding-bottom: 2px; border-bottom: 1px solid #d1d5db; break-after: avoid; }
  p { margin: 0; }
  .row { display: flex; justify-content: space-between; gap: 12px; margin-top: 4px; break-inside: avoid; }
  .row .dates { color: #6b7280; font-size: 9.5pt; white-space: nowrap; }
  .co { color: #2563eb; }
  .tech { color: #6b7280; font-size: 9pt; }
  .plinks { font-size: 9pt; }
  ul { margin: 2px 0 0; padding-left: 16px; }
  li { margin-bottom: 1px; }
  .skills { display: grid; grid-template-columns: 1.25in 1fr; gap: 3px 8px; }
  .skills b { white-space: nowrap; }
  .project { margin-top: 4px; break-inside: avoid; }
</style></head><body>
<h1>${esc(c.name)}</h1>
<div class="headline">${esc(c.headline)}</div>
<div class="contact">${contact}</div>

<h2>PROFESSIONAL SUMMARY</h2>
<p>${esc(c.summary)}</p>

<h2>WORK EXPERIENCE</h2>
${c.experience
  .map(
    (j) => `<div class="row"><b>${esc(j.role)} <span class="co">- ${esc(j.company)}</span></b><span class="dates">${esc(j.dates)}</span></div>${list(j.bullets)}`,
  )
  .join('')}

<h2>KEY PROJECTS</h2>
${c.projects
  .map(
    (p) =>
      `<div class="project"><b>${esc(p.title)}</b><div class="tech">${esc(p.tech)}</div>${
        p.links
          ? `<div class="plinks">${p.links.map((l) => `<a href="${l.url}">${esc(l.text)}</a>`).join('<span class="sep">•</span>')}</div>`
          : ''
      }${list(p.bullets)}</div>`,
  )
  .join('')}

<h2>TECHNICAL SKILLS</h2>
<div class="skills">${c.skills.map(([k, v]) => `<b>${esc(k)}:</b><span>${esc(v)}</span>`).join('')}</div>

<h2>EDUCATION</h2>
${c.education
  .map((e) => `<div class="row"><span><b>${esc(e.degree)}</b> - ${esc(e.school)}</span><span class="dates">${esc(e.dates)}</span></div>`)
  .join('')}
</body></html>`;

const out = path.join(__dirname, 'resume.html');
fs.writeFileSync(out, html);
console.log('wrote', out);
