import React from 'react';
import {
  CDN_ITEM_ICONS,
  ModItem,
  TITANIA_CONFIGS,
  TITANIA_BUDGET_ALTERNATIVES,
  TWIN_BASOLK_STANCE,
  TWIN_BASOLK_VIDEO_MODS,
  TWIN_BASOLK_OPTIONAL_UPGRADES,
  MOA_BUILD_PARTS,
  MOA_VIDEO_MODS,
  MOA_OPTIONAL_UPGRADES,
  PARAZON_VIDEO_MODS,
  PARAZON_OPTIONAL_UPGRADES,
  USEFUL_GEAR,
  GLASS_MECHANICS,
  SPY_NODES_DATA,
  TECHNICAL_EXPLANATIONS,
} from '../data/warframeData';
import { getBuildExactUrl } from '../utils/buildCatalog';
import { getPolaritySymbol, getRarityTheme } from './WarframeModCard';

interface TitaniaPrintCarouselProps {
  isLightTheme: boolean;
}

/**
 * Print-optimized Warframe Mod Card with authentic SVG bevel frame,
 * chamfered artwork, polarity/drain badge, compatibility pill & rank pips.
 * Sized cleanly so mod titles and full Italian descriptions never truncate.
 */
const PrintModCard: React.FC<{
  mod: ModItem;
  slotTag?: string;
  slotTagRight?: string;
  heightClass?: string;
  isLightTheme?: boolean;
}> = ({ mod, slotTag, slotTagRight, heightClass = 'h-[235px]', isLightTheme = false }) => {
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
            <span className={`font-mono text-[7.6px] ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>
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

export const TitaniaPrintCarousel: React.FC<TitaniaPrintCarouselProps> = ({
  isLightTheme,
}) => {
  const activeConfig = TITANIA_CONFIGS[0]; // Meet The SPY (Official Video Build)
  const exactUrl =
    typeof window !== 'undefined'
      ? getBuildExactUrl('titania-spy', window.location.origin, window.location.pathname)
      : 'https://warframe-arsenal.app/#/build';

  // Theme-preserving surface & accent tokens (keeps active Light or Dark theme)
  const sheetBase = isLightTheme
    ? 'bg-[#f1f3f7] text-[#0f172a]'
    : 'bg-[#080c12] text-[#e2e8f0]';

  const cardSurface = isLightTheme
    ? 'bg-white border-slate-300 text-slate-900 shadow-sm'
    : 'bg-[#0a0f18] border-[#1e293b] text-slate-100';

  const subtleBox = isLightTheme
    ? 'bg-slate-50 border-slate-300 text-slate-800'
    : 'bg-[#050911] border-[#1e293b] text-slate-200';

  const goldAccent = isLightTheme ? 'text-[#8d6928]' : 'text-[#ffd54f]';
  const cyanAccent = isLightTheme ? 'text-[#0369a1]' : 'text-[#00e5ff]';
  const emeraldAccent = isLightTheme ? 'text-[#047857]' : 'text-[#00ff88]';
  const mutedText = isLightTheme ? 'text-slate-600' : 'text-slate-400';

  const renderTopHeader = (pageNum: number, sectionLabel: string) => (
    <div className="flex items-center justify-between pb-1.5 border-b-2 border-[#c5a059] shrink-0">
      <div className="flex items-center space-x-2.5 min-w-0">
        <img
          src="./favicon.ico"
          alt="Warframe Arsenal"
          className="w-7 h-7 rounded border border-[#c5a059] object-cover shrink-0 bg-[#080c12]"
        />
        <div className="min-w-0">
          <div
            className={`font-chakra font-black text-xs uppercase tracking-wider leading-none ${
              isLightTheme ? 'text-slate-900' : 'text-white'
            }`}
          >
            WARFRAME ARSENAL • TITANIA PRIME [30] — THE FORBIDDEN SPY FARM
          </div>
          <div className={`text-[8.5px] font-mono mt-0.5 ${mutedText}`}>
            {sectionLabel} • Build Verificata 1-Forma (IllusionBoi Reference)
          </div>
        </div>
      </div>

      <div className="text-right font-mono text-[8.5px] shrink-0 ml-2">
        <div className="inline-block px-2 py-0.5 rounded bg-[#060b14] text-[#ffd54f] border border-[#c5a059] font-bold">
          PAGINA {pageNum} / 4
        </div>
        <a
          href={exactUrl}
          className={`underline font-bold block mt-0.5 ${cyanAccent}`}
        >
          {exactUrl}
        </a>
      </div>
    </div>
  );

  const renderFooter = (pageNum: number, slideName: string) => (
    <div className="pt-1.5 border-t border-[#c5a059]/60 flex items-center justify-between text-[8px] font-mono shrink-0">
      <div className="flex items-center space-x-1.5">
        <img src="./favicon.ico" alt="Logo" className="w-3.5 h-3.5 rounded" />
        <span className="font-bold">WARFRAME ARSENAL • {slideName}</span>
      </div>
      <a href={exactUrl} className={`underline font-bold ${cyanAccent}`}>
        Build Diretta: {exactUrl}
      </a>
      <span className="font-bold">{pageNum} / 4</span>
    </div>
  );

  const pavlov = SPY_NODES_DATA.find((n) => n.id === 'lua-pavlov')!;
  const otherNodes = SPY_NODES_DATA.filter((n) => n.id !== 'lua-pavlov');

  return (
    <div id="titania-print-carousel" className={`print-only w-full ${sheetBase}`}>
      {/* =================================================================== */}
      {/* SLIDE 1 / 4: TUTTA LA SEZIONE 1 — WARFRAME TITANIA PRIME            */}
      {/* =================================================================== */}
      <section className={`print-carousel-sheet ${sheetBase}`}>
        {renderTopHeader(1, 'SEZIONE 1 • SCHEDA TECNICA WARFRAME COMPLETA')}

        <div className="flex-1 flex flex-col gap-2.5 py-2 min-h-0">
          {/* Identity Banner (Authentic Void Dark Arsenal Header) */}
          <div className="rounded-lg bg-[#060b14] border-2 border-[#c5a059] p-3 text-slate-100 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center space-x-3 min-w-0">
              <div className="w-14 h-14 rounded-md bg-[#0b1220] border-2 border-[#c5a059] p-1 shrink-0 flex items-center justify-center">
                <img
                  src="https://raw.githubusercontent.com/wfcd/warframe-items/master/data/img/TitaniaPrime.png"
                  alt="Titania Prime"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="min-w-0 space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-chakra text-base font-extrabold uppercase text-white tracking-wider leading-none">
                    UPGRADES / TITANIA PRIME [30]
                  </h2>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#141c2b] border border-[#c5a059] text-[#ffd54f] font-mono text-[8.5px] font-bold">
                    <img src={CDN_ITEM_ICONS.forma} alt="Forma" className="w-3.5 h-3.5" referrerPolicy="no-referrer" />
                    <span>1 FORMA</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#083344] border border-cyan-400/60 text-cyan-200 font-mono text-[8.5px] font-bold">
                    <img src={CDN_ITEM_ICONS.orokinReactor} alt="Reattore Orokin" className="w-3.5 h-3.5" referrerPolicy="no-referrer" />
                    <span>REATTORE OROKIN (CAP 2/74)</span>
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-gradient-to-r from-purple-950 via-fuchsia-950 to-purple-900 border border-fuchsia-400 text-[8.8px]">
                  <span className="font-chakra font-black text-fuchsia-200">⚡ HELMINTH INFUSA:</span>
                  <span className="font-mono font-bold text-white">
                    Slot 2 (Tribute ➔ Master&apos;s Summons) • Cura &amp; Teletrasporto MOA
                  </span>
                </div>
              </div>
            </div>

            {/* Compact 6-Stat Matrix */}
            <div className="grid grid-cols-3 gap-x-3 gap-y-1.5 bg-black/75 border border-white/15 rounded-md px-3 py-2 font-mono text-[8.5px] shrink-0">
              <div><span className="text-slate-400 block text-[7px]">HP / SCUDI</span><strong className="text-white">465 / 370</strong></div>
              <div><span className="text-slate-400 block text-[7px]">ENERGIA</span><strong className="text-[#00e5ff]">755 MAX</strong></div>
              <div><span className="text-slate-400 block text-[7px]">ARMATURA</span><strong className="text-slate-200">125</strong></div>
              <div><span className="text-slate-400 block text-[7px]">DURATA</span><strong className="text-[#00ff88]">194%</strong></div>
              <div><span className="text-slate-400 block text-[7px]">EFFICIENZA</span><strong className="text-[#00ff88]">160%</strong></div>
              <div><span className="text-slate-400 block text-[7px]">RNG / STR 4°</span><strong className="text-[#ffd54f]">34% / 220%</strong></div>
            </div>
          </div>

          {/* Row 2: Aura & Exilus Cards (Left 5 cols) + Abilities, Arcane & Synergy (Right 7 cols) */}
          <div className="grid grid-cols-12 gap-2.5 items-stretch shrink-0">
            <div className="col-span-5 grid grid-cols-2 gap-2">
              <PrintModCard
                mod={activeConfig.aura}
                slotTag="AURA (+14)"
                slotTagRight="MADURAI (V)"
                heightClass="h-[222px]"
                isLightTheme={isLightTheme}
              />
              <PrintModCard
                mod={activeConfig.exilus}
                slotTag="EXILUS"
                slotTagRight="ZENURIK (=)"
                heightClass="h-[222px]"
                isLightTheme={isLightTheme}
              />
            </div>

            <div className="col-span-7 flex flex-col justify-between gap-2">
              {/* 4 Abilita Titania */}
              <div className={`rounded-lg border p-2.5 ${cardSurface}`}>
                <div className={`font-chakra font-bold text-[8.8px] uppercase tracking-wider mb-1.5 flex items-center justify-between ${cyanAccent}`}>
                  <span>RANK BONUSES / ABILITÀ TITANIA (1 INFUSA HELMINTH)</span>
                  <span className={`font-mono text-[8px] ${mutedText}`}>Razorwing Drain: 1.25 en/sec</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 text-center">
                  <div className={`rounded border p-1.5 ${subtleBox}`}>
                    <div className="text-[7px] font-mono opacity-75">ABILITÀ 1</div>
                    <div className="font-chakra font-bold text-[9px]">Spellbind</div>
                    <div className="text-[7px] opacity-75">Status Immunity</div>
                  </div>
                  <div className="rounded border-2 border-fuchsia-400 bg-gradient-to-br from-purple-950 to-fuchsia-950 p-1.5 text-white">
                    <div className="text-[7px] font-mono font-bold text-fuchsia-200">⚡ HELMINTH 2</div>
                    <div className="font-chakra font-bold text-[9px]">M. Summons</div>
                    <div className="text-[7px] text-fuchsia-200">Teleport MOA</div>
                  </div>
                  <div className={`rounded border p-1.5 ${subtleBox}`}>
                    <div className="text-[7px] font-mono opacity-75">ABILITÀ 3</div>
                    <div className="font-chakra font-bold text-[9px]">Lantern</div>
                    <div className="text-[7px] opacity-75">Distr. Nemici</div>
                  </div>
                  <div className="rounded border border-[#c5a059] bg-[#1c1507] p-1.5 text-[#ffd54f]">
                    <div className="text-[7px] font-mono">CORE 4 • 220%</div>
                    <div className="font-chakra font-bold text-[9px]">Razorwing</div>
                    <div className="text-[7px] text-amber-200">Volo + Blitz</div>
                  </div>
                </div>
              </div>

              {/* Arcane Equipaggiati + Perche Funziona 1 Forma + Alternative Budget Archon */}
              <div className={`rounded-lg border p-2.5 flex-1 flex flex-col justify-between gap-1.5 ${cardSurface}`}>
                <div className="grid grid-cols-2 gap-2">
                  <div className={`rounded border p-2 ${subtleBox}`}>
                    <div className={`font-chakra font-bold text-[8.5px] ${goldAccent}`}>ARCANE ENERGIZE (R5)</div>
                    <div className="text-[7.8px] leading-snug mt-0.5">
                      60% prob. di ripristinare +150 energia entro 15m su raccolta sfera (CD 15s). Mantiene infinito il volo Razorwing.
                    </div>
                  </div>
                  <div className={`rounded border p-2 ${subtleBox}`}>
                    <div className={`font-chakra font-bold text-[8.5px] ${cyanAccent}`}>ARCANE PISTOLEER (R5)</div>
                    <div className="text-[7.8px] leading-snug mt-0.5">
                      60% su headshot con Dex Pixia: +100% efficienza munizioni per 12 secondi. Svuota droni e guardie istantaneamente.
                    </div>
                  </div>
                </div>
                <div className={`rounded border-l-4 border-[#00ff88] px-2.5 py-1.5 text-[8.2px] leading-snug ${subtleBox}`}>
                  <strong className={emeraldAccent}>Perché Basta 1 Solo Forma &amp; Alternativa Archon Budget:</strong>{' '}
                  <strong>Preparation</strong> garantisce <strong>755 energia piena allo spawn</strong>; 160% Eff. + 194% Dur. riducono Razorwing a <strong>1.25 en/s</strong>; <strong>Precision Intensify</strong> porta la 4ª abilità al <strong>220%</strong>.{' '}
                  <span className={mutedText}>
                    (Alternativa economica: {TITANIA_BUDGET_ALTERNATIVES[0].name} e {TITANIA_BUDGET_ALTERNATIVES[1].name} già R10 da Kahl a ~25p!).
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3 & 4: All 8 Main Warframe Mod Cards (4 per row, large & unclipped) */}
          <div className="flex-1 flex flex-col justify-between min-h-0">
            <div className={`font-chakra font-bold text-[9px] uppercase tracking-wider flex items-center justify-between border-b border-[#c5a059]/45 pb-1 mb-1.5 shrink-0 ${goldAccent}`}>
              <span>ALLOGGIAMENTI MOD PRINCIPALI (8 SLOT ARSENAL — NESSUNA TRONCATURA)</span>
              <span className={`font-mono text-[8.2px] ${mutedText}`}>
                PRIMED FLOW • CONTINUITY • BLITZ SPEED CAP
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2.5 flex-1">
              {activeConfig.mainMods.map((mod) => (
                <PrintModCard
                  key={mod.id}
                  mod={mod}
                  heightClass="h-[248px]"
                  isLightTheme={isLightTheme}
                />
              ))}
            </div>
          </div>
        </div>

        {renderFooter(1, 'SEZIONE 1 • WARFRAME TITANIA PRIME')}
      </section>

      {/* =================================================================== */}
      {/* SLIDE 2 / 4: SEZIONE 2 (ARMA TWIN BASOLK) + SEZIONE 3 (MOA OLORO)   */}
      {/* =================================================================== */}
      <section className={`print-carousel-sheet ${sheetBase}`}>
        {renderTopHeader(2, 'SEZIONE 2 (ARMA MISCHIA TELETRASPORTO) + SEZIONE 3 (COMPAGNO AUTO-HACKER)')}

        <div className="flex-1 flex flex-col gap-3 py-2 min-h-0">
          {/* SEZIONE 2: TWIN BASOLK */}
          <div className={`rounded-xl border-2 border-[#f97316]/60 p-3 flex-1 flex flex-col justify-between ${cardSurface}`}>
            <div className="flex items-center justify-between border-b border-[#f97316]/30 pb-1.5">
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded bg-[#f97316] text-black font-chakra font-black text-[8.5px] uppercase">
                  SEZIONE 2 • ARMA DA MISCHIA
                </span>
                <h2 className="font-chakra font-extrabold text-sm uppercase tracking-wider">
                  TWIN BASOLK [30] — RAYCAST TELEPORT
                </h2>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#060b14] border border-[#c5a059] text-[#ffd54f] font-mono text-[8px] font-bold">
                  <img src={CDN_ITEM_ICONS.forma} alt="Forma" className="w-3 h-3" referrerPolicy="no-referrer" />
                  <span>0 FORMA • CAP 7/40</span>
                </span>
              </div>
              <span className={`font-mono text-[8.2px] font-bold ${emeraldAccent}`}>
                Caricamento Attacco Pesante: 0.25s (Swirling Tiger +10 Cap)
              </span>
            </div>

            {/* 5 Twin Basolk Video Mods (Stance + 4 Core) */}
            <div className="grid grid-cols-5 gap-2 my-1.5">
              <PrintModCard mod={TWIN_BASOLK_STANCE} heightClass="h-[248px]" isLightTheme={isLightTheme} />
              {TWIN_BASOLK_VIDEO_MODS.map((mod) => (
                <PrintModCard key={mod.id} mod={mod} heightClass="h-[248px]" isLightTheme={isLightTheme} />
              ))}
            </div>

            {/* Optional 30m Amar Set + Synergy summary */}
            <div className="grid grid-cols-12 gap-2.5 items-stretch">
              <div className={`col-span-6 rounded-lg border p-2.5 text-[8.2px] leading-snug flex flex-col justify-center ${subtleBox}`}>
                <div className={`font-chakra font-bold uppercase text-[8.8px] mb-1 ${goldAccent}`}>
                  Sinergia Rift Strike (25m) + Set Amar (➔ 30m Massimi)
                </div>
                <p>
                  L&apos;attacco pesante combinato con <strong>Amalgam Organ Shatter (+60%)</strong>, <strong>Killing Blow (+60%)</strong> e <strong>Melee Elementalist (+60%)</strong> riduce la carica a <strong>0.25s</strong>, traslando Titania oltre vetrate spesse e barriere laser verso il nemico bersagliato senza allarmi.
                </p>
              </div>
              <div className={`col-span-6 rounded-lg border p-2.5 text-[8px] flex flex-col justify-center ${subtleBox}`}>
                <div className={`font-chakra font-bold uppercase text-[8.8px] mb-1 ${cyanAccent}`}>
                  Upgrade Opzionali per Variante 8-Slot (+30m Teletrasporto)
                </div>
                <ul className="space-y-0.5 leading-snug">
                  {TWIN_BASOLK_OPTIONAL_UPGRADES.slice(0, 3).map((u) => (
                    <li key={u.id}>
                      <strong>{u.name}</strong> ({u.priceEstimate}): {u.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* SEZIONE 3: COMPAGNO MOA OLORO */}
          <div className={`rounded-xl border-2 border-[#10b981]/60 p-3 flex-1 flex flex-col justify-between ${cardSurface}`}>
            <div className="flex items-center justify-between border-b border-[#10b981]/30 pb-1.5">
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded bg-[#10b981] text-black font-chakra font-black text-[8.5px] uppercase">
                  SEZIONE 3 • COMPAGNO
                </span>
                <h2 className="font-chakra font-extrabold text-sm uppercase tracking-wider">
                  MOA OLORO [30] — AUTO-HACKING 100% (2.0s)
                </h2>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#060b14] border border-[#c5a059] text-[#ffd54f] font-mono text-[8px] font-bold">
                  <img src={CDN_ITEM_ICONS.forma} alt="Forma" className="w-3 h-3" referrerPolicy="no-referrer" />
                  <span>0 FORMA • CAP 6/30</span>
                </span>
              </div>
              <span className={`font-mono text-[8.2px] font-bold ${cyanAccent}`}>
                {MOA_BUILD_PARTS.vendor}
              </span>
            </div>

            {/* 4 Essential MOA Video Mods + Assembly Box */}
            <div className="grid grid-cols-12 gap-2.5 items-stretch my-1.5">
              <div className="col-span-9 grid grid-cols-4 gap-2">
                {MOA_VIDEO_MODS.map((mod) => (
                  <PrintModCard key={mod.id} mod={mod} heightClass="h-[246px]" isLightTheme={isLightTheme} />
                ))}
              </div>

              <div className={`col-span-3 rounded-lg border p-2.5 flex flex-col justify-between text-[8px] ${subtleBox}`}>
                <div>
                  <div className={`font-chakra font-bold uppercase text-[8.8px] mb-1.5 ${emeraldAccent}`}>
                    Componenti da Legs (Fortuna)
                  </div>
                  <ul className="space-y-1 leading-snug">
                    <li><strong>Testa:</strong> {MOA_BUILD_PARTS.modelHead}</li>
                    <li><strong>Core:</strong> Drex / Aegisron</li>
                    <li><strong>Gyro:</strong> Athelar</li>
                    <li><strong>Bracket:</strong> Tian (Vazarin/Madurai)</li>
                    <li className="text-[7.5px] opacity-85">Gildare a R30 per polarità.</li>
                  </ul>
                </div>
                <div className="pt-2 border-t border-current/15 space-y-1">
                  <div className={`font-chakra font-bold uppercase text-[8.2px] ${goldAccent}`}>Mod Radar &amp; Utility:</div>
                  <div className="leading-snug">
                    <strong>{MOA_OPTIONAL_UPGRADES[0].name}</strong> (+55m Radar nemici dietro i vetri) • <strong>Tractor Beam</strong> (-50% Gravità Planata) • <strong>Medi-Ray</strong> (+12% HP).
                  </div>
                </div>
              </div>
            </div>

            <div className={`rounded-lg border-l-4 border-[#10b981] px-3 py-2 text-[8.3px] leading-snug ${subtleBox}`}>
              <strong className={emeraldAccent}>Come Funziona in Caveau:</strong> Con <em>Master&apos;s Summons</em> (Helminth Slot 2) teletrasporti il MOA direttamente sul terminale protetto alle tue spalle; il precetto <strong>Security Override</strong> avvia e completa automaticamente l&apos;hack al 100% in 2.0s senza mai scendere da Razorwing!
            </div>
          </div>
        </div>

        {renderFooter(2, 'SEZIONI 2 & 3 • TWIN BASOLK & MOA OLORO')}
      </section>

      {/* =================================================================== */}
      {/* SLIDE 3 / 4: SEZIONE 4 (PARAZON + GEAR) & SEZIONE 5 (MECCANICA VETRI) */}
      {/* =================================================================== */}
      <section className={`print-carousel-sheet ${sheetBase}`}>
        {renderTopHeader(3, 'SEZIONE 4 (PARAZON & GEAR FAILSAFE) + SEZIONE 5 (MECCANICA ATTRAVERSO I VETRI)')}

        <div className="flex-1 flex flex-col gap-3 py-2 min-h-0">
          {/* SEZIONE 4: PARAZON 4 MOD + GEAR WHEEL 4 ITEMS */}
          <div className={`rounded-xl border-2 border-[#6366f1]/60 p-3 flex flex-col justify-between gap-2 ${cardSurface}`}>
            <div className="flex items-center justify-between border-b border-[#6366f1]/30 pb-1.5">
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded bg-[#6366f1] text-white font-chakra font-black text-[8.5px] uppercase">
                  SEZIONE 4 • PARAZON &amp; GEAR
                </span>
                <h2 className="font-chakra font-extrabold text-sm uppercase tracking-wider">
                  UPGRADES PARAZON (CONFIG B) + KIT FAIL-SAFE
                </h2>
              </div>
              <span className={`font-mono text-[8.2px] font-bold ${cyanAccent}`}>
                30% Instant Hack + 15s Invisibilità post-hack + Runtime Sprint
              </span>
            </div>

            {/* 4 Parazon Mods */}
            <div className="grid grid-cols-4 gap-2.5">
              {PARAZON_VIDEO_MODS.map((mod) => (
                <PrintModCard
                  key={mod.id}
                  mod={mod}
                  slotTag="SLOT HACKING"
                  heightClass="h-[224px]"
                  isLightTheme={isLightTheme}
                />
              ))}
              {PARAZON_OPTIONAL_UPGRADES.map((mod) => (
                <PrintModCard
                  key={mod.id}
                  mod={mod}
                  slotTag="OPZIONALE"
                  slotTagRight="SPRINT +75%"
                  heightClass="h-[224px]"
                  isLightTheme={isLightTheme}
                />
              ))}
            </div>

            {/* 4 Useful Gear Items (All CDN icons verified + full Obtain + Effect details) */}
            <div className="grid grid-cols-4 gap-2.5">
              {USEFUL_GEAR.map((g) => (
                <div key={g.id} className={`rounded-lg border p-2.5 text-[7.8px] flex flex-col justify-between ${subtleBox}`}>
                  <div>
                    <div className="flex items-center space-x-2 mb-1.5">
                      <img
                        src={g.imageUrl}
                        alt={g.name}
                        className="w-8 h-8 rounded bg-[#060b14] border border-[#c5a059]/70 p-0.5 object-contain shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <div className="font-chakra font-bold text-[8.8px] leading-tight">{g.name}</div>
                        <div className={`font-mono text-[7px] font-bold ${goldAccent}`}>{g.type}</div>
                      </div>
                    </div>
                    <p className="leading-snug mb-1 opacity-90">
                      <strong>Ottenimento:</strong> {g.howToGet}
                    </p>
                  </div>
                  <p className={`leading-snug pt-1 border-t border-current/15 font-medium ${isLightTheme ? 'text-sky-900' : 'text-cyan-200'}`}>
                    <strong>Effetto:</strong> {g.utilityEffect}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* SEZIONE 5: MECCANICA ATTRAVERSO I VETRI (4 SCENARI 2x2) */}
          <div className={`rounded-xl border-2 border-[#06b6d4]/60 p-3 flex-1 flex flex-col justify-between ${cardSurface}`}>
            <div className="flex items-center justify-between border-b border-[#06b6d4]/30 pb-1.5">
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded bg-[#0891b2] text-white font-chakra font-black text-[8.5px] uppercase">
                  SEZIONE 5 • FISICA RAYCAST
                </span>
                <h2 className="font-chakra font-extrabold text-sm uppercase tracking-wider">
                  COME FUNZIONA IL TELETRASPORTO ATTRAVERSO I VETRI (4 SCENARI)
                </h2>
              </div>
              <span className={`font-mono text-[8.2px] font-bold ${emeraldAccent}`}>
                Raggio Massimo: 25m Base ➔ 30m Set Amar
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 flex-1 mt-2">
              {GLASS_MECHANICS.map((rule) => {
                const isDanger = rule.illustrationType === 'no-enemy';
                return (
                  <div
                    key={rule.id}
                    className={`rounded-lg border p-2.5 text-[8.2px] flex flex-col justify-between leading-snug ${
                      isDanger
                        ? isLightTheme
                          ? 'bg-rose-50 border-rose-400 text-slate-900'
                          : 'bg-rose-950/35 border-rose-500/60 text-slate-100'
                        : subtleBox
                    }`}
                  >
                    <div className="space-y-1">
                      <div
                        className={`font-chakra font-extrabold text-[9.5px] uppercase ${
                          isDanger
                            ? isLightTheme
                              ? 'text-rose-700'
                              : 'text-rose-400'
                            : cyanAccent
                        }`}
                      >
                        {rule.title}
                      </div>
                      <div><strong>Condizione:</strong> {rule.triggerCondition}</div>
                      <div><strong>Azione:</strong> {rule.actionRequired}</div>
                      <div><strong>Esito:</strong> {rule.outcome}</div>
                    </div>
                    <div className="pt-1.5 mt-1 border-t border-current/15 text-[7.8px] opacity-90">
                      <strong className={goldAccent}>Perché Funziona:</strong> {rule.whyItWorks}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {renderFooter(3, 'SEZIONI 4 & 5 • PARAZON, GEAR & MECCANICA VETRI')}
      </section>

      {/* =================================================================== */}
      {/* SLIDE 4 / 4: SEZIONE 6 (RESET SPEEDRUN & DROP TABLES) + SEZ. 7 NOTE */}
      {/* =================================================================== */}
      <section className={`print-carousel-sheet ${sheetBase}`}>
        {renderTopHeader(4, 'SEZIONE 6 (FUNZIONAMENTO SPEEDRUN & TABELLE DROP) + SEZIONE 7 (NOTE FINALI)')}

        <div className="flex-1 flex flex-col gap-2.5 py-2 min-h-0">
          {/* Speedrun Reset Flow (4 Steps) */}
          <div className={`rounded-xl border p-2.5 space-y-2 ${cardSurface}`}>
            <div className="flex items-center justify-between">
              <div className={`font-chakra font-extrabold text-[10px] uppercase ${goldAccent}`}>
                MECCANICA &quot;RESET LEGALE&quot; IN 45 SECONDI (NON USARE ABBANDONA MISSIONE!)
              </div>
              <span className={`font-mono text-[8.5px] font-bold ${emeraldAccent}`}>
                Caveau A Solo: ~220 Pl/Ora vs A+B+C: ~85 Pl/Ora
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-[8.2px] leading-snug">
              <div className={`rounded border p-2 ${subtleBox}`}>
                <div className={`font-mono font-bold text-[8.5px] mb-0.5 ${cyanAccent}`}>00:00 • SPAWN</div>
                <div>755 Energia piena da Preparation. Attiva Razorwing (4) + Razorwing Blitz e raggiungi il primo Caveau.</div>
              </div>
              <div className={`rounded border p-2 ${subtleBox}`}>
                <div className={`font-mono font-bold text-[8.5px] mb-0.5 ${goldAccent}`}>00:25 • CAVEAU A</div>
                <div>Teleport 30m oltre il vetro + Master&apos;s Summons: il MOA Oloro hackerizza il terminale al 100% in 2.0s.</div>
              </div>
              <div className={`rounded border p-2 ${subtleBox}`}>
                <div className={`font-mono font-bold text-[8.5px] mb-0.5 ${emeraldAccent}`}>00:40 • ESTRAZIONE</div>
                <div><strong>1 caveau estratto = vittoria</strong> (su Pavlov basta il Caveau A!). Ignora B e C, vola dritto a Estrazione Verde.</div>
              </div>
              <div className="rounded border-2 border-[#c5a059] bg-[#060b14] text-slate-100 p-2">
                <div className="font-mono font-bold text-[8.5px] text-[#ffd54f] mb-0.5">00:45 • RILANCIO</div>
                <div>Riscuoti subito i drop (Blood Rush 11.28% = ~20p) e premi &quot;Riprova Missione&quot; per riavviare.</div>
              </div>
            </div>
          </div>

          {/* Primary Drop Table: LUA PAVLOV (All 3 Rotations) */}
          <div className={`rounded-xl border p-2.5 space-y-2 ${cardSurface}`}>
            <div className="flex items-center justify-between border-b border-[#c5a059]/40 pb-1">
              <div className="font-chakra font-extrabold text-[10px] uppercase">
                NODO TOP: {pavlov.nodeName.toUpperCase()} • {pavlov.planet} ({pavlov.tier})
              </div>
              <div className={`font-mono text-[8.5px] font-bold ${emeraldAccent}`}>
                Tempo Medio: {pavlov.avgClearTimeSec}s • Resa: ~{pavlov.platPerHour} Platino/Ora (Rotazione Migliore: {pavlov.bestRotationForProfit})
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[8px]">
              {pavlov.rotations.map((rot) => (
                <div key={rot.rotation} className={`rounded-lg border p-2 flex flex-col justify-between ${subtleBox}`}>
                  <div>
                    <div
                      className={`font-chakra font-bold text-[8.8px] uppercase mb-1 pb-0.5 border-b border-current/15 ${
                        rot.rotation === 'A' ? emeraldAccent : rot.rotation === 'C' ? cyanAccent : goldAccent
                      }`}
                    >
                      ROTAZIONE {rot.rotation} • Caveau {rot.rotation}
                    </div>
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="opacity-70 font-mono text-[7.2px]">
                          <th>Oggetto</th>
                          <th>%</th>
                          <th className="text-right">Med. PL</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rot.keyRewards.map((r, i) => (
                          <tr key={i} className="border-t border-current/10">
                            <td className="py-1 font-semibold">{r.item}</td>
                            <td className="py-1 font-mono">{r.chance}%</td>
                            <td className={`py-1 font-mono text-right font-bold ${goldAccent}`}>{r.medianPlat}p</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-1.5 pt-1 border-t border-current/10 text-[7.3px] opacity-80 leading-tight">
                    {rot.strategyNote}
                  </div>
                </div>
              ))}
            </div>

            <div className={`rounded border-l-4 border-[#c5a059] px-2.5 py-1 text-[8px] leading-snug ${subtleBox}`}>
              <strong className={goldAccent}>Regola Specifica Pavlov Lua:</strong> {pavlov.whyThisRotation}
            </div>
          </div>

          {/* Secondary Nodes Comparison Table (Pago, Kelpie, Oceanum, Dione) */}
          <div className={`rounded-xl border p-2.5 space-y-1.5 ${cardSurface}`}>
            <div className="flex items-center justify-between">
              <div className={`font-chakra font-bold text-[9.5px] uppercase ${cyanAccent}`}>
                ALTRI NODI SPY PROFITTEVOLI (MEDIANA 30GG WARFRAME.MARKET NOV 2026)
              </div>
              <span className={`font-mono text-[7.8px] ${mutedText}`}>
                Nodi Standard: 1° = Rot A • 2° = Rot B • 3° = Rot C
              </span>
            </div>
            <table className="w-full text-left text-[8.2px] border-collapse">
              <thead>
                <tr className="bg-[#060b14] text-[#ffd54f] font-chakra uppercase text-[8px]">
                  <th className="p-1.5">Nodo &amp; Pianeta</th>
                  <th className="p-1.5">Tier</th>
                  <th className="p-1.5">Tempo Run</th>
                  <th className="p-1.5">Pl / Ora</th>
                  <th className="p-1.5">Drop Chiave Rotazione C / B</th>
                </tr>
              </thead>
              <tbody>
                {otherNodes.map((n) => {
                  const rotC = n.rotations.find((r) => r.rotation === 'C')!;
                  const highlights = rotC.keyRewards
                    .slice(0, 3)
                    .map((k) => `${k.item} (${k.chance}%, ${k.medianPlat}p)`)
                    .join(' • ');
                  return (
                    <tr key={n.id} className="border-b border-current/15">
                      <td className="p-1.5 font-bold">{n.nodeName} ({n.planet})</td>
                      <td className="p-1.5 font-mono text-[7.5px]">{n.tier}</td>
                      <td className="p-1.5 font-mono">{n.avgClearTimeSec}s</td>
                      <td className={`p-1.5 font-mono font-bold ${emeraldAccent}`}>~{n.platPerHour}p/h</td>
                      <td className="p-1.5">{highlights}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* SEZIONE 7: NOTE TECNICHE FINALI + REPERIMENTO RAPIDO */}
          <div className="grid grid-cols-12 gap-2.5 flex-1">
            <div className={`col-span-7 rounded-xl border p-2.5 flex flex-col justify-between ${cardSurface}`}>
              <div className={`font-chakra font-bold text-[9.2px] uppercase mb-1.5 ${goldAccent}`}>
                SEZIONE 7 • NOTE TECNICHE E SPIEGAZIONE SINTETICA
              </div>
              <div className="grid grid-cols-2 gap-2 text-[7.9px] leading-snug flex-1">
                {TECHNICAL_EXPLANATIONS.map((item) => (
                  <div key={item.id} className={`rounded border p-2 ${subtleBox}`}>
                    <strong className={`block mb-0.5 ${cyanAccent}`}>{item.title}</strong>
                    <span>{item.summaryTwoLines}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`col-span-5 rounded-xl border p-2.5 flex flex-col justify-between ${cardSurface}`}>
              <div>
                <div className={`font-chakra font-bold text-[9.2px] uppercase mb-1.5 ${emeraldAccent}`}>
                  REPERIMENTO RAPIDO &amp; PROTOCOLLO ANTI-FALLIMENTO
                </div>
                <ul className="space-y-1.5 text-[8px] leading-snug">
                  <li><strong>1. Twin Basolk:</strong> Schema nel Lab. Chimico del Dojo Clan (richiede Dual Zoren + Dual Cleavers). 0 Forma necessari grazie a Swirling Tiger (+10 Cap).</li>
                  <li><strong>2. Set Amar &amp; Rift Strike:</strong> Taglie Narmer (Terra/Vallis) o scambio rapido su Warframe.market (~10-15p totali).</li>
                  <li><strong>3. MOA Oloro:</strong> Assemblato da Legs a Fortuna (Venere); gildare a Rango 30 per sbloccare la polarità gratuita.</li>
                  <li><strong>4. Mod Archon Kahl:</strong> Sostituisci Primed Flow/Continuity con Archon Flow/Continuity (~25p già R10).</li>
                </ul>
              </div>
              <div
                className={`p-2 rounded border text-[8px] leading-snug ${
                  isLightTheme
                    ? 'bg-rose-50 border-rose-400 text-rose-900'
                    : 'bg-[#1a070c] border-rose-500/60 text-rose-200'
                }`}
              >
                <strong>PROTOCOLLO FAILSAFE:</strong> Se scatta un allarme o parte il countdown purge, attiva subito <strong>Liset Air Support</strong> dalla Gear Wheel per congelare il timer!
              </div>
            </div>
          </div>
        </div>

        {renderFooter(4, 'SEZIONI 6 & 7 • SPEEDRUN RESET, DROP & NOTE')}
      </section>
    </div>
  );
};
