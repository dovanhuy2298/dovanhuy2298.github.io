// Builds assets/cv/DoVanHuy-CV(.docx|.pdf), DoVanHuy-CV-vi, and the Tech Lead variants (-techlead, -vi-techlead)
// from cv-data.js + cv-data.vi.js + cv-data.techlead.js.
// Usage: npm run build:cv
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, TabStopType,
  AlignmentType, LevelFormat, BorderStyle
} = require('docx');
const base = require('../cv-data.js');
const { vi, localizeData } = require('../cv-data.vi.js');
const { applyTechLead } = require('../cv-data.techlead.js');

// Active language data; set per language in main() before the builders run.
let profile, skills, experiences, courses;
const LANGS = [
  { code: 'en', suffix: '', htmlLang: 'en', serif: 'Georgia', labels: {
    summary: 'Summary', skills: 'Skills', experience: 'Experience', earlier: 'Earlier projects',
    education: 'Education', courses: 'Courses', tech: 'Tech', description: 'Description', responsibilities: 'Responsibilities', familiar: 'familiar', dob: 'DOB', year: 'year', years: 'years' } },
  // Georgia has no stacked-diacritic capitals (e.g. Ắ, Ấ), so Vietnamese uses Cambria.
  { code: 'vi', suffix: '-vi', htmlLang: 'vi', serif: 'Cambria', labels: vi.labels }
];


const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'cv');
const BASE = 'DoVanHuy-CV';
const FULL_ENTRIES = 99; // entries up to this index keep description + full bullets; the rest become one line
const ACCENT = 'C96442';
const MUTED = '5F5E59';

const coreSkills = skill => skill.items.filter(i => i.stars >= 4).map(i => i.name);
const familiarSkills = skill => skill.items.filter(i => i.stars < 4).map(i => i.name);
const hasYears = skill => skill.items.some(i => i.years);
const yearsText = (i, L) => i.years + ' ' + (i.years === 1 ? L.year : L.years);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------------------------------------------------------------- DOCX
function buildDocx(L) {
  const FONT = 'Calibri';
  const SERIF = L.serif;
  const WIDTH = 11906 - 2 * 850; // A4 minus margins, in twips

  const run = (text, o = {}) => new TextRun({ text, font: FONT, size: 19, ...o });
  const link = (text, url) => new ExternalHyperlink({
    link: url,
    children: [new TextRun({ text, font: FONT, size: 19, color: ACCENT, style: 'Hyperlink' })]
  });

  const heading = text => new Paragraph({
    spacing: { before: 200, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 2 } },
    keepNext: true,
    children: [new TextRun({ text: text.toUpperCase(), font: SERIF, size: 20, bold: true, color: ACCENT, characterSpacing: 20 })]
  });

  const bullet = text => new Paragraph({
    numbering: { reference: 'bullets', level: 0 },
    spacing: { after: 20 },
    children: [run(text)]
  });

  const entryTitle = (title, date) => new Paragraph({
    spacing: { before: 100, after: 0 },
    keepNext: true,
    tabStops: [{ type: TabStopType.RIGHT, position: WIDTH }],
    children: [
      new TextRun({ text: title, font: SERIF, size: 21, bold: true }),
      new TextRun({ text: '\t' + date, font: FONT, size: 18, color: MUTED })
    ]
  });

  const children = [];

  children.push(new Paragraph({
    spacing: { after: 20 },
    children: [new TextRun({ text: profile.name, font: SERIF, size: 52 })]
  }));
  children.push(new Paragraph({
    spacing: { after: 60 },
    children: [new TextRun({ text: profile.tagline, font: FONT, size: 22, color: ACCENT })]
  }));
  children.push(new Paragraph({
    spacing: { after: 100 },
    children: [
      link(profile.email, 'mailto:' + profile.email), run('  |  '),
      link(profile.phone, 'tel:' + profile.phoneHref), run('  |  '),
      run(profile.location), run('  |  '),
      run(L.dob + ': ' + profile.dob), run('  |  '),
      link('github.com/dovanhuy2298', profile.github), run('  |  '),
      link('linkedin.com/in/dovanhuy2298', profile.linkedin)
    ]
  }));

  children.push(heading(L.summary));
  children.push(new Paragraph({ spacing: { after: 40 }, children: [run(profile.summary)] }));

  children.push(heading(L.skills));
  skills.forEach(skill => {
    if (hasYears(skill)) {
      children.push(new Paragraph({ spacing: { before: 60, after: 20 }, keepNext: true, children: [run(skill.name, { bold: true })] }));
      skill.items.forEach(i => children.push(new Paragraph({
        spacing: { after: 10 },
        indent: { left: 220 },
        tabStops: [{ type: TabStopType.RIGHT, position: WIDTH }],
        children: i.years ? [run(i.name), run('	' + i.level + ' · ' + yearsText(i, L), { color: MUTED, size: 18 })] : [run(i.name)]
      })));
      return;
    }
    const fam = familiarSkills(skill);
    children.push(new Paragraph({
      spacing: { after: 30 },
      children: [
        run(skill.name + ': ', { bold: true }),
        run(coreSkills(skill).join(', ')),
        ...(fam.length ? [run('  (' + L.familiar + ': ' + fam.join(', ') + ')', { color: MUTED })] : [])
      ]
    }));
  });

  children.push(heading(L.experience + ' · ' + profile.company));
  experiences.slice(0, FULL_ENTRIES).forEach(exp => {
    children.push(entryTitle(exp.project + ' - ' + exp.company, exp.date));
    children.push(new Paragraph({
      spacing: { after: 30 }, keepNext: true,
      children: [run(exp.role, { color: ACCENT, italics: true })]
    }));
    children.push(new Paragraph({
      spacing: { after: 20 }, keepNext: true,
      children: [run(L.description + ': ', { bold: true, color: ACCENT }), run(exp.description, { color: MUTED })]
    }));
    children.push(new Paragraph({
      spacing: { after: 10 }, keepNext: true,
      children: [run(L.responsibilities + ':', { bold: true, color: ACCENT })]
    }));
    exp.highlights.forEach(h => children.push(bullet(h)));
    children.push(new Paragraph({
      spacing: { before: 20, after: 40 },
      children: [run(L.tech + ': ', { bold: true, size: 19, color: ACCENT }), run(exp.stack.join(', '), { bold: true, size: 19, color: '1F1E1D' })]
    }));
  });

  if (experiences.length > FULL_ENTRIES) children.push(new Paragraph({
    spacing: { before: 120, after: 40 }, keepNext: true,
    children: [new TextRun({ text: L.earlier, font: SERIF, size: 21, bold: true })]
  }));
  experiences.slice(FULL_ENTRIES).forEach(exp => {
    children.push(new Paragraph({
      spacing: { after: 20 },
      tabStops: [{ type: TabStopType.RIGHT, position: WIDTH }],
      children: [
        run(exp.project + ' - ' + exp.company, { bold: true }), run(' · ' + exp.role, { color: MUTED }),
        run('\t' + exp.date, { size: 18, color: MUTED })
      ]
    }));
  });

  children.push(heading(L.education));
  children.push(entryTitle(profile.education.school, profile.education.date));
  children.push(new Paragraph({
    spacing: { after: 20 },
    children: [run(profile.education.degree, { color: ACCENT, italics: true })]
  }));

  children.push(heading(L.courses));
  courses.forEach(c => {
    children.push(new Paragraph({
      spacing: { after: 20 },
      children: [run(c.title, { bold: true }), run(` (${c.platform}) — ${c.items.join('; ')}`, { color: MUTED })]
    }));
  });

  return new Document({
    creator: profile.name,
    title: `${profile.name} - CV`,
    styles: { default: { document: { run: { font: FONT, size: 19 } } } },
    numbering: {
      config: [{
        reference: 'bullets',
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 360, hanging: 220 } }, run: { color: ACCENT } }
        }]
      }]
    },
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 760, bottom: 760, left: 850, right: 850 } } },
      children
    }]
  });
}

// ---------------------------------------------------------------- PDF (HTML -> Edge/Chrome)
function buildHtml(L) {
  const skillRows = skills.map(skill => {
    if (hasYears(skill)) {
      return '<p class="skillhead"><b>' + esc(skill.name) + '</b></p>' + skill.items.map(i =>
        '<div class="row skill"><span>' + esc(i.name) + '</span><span class="muted small">' + (i.years ? esc(i.level + ' · ' + yearsText(i, L)) : '') + '</span></div>').join('');
    }
    const fam = familiarSkills(skill);
    return `<p><b>${esc(skill.name)}:</b> ${esc(coreSkills(skill).join(', '))}` +
      (fam.length ? ` <span class="muted">(${esc(L.familiar)}: ${esc(fam.join(', '))})</span>` : '') + '</p>';
  }).join('');

  const full = experiences.slice(0, FULL_ENTRIES).map(exp => `
    <div class="entry">
      <div class="row"><h3>${esc(exp.project)} <span class="muted co">- ${esc(exp.company)}</span></h3><span class="muted small">${esc(exp.date)}</span></div>
      <div class="role">${esc(exp.role)}</div>
      <p class="desc"><span class="techlabel lbl">${esc(L.description)}:</span> <span class="muted">${esc(exp.description)}</span></p>
      <p class="desc lbl techlabel">${esc(L.responsibilities)}:</p>
      <ul>${exp.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul>
      <div class="techline"><span class="techlabel">${esc(L.tech)}:</span> ${esc(exp.stack.join(', '))}</div>
    </div>`).join('');

  const earlier = experiences.slice(FULL_ENTRIES).map(exp => `
    <div class="row"><span><b>${esc(exp.project)} - ${esc(exp.company)}</b> <span class="muted">· ${esc(exp.role)}</span></span><span class="muted small">${esc(exp.date)}</span></div>`).join('');

  const courseRows = courses.map(c =>
    `<p><b>${esc(c.title)}</b> <span class="muted">(${esc(c.platform)}) — ${esc(c.items.join('; '))}</span></p>`).join('');

  return `<!doctype html><html lang="${L.htmlLang}"><head><meta charset="utf-8"><title>${esc(profile.name)} - CV</title>
<style>
  @page { size: A4; margin: 13mm 15mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 9.2pt/1.34 Calibri, 'Segoe UI', Arial, sans-serif; color: #1f1e1d; }
  h1, h2, h3 { font-family: ${L.serif}, Georgia, 'Times New Roman', serif; margin: 0; }
  h1 { font-size: 26pt; font-weight: 400; line-height: 1.1; }
  h2 { font-size: 10pt; letter-spacing: .12em; text-transform: uppercase; color: ${'#' + ACCENT};
       border-bottom: 1.2px solid ${'#' + ACCENT}; padding-bottom: 2px; margin: 12px 0 5px; break-after: avoid; }
  h3 { font-size: 10.5pt; }
  .co { font-family: inherit; font-size: 8.5pt; font-weight: 400; }
  p { margin: 0 0 2px; }
  a { color: ${'#' + ACCENT}; text-decoration: none; }
  .tagline { color: ${'#' + ACCENT}; font-size: 11pt; margin: 2px 0 4px; }
  .techline { font-size: 9.2pt; font-weight: 600; color: #1f1e1d; margin-top: 2px; }
  .techlabel { color: #${ACCENT}; }
  .muted { color: #${MUTED}; }
  .small { font-size: 9pt; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 1px; }
  .entry { margin-top: 6px; break-inside: avoid; }
  .skillhead { margin-top: 4px; }
  .skill { padding-left: 11px; }
  .desc { margin-bottom: 2px; }
  .lbl { font-weight: 700; }
  .role { color: ${'#' + ACCENT}; font-style: italic; margin-bottom: 2px; }
  ul { margin: 0; padding-left: 14px; }
  li { margin-bottom: 1px; }
  li::marker { color: ${'#' + ACCENT}; }
  h3.sub { margin: 8px 0 3px; }
</style></head><body>
  <h1>${esc(profile.name)}</h1>
  <div class="tagline">${esc(profile.tagline)}</div>
  <div class="small"><a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a> &nbsp;|&nbsp;
    <a href="tel:${esc(profile.phoneHref)}">${esc(profile.phone)}</a> &nbsp;|&nbsp; ${esc(profile.location)} &nbsp;|&nbsp; ${esc(L.dob)}: ${esc(profile.dob)} &nbsp;|&nbsp;
    <a href="${esc(profile.github)}">github.com/dovanhuy2298</a> &nbsp;|&nbsp;
    <a href="${esc(profile.linkedin)}">linkedin.com/in/dovanhuy2298</a></div>
  <h2>${esc(L.summary)}</h2><p>${esc(profile.summary)}</p>
  <h2>${esc(L.skills)}</h2>${skillRows}
  <h2>${esc(L.experience)} · ${esc(profile.company)}</h2>${full}
  ${earlier ? `<h3 class="sub">${esc(L.earlier)}</h3>${earlier}` : ""}
  <h2>${esc(L.education)}</h2>
  <div class="row"><h3>${esc(profile.education.school)}</h3><span class="muted small">${esc(profile.education.date)}</span></div>
  <div class="role">${esc(profile.education.degree)}</div>
  <h2>${esc(L.courses)}</h2>${courseRows}
</body></html>`;
}

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/google-chrome', '/usr/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  ].filter(Boolean);
  const found = candidates.find(p => fs.existsSync(p));
  if (!found) throw new Error('No Edge/Chrome found. Set CHROME_PATH to build the PDF.');
  return found;
}

// Edge may exit before the PDF is fully flushed: wait until it exists and its size is stable.
async function waitForFile(file, timeoutMs) {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const deadline = Date.now() + timeoutMs;
  let last = -1;
  while (Date.now() < deadline) {
    const size = fs.existsSync(file) ? fs.statSync(file).size : -1;
    if (size > 0 && size === last) return;
    last = size;
    await sleep(500);
  }
  throw new Error('PDF was not produced: ' + file);
}

async function buildLanguage(lang, variant) {
  let data = lang.code === 'en' ? base : localizeData(base, vi);
  if (variant) data = applyTechLead(data, lang.code);
  ({ profile, skills, experiences, courses } = data);
  const L = { ...lang.labels, htmlLang: lang.htmlLang, serif: lang.serif };

  const name = BASE + lang.suffix + (variant ? '-' + variant : '');
  const docxPath = path.join(OUT, name + '.docx');
  fs.writeFileSync(docxPath, await Packer.toBuffer(buildDocx(L)));
  console.log('wrote', path.relative(ROOT, docxPath));

  const htmlPath = path.join(OUT, `_cv${lang.suffix}${variant ? '-' + variant : ''}.html`);
  const pdfPath = path.join(OUT, name + '.pdf');
  fs.writeFileSync(htmlPath, buildHtml(L));
  fs.rmSync(pdfPath, { force: true });
  try {
    execFileSync(findBrowser(), [
      '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
      '--user-data-dir=' + path.join(OUT, '_profile'),
      '--print-to-pdf=' + pdfPath, 'file:///' + htmlPath.replace(/\\/g, '/')
    ], { stdio: 'ignore', timeout: 60000 });
    await waitForFile(pdfPath, 30000);
  } finally {
    if (!process.env.CV_KEEP_HTML) fs.rmSync(htmlPath, { force: true });
    fs.rmSync(path.join(OUT, '_profile'), { recursive: true, force: true });
  }
  console.log('wrote', path.relative(ROOT, pdfPath));
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  for (const variant of [null, 'techlead'])
    for (const lang of LANGS) await buildLanguage(lang, variant);
}

main().catch(err => { console.error(err); process.exit(1); });
