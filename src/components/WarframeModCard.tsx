import React, { useState, useRef } from 'react';
import { ModItem, ModPolarity, ModRarity } from '../data/warframeData';
import { useLanguage, type AppLang } from '../i18n/LanguageContext';
import { useItemInspector } from '../i18n/ItemInspectorContext';
import { Info } from 'lucide-react';

interface WarframeModCardProps {
  mod: ModItem;
  size?: 'full' | 'compact';
  isPolarityMatched?: boolean;
  overrideDrain?: number;
  className?: string;
  onClick?: () => void;
}

export const getPolaritySymbol = (pol: ModPolarity): string => {
  switch (pol) {
    case 'madurai': return 'V';
    case 'vazarin': return 'D';
    case 'naramon': return '—';
    case 'zenurik': return '=';
    case 'penjaga': return 'Y';
    default: return '⯎';
  }
};

export const getPolarityName = (pol: ModPolarity, lang: AppLang = 'it'): string => {
  switch (pol) {
    case 'madurai': return 'Madurai';
    case 'vazarin': return 'Vazarin';
    case 'naramon': return 'Naramon';
    case 'zenurik': return 'Zenurik';
    case 'penjaga': return 'Penjaga';
    default: return lang === 'en' ? 'Universal' : 'Universale';
  }
};

export interface CardThemeConfig {
  name: string;
  primaryColor: string;
  frameGradStart: string;
  frameGradMid: string;
  frameGradEnd: string;
  titleColor: string;
  badgeBorder: string;
  badgeText: string;
  glowColor: string;
  pillBorder: string;
  pillText: string;
  shadowColor: string;
}

export const getRarityTheme = (rarity: ModRarity, isAugment?: boolean): CardThemeConfig => {
  if (isAugment) {
    return {
      name: 'AUGMENT',
      primaryColor: '#c084fc',
      frameGradStart: '#f3e8ff',
      frameGradMid: '#c084fc',
      frameGradEnd: '#7e22ce',
      titleColor: '#ffd54f', // Warframe augment titles are golden/white like standard rares
      badgeBorder: '#c084fc',
      badgeText: '#ffd54f',
      glowColor: 'rgba(192, 132, 252, 0.5)',
      pillBorder: '#a855f7',
      pillText: '#f3e8ff',
      shadowColor: 'rgba(126, 34, 206, 0.4)',
    };
  }

  switch (rarity) {
    case 'primed':
      return {
        name: 'PRIMED',
        primaryColor: '#e2e8f0',
        frameGradStart: '#ffffff',
        frameGradMid: '#cbd5e1',
        frameGradEnd: '#475569',
        titleColor: '#ffffff',
        badgeBorder: '#cbd5e1',
        badgeText: '#ffffff',
        glowColor: 'rgba(255, 255, 255, 0.5)',
        pillBorder: '#94a3b8',
        pillText: '#ffffff',
        shadowColor: 'rgba(255, 255, 255, 0.3)',
      };
    case 'rare':
      return {
        name: 'RARO',
        primaryColor: '#d4af37',
        frameGradStart: '#fff3a8',
        frameGradMid: '#d4af37',
        frameGradEnd: '#785418',
        titleColor: '#ffe082',
        badgeBorder: '#d4af37',
        badgeText: '#ffe082',
        glowColor: 'rgba(212, 175, 55, 0.5)',
        pillBorder: '#c5a059',
        pillText: '#ffd54f',
        shadowColor: 'rgba(212, 175, 55, 0.35)',
      };
    case 'uncommon':
      return {
        name: 'NON COMUNE',
        primaryColor: '#94a3b8',
        frameGradStart: '#ffffff',
        frameGradMid: '#94a3b8',
        frameGradEnd: '#334155',
        titleColor: '#f1f5f9',
        badgeBorder: '#94a3b8',
        badgeText: '#f1f5f9',
        glowColor: 'rgba(148, 163, 184, 0.45)',
        pillBorder: '#64748b',
        pillText: '#e2e8f0',
        shadowColor: 'rgba(148, 163, 184, 0.3)',
      };
    default:
      return {
        name: 'COMUNE',
        primaryColor: '#b45309',
        frameGradStart: '#fcd34d',
        frameGradMid: '#b45309',
        frameGradEnd: '#5a2307',
        titleColor: '#fed7aa',
        badgeBorder: '#b45309',
        badgeText: '#fed7aa',
        glowColor: 'rgba(180, 83, 9, 0.45)',
        pillBorder: '#9a3412',
        pillText: '#fed7aa',
        shadowColor: 'rgba(180, 83, 9, 0.3)',
      };
  }
};

/**
 * Authentic Warframe Tenno SVG Frame Overlay
 * Recreates the exact metallic borders, chamfered 45-deg corners,
 * top notches, and bottom foot rail seen in Warframe Mod Cards.
 */
const WarframeCardFrameSVG: React.FC<{ theme: CardThemeConfig; gradId: string }> = ({
  theme,
  gradId,
}) => {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible"
      viewBox="0 0 220 340"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Metallic Bevel Gradient */}
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={theme.frameGradStart} />
          <stop offset="25%" stopColor={theme.frameGradMid} />
          <stop offset="60%" stopColor={theme.frameGradEnd} />
          <stop offset="85%" stopColor={theme.frameGradMid} />
          <stop offset="100%" stopColor={theme.frameGradStart} />
        </linearGradient>

        {/* Outer Shadow Filter for true Tenno metallic weight */}
        <filter id={`shadow-${gradId}`} x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.8" />
        </filter>
      </defs>

      {/* Main Outer Metallic Border (Chamfered Corners) */}
      <path
        d="M 14 2 
           L 206 2 
           L 218 14 
           L 218 326 
           L 206 338 
           L 14 338 
           L 2 326 
           L 2 14 
           Z"
        stroke={`url(#${gradId})`}
        strokeWidth="3.2"
        vectorEffect="non-scaling-stroke"
        filter={`url(#shadow-${gradId})`}
      />

      {/* Inner Fine Metal Filigree Inset Line */}
      <path
        d="M 16 5 
           L 204 5 
           L 215 16 
           L 215 324 
           L 204 335 
           L 16 335 
           L 5 324 
           L 5 16 
           Z"
        stroke="rgba(255, 255, 255, 0.25)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />

      {/* Top Center Notches (3 rivets/notches authentic to Warframe cards) */}
      <line x1="104" y1="1" x2="104" y2="6" stroke={`url(#${gradId})`} strokeWidth="1.5" />
      <line x1="110" y1="1" x2="110" y2="6" stroke={`url(#${gradId})`} strokeWidth="1.5" />
      <line x1="116" y1="1" x2="116" y2="6" stroke={`url(#${gradId})`} strokeWidth="1.5" />

      {/* Bottom Center Bracket (Encloses the energy rank pips) */}
      <path
        d="M 60 338 
           L 70 334 
           L 150 334 
           L 160 338"
        stroke={`url(#${gradId})`}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
};

export const WarframeModCard: React.FC<WarframeModCardProps> = ({
  mod,
  size = 'full',
  isPolarityMatched = mod.isPolarityMatched ?? true,
  overrideDrain,
  className = '',
  onClick,
}) => {
  const { lang, t, tr } = useLanguage();
  const { openItemInspector } = useItemInspector();
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleCardClick = () => {
    if (onClick) {
      onClick();
    } else {
      openItemInspector({ kind: 'mod', mod });
    }
  };

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick();
    }
  };

  const theme = getRarityTheme(mod.rarity, mod.isAugment);
  const uniqueGradId = `grad-${mod.id}-${size}`;

  const displayDrain = overrideDrain !== undefined
    ? (overrideDrain < 0 ? `^${Math.abs(overrideDrain)}` : overrideDrain)
    : (mod.isAura || mod.isStance ? `^${Math.abs(mod.drain)}` : mod.drain);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    setMousePos({ x: px, y: py });

    // Subtle 3D perspective tilt
    const rY = ((x - rect.width / 2) / (rect.width / 2)) * 7;
    const rX = -((y - rect.height / 2) / (rect.height / 2)) * 7;
    setTilt({ rotateX: rX, rotateY: rY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  // Determine compatibility pill text
  const compatibilityTag = mod.compatibility || (
    mod.isAura ? 'AURA' :
    mod.isStance ? 'STANCE' :
    mod.isExilus ? 'WARFRAME' :
    'WARFRAME'
  );

  return (
    <div
      className={`relative z-10 transition-all duration-200 overflow-visible select-none break-inside-avoid ${
        isHovered ? 'z-30' : ''
      } ${className}`}
      style={{ perspective: '1000px' }}
    >
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label={`${mod.name} — ${tr('grid.clickForDetails')}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleCardClick}
        onKeyDown={handleCardKeyDown}
        className={`warframe-mod-card group relative w-full transition-transform duration-200 cursor-pointer overflow-visible flex flex-col justify-between shadow-2xl bg-[#07090e] focus:outline-none focus:ring-2 focus:ring-[#00e5ff] ${
          size === 'full' ? 'aspect-[1/1.55] min-h-[350px]' : 'aspect-[1/1.55] min-h-[290px] warframe-mod-card-compact'
        }`}
        style={{
          transform: isHovered
            ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(-5px) scale(1.025)`
            : 'rotateX(0deg) rotateY(0deg) scale(1)',
          transformStyle: 'preserve-3d',
          boxShadow: isHovered
            ? `0 20px 45px rgba(0,0,0,0.95), 0 0 25px ${theme.glowColor}`
            : '0 10px 25px rgba(0,0,0,0.85)',
        }}
      >
        {/* ========================================================= */}
        {/* LAYER 0: FULL-BACKGROUND ARTWORK & SMOKY GRADIENT BLEND    */}
        {/* Strictly clipped to the 45-deg chamfered Tenno corners so  */}
        {/* no pixels ever bleed or poke out on mobile or desktop      */}
        {/* ========================================================= */}
        <div
          className="absolute inset-[2px] overflow-hidden z-0 pointer-events-none"
          style={{
            clipPath:
              'polygon(13px 0px, calc(100% - 13px) 0px, 100% 13px, 100% calc(100% - 13px), calc(100% - 13px) 100%, 13px 100%, 0px calc(100% - 13px), 0px 13px)',
          }}
        >
          {/* Artwork fills upper ~64% of the card edge-to-edge */}
          <img
            src={mod.imageUrl}
            alt={mod.name}
            className="w-full h-[64%] object-cover object-top filter brightness-95 contrast-105"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLElement).style.opacity = '0.3';
            }}
          />

          {/* Smooth vertical gradient blending artwork seamlessly into bottom section */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent via-30% to-[#080b11] to-60%" />

          {/* Solid deep obsidian base behind description text and compatibility pill */}
          <div className="absolute inset-x-0 bottom-0 top-[58%] bg-gradient-to-b from-[#080b11] via-[#06080d] to-[#030406]" />

          {/* Dynamic Specular Sheen on Hover */}
          {isHovered && (
            <div
              className="absolute inset-0 pointer-events-none opacity-25 mix-blend-overlay transition-opacity"
              style={{
                background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.2) 30%, transparent 65%)`,
              }}
            />
          )}
        </div>

        {/* ========================================================= */}
        {/* LAYER 1: AUTHENTIC TENNO METALLIC FRAME SVG OVERLAY       */}
        {/* ========================================================= */}
        <WarframeCardFrameSVG theme={theme} gradId={uniqueGradId} />

        {/* ========================================================= */}
        {/* LAYER 2: TOP CORNER ICONS & HEXAGONAL DRAIN BADGE         */}
        {/* ========================================================= */}
        <div className="relative z-10 w-full flex items-start justify-between px-2.5 pt-2">
          {/* Top-Left: Exilus {⯎} Glyph or Augment/Aura Tag */}
          <div className="flex items-center space-x-1">
            {mod.isExilus && (
              <div
                className="w-5 h-5 rounded-full bg-black/80 border border-cyan-400/80 flex items-center justify-center text-cyan-300 text-xs shadow-[0_0_8px_rgba(0,229,255,0.6)]"
                title={t('Mod Exilus per Warframe', 'Warframe Exilus Mod')}
              >
                <span>⯎</span>
              </div>
            )}
            {mod.isAura && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-400 text-black uppercase tracking-wider font-chakra shadow">
                AURA
              </span>
            )}
            {mod.isStance && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-300 text-black uppercase tracking-wider font-chakra shadow">
                STANCE
              </span>
            )}
          </div>

          {/* Top-Right: Authentic Warframe Hexagonal Drain Badge */}
          <div
            className="flex items-center space-x-1 px-2 py-0.5 rounded-sm bg-[#05070a]/95 border shadow-md font-mono font-bold"
            style={{
              borderColor: theme.badgeBorder,
              boxShadow: `0 0 8px ${theme.shadowColor}`,
            }}
            title={t(
              `Costo: ${displayDrain} | Polarità: ${getPolarityName(mod.polarity, lang)}`,
              `Cost: ${displayDrain} | Polarity: ${getPolarityName(mod.polarity, lang)}`
            )}
          >
            <span
              className="text-xs sm:text-[13px] font-bold leading-none tracking-tight"
              style={{ color: theme.badgeText }}
            >
              {displayDrain}
            </span>
            <span
              className="text-xs sm:text-[13px] font-bold leading-none text-[#38bdf8]"
              style={{ textShadow: '0 0 6px rgba(56, 189, 248, 0.6)' }}
            >
              {getPolaritySymbol(mod.polarity)}
            </span>
          </div>
        </div>

        {/* ========================================================= */}
        {/* LAYER 3: LOWER SECTION — TITLE, STATS & COMPATIBILITY     */}
        {/* Placed cleanly over the dark lower section                */}
        {/* ========================================================= */}
        <div className="relative z-10 w-full flex-1 flex flex-col justify-end px-3 pb-1.5 pt-0 text-center">
          {/* Mod Title (Centered, uppercase, Warframe Typography) */}
          <div className="mb-1">
            <h4
              className={`font-chakra font-bold tracking-wider uppercase leading-tight ${
                size === 'full' ? 'text-xs sm:text-sm md:text-[14px]' : 'text-[11px] sm:text-xs'
              }`}
              style={{
                color: theme.titleColor,
                textShadow: '0 2px 4px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.8)',
              }}
            >
              {mod.name}
            </h4>
            {mod.priceEstimate && (
              <span className="text-[10px] text-[#ffd54f] font-mono font-semibold block truncate mt-0.5">
                {mod.priceEstimate}
              </span>
            )}
          </div>

          {/* Description & Stats Text (Centered, perfectly legible white text) */}
          <div className="min-h-[46px] max-h-[70px] flex items-center justify-center my-1 overflow-hidden px-1">
            <p
              className={`text-slate-100 font-sans leading-snug drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] line-clamp-4 ${
                size === 'full' ? 'text-[11px] sm:text-[12px]' : 'text-[10px] sm:text-[11px]'
              }`}
            >
              {mod.description}
            </p>
          </div>

          {/* Compatibility Pill (e.g. WARFRAME, HYDROID, RHINO, MELEE) */}
          <div className="mt-1 mb-1.5 flex justify-center">
            <div
              className="px-3 py-0.5 rounded-full bg-[#040609]/95 border text-[9px] sm:text-[10px] font-chakra font-bold uppercase tracking-widest shadow-inner"
              style={{
                borderColor: theme.pillBorder,
                color: theme.pillText,
              }}
            >
              {compatibilityTag}
            </div>
          </div>

          {/* ========================================================= */}
          {/* LAYER 4: BOTTOM RAIL — LUMINESCENT CYAN RANK PIPS          */}
          {/* Matches the glowing energy dashes in Warframe             */}
          {/* ========================================================= */}
          <div className="pt-0.5 pb-0.5 flex items-center justify-center space-x-1 w-full">
            {Array.from({ length: mod.maxRank }).map((_, idx) => (
              <div
                key={idx}
                className={`transition-all ${
                  idx < mod.rank
                    ? 'w-1.5 h-1.5 rounded-full bg-[#00e5ff] shadow-[0_0_6px_#00e5ff]'
                    : 'w-1.5 h-1.5 rounded-full bg-slate-800 border border-white/10'
                }`}
                title={t(`Rango ${mod.rank}/${mod.maxRank}`, `Rank ${mod.rank}/${mod.maxRank}`)}
              />
            ))}
          </div>

          {/* Discreet Hover Affordance Badge for Item Inspector (hidden in PDF) */}
          <div className="no-print absolute bottom-2 right-2 z-30 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity pointer-events-none">
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-black/90 border border-[#00e5ff]/60 text-[#00e5ff] text-[9px] font-chakra font-bold uppercase shadow-md">
              <Info className="w-2.5 h-2.5" />
              {tr('mod.clickHint')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
