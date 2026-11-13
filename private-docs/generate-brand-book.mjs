#!/usr/bin/env node
/**
 * WARFRAME ARSENAL — TECHNICAL BRAND BOOK PDF GENERATOR
 *
 * Uso:
 *   node private-docs/generate-brand-book.mjs
 *   node private-docs/generate-brand-book.mjs --keep-html   (salva anche l'HTML di ispezione)
 *
 * Output predefinito:
 *   private-docs/WARFRAME_ARSENAL_TECHNICAL_BRAND_BOOK.pdf
 *
 * Nota sicurezza:
 *   Questa cartella (`private-docs/`) e' esclusa dal bundle Vite (`src/` e `public/`).
 *   Prima di pubblicare su repository pubblico GitHub / GitHub Pages, rimuovere `private-docs/`.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_PDF = path.join(__dirname, 'WARFRAME_ARSENAL_TECHNICAL_BRAND_BOOK.pdf');
const KEEP_HTML = process.argv.includes('--keep-html');
const OUTPUT_HTML = path.join(__dirname, 'brand-book-preview.html');

const CDN_BASE = 'https://raw.githubusercontent.com/wfcd/warframe-items/master/data/img';

const ASSET_URLS = {
  forma: `${CDN_BASE}/Forma.png`,
  orokinReactor: `${CDN_BASE}/ComponentReactor.png`,
  orokinCatalyst: `${CDN_BASE}/ComponentCatalyst.png`,
  exilusWarframe: `${CDN_BASE}/UtilityModule.png`,
  exilusWeapon: `${CDN_BASE}/UtilityWeaponModule.png`,
  titaniaPrime: `${CDN_BASE}/TitaniaPrime.png`,
  modPistolAmp: `${CDN_BASE}/PlayerPistolDamageBuff.jpg`,
  modPreparation: `${CDN_BASE}/AvatarSpawnEnergyMod.jpg`,
  modPrimedFlow: `${CDN_BASE}/PowerMaxMod.jpg`,
  modRazorwingBlitz: `${CDN_BASE}/TitaniaFlightAugment.jpg`,
};

function readProjectJson() {
  try {
    const pkgPath = path.join(ROOT_DIR, 'package.json');
    return JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  } catch {
    return { name: 'warframe-arsenal', version: '1.0.0', dependencies: {} };
  }
}

function readFaviconDataUri() {
  const faviconPath = path.join(ROOT_DIR, 'public', 'favicon.ico');
  if (!fs.existsSync(faviconPath)) return '';
  const buf = fs.readFileSync(faviconPath);
  return `data:image/x-icon;base64,${buf.toString('base64')}`;
}

async function fetchAsDataUri(url, fallbackSvg) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const contentType = res.headers.get('content-type') || (url.endsWith('.jpg') ? 'image/jpeg' : 'image/png');
    const arrayBuf = await res.arrayBuffer();
    const b64 = Buffer.from(arrayBuf).toString('base64');
    return `data:${contentType};base64,${b64}`;
  } catch {
    if (fallbackSvg) {
      return `data:image/svg+xml;base64,${Buffer.from(fallbackSvg).toString('base64')}`;
    }
    return url;
  } finally {
    clearTimeout(timer);
  }
}

function makeFallbackIconSvg(label, strokeHex) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <rect x="4" y="4" width="56" height="56" rx="10" fill="#0b111c" stroke="${strokeHex}" stroke-width="3"/>
    <polygon points="32,12 50,32 32,52 14,32" fill="none" stroke="${strokeHex}" stroke-width="2.5"/>
    <text x="32" y="36" text-anchor="middle" fill="#ffd54f" font-family="sans-serif" font-size="13" font-weight="bold">${label}</text>
  </svg>`;
}

function makeFallbackArtSvg(title, gradA, gradB) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${gradA}"/>
        <stop offset="100%" stop-color="${gradB}"/>
      </linearGradient>
    </defs>
    <rect width="220" height="220" fill="url(#g)"/>
    <circle cx="110" cy="95" r="54" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
    <polygon points="110,48 152,95 110,142 68,95" fill="rgba(255,255,255,0.08)" stroke="rgba(255,213,79,0.5)" stroke-width="1.5"/>
    <text x="110" y="180" text-anchor="middle" fill="rgba(255,255,255,0.5)" font-family="sans-serif" font-size="11" font-weight="bold">${title}</text>
  </svg>`;
}

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderModSpecimen({
  id,
  name,
  drain,
  polarityChar,
  description,
  compatibility,
  rank,
  maxRank,
  imageUri,
  rarity,
  isAura = false,
  isExilus = false,
  isAugment = false,
}) {
  const palettes = {
    uncommon: {
      start: '#ffffff',
      mid: '#94a3b8',
      end: '#334155',
      title: '#f1f5f9',
      badge: '#94a3b8',
      pillBorder: '#64748b',
      pillText: '#e2e8f0',
      glow: 'rgba(148,163,184,0.35)',
    },
    rare: {
      start: '#fff3a8',
      mid: '#d4af37',
      end: '#785418',
      title: '#ffe082',
      badge: '#d4af37',
      pillBorder: '#c5a059',
      pillText: '#ffd54f',
      glow: 'rgba(212,175,55,0.45)',
    },
    primed: {
      start: '#ffffff',
      mid: '#cbd5e1',
      end: '#475569',
      title: '#ffffff',
      badge: '#cbd5e1',
      pillBorder: '#94a3b8',
      pillText: '#ffffff',
      glow: 'rgba(0,229,255,0.38)',
    },
    augment: {
      start: '#f3e8ff',
      mid: '#c084fc',
      end: '#7e22ce',
      title: '#ffd54f',
      badge: '#c084fc',
      pillBorder: '#a855f7',
      pillText: '#f3e8ff',
      glow: 'rgba(168,85,247,0.45)',
    },
  };

  const t = isAugment ? palettes.augment : (palettes[rarity] || palettes.rare);
  const pipCount = Math.min(maxRank, 10);
  const pipsHtml = Array.from({ length: pipCount })
    .map(
      (_, i) =>
        `<span class="mod-pip ${i < rank ? 'mod-pip-on' : 'mod-pip-off'}"></span>`
    )
    .join('');

  return `
  <div class="mod-specimen">
    <div class="mod-card">
      <div class="mod-art-clip">
        <img src="${imageUri}" alt="${escapeHtml(name)}" class="mod-art-img" />
        <div class="mod-art-fade"></div>
        <div class="mod-art-base"></div>
      </div>

      <svg class="mod-svg-frame" viewBox="0 0 220 340" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="grad-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${t.start}" />
            <stop offset="25%" stop-color="${t.mid}" />
            <stop offset="60%" stop-color="${t.end}" />
            <stop offset="85%" stop-color="${t.mid}" />
            <stop offset="100%" stop-color="${t.start}" />
          </linearGradient>
        </defs>
        <path d="M 14 2 L 206 2 L 218 14 L 218 326 L 206 338 L 14 338 L 2 326 L 2 14 Z"
              stroke="url(#grad-${id})" stroke-width="3.2" vector-effect="non-scaling-stroke" />
        <path d="M 16 5 L 204 5 L 215 16 L 215 324 L 204 335 L 16 335 L 5 324 L 5 16 Z"
              stroke="rgba(255,255,255,0.24)" stroke-width="1" vector-effect="non-scaling-stroke" />
        <line x1="104" y1="1" x2="104" y2="6" stroke="url(#grad-${id})" stroke-width="1.5" />
        <line x1="110" y1="1" x2="110" y2="6" stroke="url(#grad-${id})" stroke-width="1.5" />
        <line x1="116" y1="1" x2="116" y2="6" stroke="url(#grad-${id})" stroke-width="1.5" />
        <path d="M 60 338 L 70 334 L 150 334 L 160 338"
              stroke="url(#grad-${id})" stroke-width="1.5" vector-effect="non-scaling-stroke" />
      </svg>

      <div class="mod-top-bar">
        <div>
          ${isAura ? `<span class="mod-tag-aura">AURA</span>` : ''}
          ${isExilus ? `<span class="mod-tag-exilus">⯎</span>` : ''}
        </div>
        <div class="mod-drain-badge" style="border-color:${t.badge};">
          <span style="color:${t.badge};">${escapeHtml(drain)}</span>
          <span class="mod-pol">${escapeHtml(polarityChar)}</span>
        </div>
      </div>

      <div class="mod-bottom">
        <div class="mod-title" style="color:${t.title};">${escapeHtml(name)}</div>
        <div class="mod-desc">${escapeHtml(description)}</div>
        <div class="mod-pill" style="border-color:${t.pillBorder};color:${t.pillText};">
          ${escapeHtml(compatibility)}
        </div>
        <div class="mod-pips">${pipsHtml}</div>
      </div>
    </div>
  </div>`;
}

function buildHtmlDocument({ pkg, faviconUri, assets }) {
  const deps = pkg.dependencies || {};
  const devDeps = pkg.devDependencies || {};
  const today = new Date().toISOString().slice(0, 10);

  const modCardsHtml = [
    renderModSpecimen({
      id: 'spec-pistol-amp',
      name: 'Pistol Amp',
      drain: '^14',
      polarityChar: 'V',
      description: '+27% Danno Pistola squadra. Potenzia le Dex Pixia in Razorwing.',
      compatibility: 'AURA',
      rank: 5,
      maxRank: 5,
      imageUri: assets.modPistolAmp,
      rarity: 'uncommon',
      isAura: true,
    }),
    renderModSpecimen({
      id: 'spec-preparation',
      name: 'Preparation',
      drain: '10',
      polarityChar: '=',
      description: 'MOD EXILUS: +100% Energia Massima allo spawn (755 energia immediata).',
      compatibility: 'WARFRAME',
      rank: 8,
      maxRank: 8,
      imageUri: assets.modPreparation,
      rarity: 'rare',
      isExilus: true,
    }),
    renderModSpecimen({
      id: 'spec-primed-flow',
      name: 'Primed Flow',
      drain: '7',
      polarityChar: '—',
      description: '+185% Energia Massima. Autonomia totale in volo Razorwing continuo.',
      compatibility: 'WARFRAME',
      rank: 10,
      maxRank: 10,
      imageUri: assets.modPrimedFlow,
      rarity: 'primed',
    }),
    renderModSpecimen({
      id: 'spec-razorwing-blitz',
      name: 'Razorwing Blitz',
      drain: '9',
      polarityChar: '—',
      description: 'Augment: +25% Velocità Volo & Cadenza per stack (fino a 4x = +100%).',
      compatibility: 'TITANIA',
      rank: 3,
      maxRank: 3,
      imageUri: assets.modRazorwingBlitz,
      rarity: 'rare',
      isAugment: true,
    }),
  ].join('\n');

  const snippetDesignTokens = escapeHtml(`import { WARFRAME_COLORS, MOD_RARITY_THEMES, POLARITIES } from '../styles/warframeDesignSystem';

export const WARFRAME_COLORS = {
  gold:      { base: '#c5a059', light: '#e6c175', bright: '#ffd54f', dark: '#8d6928' },
  cyan:      { base: '#00e5ff', bright: '#38bdf8' }, // Su Tema Chiaro -> sky-800 (#0369a1)
  emerald:   { base: '#00ff88', bright: '#34d399' }, // Su Tema Chiaro -> emerald-800 (#047857)
  helminth:  { base: '#d946ef', light: '#f5d0fe', dark: '#581c87', border: '#e879f9' },
  voidDark:  { bg: '#080c12', surface: '#0a0f18', card: '#070b12', border: '#1e293b' },
  orokinLight: { bg: '#f1f3f7', surface: '#ffffff', card: '#f8fafc', border: '#cbd5e1', borderGold: '#b48324' },
};`);

  const snippetClipPath = escapeHtml(`.tenno-corner-lg {
  clip-path: polygon(
    0 16px, 16px 0, calc(100% - 16px) 0, 100% 16px,
    100% calc(100% - 16px), calc(100% - 16px) 100%,
    16px 100%, 0 calc(100% - 16px)
  );
}`);

  const snippetSlotAlign = escapeHtml(`<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print-grid-4 gap-4 items-end">
  <div className="overflow-visible flex flex-col">
    <div className="min-h-[20px] flex items-center justify-between gap-1 text-[10px] mb-1.5 whitespace-nowrap">
      <span className="flex items-center gap-1 truncate">
        <img src={CDN_ITEM_ICONS.exilusWarframe} className="w-3.5 h-3.5 shrink-0" referrerPolicy="no-referrer" />
        <span>EXILUS</span>
      </span>
      <span className="shrink-0">Zenurik (=)</span>
    </div>
    <WarframeModCard mod={activeConfig.exilus} size="full" isPolarityMatched />
  </div>
</div>`);

  const snippetRouting = escapeHtml(`export function getBuildExactUrl(buildId: string, origin: string, pathname: string): string {
  const cleanOrigin = origin.replace(/\\/$/, '');
  const cleanPath = pathname === '/' ? '' : pathname.replace(/\\/$/, '');
  const hashRoute = buildId === 'titania-spy' ? '#/build' : \`#/home?build=\${encodeURIComponent(buildId)}\`;
  return \`\${cleanOrigin}\${cleanPath}/\${hashRoute}\`;
}`);

  const snippetCalculator = escapeHtml(`export function calculateRunsForDropConfidence(dropChancePercent: number, confidence = 0.90): number {
  if (dropChancePercent <= 0 || dropChancePercent >= 100) return 1;
  const p = dropChancePercent / 100;
  return Math.ceil(Math.log(1 - confidence) / Math.log(1 - p));
}
// Esempio Pavlov Lua: Vault A (45s + 20s reset) => ~220 Pl/ora | Full A+B+C (200s) => ~85 Pl/ora`);

  const snippetReplicateBuild = escapeHtml(`// Step 1: Registra la nuova build in src/utils/buildCatalog.ts (o build custom)
{
  id: 'wukong-capture-relic',
  name: 'WUKONG PRIME',
  category: 'Fessure Void & Capture',
  formaCount: 2,
  capacityUsed: 4, capacityMax: 74,
  imageUrl: \`\${CDN_BASE}/WukongPrime.png\`,
  helminthSkill: 'Perspicacity (Slot 4 - Auto-Hack)',
  exilusMod: 'Preparation (Max)',
  auraMod: 'Sprint Boost (Naramon —)',
  stats: { duration: 190, efficiency: 160, range: 100, strength: 130 },
  whyItWorks: 'Cloud Walker attraversa porte e laser a velocità supersonica con guarigione integrata.',
  howItWorks: ['Attiva Cloud Walker (2)', 'Raggiungi il bersaglio capture', 'Estrai in < 55 secondi'],
  extraNotes: 'Usa CDN_ITEM_ICONS.forma + orokinReactor nelle badge di intestazione.'
}`);

  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="UTF-8" />
<title>Warframe Arsenal — Technical Brand Book</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Rajdhani:wght@600;700&display=swap" rel="stylesheet" />
<style>
  @page {
    size: A4 portrait;
    margin: 9mm 9mm 10mm 9mm;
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
    font-size: 9.2pt;
    line-height: 1.38;
  }

  .font-chakra { font-family: 'Chakra Petch', 'Rajdhani', sans-serif; }
  .font-tenno  { font-family: 'Rajdhani', 'Chakra Petch', sans-serif; }
  .font-mono   { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace; }

  .page {
    width: 100%;
    min-height: 272mm;
    page-break-after: always;
    break-after: page;
    background: #f1f3f7;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .page:last-child {
    page-break-after: auto;
    break-after: auto;
  }

  /* Running top bar per chapter page */
  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding-bottom: 6px;
    border-bottom: 2px solid #c5a059;
  }
  .ph-left {
    display: flex;
    align-items: center;
    gap: 9px;
    min-width: 0;
  }
  .ph-logo {
    width: 26px;
    height: 26px;
    border-radius: 5px;
    border: 1.5px solid #c5a059;
    background: #080c12;
    object-fit: cover;
    flex-shrink: 0;
  }
  .ph-kicker {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 7.5pt;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #8d6928;
  }
  .ph-title {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 12.5pt;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: #0f172a;
    line-height: 1.12;
  }
  .ph-right {
    text-align: right;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.3pt;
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
    font-size: 7.3pt;
    margin-bottom: 2px;
    white-space: nowrap;
  }

  /* Page Footer */
  .page-footer {
    margin-top: auto;
    padding-top: 6px;
    border-top: 1px solid #cbd5e1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.2pt;
    color: #475569;
  }

  /* Surfaces: Orokin Chiaro vs Void Scuro */
  .orokin-card {
    background: #ffffff;
    border: 1.5px solid #cbd5e1;
    border-radius: 10px;
    padding: 10px 12px;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);
  }
  .orokin-card-gold {
    background: linear-gradient(135deg, #ffffff 0%, #fbf8f1 100%);
    border: 1.5px solid #c5a059;
    border-radius: 10px;
    padding: 10px 12px;
  }
  .void-box {
    background: linear-gradient(135deg, #060b14 0%, #0b1220 100%);
    border: 1.5px solid #c5a059;
    border-radius: 11px;
    padding: 12px 14px;
    color: #e2e8f0;
    position: relative;
  }
  .void-box-cyan {
    background: linear-gradient(135deg, #050a14 0%, #0a1626 100%);
    border: 1.5px solid #0284c7;
    border-radius: 11px;
    padding: 11px 13px;
    color: #e2e8f0;
  }
  .tenno-chamfer {
    clip-path: polygon(
      0 12px, 12px 0, calc(100% - 12px) 0, 100% 12px,
      100% calc(100% - 12px), calc(100% - 12px) 100%,
      12px 100%, 0 calc(100% - 12px)
    );
  }

  /* Helminth Chrysalis Signature Callout (from Titania Spy) */
  .helminth-box {
    background: linear-gradient(90deg, #3b0764 0%, #701a75 55%, #4a044e 100%);
    border: 1.5px solid #e879f9;
    border-radius: 8px;
    padding: 7px 10px;
    color: #fdf4ff;
    box-shadow: 0 0 12px rgba(217, 70, 239, 0.28);
  }

  /* Badges & Labels */
  .sec-tag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: 'Chakra Petch', sans-serif;
    font-size: 7.5pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #8d6928;
    margin-bottom: 4px;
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
    padding: 2px 7px;
    border-radius: 999px;
    font-family: 'Chakra Petch', sans-serif;
    font-size: 7pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .pill-gold-dark { background: #1e1608; color: #ffd54f; border: 1px solid #c5a059; }
  .pill-cyan-light { background: #e0f2fe; color: #0c4a6e; border: 1px solid #7dd3fc; }
  .pill-emerald-light { background: #d1fae5; color: #065f46; border: 1px solid #6ee7b7; }
  .pill-gold-light { background: #fef3c7; color: #78350f; border: 1px solid #fcd34d; }
  .pill-fuchsia-dark { background: #4a044e; color: #f5d0fe; border: 1px solid #e879f9; }

  /* Grids */
  .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 9px; }
  .grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
  .grid-5 { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 7px; }
  .grid-12 { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 9px; }
  .col-5 { grid-column: span 5; }
  .col-7 { grid-column: span 7; }
  .col-4 { grid-column: span 4; }
  .col-8 { grid-column: span 8; }

  /* Code Blocks (Void Scuro Terminal) */
  .code-block {
    background: #050911;
    border: 1px solid #1e293b;
    border-left: 3px solid #c5a059;
    border-radius: 7px;
    padding: 7px 9px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.9pt;
    line-height: 1.38;
    color: #dbeafe;
    white-space: pre-wrap;
    word-break: break-word;
    margin: 0;
  }
  .code-label {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 7pt;
    font-weight: 700;
    color: #ffd54f;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 3px;
  }

  /* Tables */
  table.tenno-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 7.7pt;
  }
  table.tenno-table th {
    background: #060b14;
    color: #ffd54f;
    font-family: 'Chakra Petch', sans-serif;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    text-align: left;
    padding: 5px 7px;
    border-bottom: 2px solid #c5a059;
  }
  table.tenno-table td {
    padding: 4.5px 7px;
    border-bottom: 1px solid #e2e8f0;
    vertical-align: top;
  }
  table.tenno-table tr:nth-child(even) td {
    background: #f8fafc;
  }

  /* Authentic Warframe Mod Card CSS for Specimens */
  .mod-specimen {
    display: flex;
    flex-direction: column;
  }
  .mod-card {
    position: relative;
    width: 100%;
    height: 222px;
    background: #07090e;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }
  .mod-art-clip {
    position: absolute;
    inset: 2px;
    clip-path: polygon(
      11px 0px, calc(100% - 11px) 0px, 100% 11px, 100% calc(100% - 11px),
      calc(100% - 11px) 100%, 11px 100%, 0px calc(100% - 11px), 0px 11px
    );
    overflow: hidden;
    z-index: 0;
  }
  .mod-art-img {
    width: 100%;
    height: 62%;
    object-fit: cover;
    object-position: top;
    display: block;
  }
  .mod-art-fade {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, transparent 32%, #080b11 60%);
  }
  .mod-art-base {
    position: absolute;
    left: 0; right: 0; bottom: 0; top: 56%;
    background: linear-gradient(to bottom, #080b11 0%, #05070c 60%, #020305 100%);
  }
  .mod-svg-frame {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 20;
    pointer-events: none;
  }
  .mod-top-bar {
    position: relative;
    z-index: 10;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 7px 8px 0 8px;
  }
  .mod-tag-aura {
    background: #fbbf24;
    color: #000;
    font-family: 'Chakra Petch', sans-serif;
    font-size: 6.5pt;
    font-weight: 800;
    padding: 1px 5px;
    border-radius: 3px;
    letter-spacing: 0.06em;
  }
  .mod-tag-exilus {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: rgba(0,0,0,0.85);
    border: 1px solid #22d3ee;
    color: #67e8f9;
    font-size: 8pt;
  }
  .mod-drain-badge {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 1px 5px;
    border-radius: 3px;
    background: rgba(5, 7, 10, 0.94);
    border: 1px solid #c5a059;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.5pt;
    font-weight: 700;
  }
  .mod-pol { color: #38bdf8; }
  .mod-bottom {
    position: relative;
    z-index: 10;
    padding: 0 7px 5px 7px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .mod-title {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 8.5pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 2px;
  }
  .mod-desc {
    font-size: 6.6pt;
    line-height: 1.25;
    color: #f1f5f9;
    margin-bottom: 4px;
    min-height: 26px;
  }
  .mod-pill {
    padding: 1px 8px;
    border-radius: 999px;
    background: #040609;
    border: 1px solid #c5a059;
    font-family: 'Chakra Petch', sans-serif;
    font-size: 6pt;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-bottom: 4px;
  }
  .mod-pips {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2.5px;
  }
  .mod-pip {
    width: 4.5px;
    height: 4.5px;
    border-radius: 50%;
  }
  .mod-pip-on {
    background: #00e5ff;
    box-shadow: 0 0 4px #00e5ff;
  }
  .mod-pip-off {
    background: #1e293b;
  }

  /* Swatches */
  .swatch-box {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 7px;
    overflow: hidden;
  }
  .swatch-color {
    height: 24px;
    width: 100%;
    border-bottom: 1px solid rgba(0,0,0,0.08);
  }
  .swatch-meta {
    padding: 4px 6px;
    font-size: 6.9pt;
  }

  /* Headings & Helpers */
  h3.card-title {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 9.5pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin: 0 0 4px 0;
    color: #0f172a;
  }
  .void-box h3.card-title, .void-box-cyan h3.card-title {
    color: #ffffff;
  }
  p.compact { margin: 0; font-size: 8.1pt; line-height: 1.36; }
  ul.compact-list {
    margin: 4px 0 0 0;
    padding-left: 14px;
    font-size: 7.9pt;
  }
  ul.compact-list li { margin-bottom: 2.5px; }
  .icon-badge-void {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(197,160,89,0.45);
    border-radius: 7px;
    padding: 5px 4px;
    text-align: center;
  }
  .icon-badge-void img {
    width: 24px;
    height: 24px;
    object-fit: contain;
  }
  .icon-badge-void span {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.4pt;
    color: #fde68a;
    font-weight: 700;
  }
</style>
</head>
<body>

<!-- ======================================================================= -->
<!-- PAGINA 1: COPERTINA, FILOSOFIA DEL PROGETTO & MAPPA DEI CAPITOLI        -->
<!-- ======================================================================= -->
<section class="page">
  <div class="page-header">
    <div class="ph-left">
      ${faviconUri ? `<img src="${faviconUri}" alt="Logo Warframe Arsenal" class="ph-logo" />` : ''}
      <div>
        <div class="ph-kicker">Warframe Arsenal Platform • Edizione Riservata</div>
        <div class="ph-title">Technical Brand Book &amp; Guida Alla Replicazione</div>
      </div>
    </div>
    <div class="ph-right">
      <div class="ph-badge">OROKIN CHIARO + VOID SCURO</div>
      <div>Ver. ${escapeHtml(pkg.version || '1.0.0')} • Aggiornato ${today}</div>
    </div>
  </div>

  <!-- HERO VOID SCURO (Richiamo diretto allo showcase Arsenal) -->
  <div class="void-box tenno-chamfer" style="padding: 16px 18px;">
    <div style="display:flex; align-items:center; justify-content:space-between; gap:14px;">
      <div style="flex:1;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
          <span class="pill pill-gold-dark">PROTOCOLLO ARSENAL 2026</span>
          <span class="pill pill-fuchsia-dark">HELMINTH SPEC VERIFICATO</span>
        </div>
        <h1 class="font-chakra" style="margin:0 0 6px 0; font-size:20pt; line-height:1.12; color:#ffffff; text-transform:uppercase; letter-spacing:0.04em;">
          Warframe Arsenal: <span style="color:#ffd54f;">Design System</span>,<br/>
          Architettura &amp; Pattern Espositivi
        </h1>
        <p style="margin:0; font-size:8.8pt; color:#cbd5e1; line-height:1.42; max-width:95%;">
          Documento tecnico-artistico completo per comprendere, mantenere e replicare l'intera piattaforma
          <strong style="color:#ffffff;">Warframe Arsenal</strong>: dalla filosofia anti-inflazione a 1 Forma fino alla resa fedele
          delle Mod Card SVG, alle formule probabilistiche drop/platini, al doppio tema e all'esportazione PDF A4.
        </p>
      </div>
      <div style="width:118px; text-align:center; background:#03060c; border:1.5px solid #c5a059; border-radius:9px; padding:8px; shrink:0;">
        <img src="${assets.titaniaPrime}" alt="Titania Prime" style="width:76px; height:76px; object-fit:contain; display:block; margin:0 auto 4px auto;" />
        <div class="font-chakra" style="font-size:7.5pt; font-weight:700; color:#ffd54f;">CASE STUDY MASTER</div>
        <div class="font-mono" style="font-size:6.8pt; color:#00ff88;">Titania Spy 1-Forma</div>
      </div>
    </div>

    <!-- Barra Iconografia Ufficiale WFCD CDN -->
    <div style="margin-top:11px; padding-top:9px; border-top:1px solid rgba(255,255,255,0.12);">
      <div class="sec-tag sec-tag-light" style="margin-bottom:5px;">
        <span class="dot-cyan"></span> Iconografia Ufficiale Warframe Items CDN (WFCD GitHub Raw)
      </div>
      <div class="grid-5">
        <div class="icon-badge-void">
          <img src="${assets.forma}" alt="Forma" />
          <span>Forma.png</span>
        </div>
        <div class="icon-badge-void">
          <img src="${assets.orokinReactor}" alt="Reattore Orokin" />
          <span>Reattore Orokin</span>
        </div>
        <div class="icon-badge-void">
          <img src="${assets.orokinCatalyst}" alt="Catalizzatore Orokin" />
          <span>Catalizzatore Orokin</span>
        </div>
        <div class="icon-badge-void">
          <img src="${assets.exilusWarframe}" alt="Exilus Warframe" />
          <span>Exilus Warframe</span>
        </div>
        <div class="icon-badge-void">
          <img src="${assets.exilusWeapon}" alt="Exilus Arma" />
          <span>Exilus Arma</span>
        </div>
      </div>
    </div>
  </div>

  <!-- 3 PILASTRI FILOSOFIA DEL PROGETTO -->
  <div>
    <div class="sec-tag"><span class="dot-cyan"></span> Sezione 1 • L'Idea Originale &amp; I 3 Pilastri del Progetto</div>
    <div class="grid-3">
      <div class="orokin-card">
        <div class="pill pill-cyan-light" style="margin-bottom:5px;">01. VERITÀ OPERATIVA</div>
        <h3 class="card-title">Stop all'Endgame Inflation</h3>
        <p class="compact">
          Molte guide online impongono build sovradimensionate da 5–6 Forma. Il sito nasce per dimostrare con precisione ingegneristica come
          <strong>1 solo Forma</strong> e le mod giuste producano tempi record sub-45s senza sprechi di risorse.
        </p>
      </div>
      <div class="orokin-card-gold">
        <div class="pill pill-gold-light" style="margin-bottom:5px;">02. DATI VERIFICATI</div>
        <h3 class="card-title">Tabelle DE + Mediana 30gg</h3>
        <p class="compact">
          Zero prezzi fittizi: i drop rate derivano dai pool ufficiali Digital Extremes, i valori in Platino usano la
          <strong>mediana mobile 30 giorni Warframe.market</strong>, e i calcoli matematici sono coperti da test automatici.
        </p>
      </div>
      <div class="orokin-card">
        <div class="pill pill-emerald-light" style="margin-bottom:5px;">03. ARSENAL UI FEDELE</div>
        <h3 class="card-title">Esposizione Visiva Immediata</h3>
        <p class="compact">
          Niente muri di solo testo: ogni build replica l'interfaccia in-game (Mod Card a 45° con cornici SVG, Rank Pips, badge Helminth evidenziati,
          doppia lettura Chiaro/Scuro ed export PDF compatto A4).
        </p>
      </div>
    </div>
  </div>

  <!-- INDICE E METRICHE CODEBASE -->
  <div class="grid-12">
    <div class="col-8 orokin-card">
      <div class="sec-tag"><span class="dot-cyan"></span> Mappa Completa del Documento (7 Capitoli Tecnici &amp; Grafici)</div>
      <table class="tenno-table">
        <thead>
          <tr>
            <th style="width:38px;">Pag.</th>
            <th style="width:165px;">Capitolo</th>
            <th>Contenuto Tecnico &amp; Visuale Incluso</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="font-mono"><strong>01</strong></td>
            <td><strong>Manifesto &amp; Origine</strong></td>
            <td>Scopo del progetto, asset WFCD CDN ufficiali e visione anti-inflazione.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>02</strong></td>
            <td><strong>Design System &amp; Palette</strong></td>
            <td>Token Orokin Chiaro vs Void Scuro, font stack, clip-path Tenno e regole WCAG contrasti.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>03</strong></td>
            <td><strong>Anatomia Mod Card SVG</strong></td>
            <td>4 card reali con frame SVG bevel, Z-index a 4 layer, polarità e allineamento 0px.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>04</strong></td>
            <td><strong>Architettura &amp; File Map</strong></td>
            <td>Stack React 19 / Vite 8, routing hash anti-404 per GitHub Pages e mappa dei moduli.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>05</strong></td>
            <td><strong>Caso Studio: Titania Spy</strong></td>
            <td>Riproduzione fedele del layout espositivo, Helminth Fucsia, Sinergia Amar/MOA e Parazon.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>06</strong></td>
            <td><strong>Motore Math &amp; Export PDF</strong></td>
            <td>Formule confidenza drop 90%, test unitari <code>node:test</code> e regole <code>@media print</code> A4.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>07</strong></td>
            <td><strong>Replicazione &amp; GitHub</strong></td>
            <td>Snippet pronti per nuove build e workflow Repo Privato → GitHub Pages Pubblico.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="col-4 void-box-cyan" style="display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <div class="sec-tag sec-tag-light"><span class="dot-cyan"></span> Telemetria Codebase</div>
        <h3 class="card-title" style="margin-bottom:8px;">Snapshot Tecnico</h3>
        <div style="display:flex; flex-direction:column; gap:6px; font-size:7.8pt;">
          <div style="display:flex; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:3px;">
            <span style="color:#94a3b8;">Framework UI</span>
            <strong class="font-mono" style="color:#00e5ff;">React ${escapeHtml(deps.react || '19')}</strong>
          </div>
          <div style="display:flex; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:3px;">
            <span style="color:#94a3b8;">Bundler</span>
            <strong class="font-mono" style="color:#ffd54f;">Vite ${escapeHtml(deps.vite || '8')}</strong>
          </div>
          <div style="display:flex; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:3px;">
            <span style="color:#94a3b8;">Styling</span>
            <strong class="font-mono" style="color:#00ff88;">Tailwind v4</strong>
          </div>
          <div style="display:flex; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:3px;">
            <span style="color:#94a3b8;">Type Safety</span>
            <strong class="font-mono" style="color:#e2e8f0;">TS ${escapeHtml(devDeps.typescript || '7')}</strong>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color:#94a3b8;">Base Vite Deploy</span>
            <strong class="font-mono" style="color:#00ff88;">base: './'</strong>
          </div>
        </div>
      </div>
      <div style="margin-top:8px; padding:6px 8px; border-radius:6px; background:rgba(197,160,89,0.12); border:1px solid rgba(197,160,89,0.5); font-size:7.2pt; color:#fde68a;">
        <strong>Uso Privato:</strong> Generato da script locale in <code>private-docs/</code>, separato dal bundle pubblico <code>dist/</code>.
      </div>
    </div>
  </div>

  <div class="page-footer">
    <span>WARFRAME ARSENAL • TECHNICAL BRAND BOOK</span>
    <span>PAGINA 1 / 7 • MANIFESTO &amp; INDICE</span>
  </div>
</section>

<!-- ======================================================================= -->
<!-- PAGINA 2: DESIGN SYSTEM — PALETTE COLORI, CONTRASTI & GEOMETRIA TENNO   -->
<!-- ======================================================================= -->
<section class="page">
  <div class="page-header">
    <div class="ph-left">
      ${faviconUri ? `<img src="${faviconUri}" alt="Logo Warframe Arsenal" class="ph-logo" />` : ''}
      <div>
        <div class="ph-kicker">Capitolo 01 • Identità Visiva &amp; Design Tokens</div>
        <div class="ph-title">Palette Orokin Chiaro, Void Scuro &amp; Tipografia</div>
      </div>
    </div>
    <div class="ph-right">
      <div class="ph-badge">WARFRAME_DESIGN_SYSTEM.TS</div>
      <div>Doppia Modalità Tema + WCAG</div>
    </div>
  </div>

  <!-- SWATCHES PALETTE -->
  <div class="orokin-card">
    <div class="sec-tag"><span class="dot-cyan"></span> Matrice Palette Ufficiale (Valori Esadecimali di Sistema)</div>
    <div class="grid-5" style="margin-bottom:8px;">
      <div class="swatch-box">
        <div class="swatch-color" style="background:#c5a059;"></div>
        <div class="swatch-meta"><strong>Orokin Gold Base</strong><br/><span class="font-mono">#c5a059</span><br/>Cornici Rare &amp; Filetti</div>
      </div>
      <div class="swatch-box">
        <div class="swatch-color" style="background:#ffd54f;"></div>
        <div class="swatch-meta"><strong>Oro Luminescente</strong><br/><span class="font-mono">#ffd54f</span><br/>Valori su Void Scuro</div>
      </div>
      <div class="swatch-box">
        <div class="swatch-color" style="background:#8d6928;"></div>
        <div class="swatch-meta"><strong>Bronzo Scuro</strong><br/><span class="font-mono">#8d6928</span><br/>Titoli Oro su Chiaro</div>
      </div>
      <div class="swatch-box">
        <div class="swatch-color" style="background:#080c12;"></div>
        <div class="swatch-meta"><strong>Void Deep Space</strong><br/><span class="font-mono">#080c12</span><br/>Sfondo Tema Scuro</div>
      </div>
      <div class="swatch-box">
        <div class="swatch-color" style="background:#f1f3f7;"></div>
        <div class="swatch-meta"><strong>Orokin Marmo Chiaro</strong><br/><span class="font-mono">#f1f3f7</span><br/>Sfondo Tema Chiaro</div>
      </div>
    </div>

    <div class="grid-5">
      <div class="swatch-box">
        <div class="swatch-color" style="background:#00e5ff;"></div>
        <div class="swatch-meta"><strong>Tenno Cyan (Dark)</strong><br/><span class="font-mono">#00e5ff</span><br/>Rank Pips &amp; Accent Scuro</div>
      </div>
      <div class="swatch-box">
        <div class="swatch-color" style="background:#0369a1;"></div>
        <div class="swatch-meta"><strong>Sky Deep (Light Fix)</strong><br/><span class="font-mono">#0369a1</span><br/>Ciano Leggibile su Chiaro</div>
      </div>
      <div class="swatch-box">
        <div class="swatch-color" style="background:#047857;"></div>
        <div class="swatch-meta"><strong>Emerald (Light/Stat)</strong><br/><span class="font-mono">#047857</span><br/>Efficienza &amp; Guadagni</div>
      </div>
      <div class="swatch-box">
        <div class="swatch-color" style="background:#d946ef;"></div>
        <div class="swatch-meta"><strong>Helminth Chrysalis</strong><br/><span class="font-mono">#d946ef</span><br/>Skill Infusa Highlight</div>
      </div>
      <div class="swatch-box">
        <div class="swatch-color" style="background:#a855f7;"></div>
        <div class="swatch-meta"><strong>Syndicate Augment</strong><br/><span class="font-mono">#a855f7</span><br/>Cornice Mod Augment</div>
      </div>
    </div>
  </div>

  <!-- REGOLA CONTRASTI + TIPOGRAFIA -->
  <div class="grid-12">
    <div class="col-7 void-box">
      <div class="sec-tag sec-tag-light"><span class="dot-cyan"></span> Lezione Critica UI • Contrasti Adattivi Tema Chiaro vs Scuro</div>
      <h3 class="card-title">Perché Esiste la Coppia Adattiva di Accenti</h3>
      <p class="compact" style="color:#cbd5e1; margin-bottom:7px;">
        Durante la verifica visiva su browser reale, le tonalità ciano/verde neon pensate per lo spazio Void scuro (<code>#00e5ff</code>, <code>#38bdf8</code>,
        <code>#00ff88</code>) risultavano illeggibili sul marmo chiaro (<code>#f8fafc</code> / <code>#ffffff</code>). Ogni componente riceve quindi
        <code>isLightTheme</code> per commutare automaticamente verso toni ad alto contrasto (≥ 4.5:1):
      </p>
      <div class="grid-2" style="gap:7px;">
        <div style="background:rgba(255,255,255,0.05); border:1px solid #1e293b; border-radius:7px; padding:7px;">
          <div class="font-chakra" style="font-size:7.5pt; color:#00e5ff; font-weight:700; margin-bottom:2px;">VOID SCURO (Arsenal)</div>
          <div class="font-mono" style="font-size:7pt; color:#e2e8f0;">
            BG: #080c12 / Card: #070b12<br/>
            Text: #f1f5f9 / Muted: #94a3b8<br/>
            Cyan: #00e5ff / Gold: #ffd54f
          </div>
        </div>
        <div style="background:#f8fafc; border:1.5px solid #b48324; border-radius:7px; padding:7px; color:#0f172a;">
          <div class="font-chakra" style="font-size:7.5pt; color:#8d6928; font-weight:700; margin-bottom:2px;">OROKIN CHIARO (Corte)</div>
          <div class="font-mono" style="font-size:7pt; color:#0f172a;">
            BG: #f1f3f7 / Card: #ffffff<br/>
            Text: #0f172a / Muted: #475569<br/>
            Cyan: #0369a1 / Gold: #8d6928
          </div>
        </div>
      </div>
    </div>

    <div class="col-5 orokin-card-gold">
      <div class="sec-tag"><span class="dot-cyan"></span> Gerarchia Tipografica Ufficiale</div>
      <div style="display:flex; flex-direction:column; gap:6px;">
        <div style="border-bottom:1px solid #e2e8f0; padding-bottom:4px;">
          <div class="font-chakra" style="font-size:12pt; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:#0f172a;">
            Chakra Petch Bold
          </div>
          <div style="font-size:7.3pt; color:#475569;">Titoli sezioni, nomi Mod Card, intestazioni Arsenal (700/800, uppercase).</div>
        </div>
        <div style="border-bottom:1px solid #e2e8f0; padding-bottom:4px;">
          <div class="font-tenno" style="font-size:11.5pt; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; color:#8d6928;">
            Rajdhani Tenno HUD
          </div>
          <div style="font-size:7.3pt; color:#475569;">Etichette compatte di gioco, compatibilità e indicatori HUD.</div>
        </div>
        <div style="border-bottom:1px solid #e2e8f0; padding-bottom:4px;">
          <div style="font-size:9pt; font-weight:600; color:#0f172a;">Inter Regular &amp; SemiBold</div>
          <div style="font-size:7.3pt; color:#475569;">Descrizioni abilità Mod (11–12px), note tattiche e guida operativa.</div>
        </div>
        <div>
          <div class="font-mono" style="font-size:8.5pt; font-weight:700; color:#0369a1;">JetBrains Mono 755 • 11.28%</div>
          <div style="font-size:7.3pt; color:#475569;">Drain, capacità, percentuali drop, mediane Platino e snippet URL.</div>
        </div>
      </div>
    </div>
  </div>

  <!-- CODICE TOKENS & CLIP PATH -->
  <div class="grid-2">
    <div>
      <div class="code-label">Codice Reale • src/styles/warframeDesignSystem.ts</div>
      <pre class="code-block">${snippetDesignTokens}</pre>
    </div>
    <div>
      <div class="code-label">Geometria Smusso Tenno 45° • src/index.css</div>
      <pre class="code-block" style="margin-bottom:6px;">${snippetClipPath}</pre>
      <div class="helminth-box">
        <div class="font-chakra" style="font-size:7.8pt; font-weight:700; letter-spacing:0.06em;">
          ⚡ REGOLA HELMINTH INFUSA IN EVIDENZA
        </div>
        <div style="font-size:7.4pt; color:#f5d0fe; margin-top:2px;">
          Lo slot infuso Helminth usa sempre un badge dedicato <code>from-purple-950 via-fuchsia-950</code> con bordo
          <code>#e879f9</code> per staccarsi nettamente dalle 3 abilità base del Warframe.
        </div>
      </div>
    </div>
  </div>

  <div class="page-footer">
    <span>WARFRAME ARSENAL • TECHNICAL BRAND BOOK</span>
    <span>PAGINA 2 / 7 • DESIGN SYSTEM &amp; COLORI</span>
  </div>
</section>

<!-- ======================================================================= -->
<!-- PAGINA 3: ANATOMIA MOD CARD SVG, RARITÀ, POLARITÀ & ALLINEAMENTO SLOT    -->
<!-- ======================================================================= -->
<section class="page">
  <div class="page-header">
    <div class="ph-left">
      ${faviconUri ? `<img src="${faviconUri}" alt="Logo Warframe Arsenal" class="ph-logo" />` : ''}
      <div>
        <div class="ph-kicker">Capitolo 02 • Componenti Arsenal &amp; Mod Geometry</div>
        <div class="ph-title">Anatomia delle Mod Card SVG, Rarità &amp; Polarità</div>
      </div>
    </div>
    <div class="ph-right">
      <div class="ph-badge">WARFRAMEMODCARD.TSX</div>
      <div>4-Layer Z-Index + SVG Bevel</div>
    </div>
  </div>

  <!-- VETRINA VOID SCURO: 4 MOD CARD REALI -->
  <div class="void-box">
    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;">
      <div class="sec-tag sec-tag-light" style="margin:0;">
        <span class="dot-cyan"></span> Vetrina Dal Vivo • Cornici Metalliche SVG &amp; Varianti Rarità Reali
      </div>
      <span class="font-mono" style="font-size:7pt; color:#94a3b8;">Smusso 45° Anti-Sbordamento • Artwork Full-Bleed</span>
    </div>
    <div class="grid-4" style="gap:10px;">
      ${modCardsHtml}
    </div>
  </div>

  <!-- ARCHITETTURA Z-INDEX 4 LAYER + POLARITA' -->
  <div class="grid-12">
    <div class="col-7 orokin-card">
      <div class="sec-tag"><span class="dot-cyan"></span> Stratificazione Visiva della Mod Card (4 Livelli Z-Index)</div>
      <table class="tenno-table">
        <thead>
          <tr>
            <th style="width:65px;">Layer</th>
            <th style="width:125px;">Componente</th>
            <th>Comportamento Tecnico</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="font-mono"><strong>Z-0</strong></td>
            <td>Artwork Full-Bleed</td>
            <td>Immagine al 64% superiore dentro <code>clip-path</code> ottagonale + sfumatura verso nero ossidiana <code>#080b11</code>.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>Z-10 Top</strong></td>
            <td>Notch &amp; Drain Badge</td>
            <td>Sinistra: tag <code>AURA</code> o glifo Exilus <code>⯎</code>. Destra: costo capacità + glifo polarità azzurro.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>Z-10 Low</strong></td>
            <td>Titolo, Stat &amp; Pill</td>
            <td>Titolo <code>Chakra Petch</code> colore rarità, descrizione <code>Inter</code> ad alto contrasto, pill compatibilità.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>Z-20</strong></td>
            <td>SVG Frame &amp; Rank Pips</td>
            <td>Overlay vettoriale <code>viewBox="0 0 220 340"</code> con gradiente bevel multi-stop + piedistallo pallini <code>#00e5ff</code>.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="col-5 orokin-card-gold">
      <div class="sec-tag"><span class="dot-cyan"></span> Glifi Polarità Ufficiali (POLARITIES)</div>
      <table class="tenno-table">
        <thead>
          <tr>
            <th>Glifo</th>
            <th>Nome</th>
            <th>Categoria Statistiche</th>
          </tr>
        </thead>
        <tbody>
          <tr><td class="font-mono"><strong>V</strong></td><td>Madurai</td><td>Danno, Potenza, Critici</td></tr>
          <tr><td class="font-mono"><strong>—</strong></td><td>Naramon</td><td>Velocità, Efficienza, Utility</td></tr>
          <tr><td class="font-mono"><strong>D</strong></td><td>Vazarin</td><td>Salute, Armatura, Durata/Difesa</td></tr>
          <tr><td class="font-mono"><strong>=</strong></td><td>Zenurik</td><td>Energia, Canalizzazione, Tactical</td></tr>
          <tr><td class="font-mono"><strong>Y</strong></td><td>Penjaga</td><td>Precetti Compagno (MOA/Sentinel)</td></tr>
          <tr><td class="font-mono"><strong>⯎ / ❖</strong></td><td>Exilus / Univ.</td><td>Slot mobilità o Aura Forma</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- FIX ALLINEAMENTO AURA & EXILUS + PARAZON -->
  <div class="grid-12">
    <div class="col-5 orokin-card">
      <div class="pill pill-emerald-light" style="margin-bottom:4px;">FIX UI VERIFICATO 0PX</div>
      <h3 class="card-title">Allineamento Griglie Slot Superiori</h3>
      <p class="compact">
        L'aggiunta dell'icona <code>UtilityModule.png</code> accanto a etichette lunghe può mandare a capo il testo su 2 righe,
        disallineando verticalmente le card sottostanti (es. Exilus vs Aura, o slot 4 Parazon).
      </p>
      <ul class="compact-list">
        <li>Griglia impostata con <code>items-end</code> e colonne <code>flex flex-col</code>.</li>
        <li>Intestazione con <code>min-h-[20px]</code> + <code>whitespace-nowrap</code>.</li>
        <li>Testo compatto (<code>EXILUS</code> + <code>Zenurik (=)</code>) e <code>referrerPolicy="no-referrer"</code> su tutte le immagini CDN.</li>
      </ul>
    </div>
    <div class="col-7">
      <div class="code-label">Pattern Obbligatorio per Slot Allineati • WarframeModGrid.tsx</div>
      <pre class="code-block">${snippetSlotAlign}</pre>
    </div>
  </div>

  <div class="page-footer">
    <span>WARFRAME ARSENAL • TECHNICAL BRAND BOOK</span>
    <span>PAGINA 3 / 7 • MOD CARD &amp; COMPONENTI ARSENAL</span>
  </div>
</section>

<!-- ======================================================================= -->
<!-- PAGINA 4: ARCHITETTURA APPLICAZIONE, STACK & MAPPA MODULI               -->
<!-- ======================================================================= -->
<section class="page">
  <div class="page-header">
    <div class="ph-left">
      ${faviconUri ? `<img src="${faviconUri}" alt="Logo Warframe Arsenal" class="ph-logo" />` : ''}
      <div>
        <div class="ph-kicker">Capitolo 03 • Ingegneria Frontend &amp; Routing</div>
        <div class="ph-title">Architettura SPA, Hash Routing &amp; Mappa Moduli</div>
      </div>
    </div>
    <div class="ph-right">
      <div class="ph-badge">100% STATIC DEPLOY READY</div>
      <div>Vite base: './' • Zero Backend</div>
    </div>
  </div>

  <!-- DIAGRAMMA ARCHITETTURALE VOID SCURO -->
  <div class="void-box-cyan">
    <div class="sec-tag sec-tag-light"><span class="dot-cyan"></span> Flusso Dati &amp; Navigazione (Single Page Application Multi-Vista)</div>
    <div class="grid-4" style="gap:8px; margin-top:4px;">
      <div style="background:#08101c; border:1px solid #c5a059; border-radius:7px; padding:7px;">
        <div class="font-chakra" style="font-size:7.5pt; color:#ffd54f; font-weight:700;">1. LAYER DATI PURI</div>
        <div class="font-mono" style="font-size:6.8pt; color:#cbd5e1; margin-top:3px;">
          warframeData.ts<br/>buildCatalog.ts<br/>calculator.ts
        </div>
        <div style="font-size:7pt; color:#94a3b8; margin-top:3px;">Tipi TS, CDN_ITEM_ICONS, tabelle drop &amp; filtri puri.</div>
      </div>
      <div style="background:#08101c; border:1px solid #38bdf8; border-radius:7px; padding:7px;">
        <div class="font-chakra" style="font-size:7.5pt; color:#00e5ff; font-weight:700;">2. HASH ROUTER (App.tsx)</div>
        <div class="font-mono" style="font-size:6.8pt; color:#cbd5e1; margin-top:3px;">
          #/home • #/home?build=...<br/>#/build • #/progetto<br/>#/import-prototype
        </div>
        <div style="font-size:7pt; color:#94a3b8; margin-top:3px;">Sincronizza URL, stampa PDF e stato tema Chiaro/Scuro.</div>
      </div>
      <div style="background:#08101c; border:1px solid #34d399; border-radius:7px; padding:7px;">
        <div class="font-chakra" style="font-size:7.5pt; color:#00ff88; font-weight:700;">3. COMPONENTI ARSENAL</div>
        <div class="font-mono" style="font-size:6.8pt; color:#cbd5e1; margin-top:3px;">
          WarframeModGrid<br/>WeaponModGrid<br/>Companion &amp; Parazon
        </div>
        <div style="font-size:7pt; color:#94a3b8; margin-top:3px;">Griglie reattive 4 colonne + spiegazioni tattiche.</div>
      </div>
      <div style="background:#08101c; border:1px solid #e879f9; border-radius:7px; padding:7px;">
        <div class="font-chakra" style="font-size:7.5pt; color:#f5d0fe; font-weight:700;">4. DOSSIER STAMPA A4</div>
        <div class="font-mono" style="font-size:6.8pt; color:#cbd5e1; margin-top:3px;">
          BuildPrintDossier<br/>@media print<br/>index.css
        </div>
        <div style="font-size:7pt; color:#94a3b8; margin-top:3px;">Esporta ogni build in PDF preservando tema &amp; URL esatto.</div>
      </div>
    </div>
  </div>

  <!-- TABELLA FILE COMPLETE -->
  <div class="orokin-card">
    <div class="sec-tag"><span class="dot-cyan"></span> Inventario Funzionale dei Moduli Principali (<code>src/</code>)</div>
    <table class="tenno-table">
      <thead>
        <tr>
          <th style="width:185px;">File / Percorso</th>
          <th style="width:110px;">Ruolo</th>
          <th>Responsabilità Implementata</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="font-mono"><strong>src/App.tsx</strong></td>
          <td>Shell &amp; Router</td>
          <td>Gestisce vista attiva, tema <code>light-theme</code>/<code>dark-theme</code> in localStorage, drawer mobile, header/footer stampa.</td>
        </tr>
        <tr>
          <td class="font-mono"><strong>src/components/Navbar.tsx</strong></td>
          <td>Navigazione Top</td>
          <td>Logo <code>./favicon.ico</code>, selettore tema, fullscreen, menu hamburger con drawer <code>100dvh</code> full-height auto-closing.</td>
        </tr>
        <tr>
          <td class="font-mono"><strong>src/components/BuildCatalogHome.tsx</strong></td>
          <td>Home &amp; Catalogo</td>
          <td>Ricerca testuale, filtri per categoria/Forma, anteprime scheda compatte con Helminth badge e bottone PDF per singola build.</td>
        </tr>
        <tr>
          <td class="font-mono"><strong>src/components/WarframeModCard.tsx</strong></td>
          <td>UI Card Arsenal</td>
          <td>Renderizza mod card interattive con tilt 3D, cornice SVG per rarità, drain/polarità, badge Exilus/Aura e Rank Pips.</td>
        </tr>
        <tr>
          <td class="font-mono"><strong>src/components/*ModGrid.tsx</strong></td>
          <td>Schede Equip</td>
          <td>Warframe (<code>Aura+Exilus+8+Arcane</code>), Twin Basolk/Dex Pixia, MOA Oloro (<code>Security Override</code>), Parazon &amp; Gear.</td>
        </tr>
        <tr>
          <td class="font-mono"><strong>src/components/SpyDropTable.tsx</strong></td>
          <td>Analisi &amp; Drop</td>
          <td>Tabelle nodi Spy (Pavlov, Pago, Sedna, Oceanum), simulatori confidenza 50–99%, spiegazione reset legal speedrun.</td>
        </tr>
        <tr>
          <td class="font-mono"><strong>src/components/BuildImportPrototype.tsx</strong></td>
          <td>Importer AI Mock</td>
          <td>Prototipo UX per importare link/build testuali nel formato Arsenal con anteprima mod card e stampa immediata.</td>
        </tr>
        <tr>
          <td class="font-mono"><strong>src/styles/warframeDesignSystem.ts</strong></td>
          <td>Design Tokens</td>
          <td>Registro centralizzato colori, temi rarità, simboli polarità e preset classi Tailwind riutilizzabili.</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- SNIPPET ROUTING + GITHUB PAGES COMPATIBILITY -->
  <div class="grid-12">
    <div class="col-7">
      <div class="code-label">Deep-Link Hash per Build &amp; PDF • src/utils/buildCatalog.ts</div>
      <pre class="code-block">${snippetRouting}</pre>
    </div>
    <div class="col-5 orokin-card-gold">
      <div class="sec-tag"><span class="dot-cyan"></span> Compatibilità GitHub Pages</div>
      <ul class="compact-list" style="margin-top:2px;">
        <li><strong>Hash Routing (<code>#/</code>)</strong>: evita errori 404 al refresh su hosting statici privi di rewrite lato server.</li>
        <li><strong>Vite <code>base: './'</code></strong>: i bundle JS/CSS vengono risolti in percorso relativo anche in sottocartelle (<code>/nome-repo/</code>).</li>
        <li><strong>Icone Relative</strong>: tutti i riferimenti al logo usano <code>./favicon.ico</code> invece di <code>/favicon.ico</code>.</li>
      </ul>
    </div>
  </div>

  <div class="page-footer">
    <span>WARFRAME ARSENAL • TECHNICAL BRAND BOOK</span>
    <span>PAGINA 4 / 7 • ARCHITETTURA &amp; MODULI</span>
  </div>
</section>

<!-- ======================================================================= -->
<!-- PAGINA 5: CASO STUDIO "TITANIA SPY" (STILE ESPOSITIVO DI RIFERIMENTO)   -->
<!-- ======================================================================= -->
<section class="page">
  <div class="page-header">
    <div class="ph-left">
      ${faviconUri ? `<img src="${faviconUri}" alt="Logo Warframe Arsenal" class="ph-logo" />` : ''}
      <div>
        <div class="ph-kicker">Capitolo 04 • Modello Espositivo Pagina "Titania Spy"</div>
        <div class="ph-title">Showcase Visivo: Scheda Warframe, Helminth &amp; Sinergia</div>
      </div>
    </div>
    <div class="ph-right">
      <div class="ph-badge">REFERENCE LAYOUT • MEET THE SPY</div>
      <div>Rendimento: ~220 Platino / Ora</div>
    </div>
  </div>

  <!-- RIPRODUZIONE HEADER ARSENAL DI TITANIA SPY (VOID SCURO) -->
  <div class="void-box">
    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; border-bottom:1px solid rgba(255,255,255,0.12); padding-bottom:9px;">
      <div style="display:flex; align-items:center; gap:10px;">
        <div style="width:52px; height:52px; border-radius:8px; background:#0b1220; border:2px solid #c5a059; padding:3px; display:flex; align-items:center; justify-content:center;">
          <img src="${assets.titaniaPrime}" alt="Titania Prime" style="width:100%; height:100%; object-fit:contain;" />
        </div>
        <div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="font-chakra" style="font-size:13pt; font-weight:700; color:#fff; letter-spacing:0.05em;">UPGRADES / TITANIA PRIME [30]</span>
            <span class="pill pill-gold-dark">
              <img src="${assets.forma}" alt="Forma" style="width:11px; height:11px;" /> 1 FORMA
            </span>
            <span class="pill" style="background:#083344; color:#67e8f9; border:1px solid #06b6d4;">
              <img src="${assets.orokinReactor}" alt="Reattore" style="width:11px; height:11px;" /> Reattore Orokin (Cap 2/74)
            </span>
          </div>
          <div class="helminth-box" style="margin-top:5px; padding:4px 9px; display:inline-flex; align-items:center; gap:6px;">
            <span class="font-chakra" style="font-size:7.5pt; font-weight:700; color:#f5d0fe;">⚡ HELMINTH INFUSA:</span>
            <span class="font-mono" style="font-size:7.5pt; font-weight:700; color:#ffffff;">Slot 2 (Tribute ➔ Master's Summons)</span>
          </div>
        </div>
      </div>

      <div style="text-align:right;">
        <div class="font-chakra" style="font-size:7.5pt; color:#ffd54f; font-weight:700;">BUILD ATTIVA DAL VIDEO</div>
        <div class="font-mono" style="font-size:7.5pt; color:#00ff88; font-weight:700;">CAPACITY: 2 / 74 (Residua 2)</div>
      </div>
    </div>

    <!-- GRIGLIA STATISTICHE + ABILITY + HELMINTH SUMMARY -->
    <div class="grid-12" style="margin-top:9px; align-items:stretch;">
      <div class="col-5" style="background:#03060c; border:1px solid #1e293b; border-radius:8px; padding:8px;">
        <div class="font-chakra" style="font-size:7.5pt; font-weight:700; color:#94a3b8; margin-bottom:5px; letter-spacing:0.08em;">
          WARFRAME &amp; ABILITY STATS
        </div>
        <div class="grid-2" style="gap:4px; font-family:'JetBrains Mono',monospace; font-size:7.4pt;">
          <div style="display:flex; justify-content:space-between;"><span>Health</span><strong style="color:#fff;">465</strong></div>
          <div style="display:flex; justify-content:space-between;"><span>Shield</span><strong style="color:#38bdf8;">370</strong></div>
          <div style="display:flex; justify-content:space-between;"><span>Armor</span><strong style="color:#fbbf24;">135</strong></div>
          <div style="display:flex; justify-content:space-between;"><span>Energy</span><strong style="color:#00e5ff;">755</strong></div>
          <div style="display:flex; justify-content:space-between;"><span>Duration</span><strong style="color:#00ff88;">194%</strong></div>
          <div style="display:flex; justify-content:space-between;"><span>Efficiency</span><strong style="color:#00ff88;">160%</strong></div>
          <div style="display:flex; justify-content:space-between;"><span>Range</span><strong style="color:#fb7185;">34%</strong></div>
          <div style="display:flex; justify-content:space-between;"><span>Strength 4°</span><strong style="color:#ffd54f;">220%▸130%</strong></div>
        </div>
      </div>

      <div class="col-7" style="display:flex; flex-direction:column; justify-content:space-between; gap:6px;">
        <div class="grid-4" style="gap:5px;">
          <div style="background:#0c1322; border:1px solid #334155; border-radius:6px; padding:5px; text-align:center;">
            <div class="font-mono" style="font-size:6.8pt; color:#94a3b8;">ABILITÀ 1</div>
            <div class="font-chakra" style="font-size:7.6pt; font-weight:700; color:#fff;">Spellbind</div>
          </div>
          <div style="background:linear-gradient(135deg,#3b0764,#701a75); border:1.5px solid #e879f9; border-radius:6px; padding:5px; text-align:center;">
            <div class="font-mono" style="font-size:6.5pt; color:#f5d0fe; font-weight:700;">⚡ HELMINTH 2</div>
            <div class="font-chakra" style="font-size:7.6pt; font-weight:700; color:#fff;">M. Summons</div>
          </div>
          <div style="background:#0c1322; border:1px solid #334155; border-radius:6px; padding:5px; text-align:center;">
            <div class="font-mono" style="font-size:6.8pt; color:#94a3b8;">ABILITÀ 3</div>
            <div class="font-chakra" style="font-size:7.6pt; font-weight:700; color:#fff;">Lantern</div>
          </div>
          <div style="background:#1e1608; border:1px solid #c5a059; border-radius:6px; padding:5px; text-align:center;">
            <div class="font-mono" style="font-size:6.8pt; color:#ffd54f;">CORE 4</div>
            <div class="font-chakra" style="font-size:7.6pt; font-weight:700; color:#fff;">Razorwing</div>
          </div>
        </div>
        <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(197,160,89,0.4); border-radius:6px; padding:6px 8px; font-size:7.5pt; color:#e2e8f0;">
          <strong style="color:#ffd54f;">Perché 1 Solo Forma Basta:</strong> <em>Preparation</em> nello slot Exilus garantisce
          <strong>755 energia piena</strong> allo spawn; 160% Efficienza + 194% Durata tagliano il consumo di volo Razorwing a
          <strong style="color:#00ff88;">1.25 energia/sec</strong>, mentre <em>Precision Intensify</em> porta la 4ª abilità al 220% per velocità Blitz massima.
        </div>
      </div>
    </div>
  </div>

  <!-- 3 PILASTRI SINERGIA TATTICA (OROKIN CHIARO) -->
  <div>
    <div class="sec-tag"><span class="dot-cyan"></span> La Sinergia Operativa dei 3 Pilastri (Layout Espositivo a Schede)</div>
    <div class="grid-3">
      <div class="orokin-card">
        <div class="pill pill-gold-light" style="margin-bottom:4px;">01. VOLO SUPERSONICO</div>
        <h3 class="card-title">Titania Razorwing + Blitz</h3>
        <p class="compact">
          Attivando Razorwing allo spawn e lanciando abilità rapide (Natural Talent + Speed Drift &gt; +65% cast speed),
          Blitz accumula fino a <strong>+100% Flight Speed</strong> attraversando condotti in pochi secondi.
        </p>
      </div>
      <div class="orokin-card">
        <div class="pill pill-cyan-light" style="margin-bottom:4px;">02. BYPASS VETRI &amp; LASER</div>
        <h3 class="card-title">Twin Basolk + Set Amar (30m)</h3>
        <p class="compact">
          <strong>Rift Strike</strong> (25m) sommato al bonus Set Amar (Anguish + Contempt + Hatred) crea un raycast di
          <strong>teletrasporto fino a 30m</strong> con attacco pesante attraverso vetrate trasparenti su target agganciati.
        </p>
      </div>
      <div class="orokin-card">
        <div class="pill pill-emerald-light" style="margin-bottom:4px;">03. AUTO-HACK 2.0s</div>
        <h3 class="card-title">MOA Oloro + Master's Summons</h3>
        <p class="compact">
          Lanciando l'abilità 2 Helminth davanti al terminale, il compagno <strong>MOA Oloro</strong> viene evocato sulla console
          e attiva <strong>Security Override</strong>: violazione automatica al 100% senza mai uscire da Razorwing.
        </p>
      </div>
    </div>
  </div>

  <!-- PARAZON & GEAR FAILSAFE STRIP -->
  <div class="orokin-card-gold">
    <div class="sec-tag"><span class="dot-cyan"></span> Parazon Config B (4 Slot Allineati) &amp; Kit Sicurezza Gear Wheel</div>
    <div class="grid-4" style="gap:7px;">
      <div style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; padding:6px;">
        <div class="font-chakra" style="font-size:7.6pt; font-weight:700; color:#0f172a;">AUTO BREACH</div>
        <div style="font-size:7.1pt; color:#475569;">30% probabilità hack istantaneo manuale senza consumare Cipher.</div>
      </div>
      <div style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; padding:6px;">
        <div class="font-chakra" style="font-size:7.6pt; font-weight:700; color:#8d6928;">UNTRACEABLE</div>
        <div style="font-size:7.1pt; color:#475569;">15s invisibilità totale dopo l'hacking per uscire oltre i laser.</div>
      </div>
      <div style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; padding:6px;">
        <div class="font-chakra" style="font-size:7.6pt; font-weight:700; color:#b45309;">INTRUDER + RUNTIME</div>
        <div style="font-size:7.1pt; color:#475569;">+8s timer hack manuale (buffer) e +75% sprint opzionale slot 4.</div>
      </div>
      <div style="background:#060b14; border:1px solid #c5a059; border-radius:6px; padding:6px; color:#f1f5f9;">
        <div class="font-chakra" style="font-size:7.6pt; font-weight:700; color:#ffd54f;">FAILSAFE: LISET OVERRIDE</div>
        <div style="font-size:7.1pt; color:#cbd5e1;">Supporto Aereo Liset congela il timer allarme caveau + Cipher x100.</div>
      </div>
    </div>
  </div>

  <!-- CRONOLOGIA SPEEDRUN & ARCANE EQUIPAGGIATI (STILE VISIVO TITANIA SPY) -->
  <div class="grid-12">
    <div class="col-7 void-box-cyan">
      <div class="sec-tag sec-tag-light"><span class="dot-cyan"></span> Flusso Cronologico Speedrun Reset (Sub-45s Caveau A)</div>
      <div class="grid-4" style="gap:6px; margin-top:4px;">
        <div style="background:#08101c; border:1px solid #334155; border-radius:6px; padding:6px;">
          <div class="font-mono" style="font-size:7pt; color:#00e5ff; font-weight:700;">00:00 • SPAWN</div>
          <div style="font-size:7pt; color:#cbd5e1; margin-top:2px;">755 energia piena da Preparation. Attiva Razorwing (4) + Blitz.</div>
        </div>
        <div style="background:#08101c; border:1px solid #334155; border-radius:6px; padding:6px;">
          <div class="font-mono" style="font-size:7pt; color:#ffd54f; font-weight:700;">00:18 • RAYCAST</div>
          <div style="font-size:7pt; color:#cbd5e1; margin-top:2px;">Heavy Attack Twin Basolk attraverso il vetro fino a 30m.</div>
        </div>
        <div style="background:#3b0764; border:1px solid #e879f9; border-radius:6px; padding:6px;">
          <div class="font-mono" style="font-size:7pt; color:#f5d0fe; font-weight:700;">00:25 • HELMINTH</div>
          <div style="font-size:7pt; color:#fdf4ff; margin-top:2px;">Master's Summons evoca MOA Oloro ➔ Security Override 2.0s.</div>
        </div>
        <div style="background:#062c22; border:1px solid #34d399; border-radius:6px; padding:6px;">
          <div class="font-mono" style="font-size:7pt; color:#00ff88; font-weight:700;">00:45 • EXTRACT</div>
          <div style="font-size:7pt; color:#d1fae5; margin-top:2px;">Estrazione con 1 caveau: drop garantito, nessuna perdita da Abort.</div>
        </div>
      </div>
    </div>

    <div class="col-5 orokin-card">
      <div class="sec-tag"><span class="dot-cyan"></span> Arcane Equipaggiati (Rango 5 Max)</div>
      <div style="display:flex; flex-direction:column; gap:6px; margin-top:3px;">
        <div style="background:#f8fafc; border:1px solid #cbd5e1; border-left:3px solid #c5a059; border-radius:6px; padding:6px 8px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong class="font-chakra" style="font-size:8pt; color:#8d6928;">ARCANE ENERGIZE</strong>
            <span class="font-mono" style="font-size:6.8pt; color:#0f172a; font-weight:700;">R5 • LEGGENDARIO</span>
          </div>
          <div style="font-size:7.1pt; color:#475569;">60% probabilità di ripristinare +150 energia entro 15m (CD 15s).</div>
        </div>
        <div style="background:#f8fafc; border:1px solid #cbd5e1; border-left:3px solid #0369a1; border-radius:6px; padding:6px 8px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong class="font-chakra" style="font-size:8pt; color:#0369a1;">ARCANE PISTOLEER</strong>
            <span class="font-mono" style="font-size:6.8pt; color:#0f172a; font-weight:700;">R5 • RARO</span>
          </div>
          <div style="font-size:7.1pt; color:#475569;">60% su headshot pistola: +100% efficienza munizioni Dex Pixia per 12s.</div>
        </div>
      </div>
    </div>
  </div>

  <div class="page-footer">
    <span>WARFRAME ARSENAL • TECHNICAL BRAND BOOK</span>
    <span>PAGINA 5 / 7 • CASE STUDY TITANIA SPY</span>
  </div>
</section>

<!-- ======================================================================= -->
<!-- PAGINA 6: MOTORE STATISTICO DROP & ARCHITECTURE EXPORT PDF A4            -->
<!-- ======================================================================= -->
<section class="page">
  <div class="page-header">
    <div class="ph-left">
      ${faviconUri ? `<img src="${faviconUri}" alt="Logo Warframe Arsenal" class="ph-logo" />` : ''}
      <div>
        <div class="ph-kicker">Capitolo 05 • Logica Pura, Test Unitari &amp; Print Engine</div>
        <div class="ph-title">Motore Matematico Statistico &amp; Stampa PDF Tema-Fedele</div>
      </div>
    </div>
    <div class="ph-right">
      <div class="ph-badge">CALCULATOR.TS + @MEDIA PRINT</div>
      <div>6/6 Unit Test (node:test)</div>
    </div>
  </div>

  <!-- CALCOLATORE DROP + TEST UNITARI -->
  <div class="grid-12">
    <div class="col-7">
      <div class="code-label">Logica Pura Disaccoppiata dalla UI • src/utils/calculator.ts</div>
      <pre class="code-block" style="margin-bottom:7px;">${snippetCalculator}</pre>
      <div class="orokin-card">
        <div class="sec-tag"><span class="dot-cyan"></span> Verifica Matematica • Lua Pavlov Caveau A vs A+B+C</div>
        <table class="tenno-table">
          <thead>
            <tr>
              <th>Strategia Run</th>
              <th>Durata (+20s Reset)</th>
              <th>Drop Chiave (30gg)</th>
              <th>Resa Oraria Stimata</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Solo Caveau A (Speedrun)</strong></td>
              <td class="font-mono">~65 sec</td>
              <td>Blood Rush (11.28%, ~20p)</td>
              <td class="font-mono"><strong style="color:#047857;">~220 Pl/ora</strong></td>
            </tr>
            <tr>
              <td><strong>Completo A + B + C</strong></td>
              <td class="font-mono">~200 sec</td>
              <td>Organo Tempo rallenta la run</td>
              <td class="font-mono" style="color:#b45309;">~85 Pl/ora</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="col-5 void-box" style="display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <div class="sec-tag sec-tag-light"><span class="dot-cyan"></span> Ingegneria dei Test (node:test)</div>
        <h3 class="card-title">Copertura Deterministica</h3>
        <p class="compact" style="color:#cbd5e1; margin-bottom:7px;">
          La logica pura in <code>src/utils/</code> è completamente separata dai componenti React e validata tramite il runner nativo Node:
        </p>
        <div style="background:#03060c; border:1px solid #1e293b; border-radius:6px; padding:7px; font-family:'JetBrains Mono',monospace; font-size:6.8pt; color:#00ff88; margin-bottom:7px;">
          $ npx tsx --test src/utils/*.test.ts<br/>
          ✔ ARCHIVE_BUILDS fields valid<br/>
          ✔ filterBuilds category/forma/search<br/>
          ✔ getBuildExactUrl round-trip<br/>
          ✔ expectedPlat &amp; 90% confidence<br/>
          ✔ Pavlov A &gt; Full A+B+C verified
        </div>
      </div>
      <div style="font-size:7.3pt; color:#fde68a; background:rgba(197,160,89,0.12); border:1px solid rgba(197,160,89,0.45); border-radius:6px; padding:6px;">
        <strong>Principio:</strong> nessun calcolo statistico viene duplicato dentro il JSX; tutti i componenti consumano le funzioni pure esportate.
      </div>
    </div>
  </div>

  <!-- ARCHITETTURA EXPORT PDF PER SINGOLA BUILD -->
  <div class="orokin-card-gold">
    <div class="sec-tag"><span class="dot-cyan"></span> Sistema Esportazione PDF A4 Per-Build (Regole Implementate in <code>index.css</code> &amp; <code>BuildPrintDossier.tsx</code>)</div>
    <div class="grid-4" style="gap:8px; margin-top:4px;">
      <div style="background:#fff; border:1px solid #cbd5e1; border-radius:7px; padding:7px;">
        <div class="font-chakra" style="font-size:7.8pt; font-weight:700; color:#8d6928;">1. TEMA PRESERVATO</div>
        <p class="compact" style="font-size:7.3pt; margin-top:2px;">
          In stampa vengono mantenuti sia i colori di sfondo sia i contrasti scelti dall'utente al momento del click
          (<code>html.light-theme</code> o <code>html.dark-theme</code> con <code>print-color-adjust: exact</code>).
        </p>
      </div>
      <div style="background:#fff; border:1px solid #cbd5e1; border-radius:7px; padding:7px;">
        <div class="font-chakra" style="font-size:7.8pt; font-weight:700; color:#0369a1;">2. ZERO RUMORE (.no-print)</div>
        <p class="compact" style="font-size:7.3pt; margin-top:2px;">
          Navbar, drawer, promo AI e selettori fuori contesto spariscono. Compaiono solo i dati della singola build: mod, sinergie, perché funziona e come eseguirla.
        </p>
      </div>
      <div style="background:#fff; border:1px solid #cbd5e1; border-radius:7px; padding:7px;">
        <div class="font-chakra" style="font-size:7.8pt; font-weight:700; color:#047857;">3. GRIGLIE COMPATTATE</div>
        <p class="compact" style="font-size:7.3pt; margin-top:2px;">
          Classi <code>.print-grid-4</code> e <code>.print-grid-2</code> mantengono le 4 card per riga su A4 portrait evitando pagine semi-vuote e tagli tramite <code>break-inside: avoid</code>.
        </p>
      </div>
      <div style="background:#060b14; border:1px solid #c5a059; border-radius:7px; padding:7px; color:#f1f5f9;">
        <div class="font-chakra" style="font-size:7.8pt; font-weight:700; color:#ffd54f;">4. TRACCIABILITÀ LINK</div>
        <p class="compact" style="font-size:7.3pt; margin-top:2px; color:#cbd5e1;">
          Header e footer <code>.print-only</code> includono il logo ufficiale (<code>./favicon.ico</code>), nome sito e link cliccabile diretto alla URL esatta della build esportata.
        </p>
      </div>
    </div>
  </div>

  <!-- CHECKLIST QUALITA' -->
  <div class="orokin-card">
    <div class="sec-tag"><span class="dot-cyan"></span> Regole Anti-Regressione Verifica Finale</div>
    <div class="grid-3" style="font-size:7.7pt;">
      <div><strong>✓ Asset Visibili:</strong> ogni immagine CDN (<code>naturalWidth &gt; 0</code>) verificata con <code>referrerPolicy="no-referrer"</code>.</div>
      <div><strong>✓ Responsive Mobile:</strong> drawer menu <code>100dvh</code> pieno senza tagli e zero scroll orizzontale su viewport 390px.</div>
      <div><strong>✓ Console Pulita:</strong> zero errori JS o eccezioni React in browser Chromium dopo ogni compilazione.</div>
    </div>
  </div>

  <div class="page-footer">
    <span>WARFRAME ARSENAL • TECHNICAL BRAND BOOK</span>
    <span>PAGINA 6 / 7 • CALCOLATORE DROP &amp; PRINT ENGINE</span>
  </div>
</section>

<!-- ======================================================================= -->
<!-- PAGINA 7: GUIDA PRATICA ALLA REPLICAZIONE & WORKFLOW GITHUB PRIVATO     -->
<!-- ======================================================================= -->
<section class="page">
  <div class="page-header">
    <div class="ph-left">
      ${faviconUri ? `<img src="${faviconUri}" alt="Logo Warframe Arsenal" class="ph-logo" />` : ''}
      <div>
        <div class="ph-kicker">Capitolo 06 • Playbook Operativo &amp; Distribuzione</div>
        <div class="ph-title">Come Replicare lo Stile &amp; Workflow Repo GitHub</div>
      </div>
    </div>
    <div class="ph-right">
      <div class="ph-badge">DEVELOPER &amp; DEPLOY HANDOFF</div>
      <div>Private Repo ➔ Public Release</div>
    </div>
  </div>

  <!-- SNIPPET PRONTO PER AGGIUNGERE NUOVE BUILD -->
  <div class="grid-12">
    <div class="col-7">
      <div class="code-label">Template Copia-Incolla • Aggiungere una Nuova Build nel Catalogo</div>
      <pre class="code-block" style="margin-bottom:8px;">${snippetReplicateBuild}</pre>
      <div class="orokin-card">
        <div class="sec-tag"><span class="dot-cyan"></span> Checklist 4 Passi per Replicare una Nuova Pagina o Mod Card</div>
        <ol style="margin:3px 0 0 0; padding-left:16px; font-size:7.8pt; line-height:1.4;">
          <li><strong>Importa i Token:</strong> usa <code>WARFRAME_COLORS</code> e <code>MOD_RARITY_THEMES</code> da <code>warframeDesignSystem.ts</code>; non introdurre colori hardcodati non testati sul tema chiaro.</li>
          <li><strong>Usa il Componente Card Ufficiale:</strong> wrappa ogni mod in <code>&lt;WarframeModCard size="full" /&gt;</code> dentro griglie <code>print-grid-4</code> e slot superiori <code>min-h-[20px] whitespace-nowrap</code>.</li>
          <li><strong>Evidenzia Helminth &amp; Forma:</strong> applica sempre lo stendardo fucsia Chrysalis per abilità infuse e icone da <code>CDN_ITEM_ICONS</code>.</li>
          <li><strong>Valida Stampa &amp; Test:</strong> aggiungi il test di rotta in <code>buildCatalog.test.ts</code> e controlla la resa PDF in entrambi i temi (Chiaro e Scuro).</li>
        </ol>
      </div>
    </div>

    <div class="col-5" style="display:flex; flex-direction:column; gap:9px;">
      <div class="orokin-card-gold">
        <div class="sec-tag"><span class="dot-cyan"></span> Pipeline GitHub Privato → Pubblico</div>
        <div style="display:flex; flex-direction:column; gap:6px; font-size:7.7pt;">
          <div style="background:#fff; border-left:3px solid #8d6928; padding:5px 7px; border-radius:4px;">
            <strong>Fase 1 • Repo GitHub Privato (Lavoro)</strong><br/>
            Sincronizza tutto il codice sorgente (<code>src/</code>, <code>public/</code>, <code>package.json</code>, <code>vite.config.ts</code>) insieme a questa cartella <code>private-docs/</code>.
          </div>
          <div style="background:#fff; border-left:3px solid #0369a1; padding:5px 7px; border-radius:4px;">
            <strong>Fase 2 • Pre-Pubblicazione (Sicurezza)</strong><br/>
            Prima di rendere pubblico il repository o pubblicare su GitHub Pages, <strong>elimina la cartella <code>private-docs/</code></strong> dal branch pubblico.
          </div>
          <div style="background:#fff; border-left:3px solid #047857; padding:5px 7px; border-radius:4px;">
            <strong>Fase 3 • Build &amp; Deploy Statico</strong><br/>
            Esegui <code>npm run build</code>: grazie a <code>base: './'</code>, hash routing <code>#/</code> e percorsi <code>./favicon.ico</code>, la cartella <code>dist/</code> è immediatamente pronta per GitHub Pages.
          </div>
        </div>
      </div>

      <div class="void-box">
        <div class="sec-tag sec-tag-light"><span class="dot-cyan"></span> Rigenerazione Locale Brand Book</div>
        <p class="compact" style="color:#cbd5e1; margin-bottom:6px; font-size:7.6pt;">
          Questo PDF e il suo generatore vivono fuori dal codice applicativo. Ogni volta che aggiorni i token o aggiungi sezioni al sito, rigenera il manuale con un solo comando:
        </p>
        <pre class="code-block" style="border-left-color:#00ff88; font-size:7pt;"># Genera il PDF aggiornato A4
node private-docs/generate-brand-book.mjs

# Opzionale: conserva anche anteprima HTML
node private-docs/generate-brand-book.mjs --keep-html</pre>
        <div style="margin-top:6px; font-size:7pt; color:#94a3b8;">
          Richiede Node.js + browser basato su Chromium installato (Chrome, Edge o Chromium headless). Nessuna dipendenza npm aggiuntiva richiesta.
        </div>
      </div>
    </div>
  </div>

  <!-- SIGILLO FINALE VOID SCURO -->
  <div class="void-box-cyan" style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px;">
    <div style="display:flex; align-items:center; gap:10px;">
      ${faviconUri ? `<img src="${faviconUri}" alt="Logo" style="width:28px; height:28px; border-radius:5px; border:1.5px solid #c5a059;" />` : ''}
      <div>
        <div class="font-chakra" style="font-size:9pt; font-weight:700; color:#ffd54f; letter-spacing:0.06em;">
          WARFRAME ARSENAL DESIGN AUTHORITY • SPECIFICA COMPLETA
        </div>
        <div style="font-size:7.4pt; color:#cbd5e1;">
          Tema Grafico Ibrido: Orokin Chiaro (Struttura Editoriale) + Void Scuro (Vetrina Mod Card, Helminth &amp; Blocchi Tecnici).
        </div>
      </div>
    </div>
    <div class="font-mono" style="font-size:7.2pt; color:#00ff88; text-align:right;">
      STATUS: READY FOR SYNC<br/>PRIVATE-DOCS ISOLATED ✓
    </div>
  </div>

  <div class="page-footer">
    <span>WARFRAME ARSENAL • TECHNICAL BRAND BOOK</span>
    <span>PAGINA 7 / 7 • REPLICAZIONE &amp; DEPLOYMENT</span>
  </div>
</section>

</body>
</html>`;
}

function findChromeBinary() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }

  // Container Playwright headless shell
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

  // Standard system browsers (Linux / macOS / Windows)
  const systemCandidates = [
    'google-chrome',
    'chromium',
    'chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ];

  for (const candidate of systemCandidates) {
    if (path.isAbsolute(candidate)) {
      if (fs.existsSync(candidate)) return candidate;
    } else {
      const probe = spawnSync(process.platform === 'win32' ? 'where' : 'which', [candidate], {
        encoding: 'utf8',
      });
      if (probe.status === 0 && probe.stdout.trim()) {
        return probe.stdout.trim().split(/\r?\n/)[0];
      }
    }
  }

  return null;
}

async function main() {
  console.log('⚡ Inizializzazione generatore Technical Brand Book...');
  const pkg = readProjectJson();
  const faviconUri = readFaviconDataUri();

  console.log('⬇ Caricamento icone ufficiali WFCD CDN e artwork Mod Card...');
  const [
    forma,
    orokinReactor,
    orokinCatalyst,
    exilusWarframe,
    exilusWeapon,
    titaniaPrime,
    modPistolAmp,
    modPreparation,
    modPrimedFlow,
    modRazorwingBlitz,
  ] = await Promise.all([
    fetchAsDataUri(ASSET_URLS.forma, makeFallbackIconSvg('F', '#c5a059')),
    fetchAsDataUri(ASSET_URLS.orokinReactor, makeFallbackIconSvg('OR', '#ffd54f')),
    fetchAsDataUri(ASSET_URLS.orokinCatalyst, makeFallbackIconSvg('OC', '#38bdf8')),
    fetchAsDataUri(ASSET_URLS.exilusWarframe, makeFallbackIconSvg('EX', '#22d3ee')),
    fetchAsDataUri(ASSET_URLS.exilusWeapon, makeFallbackIconSvg('EXW', '#06b6d4')),
    fetchAsDataUri(ASSET_URLS.titaniaPrime, makeFallbackIconSvg('TP', '#c5a059')),
    fetchAsDataUri(ASSET_URLS.modPistolAmp, makeFallbackArtSvg('PISTOL AMP', '#1e293b', '#475569')),
    fetchAsDataUri(ASSET_URLS.modPreparation, makeFallbackArtSvg('PREPARATION', '#3b2a0c', '#8d6928')),
    fetchAsDataUri(ASSET_URLS.modPrimedFlow, makeFallbackArtSvg('PRIMED FLOW', '#083344', '#1e293b')),
    fetchAsDataUri(ASSET_URLS.modRazorwingBlitz, makeFallbackArtSvg('RAZORWING BLITZ', '#3b0764', '#6b21a8')),
  ]);

  const html = buildHtmlDocument({
    pkg,
    faviconUri,
    assets: {
      forma,
      orokinReactor,
      orokinCatalyst,
      exilusWarframe,
      exilusWeapon,
      titaniaPrime,
      modPistolAmp,
      modPreparation,
      modPrimedFlow,
      modRazorwingBlitz,
    },
  });

  const tmpHtmlPath = path.join(os.tmpdir(), `warframe-brand-book-${Date.now()}.html`);
  fs.writeFileSync(tmpHtmlPath, html, 'utf8');
  if (KEEP_HTML) {
    fs.writeFileSync(OUTPUT_HTML, html, 'utf8');
    console.log(`✓ HTML di anteprima salvato in: ${OUTPUT_HTML}`);
  }

  const chromeBin = findChromeBinary();
  if (!chromeBin) {
    console.error('✖ Nessun eseguibile Chrome/Chromium trovato per la stampa PDF automatica.');
    console.error(`  Imposta CHROME_PATH o apri il file HTML generato con Ctrl+P -> Salva PDF: ${tmpHtmlPath}`);
    process.exitCode = 1;
    return;
  }

  console.log(`🖨 Generazione PDF A4 con browser headless (${path.basename(chromeBin)})...`);
  const fileUrl = `file://${tmpHtmlPath.replace(/\\/g, '/')}`;
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--no-pdf-header-footer',
    '--virtual-time-budget=4500',
    `--print-to-pdf=${OUTPUT_PDF}`,
    fileUrl,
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

  const stats = fs.statSync(OUTPUT_PDF);
  console.log(`✅ PDF generato con successo: ${path.relative(ROOT_DIR, OUTPUT_PDF)} (${Math.round(stats.size / 1024)} KB)`);
}

main().catch((err) => {
  console.error('Errore durante la generazione del Technical Brand Book:', err);
  process.exit(1);
});
