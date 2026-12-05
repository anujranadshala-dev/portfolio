const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, TabStopType, LevelFormat,
  AlignmentType, BorderStyle,
} = require('docx');
const c = require('./content');

const FONT = 'Arial';
const BLUE = '2563EB';
const DARK = '1F2937';
const GREY = '6B7280';
const PAGE_W = 11906; // A4
const MARGIN = 864; // 0.6in, same as the original resume
const RIGHT = PAGE_W - MARGIN * 2;

const run = (text, opts = {}) => new TextRun({ text, font: FONT, size: 20, color: DARK, ...opts });

const sectionHeading = (text) =>
  new Paragraph({
    spacing: { before: 200, after: 80 },
    keepNext: true,
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: 'D1D5DB', space: 2 } },
    children: [run(text, { bold: true, size: 22, characterSpacing: 20 })],
  });

const bullet = (text) =>
  new Paragraph({
    numbering: { reference: 'bullets', level: 0 },
    spacing: { after: 30 },
    children: [run(text)],
  });

const titleLine = (left, rightText) =>
  new Paragraph({
    tabStops: [{ type: TabStopType.RIGHT, position: RIGHT }],
    spacing: { before: 100, after: 40 },
    keepNext: true,
    children: [...left, run('\t' + rightText, { color: GREY, size: 19 })],
  });

const contactRuns = (items) => {
  const runs = [];
  items.forEach((item, i) => {
    if (i) runs.push(run('  •  ', { color: GREY, size: 19 }));
    const r = run(item.text, { color: item.url ? BLUE : DARK, size: 19 });
    runs.push(item.url ? new ExternalHyperlink({ link: item.url, children: [r] }) : r);
  });
  return runs;
};
const lastLine = c.contactLines.length - 1;
const contactParagraphs = c.contactLines.map(
  (items, i) =>
    new Paragraph({
      spacing: { after: i === lastLine ? 80 : 20 },
      ...(i === lastLine && {
        border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: DARK, space: 4 } },
      }),
      children: contactRuns(items),
    }),
);

const children = [
  new Paragraph({ spacing: { after: 40 }, children: [run(c.name, { bold: true, size: 44 })] }),
  new Paragraph({ spacing: { after: 40 }, children: [run(c.headline, { bold: true, size: 23, color: BLUE })] }),
  ...contactParagraphs,

  sectionHeading('PROFESSIONAL SUMMARY'),
  new Paragraph({ spacing: { after: 40 }, children: [run(c.summary)] }),

  sectionHeading('WORK EXPERIENCE'),
  ...c.experience.flatMap((job) => [
    titleLine([run(job.role, { bold: true }), run(' - ' + job.company, { bold: true, color: BLUE })], job.dates),
    ...job.bullets.map(bullet),
  ]),

  sectionHeading('KEY PROJECTS'),
  ...c.projects.flatMap((p) => [
    new Paragraph({ spacing: { before: 100, after: 0 }, keepNext: true, children: [run(p.title, { bold: true })] }),
    new Paragraph({ spacing: { after: 30 }, keepNext: true, children: [run(p.tech, { color: GREY, size: 19 })] }),
    ...(p.links
      ? [new Paragraph({ spacing: { after: 30 }, keepNext: true, children: contactRuns(p.links) })]
      : []),
    ...p.bullets.map(bullet),
  ]),

  sectionHeading('TECHNICAL SKILLS'),
  ...c.skills.map(
    ([label, value]) =>
      new Paragraph({
        tabStops: [{ type: TabStopType.LEFT, position: 2000 }],
        indent: { left: 2000, hanging: 2000 },
        spacing: { after: 50 },
        children: [run(label + ':', { bold: true }), run('\t' + value)],
      }),
  ),

  sectionHeading('EDUCATION'),
  ...c.education.map((e) =>
    titleLine([run(e.degree, { bold: true }), run(' - ' + e.school)], e.dates),
  ),
];

const doc = new Document({
  creator: 'Anuj Rana',
  title: 'Anuj Rana - Resume',
  styles: { default: { document: { run: { font: FONT, size: 20 } } } },
  numbering: {
    config: [
      {
        reference: 'bullets',
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: '•',
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 300, hanging: 200 } } },
          },
        ],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: { size: { width: PAGE_W, height: 16838 }, margin: { top: 720, bottom: 720, left: MARGIN, right: MARGIN } },
      },
      children,
    },
  ],
});

const out = process.argv[2] || path.join(__dirname, 'Anuj-Rana-Resume.docx');
Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(out, buf);
  console.log('wrote', out);
});
