import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedGlassMechanics } from '../i18n/warframeDataEn';
import { Crosshair, MoveRight, CornerDownRight, AlertTriangle, ShieldCheck, Check, Sparkles } from 'lucide-react';

interface GlassMechanicsProps {
  isLightTheme?: boolean;
}

export const GlassMechanics: React.FC<GlassMechanicsProps> = ({ isLightTheme }) => {
  const { lang, t } = useLanguage();
  const mechanics = getLocalizedGlassMechanics(lang);
  return (
    <section id="meccanica-vetro" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-[#c5a059]/30 gap-2">
        <div>
          <span
            className={`text-xs font-chakra font-bold tracking-widest uppercase ${
              isLightTheme ? 'text-cyan-900 font-extrabold' : 'text-[#00e5ff]'
            }`}
          >
            {t('Protocollo Esecutivo Glitchless Speedrun', 'Glitchless Speedrun Execution Protocol')}
          </span>
          <h2
            className={`font-chakra text-2xl md:text-3xl font-bold uppercase tracking-wider flex items-center ${
              isLightTheme ? 'text-slate-900' : 'text-white'
            }`}
          >
            {t('Come Funziona: La Meccanica del Vetro & Teletrasporto', 'How It Works: Glass & Teleport Mechanics')}
          </h2>
        </div>
        <div
          className={`flex items-center space-x-2 text-xs px-3 py-1.5 rounded-full border ${
            isLightTheme
              ? 'bg-amber-100/90 text-amber-900 border-amber-300 font-bold shadow-sm'
              : 'bg-[#c5a059]/10 text-[#e6c175] border-[#c5a059]/30'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t('Twin Basolk (Rift Strike) + Set Amar (3/3) = 30m Raycast', 'Twin Basolk (Rift Strike) + Amar Set (3/3) = 30m Raycast')}</span>
        </div>
      </div>

      {/* The 4 Core Scenarios Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 print-grid-2 gap-6">
        {mechanics.map((rule, idx) => {
          const isWarning = rule.illustrationType === 'no-enemy';

          return (
            <div
              key={rule.id}
              className={`rounded-xl border p-5 transition-all relative overflow-hidden flex flex-col justify-between break-inside-avoid ${
                isWarning
                  ? isLightTheme
                    ? 'bg-rose-50 border-rose-300 shadow-sm'
                    : 'bg-gradient-to-br from-[#1a0e0e] to-[#0c0707] border-red-500/40 hover:border-red-500/70 shadow-[0_4px_20px_rgba(239,68,68,0.1)]'
                  : isLightTheme
                  ? 'bg-white border-slate-300 hover:border-[#b48324] shadow-md text-slate-800'
                  : 'bg-gradient-to-br from-[#0c131d] to-[#070b11] border-[#1e293b] hover:border-[#00e5ff]/50 shadow-[0_4px_20px_rgba(0,0,0,0.5)]'
              }`}
            >
              {/* Card Header */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-xs font-chakra font-bold uppercase px-2.5 py-1 rounded tracking-wider ${
                      isWarning
                        ? isLightTheme
                          ? 'bg-rose-200 text-rose-900 border border-rose-400 font-bold'
                          : 'bg-red-500/20 text-red-400 border border-red-500/40'
                        : isLightTheme
                        ? 'bg-cyan-100 text-cyan-900 border border-cyan-400 font-bold'
                        : 'bg-[#00e5ff]/15 text-[#00e5ff] border border-[#00e5ff]/30'
                    }`}
                  >
                    {t('CASO', 'CASE')} 0{idx + 1}
                  </span>
                  <span className={`text-[11px] font-mono ${isLightTheme ? 'text-slate-700 font-bold' : 'text-[#94a3b8]'}`}>
                    {rule.illustrationType === 'no-enemy' ? 'FALLBACK PATH' : 'INSTANT TELEPORT'}
                  </span>
                </div>

                <h3
                  className={`font-chakra text-lg font-bold mb-2 leading-snug ${
                    isLightTheme ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  {rule.title}
                </h3>

                <p className={`text-xs mb-4 ${isLightTheme ? 'text-slate-600' : 'text-[#94a3b8]'}`}>
                  <strong className={isLightTheme ? 'text-slate-900' : 'text-white'}>Scenario:</strong> {rule.shortScenario}
                </p>

                {/* Tactical SVG Visual Diagram */}
                <div className="my-3 p-3 bg-black/60 rounded-lg border border-white/5 relative">
                  <div className="text-[10px] font-mono uppercase text-[#64748b] mb-1 flex items-center justify-between">
                    <span>{t('Schema Vettoriale Raycast', 'Raycast Vector Diagram')}</span>
                    <span className="text-[#00e5ff]">{t('Visuale Isometrica', 'Isometric View')}</span>
                  </div>

                  <div className="h-28 print-diagram-h w-full relative flex items-center justify-center overflow-hidden rounded bg-[#05080d] border border-white/5">
                    {/* Visual diagram rendering per scenario */}
                    {rule.illustrationType === 'horizontal' && (
                      <div className="w-full flex items-center justify-between px-6">
                        {/* Tenno */}
                        <div className="flex flex-col items-center">
                          <div className="w-8 h-8 rounded-full bg-[#00e5ff]/20 border border-[#00e5ff] flex items-center justify-center text-xs font-bold text-[#00e5ff] shadow-[0_0_10px_#00e5ff]">
                            T
                          </div>
                          <span className="text-[10px] font-mono text-[#00e5ff] mt-1">Tenno</span>
                        </div>

                        {/* Raycast & Glass */}
                        <div className="flex-1 flex items-center justify-center relative px-4">
                          <div className="w-full border-t-2 border-dashed border-[#00e5ff] animate-pulse" />
                          <div className="absolute top-1/2 -translate-y-1/2 h-16 w-1 bg-cyan-300/40 border-r border-l border-cyan-400 shadow-[0_0_8px_#00e5ff]" />
                          <span className="absolute -top-4 text-[9px] font-mono text-cyan-300 bg-black/80 px-1 rounded">
                            {t('Vetro / Muro (<25m)', 'Glass / Wall (<25m)')}
                          </span>
                        </div>

                        {/* Enemy Target */}
                        <div className="flex flex-col items-center">
                          <div className="w-8 h-8 rounded-full bg-red-500/20 border border-red-500 flex items-center justify-center text-xs font-bold text-red-400 shadow-[0_0_10px_#ef4444]">
                            N
                          </div>
                          <span className="text-[10px] font-mono text-red-400 mt-1">{t('Guardia', 'Guard')}</span>
                        </div>
                      </div>
                    )}

                    {rule.illustrationType === 'behind' && (
                      <div className="w-full flex items-center justify-between px-6">
                        {/* Outside Corridor */}
                        <div className="flex flex-col items-center">
                          <div className="w-8 h-8 rounded-full bg-[#00e5ff]/20 border border-[#00e5ff] flex items-center justify-center text-xs font-bold text-[#00e5ff]">
                            T
                          </div>
                          <span className="text-[10px] font-mono text-[#00e5ff] mt-1">{t('Esterno', 'Outside')}</span>
                        </div>

                        {/* Thick Security Glass Barrier */}
                        <div className="flex-1 flex items-center justify-center relative px-4">
                          <div className="w-full border-t-2 border-dashed border-[#e6c175]" />
                          <div className="absolute top-1/2 -translate-y-1/2 h-20 w-2.5 bg-gradient-to-b from-cyan-400/30 via-cyan-400/60 to-cyan-400/30 border border-cyan-300" />
                          <span className="absolute -top-4 text-[9px] font-mono text-[#e6c175] bg-black/80 px-1 rounded">
                            {t('Teletrasporto Immediato', 'Instant Teleport')}
                          </span>
                        </div>

                        {/* Inside Vault: Enemy + Console */}
                        <div className="flex items-center space-x-2">
                          <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-red-500/20 border border-red-500 flex items-center justify-center text-xs font-bold text-red-400">
                              N
                            </div>
                            <span className="text-[10px] font-mono text-red-400 mt-1">{t('Nemico', 'Enemy')}</span>
                          </div>
                          <div className="w-6 h-6 rounded bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-[10px] text-emerald-300 font-mono">
                            C
                          </div>
                        </div>
                      </div>
                    )}

                    {rule.illustrationType === 'downward' && (
                      <div className="w-full h-full flex flex-col justify-between py-2 px-10 relative">
                        {/* Top: Tenno on Catwalk */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="w-7 h-7 rounded-full bg-[#00e5ff]/20 border border-[#00e5ff] flex items-center justify-center text-xs font-bold text-[#00e5ff]">
                              T
                            </div>
                            <span className="text-[10px] font-mono text-[#00e5ff]">{t('Passerella Superiore', 'Upper Catwalk')}</span>
                          </div>
                          <span className="text-[9px] font-mono text-[#64748b]">{t('Visuale Pitch Giù', 'Pitch Camera Down')}</span>
                        </div>

                        {/* Glass Floor Separator */}
                        <div className="w-full border-t-2 border-cyan-400/60 relative my-1">
                          <span className="absolute -top-2.5 right-2 text-[9px] font-mono text-cyan-300 bg-black/90 px-1 rounded">
                            {t('Pavimento in Vetro / Grata', 'Glass Floor / Grate')}
                          </span>
                        </div>

                        {/* Bottom: Enemy in Lower Vault */}
                        <div className="flex items-center justify-end space-x-2">
                          <span className="text-[10px] font-mono text-red-400">{t('Piano Inferiore', 'Lower Level')}</span>
                          <div className="w-7 h-7 rounded-full bg-red-500/20 border border-red-500 flex items-center justify-center text-xs font-bold text-red-400 shadow-[0_0_10px_#ef4444]">
                            N
                          </div>
                        </div>
                      </div>
                    )}

                    {rule.illustrationType === 'no-enemy' && (
                      <div className="w-full h-full flex items-center justify-between px-6 relative">
                        <div className="flex flex-col items-center">
                          <div className="w-8 h-8 rounded-full bg-[#00e5ff]/20 border border-[#00e5ff] flex items-center justify-center text-xs font-bold text-[#00e5ff]">
                            T
                          </div>
                          <span className="text-[10px] font-mono text-[#00e5ff] mt-1">Tenno</span>
                        </div>

                        {/* Blocked Raycast + Detour Arrow */}
                        <div className="flex-1 flex flex-col items-center justify-center px-4">
                          <div className="flex items-center text-red-400 text-[10px] font-mono mb-1 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/30">
                            <AlertTriangle className="w-3 h-3 mr-1" /> {t('NESSUN NEMICO BERSAGLIABILE', 'NO LOCKABLE ENEMY TARGET')}
                          </div>
                          <div className="w-full border-t border-dashed border-red-500/40 my-1" />
                          <div className="flex items-center text-[#e6c175] text-[10px] font-mono mt-1">
                            <CornerDownRight className="w-3 h-3 mr-1" /> {t("Giro Condotto d'Aerazione", 'Air Vent Detour')}
                          </div>
                        </div>

                        {/* Empty Room */}
                        <div className="flex flex-col items-center opacity-40">
                          <div className="w-8 h-8 rounded-full border border-dashed border-white/40 flex items-center justify-center text-xs font-mono text-white">
                            Ø
                          </div>
                          <span className="text-[10px] font-mono text-white/50 mt-1">{t('Vuoto', 'Empty')}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Practical Action Steps */}
                <div className="space-y-2 text-xs">
                  <div className={`p-2.5 rounded border ${isLightTheme ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-black/40 border-white/5'}`}>
                    <span className={`${isLightTheme ? 'text-sky-800 font-bold' : 'text-[#38bdf8] font-bold'} block mb-0.5 flex items-center`}>
                      <Crosshair className="w-3.5 h-3.5 mr-1" /> {t('Azione Esatta da Eseguire:', 'Exact Action to Take:')}
                    </span>
                    <p className={`leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-[#cbd5e1]'}`}>{rule.actionRequired}</p>
                  </div>

                  <div className={`p-2.5 rounded border ${isLightTheme ? 'bg-emerald-50/70 border-emerald-200 text-slate-800' : 'bg-black/40 border-white/5'}`}>
                    <span className={`${isLightTheme ? 'text-emerald-800 font-bold' : 'text-[#00ff88] font-bold'} block mb-0.5 flex items-center`}>
                      <Check className="w-3.5 h-3.5 mr-1" /> {t('Risultato Ottenuto:', 'Result Obtained:')}
                    </span>
                    <p className={`leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-[#cbd5e1]'}`}>{rule.outcome}</p>
                  </div>
                </div>
              </div>

              {/* Why It Works (Engine Logic) */}
              <div className={`mt-4 pt-3 border-t text-[11px] ${isLightTheme ? 'border-slate-200 text-slate-600' : 'border-white/10 text-[#94a3b8]'}`}>
                <strong className={isLightTheme ? 'text-slate-900 font-bold' : 'text-white'}>{t('Meccanica di Gioco:', 'Game Mechanic:')}</strong> {rule.whyItWorks}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
