const fs = require('fs');
const path = require('path');
const c = require('./content');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const list = (items) => `<ul>${items.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`;

const ICONS = {
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2 0-.4-.5-1.6.2-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>',
};

const contact = c.contactLines
  .flat()
  .map((i) => {
    const inner = `${ICONS[i.icon] || ''}<span>${esc(i.text)}</span>`;
    return i.url ? `<a class="ci" href="${i.url}">${inner}</a>` : `<span class="ci">${inner}</span>`;
  })
  .join('');

const [role, focus] = c.headline.split(' | ');

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Anuj Rana - Resume</title>
<style>
  @page { size: A4; margin: 0.35in 0.4in; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: 'Segoe UI', Inter, Arial, sans-serif; font-size: 9.5pt; line-height: 1.25; color: #1f2937; }
  a { color: #2563eb; text-decoration: none; }
  h1 { font-family: 'Segoe UI Black', 'Arial Black', 'Segoe UI', sans-serif; font-weight: 900; font-size: 27pt; line-height: 1.05; margin: 0; color: #111827; letter-spacing: 0.3px; }
  .headline { color: #2563eb; font-weight: 700; font-size: 12pt; margin: 3px 0 5px; }
  .headline .bar { color: #9ca3af; font-weight: 400; margin: 0 5px; }
  .contact { display: flex; justify-content: space-between; flex-wrap: nowrap; font-size: 9.5pt; padding-bottom: 7px; border-bottom: 3px solid #1f2937; }
  .ci { display: inline-flex; align-items: center; gap: 5px; color: #374151; white-space: nowrap; }
  .ci svg { width: 10px; height: 10px; color: #2563eb; flex: none; }
  .sep { color: #9ca3af; margin: 0 6px; }
  h2 { font-family: 'Segoe UI Black', 'Arial Black', 'Segoe UI', sans-serif; font-weight: 900; font-size: 11.5pt; letter-spacing: 1.2px; color: #111827; margin: 8px 0 3px; padding-bottom: 2px; border-bottom: 1px solid #d1d5db; break-after: avoid; }
  p { margin: 0; }
  .row { display: flex; justify-content: space-between; gap: 12px; margin-top: 4px; break-inside: avoid; }
  .row .dates { color: #4b5563; font-size: 9.5pt; white-space: nowrap; }
  .co { color: #2563eb; font-weight: 400; }
  .tech { color: #4b5563; font-size: 9.5pt; }
  .plinks { font-size: 9.5pt; }
  ul { margin: 2px 0 0; padding-left: 15px; }
  li { margin-bottom: 1px; padding-left: 2px; }
  li::marker { font-size: 8pt; }
  .skills { display: grid; grid-template-columns: 1.3in 1fr; gap: 2px 8px; }
  .skills b { white-space: nowrap; }
  .project { margin-top: 4px; break-inside: avoid; }
</style></head><body>
<h1>${esc(c.name)}</h1>
<div class="headline">${esc(role)}${focus ? `<span class="bar">|</span>${esc(focus)}` : ''}</div>
<div class="contact">${contact}</div>

<h2>PROFESSIONAL SUMMARY</h2>
<p>${esc(c.summary)}</p>

<h2>WORK EXPERIENCE</h2>
${c.experience
  .map(
    (j) => `<div class="row"><span><b>${esc(j.role)}</b> <span class="co">- ${esc(j.company)}</span></span><span class="dates">${esc(j.dates)}</span></div>${list(j.bullets)}`,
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
