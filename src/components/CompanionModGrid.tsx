import React from 'react';
import {
  CDN_BASE,
  CDN_ITEM_ICONS,
} from '../data/warframeData';
import { useLanguage } from '../i18n/LanguageContext';
import { useItemInspector } from '../i18n/ItemInspectorContext';
import { getLocalizedCompanionData } from '../i18n/warframeDataEn';
import { WarframeModCard } from './WarframeModCard';
import { Bot, Cpu, Radio, ShieldCheck, Wrench, CheckCircle2, Info } from 'lucide-react';

export const CompanionModGrid: React.FC = () => {
  const { lang, t, tr } = useLanguage();
  const { openItemInspector } = useItemInspector();
  const { parts, videoMods, optionalUpgrades } = getLocalizedCompanionData(lang);
  return (
    <div className="bg-[#070b12] border border-[#1e293b] rounded-xl p-4 md:p-6 shadow-2xl relative overflow-visible">
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header: Companion Identity & Assembly Specs (Matches image_ecb5fcc6.png: A.O.M. [30], 6/30 Capacity, 0 Forma) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 mb-5 border-b border-white/10 gap-4">
        <button
          type="button"
          onClick={() => openItemInspector({ kind: 'equipment', id: 'moa-oloro' })}
          className="flex items-center space-x-3.5 text-left group cursor-pointer focus:outline-none"
          title={tr('grid.clickForDetails')}
        >
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-gradient-to-br from-[#12211c] to-[#08120d] border-2 border-[#10b981] group-hover:border-[#34d399] flex items-center justify-center overflow-hidden p-1 shadow-lg shrink-0 transition-colors">
            <img
              src={`${CDN_BASE}/HackerPrecept.jpg`}
              alt="MOA Oloro"
              className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(16,185,129,0.6)] group-hover:scale-105 transition-transform"
              referrerPolicy="no-referrer"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-chakra text-xl md:text-2xl font-bold tracking-wider text-white group-hover:text-[#34d399] uppercase flex items-center gap-2 transition-colors">
                <span>UPGRADES / A.O.M. [30] (MOA OLORO)</span>
                <span className="no-print inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-[#34d399] border border-emerald-400/40 group-hover:bg-emerald-400/25">
                  <Info className="w-3 h-3" />
                  <span>{tr('mod.clickHint')}</span>
                </span>
              </h3>
              {/* 0 Forma Badge */}
              <div
                className="flex items-center space-x-1.5 px-2.5 py-0.5 rounded bg-black/80 border border-[#10b981]/60 text-[#34d399] text-xs font-mono font-bold"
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
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#10b981]/20 text-[#34d399] border border-[#10b981]/40">
                AUTO-HACKER 100% IN 2s
              </span>
            </div>

            <p className="text-xs text-slate-400 mt-1 flex flex-wrap items-center gap-2">
              <span>{tr('companion.vendorLegs')}</span>
              <span>•</span>
              <span className="text-[#34d399] font-semibold flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> {tr('companion.preceptHead')}
              </span>
              <span>•</span>
              <span className="text-[#00e5ff] font-semibold">
                {tr('companion.only4Mods')}
              </span>
            </p>
          </div>
        </button>

        {/* Capacity Bar: Exactly 6/30 matching image_ecb5fcc6.png */}
        <div className="flex flex-col justify-end bg-[#0a0f18] border border-emerald-500/20 rounded-lg p-3 min-w-[260px]">
          <div className="flex justify-between items-center text-xs font-bold mb-1">
            <span className="text-slate-400 uppercase tracking-wider font-mono">{tr('grid.capacity')}</span>
            <span className="text-[#00ff88] font-mono text-sm">6 / 30 (6 {tr('grid.remaining')})</span>
          </div>
          <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-white/10">
            <div
              className="bg-gradient-to-r from-[#10b981] to-[#00ff88] h-full rounded-full"
              style={{ width: '80%' }}
            />
          </div>
          <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1 gap-2">
            <span>{t('0 Forma • 4 Mod Installate', '0 Forma • 4 Mods Equipped')}</span>
            <span className="text-[#34d399] flex items-center gap-1">
              <img
                src={CDN_ITEM_ICONS.orokinReactor}
                alt={tr('grid.orokinReactor')}
                className="w-3.5 h-3.5 object-contain opacity-80 shrink-0"
                referrerPolicy="no-referrer"
              />
              {tr('companion.noReactorReq')}
            </span>
          </div>
        </div>
      </div>

      {/* Main Layout: Assembly Guide on Left + The 4 Full Video Mod Cards on Right */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 overflow-visible">
        {/* Left Column: How to Unlock & Assemble + Master's Summons Synergy */}
        <div className="xl:col-span-3 bg-[#0a0f18] border border-white/10 rounded-xl p-4 flex flex-col justify-between shadow-inner">
          <div>
            <h4 className="font-chakra text-xs uppercase tracking-widest text-[#34d399] font-bold pb-2 mb-3 border-b border-white/10 flex items-center">
              <Cpu className="w-4 h-4 mr-1.5 text-[#10b981]" /> {tr('companion.assemblyGuide')}
            </h4>

            {/* Assembly Components from Legs */}
            <div className="space-y-2 text-xs font-mono">
              <div className="p-2 rounded bg-black/60 border border-white/5 space-y-1">
                <span className="text-[10px] uppercase text-[#34d399] font-bold block">{tr('companion.modelHeadLabel')}</span>
                <p className="text-white font-bold">{parts.modelHead}</p>
                <p className="text-[11px] text-slate-400 leading-tight">{t("Fornisce Security Override per l'hacking automatico.", 'Unlocks Security Override for automatic console hacking.')}</p>
              </div>

              <div className="p-2 rounded bg-black/60 border border-white/5 space-y-1">
                <span className="text-[10px] uppercase text-slate-400 font-bold block">{tr('companion.coreLabel')}</span>
                <p className="text-white font-bold">{parts.core}</p>
                <p className="text-[11px] text-slate-400 leading-tight">{t('Elevata riserva scudi per resistere a colpi isolati.', 'High shield pool to tank stray hits.')}</p>
              </div>

              <div className="p-2 rounded bg-black/60 border border-white/5 space-y-1">
                <span className="text-[10px] uppercase text-slate-400 font-bold block">{tr('companion.gyroLabel')}</span>
                <p className="text-white font-bold">{parts.gyro} + {parts.bracket}</p>
                <p className="text-[11px] text-slate-400 leading-tight">{t('Forniscono polarità Vazarin (D) e Penjaga (Y).', 'Provides Vazarin (D) and Penjaga (Y) polarities.')}</p>
              </div>
            </div>
          </div>

          <div className="mt-4 p-2.5 bg-black/60 border border-[#10b981]/30 rounded-lg text-[11px] leading-relaxed">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[#34d399] font-bold">{tr('companion.howItWorksFarm')}</span>
              <span className="px-1.5 py-0.5 rounded bg-fuchsia-950/80 border border-fuchsia-400/60 text-fuchsia-300 font-mono text-[9px] font-bold shadow-[0_0_8px_rgba(217,70,239,0.3)]">
                HELMINTH SLOT 2
              </span>
            </div>
            <p className="text-slate-300 font-sans">
              {t(
                "Mentre Titania entra nel caveau in Razorwing, lanci Master's Summons (abilità 2 infusa tramite Helminth): il MOA viene teletrasportato istantaneamente sulla console del caveau e la viola in 2.0 secondi senza bisogno di avvicinarsi o usare ciphers!",
                "As Titania enters the vault in Razorwing, cast Master's Summons (subsumed Ability 2): your MOA instantly warps onto the console and hacks it in 2.0 seconds—no ciphers or manual puzzles needed!"
              )}
            </p>
          </div>
        </div>

        {/* Right Column: The 4 Full Video Mod Cards (Matching image_ecb5fcc6.png) */}
        <div className="xl:col-span-9 flex flex-col justify-between space-y-4 overflow-visible">
          <div className="overflow-visible">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 px-1">
              <span>{tr('companion.core4Mods')}</span>
              <span className="text-[11px] text-emerald-400 font-mono">{tr('companion.fullMetrics')}</span>
            </div>

            {/* 4 Cards in full vertical view matching image_d1296712.png */}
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
      {/* SEZIONE MOD OPZIONALI COMPAGNO (PRIMED ANIMAL INSTINCT, ETC.)      */}
      {/* Posizionate sotto la build originale e rimpicciolite (size="compact") */}
      {/* ------------------------------------------------------------------ */}
      <div className="mt-8 pt-6 border-t border-white/10 overflow-visible">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
          <div className="flex items-center space-x-2">
            <Radio className="w-5 h-5 text-emerald-400" />
            <h4 className="font-chakra text-base md:text-lg font-bold text-white uppercase tracking-wider">
              {tr('companion.optionalUpgrades')}
            </h4>
          </div>
          <span className="text-xs text-slate-300 font-mono bg-black/60 border border-white/10 px-2.5 py-0.5 rounded-full self-start sm:self-auto flex items-center gap-1.5">
            <img
              src={CDN_ITEM_ICONS.orokinReactor}
              alt={tr('grid.orokinReactor')}
              className="w-3.5 h-3.5 object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            {tr('companion.recommendedReactor')}
          </span>
        </div>

        <p className="text-xs text-slate-400 mb-4 max-w-4xl">
          {t(
            'Nel video originale il compagno usa solo 4 mod di base a 0 forma. Se desideri potenziare il MOA con un Reattore Orokin, la mod più utile in assoluto è Primed Animal Instinct (+55m Radar Nemici), che ti mostra immediatamente le sagome rosse dei nemici dietro i vetri per agganciarli con il teletrasporto di Twin Basolk.',
            'The base setup runs just 4 mods with 0 Forma. If you invest an Orokin Reactor, Primed Animal Instinct (+55m Enemy Radar) is your top upgrade—highlighting guards behind glass on your minimap for instant Twin Basolk teleports.'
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
