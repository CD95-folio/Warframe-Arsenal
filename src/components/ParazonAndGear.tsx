import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useItemInspector } from '../i18n/ItemInspectorContext';
import {
  getLocalizedParazonMods,
  getLocalizedGear,
} from '../i18n/warframeDataEn';
import { WarframeModCard } from './WarframeModCard';
import { KeyRound, Radio, CheckCircle, Info } from 'lucide-react';

export const ParazonAndGear: React.FC = () => {
  const { lang, t, tr } = useLanguage();
  const { openItemInspector } = useItemInspector();
  const { videoMods, optionalUpgrades } = getLocalizedParazonMods(lang);
  const gearList = getLocalizedGear(lang);
  return (
    <div className="space-y-6 overflow-visible">
      {/* ------------------------------------------------------------- */}
      {/* PARAZON SECTION: 3 VIDEO MODS IN FULL VERTICAL CARDS (image_99f4a551.png) */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-[#070b12] border border-[#1e293b] rounded-xl p-4 md:p-6 shadow-2xl relative overflow-visible">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-white/10 gap-3">
          <button
            type="button"
            onClick={() => openItemInspector({ kind: 'equipment', id: 'parazon' })}
            className="flex items-center space-x-3.5 text-left group cursor-pointer focus:outline-none"
            title={tr('grid.clickForDetails')}
          >
            <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#1e1b4b] to-[#0f172a] border-2 border-[#818cf8] group-hover:border-[#c7d2fe] flex items-center justify-center shrink-0 shadow-lg transition-colors">
              <KeyRound className="w-6 h-6 text-[#a5b4fc]" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-chakra text-xl md:text-2xl font-bold text-white group-hover:text-[#a5b4fc] uppercase tracking-wider flex items-center gap-2 transition-colors">
                  <span>UPGRADES / PARAZON (CONFIG B)</span>
                  <span className="no-print inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-500/20 text-[#a5b4fc] border border-indigo-400/40 group-hover:bg-indigo-400/30">
                    <Info className="w-3 h-3" />
                    <span>{tr('mod.clickHint')}</span>
                  </span>
                </h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#6366f1]/20 text-[#a5b4fc] border border-[#6366f1]/40">
                  {tr('parazon.core3Mods')}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {t(
                  'Configurazione mostrata nel video: Auto Breach + Untraceable + Intruder',
                  'Exact video loadout: Auto Breach + Untraceable + Intruder'
                )}
              </p>
            </div>
          </button>
        </div>

        {/* The Parazon Mods in 4-Column Full Vertical Card View matching exact card dimensions */}
        <div className="overflow-visible">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print-grid-4 gap-4 overflow-visible items-end">
            {videoMods.map((mod) => (
              <div key={mod.id} className="overflow-visible flex flex-col">
                <div className="min-h-[20px] flex items-center text-[10px] font-bold uppercase tracking-wider text-indigo-300 mb-1.5 px-0.5 font-chakra whitespace-nowrap">
                  {tr('parazon.hackingSlot')}
                </div>
                <WarframeModCard mod={mod} size="full" isPolarityMatched={true} />
              </div>
            ))}
            {optionalUpgrades.map((mod) => (
              <div key={mod.id} className="overflow-visible flex flex-col">
                <div className="min-h-[20px] flex items-center justify-between gap-1 text-[10px] font-bold uppercase tracking-wider text-[#ffd54f] mb-1.5 px-0.5 font-chakra whitespace-nowrap">
                  <span className="truncate">{tr('parazon.optionalSprint')}</span>
                  <span className="text-slate-400 font-mono shrink-0">UTILITY</span>
                </div>
                <WarframeModCard mod={mod} size="full" isPolarityMatched={true} />
              </div>
            ))}
          </div>
        </div>

        {/* Parazon Synergy Callout */}
        <div className="mt-5 pt-4 border-t border-white/10 overflow-visible">
          <div className="p-3 bg-black/60 border border-[#6366f1]/30 rounded-lg text-xs text-slate-300">
            <div className="flex items-center text-[#818cf8] font-bold mb-1">
              <CheckCircle className="w-4 h-4 mr-1.5" /> {tr('parazon.whySequenceWorks')}
            </div>
            <p className="text-[11px] leading-relaxed">
              {t(
                "Auto Breach offre il 30% di violazione istantanea senza consumare cipher. Subito dopo l'hack, Untraceable rende Titania invisibile per 15 secondi: questo permette di attraversare porte con laser e telecamere all'uscita dal caveau senza far scattare allarmi. Runtime (opzionale nello slot 4) concede +75% di sprint immediato per sfrecciare verso il caveau successivo.",
                'Auto Breach grants a 30% instant hack without spending a cipher. Right after hacking, Untraceable grants 15 seconds of full invisibility—letting Titania slip cleanly past exit lasers and cameras. Optional Runtime in slot 4 adds +75% sprint boost to rush to the next vault.'
              )}
            </p>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* STRUMENTI UTILI & GEAR WHEEL                                  */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-[#070b12] border border-[#1e293b] rounded-xl p-4 md:p-6 shadow-2xl relative overflow-visible">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#271d12] to-[#140e08] border border-[#f59e0b] flex items-center justify-center shrink-0">
              <Radio className="w-5 h-5 text-[#fbbf24]" />
            </div>
            <div>
              <h3 className="font-chakra text-lg md:text-xl font-bold text-white uppercase tracking-wider">
                {tr('gear.title')}
              </h3>
              <p className="text-xs text-slate-400">
                {tr('gear.subtitle')}
              </p>
            </div>
          </div>
          <span className="no-print text-[10px] font-mono text-slate-400 hidden sm:inline">
            {tr('grid.clickForDetails')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 print-grid-4 gap-3.5">
          {gearList.map((gear) => (
            <button
              key={gear.id}
              type="button"
              onClick={() => openItemInspector({ kind: 'gear', gear })}
              aria-label={`${gear.name} — ${tr('grid.clickForDetails')}`}
              className="group text-left p-3.5 rounded-lg bg-[#0a0f18] border border-white/10 hover:border-[#f59e0b]/70 hover:-translate-y-0.5 transition-all flex flex-col justify-between shadow-md break-inside-avoid cursor-pointer relative"
            >
              <div>
                <div className="flex items-start space-x-3 mb-2.5">
                  <div className="w-12 h-12 rounded bg-black/80 border border-white/10 p-1 shrink-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={gear.imageUrl}
                      alt={gear.name}
                      className="max-h-full max-w-full object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="font-chakra font-bold text-xs uppercase text-white group-hover:text-[#ffd54f] leading-tight transition-colors">
                        {gear.name}
                      </h4>
                      <span className="no-print inline-flex items-center text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-[#ffd54f] border border-amber-400/40 shrink-0">
                        <Info className="w-2.5 h-2.5" />
                      </span>
                    </div>
                    <span className="text-[10px] uppercase font-semibold text-[#f59e0b] bg-[#f59e0b]/10 px-1.5 py-0.5 rounded inline-block mt-1">
                      {gear.type}
                    </span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-300 leading-relaxed font-sans space-y-1">
                  <p className="text-slate-400">
                    <strong className="text-slate-200">{tr('gear.howToObtain')}</strong> {gear.howToGet}
                  </p>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-white/10">
                <p className="text-[11px] text-[#38bdf8] bg-black/50 p-2 rounded border border-cyan-500/20 leading-snug">
                  <strong className="text-[#00e5ff] block mb-0.5">{tr('gear.keyEffect')}</strong> {gear.utilityEffect}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
