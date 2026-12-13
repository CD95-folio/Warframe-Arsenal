import React, { useState } from 'react';
import {
  WarframeBuildConfig,
  CDN_BASE,
  CDN_ITEM_ICONS,
} from '../data/warframeData';
import { useLanguage } from '../i18n/LanguageContext';
import { useItemInspector } from '../i18n/ItemInspectorContext';
import {
  getLocalizedTitaniaConfigs,
  getLocalizedBudgetMods,
} from '../i18n/warframeDataEn';
import { WarframeModCard } from './WarframeModCard';
import { Sparkles, Info, Shield, Zap, Heart, Gauge, Flame, Coins, Check } from 'lucide-react';

export const WarframeModGrid: React.FC = () => {
  const { lang, t, tr } = useLanguage();
  const { openItemInspector } = useItemInspector();
  const [selectedConfigId, setSelectedConfigId] = useState<string>('meet-the-spy');
  const configs = getLocalizedTitaniaConfigs(lang);
  const budgetMods = getLocalizedBudgetMods(lang);
  const activeConfig: WarframeBuildConfig =
    configs.find((c) => c.id === selectedConfigId) || configs[0];

  return (
    <div className="bg-[#070b12] border border-[#1e293b] rounded-xl p-4 md:p-6 shadow-2xl relative overflow-visible">
      {/* Background Tenno Grid Ambient Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header: Upgrades Title Bar with Config Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 mb-5 border-b border-white/10 gap-4">
        {/* Title & Forma Badge (Matches image_5717c670.png: 1 FORMA ONLY!) */}
        <div className="flex items-center space-x-3.5">
          <button
            type="button"
            onClick={() => openItemInspector({ kind: 'equipment', id: 'titania-prime' })}
            className="flex items-center space-x-3.5 text-left group cursor-pointer focus:outline-none"
            title={tr('grid.clickForDetails')}
          >
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-gradient-to-br from-[#1a2333] to-[#090d16] border-2 border-[#c5a059] group-hover:border-[#ffd54f] flex items-center justify-center overflow-hidden p-1 shadow-lg shrink-0 transition-colors">
              <img
                src={`${CDN_BASE}/TitaniaPrime.png`}
                alt="Titania Prime"
                className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(0,229,255,0.5)] group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-chakra text-xl md:text-2xl font-bold tracking-wider text-white group-hover:text-[#ffd54f] uppercase flex items-center gap-2 transition-colors">
                  <span>UPGRADES / TITANIA PRIME [30]</span>
                  <span className="no-print inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/15 text-[#00e5ff] border border-cyan-400/40 group-hover:bg-cyan-400/25">
                    <Info className="w-3 h-3" />
                    <span>{tr('mod.clickHint')}</span>
                  </span>
                </h2>
                {/* Exactly 1 Forma as proven in video screenshot image_5717c670.png */}
                <div
                  className="flex items-center space-x-1.5 px-2.5 py-0.5 rounded bg-black/80 border border-[#c5a059]/60 text-[#ffd54f] text-xs font-mono font-bold shadow-sm"
                  title={t('1 Forma applicato (Capacità 2/74)', '1 Forma applied (Capacity 2/74)')}
                >
                  <img
                    src={CDN_ITEM_ICONS.forma}
                    alt="Forma"
                    className="w-4 h-4 object-contain shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <span>1</span>
                  <span className="text-[10px] text-slate-300 ml-0.5 uppercase">1 FORMA</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400 mt-2">
                <span className="text-[#00e5ff] font-semibold flex items-center px-2 py-0.5 rounded bg-[#00e5ff]/10 border border-[#00e5ff]/30">
                  <img
                    src={CDN_ITEM_ICONS.orokinReactor}
                    alt={tr('grid.orokinReactor')}
                    className="w-4 h-4 object-contain mr-1.5 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  {tr('grid.reactorInstalledCap')}
                </span>

                {/* High-visibility Helminth Infused Skill Highlight */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gradient-to-r from-purple-950 via-fuchsia-950/90 to-purple-900 border-2 border-fuchsia-400 text-fuchsia-100 shadow-[0_0_18px_rgba(217,70,239,0.55)]">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fuchsia-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-fuchsia-400 shadow-[0_0_8px_#e879f9]"></span>
                  </span>
                  <span className="font-chakra font-black tracking-widest text-[#f5d0fe] text-xs uppercase drop-shadow-[0_0_10px_rgba(245,208,254,0.9)]">
                    {tr('grid.helminthSubsumed')}
                  </span>
                  <span className="text-white font-mono font-bold text-xs">
                    Slot 2 (Tribute ➔ Master&apos;s Summons)
                  </span>
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Config Switcher Tabs ("Meet The SPY", "Amar's Teleport Hybrid") */}
        <div className="flex items-center bg-[#0d131f] border border-white/10 rounded-lg p-1 self-start lg:self-auto no-print">
          {configs.map((config) => {
            const isActive = config.id === activeConfig.id;
            return (
              <button
                key={config.id}
                onClick={() => setSelectedConfigId(config.id)}
                className={`px-3 py-1.5 rounded text-xs font-chakra font-bold tracking-wider uppercase transition-all flex items-center space-x-1.5 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#c5a059] to-[#99732e] text-black shadow-[0_0_12px_rgba(197,160,89,0.4)]'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{config.name}</span>
                {config.isOfficialVideoBuild && (
                  <span className="text-[9px] px-1 py-0.2 rounded bg-black/60 text-[#ffd54f] border border-black/40">
                    VIDEO BUILD
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Arsenal Stage: Sidebar Stats + Aura/Exilus + 8 Mod Cards Grid + Arcanes */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 overflow-visible">
        {/* Left Column: Official In-game Stats Panel (Matches exact numbers in image_5717c670.png) */}
        <div className="xl:col-span-3 bg-[#0a0f18] border border-white/10 rounded-xl p-4 flex flex-col justify-between shadow-inner">
          <div>
            {/* Capacity Indicator: Exactly 2/74 as shown in video */}
            <div className="pb-3 mb-3 border-b border-white/10">
              <div className="flex justify-between items-center text-xs font-bold mb-1">
                <span className="text-slate-400 uppercase tracking-wider font-mono">{tr('grid.capacity')}</span>
                <span className="font-mono text-sm text-[#00ff88]">2 / 74 (2 {tr('grid.remaining')})</span>
              </div>
              <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-white/10">
                <div
                  className="bg-gradient-to-r from-[#00e5ff] to-[#00ff88] h-full rounded-full"
                  style={{ width: '97%' }}
                />
              </div>
            </div>

            {/* Core Warframe Attributes */}
            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex justify-between items-center py-0.5 text-slate-300">
                <span className="text-slate-400 flex items-center">
                  <Heart className="w-3.5 h-3.5 mr-1.5 text-emerald-400" /> Health
                </span>
                <span className="font-bold text-white">{activeConfig.stats.health}</span>
              </div>

              <div className="flex justify-between items-center py-0.5 text-slate-300">
                <span className="text-slate-400 flex items-center">
                  <Shield className="w-3.5 h-3.5 mr-1.5 text-cyan-400" /> Shield
                </span>
                <span className="font-bold text-white">{activeConfig.stats.shield}</span>
              </div>

              <div className="flex justify-between items-center py-0.5 text-slate-300">
                <span className="text-slate-400 flex items-center">
                  <Shield className="w-3.5 h-3.5 mr-1.5 text-blue-400" /> Armor
                </span>
                <span className="font-bold text-white">{activeConfig.stats.armor}</span>
              </div>

              <div className="flex justify-between items-center py-0.5 text-slate-300">
                <span className="text-slate-400 flex items-center">
                  <Zap className="w-3.5 h-3.5 mr-1.5 text-[#00ff88]" /> Energy
                </span>
                <span className="font-bold text-[#00ff88]">{activeConfig.stats.energy}</span>
              </div>

              <div className="flex justify-between items-center py-0.5 text-slate-300 border-b border-white/5 pb-2">
                <span className="text-slate-400 flex items-center">
                  <Gauge className="w-3.5 h-3.5 mr-1.5 text-rose-400" /> Sprint Speed
                </span>
                <span className="font-bold text-white">{activeConfig.stats.sprintSpeed}</span>
              </div>

              {/* ABILITY Attributes */}
              <div className="pt-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#c5a059] block mb-1">
                  ABILITY
                </span>

                <div className="flex justify-between items-center py-0.5">
                  <span className="text-slate-400">Duration</span>
                  <span className="font-bold text-[#00ff88]">{activeConfig.stats.duration}%</span>
                </div>

                <div className="flex justify-between items-center py-0.5">
                  <span className="text-slate-400">Efficiency</span>
                  <span className="font-bold text-[#00ff88]">{activeConfig.stats.efficiency}%</span>
                </div>

                <div className="flex justify-between items-center py-0.5">
                  <span className="text-slate-400">Range</span>
                  <span className="font-bold text-rose-400">{activeConfig.stats.range}%</span>
                </div>

                <div className="flex justify-between items-center py-0.5">
                  <span className="text-slate-400">Strength</span>
                  <span className="font-bold text-white">
                    {activeConfig.stats.strengthAugmented ? (
                      <span className="text-[#00ff88]">
                        {activeConfig.stats.strengthAugmented}% ▸ {activeConfig.stats.strength}%
                      </span>
                    ) : (
                      `${activeConfig.stats.strength}%`
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Authentic Warframe Abilities Bar with Highlighted Helminth Infusion (Matching image_5717c670.png) */}
            <div className="mt-3 pt-3 border-t border-white/10">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 mb-2">
                <span className="flex items-center uppercase tracking-wider font-bold text-slate-400">
                  <span className="mr-1 text-[#ffd54f]">ⓘ</span> {tr('grid.rankBonuses')}
                </span>
                <span className="text-[10px] text-fuchsia-300 font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-fuchsia-950/80 border border-fuchsia-500/60 shadow-[0_0_8px_rgba(217,70,239,0.3)]">
                  {tr('grid.oneHelminth')}
                </span>
              </div>

              {/* 4 Ability Slots with Slot 2 prominently highlighted as Helminth */}
              <div className="grid grid-cols-4 gap-1.5">
                {/* Ability 1 */}
                <div className="p-1 rounded bg-[#0d131f] border border-white/10 text-center flex flex-col items-center">
                  <span className="text-[9px] text-slate-400 font-mono">1</span>
                  <span className="text-[10px] text-slate-300 font-bold truncate w-full">Spellbind</span>
                  <span className="text-[8px] text-slate-500 uppercase">Base</span>
                </div>

                {/* Ability 2: Helminth Infused Master's Summons */}
                <div className="p-1 rounded bg-gradient-to-b from-purple-900 via-fuchsia-950 to-purple-950 border-2 border-fuchsia-400 text-center flex flex-col items-center shadow-[0_0_12px_rgba(217,70,239,0.6)] relative">
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-fuchsia-400 text-black font-chakra font-black text-[8px] px-1 rounded uppercase tracking-wider shadow">
                    HELMINTH
                  </div>
                  <span className="text-[9px] text-fuchsia-200 font-mono font-bold mt-0.5">2</span>
                  <span className="text-[10px] text-white font-bold truncate w-full">M. Summons</span>
                  <span className="text-[8px] text-fuchsia-300 uppercase font-semibold">{tr('grid.subsumedShort')}</span>
                </div>

                {/* Ability 3 */}
                <div className="p-1 rounded bg-[#0d131f] border border-white/10 text-center flex flex-col items-center">
                  <span className="text-[9px] text-slate-400 font-mono">3</span>
                  <span className="text-[10px] text-slate-300 font-bold truncate w-full">Lantern</span>
                  <span className="text-[8px] text-slate-500 uppercase">Base</span>
                </div>

                {/* Ability 4 */}
                <div className="p-1 rounded bg-[#0d131f] border border-white/10 text-center flex flex-col items-center">
                  <span className="text-[9px] text-slate-400 font-mono">4</span>
                  <span className="text-[10px] text-slate-300 font-bold truncate w-full">Razorwing</span>
                  <span className="text-[8px] text-[#00e5ff] uppercase font-semibold">Core 4</span>
                </div>
              </div>

              {/* Detailed Helminth Infused Skill Warframe In-Game Tooltip Box (Matches image_5717c670.png) */}
              <div className="mt-2 p-2 rounded-lg bg-gradient-to-r from-purple-950/90 via-[#130d22] to-[#0a0f18] border border-fuchsia-500/60 shadow-lg">
                <div className="flex items-center justify-between border-b border-fuchsia-500/30 pb-1 mb-1">
                  <span className="font-chakra font-bold text-xs text-white uppercase tracking-wider flex items-center">
                    <span className="text-fuchsia-400 mr-1.5">✦</span> MASTER'S SUMMONS
                  </span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-fuchsia-900/80 text-fuchsia-100 font-bold border border-fuchsia-400/50">
                    {t('INFUSIONE HELMINTH', 'HELMINTH INFUSION')}
                  </span>
                </div>
                <p className="text-[10.5px] text-purple-200 leading-snug">
                  {t(
                    "Sostituisce l'abilità 2 (Tribute). Teletrasporta istantaneamente il MOA Oloro alla console del caveau e ripristina al 100% la salute del compagno, innescando all'istante l'auto-violazione Security Override (2.0s) senza uscire da Razorwing.",
                    'Replaces Ability 2 (Tribute). Instantly teleports your MOA Oloro onto the vault console and heals it to 100%, triggering automatic Security Override hacking (2.0s) without leaving Razorwing.'
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Rationale Callout Box */}
          <div className="mt-4 p-2.5 bg-black/60 border border-[#c5a059]/30 rounded-lg text-[11px] leading-relaxed">
            <span className="text-[#ffd54f] font-bold block mb-1 flex items-center">
              <Info className="w-3 h-3 mr-1" /> {tr('grid.whyOneForma')}
            </span>
            <p className="text-slate-300 font-sans">
              {t(
                "La configurazione non spreca slot in mod inutilmente costose. Preparation è alloggiata nello slot EXILUS garantendo 755 energia piena allo spawn. L'efficienza al 160% e durata al 194% riducono il consumo di volo Razorwing ad appena 1.25 energia/sec. L'abilità Master's Summons (infusa tramite Helminth) completa la sinergia automatizzando i caveau con il MOA.",
                "This setup wastes zero slots on inflated endgame mods. Preparation in EXILUS guarantees full 755 Energy on spawn. 160% Efficiency and 194% Duration bring Razorwing drain down to 1.25 Energy/sec, while Helminth Master's Summons automates every vault console via your MOA."
              )}
            </p>
          </div>
        </div>

        {/* Center & Right: Aura & Exilus (Top) + 8 Main Mod Full Vertical Cards Grid (2x4) */}
        <div className="xl:col-span-9 flex flex-col justify-between space-y-6 overflow-visible">
          {/* Top Row: Aura Slot + Exilus Slot (Centered in 4-column grid so exact same card dimensions) */}
          <div className="pb-4 border-b border-white/10 overflow-visible">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 px-1 flex items-center justify-between">
              <span>{tr('grid.topUtilitySlots')}</span>
              <span className="text-[11px] text-cyan-400 font-mono">{tr('grid.exactCardDim')}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print-grid-4 gap-4 overflow-visible items-end">
              <div className="hidden lg:block print-block pointer-events-none" />
              <div className="overflow-visible flex flex-col">
                <div className="min-h-[20px] flex items-center justify-between gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-1.5 px-0.5 whitespace-nowrap">
                  <span className="truncate">AURA (+14 CAP)</span>
                  <span className="text-slate-400 shrink-0">Madurai (V)</span>
                </div>
                <WarframeModCard mod={activeConfig.aura} size="full" isPolarityMatched={true} />
              </div>
              <div className="overflow-visible flex flex-col">
                <div className="min-h-[20px] flex items-center justify-between gap-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300 mb-1.5 px-0.5 whitespace-nowrap">
                  <span className="flex items-center gap-1 truncate">
                    <img
                      src={CDN_ITEM_ICONS.exilusWarframe}
                      alt={t('Adattatore Exilus Warframe', 'Warframe Exilus Adapter')}
                      className="w-3.5 h-3.5 object-contain shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <span className="truncate">EXILUS</span>
                  </span>
                  <span className="text-[#00ff88] shrink-0">Zenurik (=)</span>
                </div>
                <WarframeModCard mod={activeConfig.exilus} size="full" isPolarityMatched={true} />
              </div>
              <div className="hidden lg:block print-block pointer-events-none" />
            </div>
          </div>

          {/* Main 8 Slots Grid (4 per row matching image_d1296712.png) */}
          <div className="overflow-visible">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 px-1">
              <span>{tr('grid.mainModSlots')}</span>
              <span className="text-[11px] text-cyan-400 font-mono">{tr('grid.allStatsVisible')}</span>
            </div>

            {/* 4 Cards per Row on Large screens matching user screenshot image_d1296712.png */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print-grid-4 gap-4 overflow-visible">
              {activeConfig.mainMods.map((mod) => (
                <WarframeModCard
                  key={mod.id}
                  mod={mod}
                  size="full"
                  isPolarityMatched={mod.isPolarityMatched}
                />
              ))}
            </div>
          </div>

          {/* Arcanes Section (Arcane Energize + Arcane Pistoleer) */}
          <div className="pt-4 border-t border-white/10 break-inside-avoid">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-3 px-1 flex items-center justify-between">
              <span>{tr('grid.equippedArcanes')}</span>
              <span className="no-print text-[10px] font-mono text-slate-400">{tr('grid.clickForDetails')}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 print-grid-2 gap-3">
              {activeConfig.arcanes.map((arcane) => (
                <button
                  key={arcane.id}
                  type="button"
                  onClick={() => openItemInspector({ kind: 'arcane', arcane })}
                  aria-label={`${arcane.name} — ${tr('grid.clickForDetails')}`}
                  className="group text-left w-full flex items-center space-x-3 p-3 rounded-lg bg-gradient-to-r from-[#0d1624] via-[#09101b] to-[#040810] border border-cyan-500/30 hover:border-cyan-400 transition-all shadow-md cursor-pointer relative"
                >
                  <div className="relative w-12 h-12 rounded-full border-2 border-cyan-400/80 bg-black/60 p-1 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(0,229,255,0.3)] group-hover:scale-105 transition-transform">
                    <img
                      src={arcane.imageUrl}
                      alt={arcane.name}
                      className="w-full h-full object-contain filter drop-shadow-[0_2px_4px_rgba(0,229,255,0.6)]"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute -bottom-1 bg-black text-[9px] font-mono text-[#00ff88] px-1 rounded-full border border-cyan-500/50">
                      R5
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-chakra font-bold text-xs uppercase text-white group-hover:text-[#00e5ff] tracking-wider truncate transition-colors">
                        {arcane.name}
                      </h4>
                      <div className="flex items-center space-x-2 shrink-0">
                        <span className="no-print inline-flex items-center gap-1 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-cyan-500/15 text-[#00e5ff] border border-cyan-400/40 group-hover:bg-cyan-400/25">
                          <Info className="w-2.5 h-2.5" />
                          <span>{tr('mod.clickHint')}</span>
                        </span>
                        <div className="flex space-x-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <div
                              key={i}
                              className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_4px_#00e5ff]"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-tight mt-0.5 font-sans line-clamp-2">
                      {arcane.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* SEZIONE MOD ALTERNATIVE & ARCHON (KAHL) A BASSO COSTO             */}
      {/* Come richiesto espressamente dall'utente: posizionate sotto        */}
      {/* la build originale e rimpicciolite (size="compact")                */}
      {/* ------------------------------------------------------------------ */}
      <div className="mt-8 pt-6 border-t border-white/10 overflow-visible">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
          <div className="flex items-center space-x-2">
            <Coins className="w-5 h-5 text-[#ffd54f]" />
            <h3 className="font-chakra text-base md:text-lg font-bold text-white uppercase tracking-wider">
              {tr('grid.budgetTitle')}
            </h3>
          </div>
          <span className="text-xs text-[#00ff88] font-mono bg-emerald-950/50 border border-emerald-500/40 px-2.5 py-0.5 rounded-full self-start sm:self-auto">
            {tr('grid.budgetSavingsBadge')}
          </span>
        </div>

        <p className="text-xs text-slate-400 mb-4 max-w-4xl">
          {t(
            'Non è necessario acquistare le costose varianti Primed maxate (che richiedono milioni di crediti e fino a 150 platini ciascuna). Le Mod Archon (Archon Flow e Archon Continuity) possono essere riscattate gratis con Stock settimanali di Kahl-175 da Chipper oppure acquistate già a Rango 10 su Warframe.market a soli ~20-25 platini! Per chi ha appena iniziato, anche le varianti standard a costo 0 platini funzionano egregiamente.',
            'No need to buy maxed Primed mods costing millions of Credits and up to 150 Platinum each. Archon Flow and Archon Continuity give identical stats, unlock free via weekly Kahl-175 Stock at Chipper, or cost ~20-25p Rank-10 on warframe.market. New players can even run 0p base Flow & Continuity.'
          )}
        </p>

        {/* Compact Grid of Alternative / Budget Mods */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 print-grid-5 gap-3 overflow-visible">
          {budgetMods.map((altMod) => (
            <WarframeModCard key={altMod.id} mod={altMod} size="compact" isPolarityMatched={true} />
          ))}
        </div>
      </div>
    </div>
  );
};
