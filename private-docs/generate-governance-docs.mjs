#!/usr/bin/env node
/**
 * WARFRAME ARSENAL — PRIVATE GOVERNANCE & TECHNICAL DOCS GENERATOR
 *
 * Genera in modo coordinato dalla sorgente unica (`governance-docs-data.mjs`)
 * tutti i 9 documenti privati mancanti sia in formato `.md` (per AI & Git diff)
 * sia in formato `.pdf` A4 stilizzato 1:1 nello stile del Technical Brand Book
 * (Orokin Chiaro + Void Scuro, Chakra Petch, JetBrains Mono, icona ufficiale).
 *
 * Uso:
 *   node private-docs/generate-governance-docs.mjs
 *   node private-docs/generate-governance-docs.mjs --keep-html
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { GOVERNANCE_DOCS } from './governance-docs-data.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const KEEP_HTML = process.argv.includes('--keep-html');

function readFaviconDataUri() {
  const faviconPath = path.join(ROOT_DIR, 'public', 'favicon.ico');
  if (!fs.existsSync(faviconPath)) return '';
  const buf = fs.readFileSync(faviconPath);
  return `data:image/x-icon;base64,${buf.toString('base64')}`;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function formatInlineCodeHtml(str) {
  const escaped = escapeHtml(str);
  return escaped.replace(/`([^`]+)`/g, '<code>$1</code>');
}

function buildMarkdown(doc, today) {
  const lines = [];
  lines.push(`# ${doc.id} — ${doc.title}`);
  lines.push('');
  lines.push(`> **${doc.kicker}**  `);
  lines.push(`> Aggiornato: \`${today}\` • Stato: \`${doc.badge}\` • Cartella: \`private-docs/\` (esclusa dal deploy pubblico \`dist/\`)`);
  lines.push('');
  lines.push(`- **Funzione**: ${doc.roleSummary}`);
  lines.push(`- **Come si usa**: ${doc.whenToUse}`);
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push(`## ${doc.hero.heading}`);
  lines.push('');
  lines.push(doc.hero.text);
  lines.push('');

  for (const sec of doc.sections) {
    lines.push(`## ${sec.tag}`);
    lines.push('');

    if (sec.layout === 'table') {
      lines.push(`| ${sec.columns.join(' | ')} |`);
      lines.push(`| ${sec.columns.map(() => '---').join(' | ')} |`);
      for (const row of sec.rows) {
        lines.push(`| ${row.map((c) => String(c).replace(/\|/g, '\\|')).join(' | ')} |`);
      }
      lines.push('');
    } else if (sec.layout === 'grid-2') {
      for (const card of sec.cards) {
        lines.push(`### ${card.title} (${card.badge})`);
        lines.push('');
        for (const b of card.bullets) {
          lines.push(`- ${b}`);
        }
        lines.push('');
      }
    } else if (sec.layout === 'code-and-rules') {
      lines.push(`**${sec.codeLabel}**`);
      lines.push('');
      lines.push('```text');
      lines.push(sec.code);
      lines.push('```');
      lines.push('');
      lines.push(`**${sec.rulesTitle}**`);
      lines.push('');
      for (const b of sec.bullets) {
        lines.push(`- ${b}`);
      }
      lines.push('');
    }
  }

  return lines.join('\n');
}

function renderPillClass(tone) {
  switch (tone) {
    case 'gold':
      return 'pill pill-gold-dark';
    case 'cyan':
      return 'pill pill-cyan-dark';
    case 'emerald':
      return 'pill pill-emerald-dark';
    case 'fuchsia':
      return 'pill pill-fuchsia-dark';
    case 'gold-light':
      return 'pill pill-gold-light';
    case 'cyan-light':
      return 'pill pill-cyan-light';
    case 'emerald-light':
      return 'pill pill-emerald-light';
    default:
      return 'pill pill-gold-dark';
  }
}

function renderHeroClass(theme) {
  if (theme === 'orokin-gold') return 'orokin-card-gold tenno-chamfer avoid-break';
  if (theme === 'void-cyan') return 'void-box-cyan tenno-chamfer avoid-break';
  return 'void-box tenno-chamfer avoid-break';
}

function renderSectionHtml(sec) {
  if (sec.layout === 'table') {
    const ths = sec.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('');
    const trs = sec.rows
      .map(
        (row) =>
          `<tr>${row
            .map((cell, idx) =>
              idx === 0
                ? `<td class="font-mono"><strong>${formatInlineCodeHtml(cell)}</strong></td>`
                : `<td>${formatInlineCodeHtml(cell)}</td>`
            )
            .join('')}</tr>`
      )
      .join('\n');

    return `
    <div class="orokin-card avoid-break">
      <div class="sec-tag"><span class="dot-cyan"></span> ${escapeHtml(sec.tag)}</div>
      <table class="tenno-table">
        <thead><tr>${ths}</tr></thead>
        <tbody>${trs}</tbody>
      </table>
    </div>`;
  }

  if (sec.layout === 'grid-2') {
    const cardsHtml = sec.cards
      .map((card) => {
        const isVoid = card.style === 'void';
        const boxClass = isVoid ? 'void-box avoid-break' : 'orokin-card-gold avoid-break';
        const tagClass = isVoid ? 'sec-tag sec-tag-light' : 'sec-tag';
        const titleColor = isVoid ? '#ffffff' : '#0f172a';
        const liColor = isVoid ? '#cbd5e1' : '#334155';
        const itemsHtml = card.bullets
          .map((b) => `<li>${formatInlineCodeHtml(b)}</li>`)
          .join('');
        return `
        <div class="${boxClass}">
          <div class="${tagClass}"><span class="dot-cyan"></span> ${escapeHtml(card.badge)}</div>
          <h3 class="card-title" style="color:${titleColor};">${escapeHtml(card.title)}</h3>
          <ul class="compact-list" style="color:${liColor};">${itemsHtml}</ul>
        </div>`;
      })
      .join('\n');

    return `
    <div class="avoid-break">
      <div class="sec-tag"><span class="dot-cyan"></span> ${escapeHtml(sec.tag)}</div>
      <div class="grid-2">${cardsHtml}</div>
    </div>`;
  }

  if (sec.layout === 'code-and-rules') {
    const bulletsHtml = sec.bullets
      .map((b) => `<li>${formatInlineCodeHtml(b)}</li>`)
      .join('');
    return `
    <div class="avoid-break">
      <div class="sec-tag"><span class="dot-cyan"></span> ${escapeHtml(sec.tag)}</div>
      <div class="grid-12">
        <div class="col-7">
          <div class="code-label">${escapeHtml(sec.codeLabel)}</div>
          <pre class="code-block">${escapeHtml(sec.code)}</pre>
        </div>
        <div class="col-5 orokin-card-gold">
          <div class="sec-tag"><span class="dot-cyan"></span> ${escapeHtml(sec.rulesTitle)}</div>
          <ul class="compact-list">${bulletsHtml}</ul>
        </div>
      </div>
    </div>`;
  }

  return '';
}

function buildStyledHtml(doc, { faviconUri, today }) {
  const heroTheme = doc.hero.theme || 'void';
  const isHeroLight = heroTheme === 'orokin-gold';
  const heroHeadingColor = isHeroLight ? '#0f172a' : '#ffffff';
  const heroTextColor = isHeroLight ? '#334155' : '#cbd5e1';

  const pillsHtml = doc.hero.pills
    .map((p) => `<span class="${renderPillClass(p.tone)}">${escapeHtml(p.label)}</span>`)
    .join('\n');

  const sectionsHtml = doc.sections.map(renderSectionHtml).join('\n');

  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="UTF-8" />
<title>Warframe Arsenal — ${escapeHtml(doc.id)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Rajdhani:wght@600;700&display=swap" rel="stylesheet" />
<style>
  @page {
    size: A4 portrait;
    margin: 7.5mm 8.5mm 8mm 8.5mm;
  }

  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  html, body {
    margin: 0;
    padding: 0;
    background: #f1f3f7;
    color: #0f172a;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 8.2pt;
    line-height: 1.32;
  }

  .doc-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  .avoid-break {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .font-chakra { font-family: 'Chakra Petch', 'Rajdhani', sans-serif; }
  .font-tenno  { font-family: 'Rajdhani', 'Chakra Petch', sans-serif; }
  .font-mono   { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace; }

  code {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.1pt;
    background: rgba(15, 23, 42, 0.08);
    padding: 0.5px 3px;
    border-radius: 3px;
    color: #0369a1;
  }
  .void-box code, .void-box-cyan code {
    background: rgba(255, 255, 255, 0.1);
    color: #67e8f9;
  }

  /* Running top header (Brand Book identical geometry) */
  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding-bottom: 5px;
    border-bottom: 2px solid #c5a059;
  }
  .ph-left {
    display: flex;
    align-items: center;
    gap: 9px;
    min-width: 0;
  }
  .ph-logo {
    width: 24px;
    height: 24px;
    border-radius: 5px;
    border: 1.5px solid #c5a059;
    background: #080c12;
    object-fit: cover;
    flex-shrink: 0;
  }
  .ph-kicker {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 7.1pt;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #8d6928;
  }
  .ph-title {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 12.2pt;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #0f172a;
    line-height: 1.1;
  }
  .ph-right {
    text-align: right;
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.8pt;
    color: #475569;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .ph-badge {
    display: inline-block;
    padding: 2px 7px;
    border-radius: 4px;
    background: #060b14;
    color: #ffd54f;
    border: 1px solid #c5a059;
    font-weight: 700;
    font-size: 6.8pt;
    margin-bottom: 2px;
    white-space: nowrap;
  }

  /* Surfaces: Orokin Chiaro vs Void Scuro */
  .orokin-card {
    background: #ffffff;
    border: 1.5px solid #cbd5e1;
    border-radius: 9px;
    padding: 7px 10px;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);
  }
  .orokin-card-gold {
    background: linear-gradient(135deg, #ffffff 0%, #fbf8f1 100%);
    border: 1.5px solid #c5a059;
    border-radius: 9px;
    padding: 7px 10px;
  }
  .void-box {
    background: linear-gradient(135deg, #060b14 0%, #0b1220 100%);
    border: 1.5px solid #c5a059;
    border-radius: 10px;
    padding: 8.5px 11px;
    color: #e2e8f0;
  }
  .void-box-cyan {
    background: linear-gradient(135deg, #050a14 0%, #0a1626 100%);
    border: 1.5px solid #0284c7;
    border-radius: 10px;
    padding: 8.5px 11px;
    color: #e2e8f0;
  }
  .tenno-chamfer {
    clip-path: polygon(
      0 10px, 10px 0, calc(100% - 10px) 0, 100% 10px,
      100% calc(100% - 10px), calc(100% - 10px) 100%,
      10px 100%, 0 calc(100% - 10px)
    );
  }

  /* Badges & Labels */
  .sec-tag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: 'Chakra Petch', sans-serif;
    font-size: 7.1pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.09em;
    color: #8d6928;
    margin-bottom: 3px;
  }
  .sec-tag-light {
    color: #ffd54f;
  }
  .dot-cyan {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #0369a1;
    display: inline-block;
  }
  .void-box .dot-cyan, .void-box-cyan .dot-cyan {
    background: #00e5ff;
    box-shadow: 0 0 6px #00e5ff;
  }

  .pill {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 1.5px 6.5px;
    border-radius: 999px;
    font-family: 'Chakra Petch', sans-serif;
    font-size: 6.7pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .pill-gold-dark { background: #1e1608; color: #ffd54f; border: 1px solid #c5a059; }
  .pill-cyan-dark { background: #082f49; color: #67e8f9; border: 1px solid #0ea5e9; }
  .pill-emerald-dark { background: #052e16; color: #6ee7b7; border: 1px solid #10b981; }
  .pill-fuchsia-dark { background: #4a044e; color: #f5d0fe; border: 1px solid #e879f9; }
  .pill-gold-light { background: #fef3c7; color: #78350f; border: 1px solid #f59e0b; }
  .pill-cyan-light { background: #e0f2fe; color: #0c4a6e; border: 1px solid #7dd3fc; }
  .pill-emerald-light { background: #d1fae5; color: #065f46; border: 1px solid #6ee7b7; }

  /* Grids */
  .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7.5px; }
  .grid-12 { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 7.5px; }
  .col-5 { grid-column: span 5; }
  .col-7 { grid-column: span 7; }

  /* Code Blocks (Void Scuro Terminal) */
  .code-block {
    background: #050911;
    border: 1px solid #1e293b;
    border-left: 3px solid #c5a059;
    border-radius: 7px;
    padding: 6px 8px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.7pt;
    line-height: 1.32;
    color: #dbeafe;
    white-space: pre-wrap;
    word-break: break-word;
    margin: 0;
  }
  .code-label {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 6.8pt;
    font-weight: 700;
    color: #8d6928;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 2.5px;
  }

  /* Tables */
  table.tenno-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 7.25pt;
  }
  table.tenno-table th {
    background: #060b14;
    color: #ffd54f;
    font-family: 'Chakra Petch', sans-serif;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    text-align: left;
    padding: 4px 6px;
    border-bottom: 2px solid #c5a059;
  }
  table.tenno-table td {
    padding: 3.5px 6px;
    border-bottom: 1px solid #e2e8f0;
    vertical-align: top;
    line-height: 1.28;
  }
  table.tenno-table tr:nth-child(even) td {
    background: #f8fafc;
  }
  table.tenno-table tr {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  /* Typography helpers */
  h3.card-title {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 9pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    margin: 0 0 3px 0;
    color: #0f172a;
  }
  ul.compact-list {
    margin: 2px 0 0 0;
    padding-left: 13px;
    font-size: 7.45pt;
  }
  ul.compact-list li {
    margin-bottom: 2px;
    line-height: 1.28;
  }

  .doc-seal {
    padding: 5.5px 10px;
    border-radius: 7px;
    background: #060b14;
    border: 1px solid #c5a059;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.6pt;
    color: #94a3b8;
  }
</style>
</head>
<body>
  <div class="doc-container">
    <!-- HEADER -->
    <div class="page-header avoid-break">
      <div class="ph-left">
        ${faviconUri ? `<img src="${faviconUri}" alt="Warframe Arsenal" class="ph-logo" />` : ''}
        <div>
          <div class="ph-kicker">${escapeHtml(doc.kicker)}</div>
          <div class="ph-title">${escapeHtml(doc.title)}</div>
        </div>
      </div>
      <div class="ph-right">
        <div class="ph-badge">${escapeHtml(doc.badge)}</div>
        <div>ID: ${escapeHtml(doc.id)} • ${today}</div>
      </div>
    </div>

    <!-- ROLE & USAGE SUMMARY STRIP -->
    <div class="grid-2 avoid-break">
      <div class="orokin-card">
        <div class="sec-tag"><span class="dot-cyan"></span> Funzione Univoca del Documento</div>
        <div style="font-size:7.6pt; color:#1e293b;">${formatInlineCodeHtml(doc.roleSummary)}</div>
      </div>
      <div class="orokin-card-gold">
        <div class="sec-tag"><span class="dot-cyan"></span> Come e Quando si Usa</div>
        <div style="font-size:7.6pt; color:#1e293b;">${formatInlineCodeHtml(doc.whenToUse)}</div>
      </div>
    </div>

    <!-- HERO BLOCK -->
    <div class="${renderHeroClass(heroTheme)}">
      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:5px; margin-bottom:4px;">
        ${pillsHtml}
      </div>
      <h2 class="font-chakra" style="margin:0 0 3px 0; font-size:11.6pt; text-transform:uppercase; letter-spacing:0.04em; color:${heroHeadingColor};">
        ${escapeHtml(doc.hero.heading)}
      </h2>
      <p style="margin:0; font-size:7.7pt; color:${heroTextColor}; line-height:1.33;">
        ${formatInlineCodeHtml(doc.hero.text)}
      </p>
    </div>

    <!-- DYNAMIC SECTIONS -->
    ${sectionsHtml}

    <!-- BOTTOM SEAL -->
    <div class="doc-seal avoid-break">
      <span style="min-width:0;"><strong style="color:#ffd54f;">WARFRAME ARSENAL</strong> • GOVERNANCE PRIVATA (${escapeHtml(doc.id)})</span>
      <span style="color:#00ff88; white-space:nowrap; flex-shrink:0;">ISOLATO IN private-docs/ ✓ • ESCLUSO DA dist/</span>
    </div>
  </div>
</body>
</html>`;
}

function findChromeBinary() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }

  try {
    const msBase = '/ms-playwright';
    if (fs.existsSync(msBase)) {
      const dirs = fs.readdirSync(msBase).filter((d) => d.startsWith('chromium'));
      for (const d of dirs) {
        const candidates = [
          path.join(msBase, d, 'chrome-headless-shell-linux64', 'chrome-headless-shell'),
          path.join(msBase, d, 'chrome-linux', 'chrome'),
        ];
        for (const c of candidates) {
          if (fs.existsSync(c)) return c;
        }
      }
    }
  } catch {
    // ignore scan errors
  }

  const systemCandidates = [
    'google-chrome',
    'chromium',
    'chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  ];

  for (const candidate of systemCandidates) {
    if (path.isAbsolute(candidate)) {
      if (fs.existsSync(candidate)) return candidate;
    } else {
      const probe = spawnSync('which', [candidate], { encoding: 'utf8' });
      if (probe.status === 0 && probe.stdout.trim()) {
        return probe.stdout.trim().split(/\r?\n/)[0];
      }
    }
  }
  return null;
}

async function main() {
  const today = new Date().toISOString().slice(0, 10);
  const faviconUri = readFaviconDataUri();
  const chromeBin = findChromeBinary();

  if (!chromeBin) {
    console.error('✖ Nessun browser Chrome/Chromium headless trovato.');
    process.exit(1);
  }

  console.log(`⚡ Generazione 9 documenti di governance (.md + .pdf) con ${path.basename(chromeBin)}...`);

  for (const doc of GOVERNANCE_DOCS) {
    const mdPath = path.join(__dirname, `${doc.id}.md`);
    const pdfPath = path.join(__dirname, `${doc.id}.pdf`);
    const tmpHtmlPath = path.join(os.tmpdir(), `wa-doc-${doc.id}-${Date.now()}.html`);

    // 1. Write synchronized Markdown
    const mdContent = buildMarkdown(doc, today);
    fs.writeFileSync(mdPath, mdContent, 'utf8');

    // 2. Write styled HTML + render PDF matching Technical Brand Book
    const htmlContent = buildStyledHtml(doc, { faviconUri, today });
    fs.writeFileSync(tmpHtmlPath, htmlContent, 'utf8');
    if (KEEP_HTML) {
      fs.writeFileSync(path.join(__dirname, `${doc.id}.preview.html`), htmlContent, 'utf8');
    }

    const args = [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--no-pdf-header-footer',
      '--virtual-time-budget=3000',
      `--print-to-pdf=${pdfPath}`,
      `file://${tmpHtmlPath.replace(/\\/g, '/')}`,
    ];

    try {
      execFileSync(chromeBin, args, { stdio: 'pipe' });
    } finally {
      try {
        fs.unlinkSync(tmpHtmlPath);
      } catch {
        // ignore temp cleanup errors
      }
    }

    const sizeKb = Math.round(fs.statSync(pdfPath).size / 1024);
    console.log(`  ✓ ${doc.id}.md + ${doc.id}.pdf (${sizeKb} KB)`);
  }

  console.log('✅ Tutti i 9 documenti privati (.md e .pdf stilizzati) sono pronti in private-docs/');
}

main().catch((err) => {
  console.error('Errore generazione documenti di governance:', err);
  process.exit(1);
});
