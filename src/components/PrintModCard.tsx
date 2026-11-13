import React from 'react';
import { ModItem } from '../data/warframeData';
import { getPolaritySymbol, getRarityTheme } from './WarframeModCard';

export interface PrintModCardProps {
  mod: ModItem;
  slotTag?: string;
  slotTagRight?: string;
  heightClass?: string;
  isLightTheme?: boolean;
}

/**
 * Shared Print-Optimized Warframe Mod Card with authentic SVG bevel frame,
 * chamfered Tenno 45-deg corners, WFCD artwork, polarity/drain badge,
 * compatibility pill & rank pips. Used identically across both Titania's
 * 4-page dossier and the automatic 2-page Carousel for all other builds.
 */
export const PrintModCard: React.FC<PrintModCardProps> = ({
  mod,
  slotTag,
  slotTagRight,
  heightClass = 'h-[235px]',
  isLightTheme = false,
}) => {
  const theme = getRarityTheme(mod.rarity, mod.isAugment);
  const gradId = `print-grad-${mod.id}-${slotTag ? slotTag.replace(/\W+/g, '') : 'main'}`;
  const displayDrain =
    mod.isAura || mod.isStance ? `^${Math.abs(mod.drain)}` : `${mod.drain}`;

  return (
    <div className="flex flex-col break-inside-avoid">
      {(slotTag || slotTagRight) && (
        <div className="min-h-[16px] flex items-center justify-between gap-1 text-[8.2px] font-chakra font-bold uppercase tracking-wider mb-0.5 px-0.5 whitespace-nowrap">
          <span className={isLightTheme ? 'text-[#7c5816]' : 'text-[#ffd54f]'}>
            {slotTag}
          </span>
          {slotTagRight && (
            <span
              className={`font-mono text-[7.6px] ${
                isLightTheme ? 'text-slate-600' : 'text-slate-400'
              }`}
            >
              {slotTagRight}
            </span>
          )}
        </div>
      )}
      <div
        className={`relative w-full ${heightClass} bg-[#07090e] flex flex-col justify-between overflow-hidden rounded-sm`}
      >
        {/* Artwork background with chamfered 45-deg Tenno corner clip */}
        <div
          className="absolute inset-[1.5px] overflow-hidden z-0 pointer-events-none"
          style={{
            clipPath:
              'polygon(10px 0px, calc(100% - 10px) 0px, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0px calc(100% - 10px), 0px 10px)',
          }}
        >
          <img
            src={mod.imageUrl}
            alt={mod.name}
            className="w-full h-[54%] object-cover object-top"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent via-26% to-[#080b11] to-52%" />
          <div className="absolute inset-x-0 bottom-0 top-[48%] bg-gradient-to-b from-[#080b11] via-[#06080d] to-[#030406]" />
        </div>

        {/* Authentic Metallic SVG Frame Overlay */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-20"
          viewBox="0 0 220 340"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.frameGradStart} />
              <stop offset="28%" stopColor={theme.frameGradMid} />
              <stop offset="62%" stopColor={theme.frameGradEnd} />
              <stop offset="100%" stopColor={theme.frameGradStart} />
            </linearGradient>
          </defs>
          <path
            d="M 14 2 L 206 2 L 218 14 L 218 326 L 206 338 L 14 338 L 2 326 L 2 14 Z"
            stroke={`url(#${gradId})`}
            strokeWidth="3.2"
            vectorEffect="non-scaling-stroke"
          />
          <line x1="104" y1="1" x2="104" y2="6" stroke={`url(#${gradId})`} strokeWidth="1.5" />
          <line x1="110" y1="1" x2="110" y2="6" stroke={`url(#${gradId})`} strokeWidth="1.5" />
          <line x1="116" y1="1" x2="116" y2="6" stroke={`url(#${gradId})`} strokeWidth="1.5" />
          <path
            d="M 60 338 L 70 334 L 150 334 L 160 338"
            stroke={`url(#${gradId})`}
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Top Corners: Exilus / Aura / Stance + Drain/Polarity */}
        <div className="relative z-10 flex items-start justify-between px-2 pt-1.5">
          <div>
            {mod.isExilus && (
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-black/85 border border-cyan-400 text-cyan-300 text-[9px]">
                ⯎
              </span>
            )}
            {mod.isAura && (
              <span className="px-1.5 py-0.5 rounded bg-amber-400 text-black font-chakra font-black text-[7.5px] uppercase">
                AURA
              </span>
            )}
            {mod.isStance && (
              <span className="px-1.5 py-0.5 rounded bg-slate-200 text-black font-chakra font-black text-[7.5px] uppercase">
                STANCE
              </span>
            )}
          </div>
          <div
            className="flex items-center space-x-1 px-1.5 py-0.5 rounded-sm bg-[#05070a]/95 border font-mono font-bold text-[9px]"
            style={{ borderColor: theme.badgeBorder }}
          >
            <span style={{ color: theme.badgeText }}>{displayDrain}</span>
            <span className="text-[#38bdf8]">{getPolaritySymbol(mod.polarity)}</span>
          </div>
        </div>

        {/* Lower Details: Full Title, Complete Description, Pill & Pips */}
        <div className="relative z-10 w-full flex-1 flex flex-col justify-end px-2.5 pb-2 text-center">
          <h4
            className="font-chakra font-bold text-[9.5px] uppercase tracking-tight leading-[1.12] mb-0.5"
            style={{ color: theme.titleColor }}
          >
            {mod.name}
          </h4>
          <p className="text-[7.8px] leading-[1.24] text-slate-100 mb-1.5">
            {mod.description}
          </p>
          <div className="flex justify-center mb-1">
            <span
              className="px-2 py-[1px] rounded-full bg-[#040609]/95 border text-[7px] font-chakra font-bold uppercase tracking-wider"
              style={{ borderColor: theme.pillBorder, color: theme.pillText }}
            >
              {mod.compatibility || (mod.isAura ? 'AURA' : mod.isStance ? 'STANCE' : 'WARFRAME')}
            </span>
          </div>
          <div className="flex items-center justify-center space-x-0.5">
            {Array.from({ length: Math.min(mod.maxRank, 10) }).map((_, idx) => (
              <span
                key={idx}
                className={`w-1.5 h-1.5 rounded-full ${
                  idx < mod.rank ? 'bg-[#00e5ff]' : 'bg-slate-700'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
