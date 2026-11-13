/**
 * WARFRAME ARSENAL DESIGN SYSTEM & UI TOKEN REGISTRY
 * 
 * Questo file definisce e centralizza l'intero linguaggio visivo, i token e le regole
 * per replicare con assoluta fedeltà l'interfaccia Arsenal di Warframe (Digital Extremes).
 * 
 * Usare questi token e classi per garantire coerenza grafica in ogni card, scheda o mod
 * aggiunta alla piattaforma.
 */

// ============================================================================
// 1. COLOR TOKENS & RARITY PALETTES
// ============================================================================
export const WARFRAME_COLORS = {
  // Orokin Gold & Metallic Accents
  gold: {
    base: '#c5a059',
    light: '#e6c175',
    bright: '#ffd54f',
    dark: '#8d6928',
    glow: 'rgba(197, 160, 89, 0.45)',
  },
  // Tenno Cyan & Energy Flow
  cyan: {
    base: '#00e5ff',
    bright: '#38bdf8',
    glow: 'rgba(0, 229, 255, 0.5)',
  },
  // Corpus / Health Emerald
  emerald: {
    base: '#00ff88',
    bright: '#34d399',
    glow: 'rgba(0, 255, 136, 0.4)',
  },
  // Helminth Biological Chrysalis Fuchsia
  helminth: {
    base: '#d946ef',
    light: '#f5d0fe',
    dark: '#581c87',
    glow: 'rgba(217, 70, 239, 0.55)',
    border: '#e879f9',
  },
  // Augment Amethyst
  augment: {
    base: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.45)',
  },
  // Void Space Dark Theme
  voidDark: {
    bg: '#080c12',
    surface: '#0a0f18',
    card: '#070b12',
    border: '#1e293b',
    borderGold: '#c5a059',
  },
  // Orokin Celestial High-Court Light Theme
  orokinLight: {
    bg: '#f1f3f7',
    surface: '#ffffff',
    card: '#f8fafc',
    border: '#cbd5e1',
    borderGold: '#b48324',
    textMain: '#0f172a',
    textMuted: '#475569',
  },
};

// ============================================================================
// 2. MOD CARD RARITY STYLING CONFIGURATION
// ============================================================================
export interface RarityStyle {
  id: string;
  name: string;
  borderOuter: string;
  borderInner: string;
  glowShadow: string;
  headerBg: string;
  footerBg: string;
  titleColor: string;
  badgeBg: string;
  badgeText: string;
}

export const MOD_RARITY_THEMES: Record<string, RarityStyle> = {
  common: {
    id: 'common',
    name: 'Common (Bronzo)',
    borderOuter: 'border-[#8d694b]',
    borderInner: 'border-[#5a4231]',
    glowShadow: 'shadow-[0_0_12px_rgba(141,105,75,0.3)]',
    headerBg: 'bg-gradient-to-r from-[#3e2c1e] via-[#5a4231] to-[#3e2c1e]',
    footerBg: 'bg-gradient-to-t from-[#2a1d13] to-transparent',
    titleColor: 'text-[#e5cfb8]',
    badgeBg: 'bg-[#5a4231]/80',
    badgeText: 'text-[#e5cfb8]',
  },
  uncommon: {
    id: 'uncommon',
    name: 'Uncommon (Argento)',
    borderOuter: 'border-[#94a3b8]',
    borderInner: 'border-[#64748b]',
    glowShadow: 'shadow-[0_0_14px_rgba(148,163,184,0.35)]',
    headerBg: 'bg-gradient-to-r from-[#1e293b] via-[#334155] to-[#1e293b]',
    footerBg: 'bg-gradient-to-t from-[#0f172a] to-transparent',
    titleColor: 'text-[#f1f5f9]',
    badgeBg: 'bg-[#334155]/80',
    badgeText: 'text-[#f1f5f9]',
  },
  rare: {
    id: 'rare',
    name: 'Rare (Oro Orokin)',
    borderOuter: 'border-[#c5a059]',
    borderInner: 'border-[#8d6928]',
    glowShadow: 'shadow-[0_0_18px_rgba(197,160,89,0.45)]',
    headerBg: 'bg-gradient-to-r from-[#3b2a0c] via-[#5c4314] to-[#3b2a0c]',
    footerBg: 'bg-gradient-to-t from-[#1f1505] to-transparent',
    titleColor: 'text-[#ffd54f]',
    badgeBg: 'bg-[#5c4314]/90',
    badgeText: 'text-[#ffd54f]',
  },
  primed: {
    id: 'primed',
    name: 'Primed (Orokin Primed)',
    borderOuter: 'border-[#00e5ff]',
    borderInner: 'border-[#c5a059]',
    glowShadow: 'shadow-[0_0_22px_rgba(0,229,255,0.55)]',
    headerBg: 'bg-gradient-to-r from-[#083344] via-[#0e7490] to-[#083344]',
    footerBg: 'bg-gradient-to-t from-[#021f2d] to-transparent',
    titleColor: 'text-[#e0f2fe]',
    badgeBg: 'bg-[#0e7490]/80',
    badgeText: 'text-[#e0f2fe]',
  },
  archon: {
    id: 'archon',
    name: 'Archon (Kahl Narmer / Tau)',
    borderOuter: 'border-[#f97316]',
    borderInner: 'border-[#c2410c]',
    glowShadow: 'shadow-[0_0_18px_rgba(249,115,22,0.45)]',
    headerBg: 'bg-gradient-to-r from-[#431407] via-[#7c2d12] to-[#431407]',
    footerBg: 'bg-gradient-to-t from-[#220b04] to-transparent',
    titleColor: 'text-[#ffedd5]',
    badgeBg: 'bg-[#7c2d12]/90',
    badgeText: 'text-[#ffedd5]',
  },
  augment: {
    id: 'augment',
    name: 'Augment (Sindacato)',
    borderOuter: 'border-[#a855f7]',
    borderInner: 'border-[#6b21a8]',
    glowShadow: 'shadow-[0_0_18px_rgba(168,85,247,0.45)]',
    headerBg: 'bg-gradient-to-r from-[#3b0764] via-[#581c87] to-[#3b0764]',
    footerBg: 'bg-gradient-to-t from-[#1e0337] to-transparent',
    titleColor: 'text-[#f3e8ff]',
    badgeBg: 'bg-[#581c87]/90',
    badgeText: 'text-[#f3e8ff]',
  },
  helminth: {
    id: 'helminth',
    name: 'Helminth (Infusa Chrysalis)',
    borderOuter: 'border-[#f0abfc]',
    borderInner: 'border-[#d946ef]',
    glowShadow: 'shadow-[0_0_22px_rgba(217,70,239,0.55)]',
    headerBg: 'bg-gradient-to-r from-[#4a044e] via-[#701a75] to-[#4a044e]',
    footerBg: 'bg-gradient-to-t from-[#260228] to-transparent',
    titleColor: 'text-[#fdf4ff]',
    badgeBg: 'bg-[#701a75]/90',
    badgeText: 'text-[#fdf4ff]',
  },
};

// ============================================================================
// 3. POLARITY SYMBOLS & CODES
// ============================================================================
export interface PolarityDef {
  symbol: string;
  name: string;
  iconChar: string;
  description: string;
  colorClass: string;
}

export const POLARITIES: Record<string, PolarityDef> = {
  Madurai: {
    symbol: 'Madurai',
    name: 'Madurai (V)',
    iconChar: 'V',
    description: 'Danno, Potenza Abilità, Cadenza di Fuoco',
    colorClass: 'text-amber-400',
  },
  Naramon: {
    symbol: 'Naramon',
    name: 'Naramon (—)',
    iconChar: '—',
    description: 'Velocità, Efficienza, Raggio Abilità',
    colorClass: 'text-cyan-400',
  },
  Vazarin: {
    symbol: 'Vazarin',
    name: 'Vazarin (D)',
    iconChar: 'D',
    description: 'Difesa, Salute, Scudi, Armatura',
    colorClass: 'text-blue-400',
  },
  Zenurik: {
    symbol: 'Zenurik',
    name: 'Zenurik (=)',
    iconChar: '=',
    description: 'Energia, Supporto, Capacità tattica',
    colorClass: 'text-purple-400',
  },
  Penjaga: {
    symbol: 'Penjaga',
    name: 'Penjaga (Y)',
    iconChar: 'Y',
    description: 'Precetti Compagno e Robotica',
    colorClass: 'text-emerald-400',
  },
  Unairu: {
    symbol: 'Unairu',
    name: 'Unairu (r)',
    iconChar: 'r',
    description: 'Resistenza e Melee Channeling',
    colorClass: 'text-orange-400',
  },
  Universal: {
    symbol: 'Universal',
    name: 'Universale (Aura / Forma Aura)',
    iconChar: '❖',
    description: 'Compatibile al 100% con qualsiasi polarità',
    colorClass: 'text-white',
  },
};

// ============================================================================
// 4. REUSABLE TAILWIND CLASS PRESETS
// ============================================================================
export const WARFRAME_UI_PRESETS = {
  // Orokin golden angular card container
  cardContainer: `
    relative rounded-xl overflow-visible transition-all duration-300
    hover:-translate-y-1 hover:shadow-2xl
  `,
  // Full-bleed artwork canvas
  cardArtworkCanvas: `
    relative w-full overflow-hidden rounded-lg aspect-[3/4] bg-[#030712]
  `,
  // Top Drain & Polarity Badge
  drainBadge: `
    absolute top-2 right-2 z-20 flex items-center space-x-1 px-2 py-0.5
    rounded bg-black/85 border border-[#c5a059]/70 text-[#ffd54f] font-mono
    font-black text-xs shadow-md backdrop-blur-sm
  `,
  // Exilus / Aura Notch Marker
  topNotch: `
    absolute -top-1.5 left-1/2 -translate-x-1/2 z-20 px-2 py-0.5 rounded-full
    text-[9px] font-chakra font-black uppercase tracking-widest shadow-md
  `,
  // Rank Lights (Pip Bar at bottom)
  rankPipActive: `
    w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#00e5ff]
  `,
  rankPipInactive: `
    w-1.5 h-1.5 rounded-full bg-slate-700/60 border border-slate-600/40
  `,
  // Helminth Infusion Banner
  helminthBanner: `
    inline-flex items-center gap-1.5 px-3 py-1 rounded-md
    bg-gradient-to-r from-purple-950 via-fuchsia-950/90 to-purple-900
    border-2 border-fuchsia-400 text-fuchsia-100 shadow-[0_0_18px_rgba(217,70,239,0.55)]
  `,
};
