import React from 'react';
import {
  CDN_BASE,
  CDN_ITEM_ICONS,
} from '../data/warframeData';
import { useLanguage } from '../i18n/LanguageContext';
import { useItemInspector } from '../i18n/ItemInspectorContext';
import { getLocalizedWeaponMods } from '../i18n/warframeDataEn';
import { WarframeModCard } from './WarframeModCard';
import { Crosshair, Swords, Zap, Timer, Sparkles, ShieldAlert, Layers, Info } from 'lucide-react';

export const WeaponModGrid: React.FC = () => {
  const { lang, t, tr } = useLanguage();
  const { openItemInspector } = useItemInspector();
  const { stance, videoMods, optionalUpgrades } = getLocalizedWeaponMods(lang);
  return (
    <div className="bg-[#070b12] border border-[#1e293b] rounded-xl p-4 md:p-6 shadow-2xl relative overflow-visible">
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header: Weapon Identity & Exact Video Stats (0 FORMA, 7/40 CAPACITY!) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 mb-5 border-b border-white/10 gap-4">
        <button
          type="button"
          onClick={() => openItemInspector({ kind: 'equipment', id: 'twin-basolk' })}
          className="flex items-center space-x-3.5 text-left group cursor-pointer focus:outline-none"
          title={tr('grid.clickForDetails')}
        >
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-gradient-to-br from-[#1f1612] to-[#0a0806] border-2 border-[#d78c58] group-hover:border-[#ffd54f] flex items-center justify-center overflow-hidden p-1 shadow-lg shrink-0 transition-colors">
            <img
              src={`${CDN_BASE}/TwinBasolk.png`}
              alt="Twin Basolk"
              className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(215,140,88,0.6)] group-hover:scale-105 transition-transform"
              referrerPolicy="no-referrer"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-chakra text-xl md:text-2xl font-bold tracking-wider text-white group-hover:text-[#ffd54f] uppercase flex items-center gap-2 transition-colors">
                <span>UPGRADES / TWIN BASOLK [30]</span>
                <span className="no-print inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-orange-500/15 text-[#fb923c] border border-orange-400/40 group-hover:bg-orange-400/25">
                  <Info className="w-3 h-3" />
                  <span>{tr('mod.clickHint')}</span>
                </span>
              </h3>
              {/* 0 Forma Badge matching image_614d23a4.png */}
              <div
                className="flex items-center space-x-1.5 px-2.5 py-0.5 rounded bg-black/80 border border-[#d78c58]/60 text-[#fb923c] text-xs font-mono font-bold"
                title={t('0 Forma (Nessun forma richiesto)', '0 Forma (No Forma required)')}
              >
                <img
                  src={CDN_ITEM_ICONS.forma}
                  alt="Forma"
                  className="w-3.5 h-3.5 object-contain opacity-80 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <span>0 FORMA</span>
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#f97316]/20 text-[#fb923c] border border-[#f97316]/40">
                {tr('weapon.raycastTeleport')}
              </span>
            </div>

            <p className="text-xs text-slate-400 mt-1 flex flex-wrap items-center gap-2">
              <span>{tr('weapon.dualAxes')}</span>
              <span>•</span>
              <span className="text-[#00ff88] font-semibold flex items-center">
                {tr('weapon.only4Mods')}
              </span>
              <span>•</span>
              <span className="text-[#ffd54f] font-semibold">
                Augment: Rift Strike
              </span>
            </p>
          </div>
        </button>

        {/* Capacity Bar: Exactly 7/40 matching image_614d23a4.png */}
        <div className="flex flex-col justify-end bg-[#0a0f18] border border-white/10 rounded-lg p-3 min-w-[240px]">
          <div className="flex justify-between items-center text-xs font-bold mb-1">
            <span className="text-slate-400 uppercase tracking-wider font-mono">{tr('grid.capacity')}</span>
            <span className="text-[#00ff88] font-mono text-sm">7 / 40 (7 {tr('grid.remaining')})</span>
          </div>
          <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-white/10">
            <div
              className="bg-gradient-to-r from-[#d78c58] to-[#00ff88] h-full rounded-full"
              style={{ width: '82.5%' }}
            />
          </div>
          <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1 gap-2">
            <span>{tr('weapon.stanceCap')}</span>
            <span className="text-[#ffd54f] flex items-center gap-1">
              <img
                src={CDN_ITEM_ICONS.orokinCatalyst}
                alt={tr('grid.orokinCatalyst')}
                className="w-3.5 h-3.5 object-contain opacity-80 shrink-0"
                referrerPolicy="no-referrer"
              />
              {tr('weapon.noCatalystReq')}
            </span>
          </div>
        </div>
      </div>

      {/* Main Layout: Stats on Left + Stance + 4 Video Mod Cards Grid on Right */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 overflow-visible">
        {/* Left Column: Heavy Attack Teleport Metrics */}
        <div className="xl:col-span-3 bg-[#0a0f18] border border-white/10 rounded-xl p-4 flex flex-col justify-between shadow-inner">
          <div>
            <h4 className="font-chakra text-xs uppercase tracking-widest text-[#e6c175] font-bold pb-2 mb-3 border-b border-white/10 flex items-center">
              <Crosshair className="w-4 h-4 mr-1.5 text-[#f97316]" /> {tr('weapon.teleportParams')}
            </h4>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-slate-400 flex items-center">
                  <Crosshair className="w-3.5 h-3.5 mr-1.5 text-[#00ff88]" /> {tr('weapon.blinkRange')}
                </span>
                <span className="font-bold text-[#00ff88] text-sm">
                  {t('25 Metri (Rift Strike)', '25 Meters (Rift Strike)')}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-slate-400 flex items-center">
                  <Timer className="w-3.5 h-3.5 mr-1.5 text-[#00e5ff]" /> {tr('weapon.windUpSpeed')}
                </span>
                <span className="font-bold text-[#00e5ff]">
                  0.28s (-180% Wind Up)
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-slate-400 flex items-center">
                  <Swords className="w-3.5 h-3.5 mr-1.5 text-rose-400" /> {tr('weapon.heavyDmg')}
                </span>
                <span className="font-bold text-white">~4.500 (Killing Blow)</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-slate-400">{tr('weapon.glassBypass')}</span>
                <span className="font-bold text-[#00ff88]">100% Raycast Line</span>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400 flex items-center">
                  <ShieldAlert className="w-3.5 h-3.5 mr-1.5 text-cyan-400" /> {tr('weapon.laserAlarms')}
                </span>
                <span className="font-bold text-white">{tr('weapon.fullBypass')}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 p-2.5 bg-black/60 border border-[#d78c58]/30 rounded-lg text-[11px] leading-relaxed">
            <span className="text-[#e6c175] font-bold block mb-1">{tr('weapon.why4Mods')}</span>
            <p className="text-slate-300 font-sans">
              {t(
                'Nel video non serve una build ad alto costo: bastano Rift Strike per il teletrasporto e le mod di Velocità Attacco Pesante (Amalgam Organ Shatter, Killing Blow, Melee Elementalist) per rendere il salto immediato in 0.28s senza allarmi.',
                'You only need Rift Strike for the blink plus Heavy Attack Wind Up mods (Amalgam Organ Shatter, Killing Blow, Melee Elementalist) to snap-teleport in 0.28s cleanly past alarms.'
              )}
            </p>
          </div>
        </div>

        {/* Right Column: Stance Slot + The 4 Full Video Mod Cards (Matching image_614d23a4.png) */}
        <div className="xl:col-span-9 flex flex-col justify-between space-y-5 overflow-visible">
          {/* Stance Slot (Aligned in 4-column grid for identical dimensions) */}
          <div className="pb-3 border-b border-white/10 overflow-visible">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 px-1 flex items-center justify-between">
              <span>{tr('weapon.stanceSlot')}</span>
              <span className="text-[11px] text-[#00ff88]">Zenurik (=) Match</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print-grid-4 gap-4 overflow-visible">
              <WarframeModCard mod={stance} size="full" isPolarityMatched={true} />
            </div>
          </div>

          {/* 4 Core Video Mods Grid (All 4 cards side by side in full vertical view) */}
          <div className="overflow-visible">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 px-1">
              <span>{tr('weapon.core4Mods')}</span>
              <span className="text-[11px] text-[#fb923c] font-mono">{tr('weapon.exactVideoSnapshot')}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print-grid-4 gap-4 overflow-visible">
              {videoMods.map((mod) => (
                <WarframeModCard
                  key={mod.id}
                  mod={mod}
                  size="full"
                  isPolarityMatched={mod.isPolarityMatched}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* SEZIONE MOD OPZIONALI AVANZATE (SET AMAR & DANNO)                 */}
      {/* Posizionate sotto la build originale e rimpicciolite (size="compact") */}
      {/* ------------------------------------------------------------------ */}
      <div className="mt-8 pt-6 border-t border-white/10 overflow-visible">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-[#f97316]" />
            <h4 className="font-chakra text-base md:text-lg font-bold text-white uppercase tracking-wider">
              {tr('weapon.optionalUpgrades')}
            </h4>
          </div>
          <span className="text-xs text-slate-300 font-mono bg-black/60 border border-white/10 px-2.5 py-0.5 rounded-full self-start sm:self-auto flex items-center gap-1.5">
            <img
              src={CDN_ITEM_ICONS.orokinCatalyst}
              alt={tr('grid.orokinCatalyst')}
              className="w-3.5 h-3.5 object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            {tr('weapon.optionalCatalystNote')}
          </span>
        </div>

        <p className="text-xs text-slate-400 mb-4 max-w-4xl">
          {t(
            "Se decidi di installare un Catalizzatore Orokin per portare la capacità a 70 o inserire Forma, puoi riempire i 4 slot vuoti con queste mod per estendere il raggio del teletrasporto da 25m a 30m massimi (Amar's Contempt) e mantenere fissa la combo iniziale 2x (Corrupt Charge).",
            "If you choose to install an Orokin Catalyst (70 capacity) or Forma, fill the remaining 4 slots with these upgrades to extend teleport range from 25m to 30m max (Amar's Contempt) and lock a permanent 2x initial combo (Corrupt Charge)."
          )}
        </p>

        {/* Compact Grid of Optional Upgrade Mods */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 print-grid-5 gap-3 overflow-visible">
          {optionalUpgrades.map((upgradeMod) => (
            <WarframeModCard key={upgradeMod.id} mod={upgradeMod} size="compact" isPolarityMatched={true} />
          ))}
        </div>
      </div>
    </div>
  );
};
