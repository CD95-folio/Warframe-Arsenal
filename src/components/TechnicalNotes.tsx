import React from 'react';
import { TECHNICAL_EXPLANATIONS } from '../data/warframeData';
import { FileText, Wrench, ShieldCheck, CheckCircle2, AlertOctagon, Terminal } from 'lucide-react';

interface TechnicalNotesProps {
  onNavigate?: (view: 'build' | 'import-prototype' | 'project' | 'privacy') => void;
  isLightTheme?: boolean;
}

export const TechnicalNotes: React.FC<TechnicalNotesProps> = ({ onNavigate, isLightTheme }) => {
  return (
    <footer id="note-tecniche" className="space-y-6 pt-6 border-t-2 border-[#c5a059]/40">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className={`p-2 rounded-lg border ${isLightTheme ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-[#c5a059]/20 border-[#c5a059]/40 text-[#e6c175]'}`}>
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <span
            className={`text-xs font-chakra font-bold uppercase tracking-widest ${
              isLightTheme ? 'text-cyan-900 font-extrabold' : 'text-[#00e5ff]'
            }`}
          >
            Sintesi Esecutiva Finale
          </span>
          <h2
            className={`font-chakra text-2xl font-bold uppercase tracking-wider ${
              isLightTheme ? 'text-slate-900' : 'text-white'
            }`}
          >
            Note Tecniche &amp; Spiegazioni Operative
          </h2>
        </div>
      </div>

      {/* 2-Line Explanations for the 4 Core Prompts */}
      <div className="grid grid-cols-1 md:grid-cols-2 print-grid-2 gap-4">
        {TECHNICAL_EXPLANATIONS.map((concept) => (
          <div
            key={concept.id}
            className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
              isLightTheme
                ? 'bg-white border-slate-300 hover:border-[#b48324] shadow-sm text-slate-800'
                : 'bg-gradient-to-br from-[#0c131d] to-[#070b12] border-[#1e293b] hover:border-[#c5a059]/40'
            }`}
          >
            <div
              className={`flex items-center space-x-2 text-xs font-chakra font-bold uppercase tracking-wider mb-2 ${
                isLightTheme ? 'text-amber-900 font-extrabold' : 'text-[#e6c175]'
              }`}
            >
              <CheckCircle2 className={`w-4 h-4 ${isLightTheme ? 'text-cyan-800' : 'text-[#00e5ff]'}`} />
              <span>{concept.title}</span>
            </div>

            <div
              className={`p-3 rounded-lg border font-mono text-xs leading-relaxed whitespace-pre-line ${
                isLightTheme
                  ? 'bg-slate-100 border-slate-200 text-slate-800'
                  : 'bg-black/60 border-white/5 text-[#d1d5db]'
              }`}
            >
              {concept.summaryTwoLines}
            </div>
          </div>
        ))}
      </div>

      {/* Step-by-Step Acquisition & Assembly Guide */}
      <div
        className={`p-5 rounded-xl border space-y-4 ${
          isLightTheme ? 'bg-white border-slate-300 text-slate-800 shadow-sm' : 'bg-[#0c121c] border border-white/10'
        }`}
      >
        <div
          className={`flex items-center space-x-2 text-sm font-chakra font-bold uppercase tracking-wider ${
            isLightTheme ? 'text-slate-900' : 'text-white'
          }`}
        >
          <Wrench className={`w-4 h-4 ${isLightTheme ? 'text-cyan-800' : 'text-[#00e5ff]'}`} />
          <span>Guida Reperimento &amp; Assemblaggio Rapido (Novembre 2026)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 print-grid-4 gap-3 text-xs break-inside-avoid">
          <div className={`p-3 rounded-lg border ${isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/40 border-white/5'}`}>
            <strong className={`block mb-1 font-chakra uppercase ${isLightTheme ? 'text-amber-900 font-bold' : 'text-[#e6c175]'}`}>
              1. Twin Basolk
            </strong>
            <p className={`leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-[#94a3b8]'}`}>
              Ricerca nel Laboratorio Chimico Grineer del Dojo di Clan. Richiede Dual Zoren e Dual Cleavers come materiali di fabbricazione.
            </p>
          </div>

          <div className={`p-3 rounded-lg border ${isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/40 border-white/5'}`}>
            <strong className={`block mb-1 font-chakra uppercase ${isLightTheme ? 'text-cyan-900 font-bold' : 'text-[#00e5ff]'}`}>
              2. Mod Set Amar &amp; Rift Strike
            </strong>
            <p className={`leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-[#94a3b8]'}`}>
              Il Set Amar (Hatred, Anguish, Contempt) si ottiene dalle Taglie Narmer (Terra/Orb Vallis). Rift Strike si ottiene da Kahl-175 o mercato (10-15 Plat).
            </p>
          </div>

          <div className={`p-3 rounded-lg border ${isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/40 border-white/5'}`}>
            <strong className={`block mb-1 font-chakra uppercase ${isLightTheme ? 'text-emerald-900 font-bold' : 'text-[#10b981]'}`}>
              3. MOA Oloro (Legs Fortuna)
            </strong>
            <p className={`leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-[#94a3b8]'}`}>
              Parlare con Legs a Fortuna (Venere). Scegliere la Testa Oloro (che sblocca Security Override). Gildare al rango 30 per inserire le polarità.
            </p>
          </div>

          <div className={`p-3 rounded-lg border ${isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/40 border-white/5'}`}>
            <strong className={`block mb-1 font-chakra uppercase ${isLightTheme ? 'text-rose-900 font-bold' : 'text-[#f43f5e]'}`}>
              4. Liset Override
            </strong>
            <p className={`leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-[#94a3b8]'}`}>
              Nel menu Navetta, impostare la nave predefinita su Liset. Fabbricare Cariche di Supporto Aereo in Fonderia per congelare i timer d&apos;allarme.
            </p>
          </div>
        </div>
      </div>

      {/* Safety Protocol Banner */}
      <div
        className={`p-3.5 rounded-lg border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 break-inside-avoid ${
          isLightTheme
            ? 'bg-rose-50 border-rose-300 text-rose-950'
            : 'bg-red-950/30 border-red-500/30 text-red-200'
        }`}
      >
        <div className="flex items-center space-x-2">
          <AlertOctagon className={`w-4 h-4 flex-shrink-0 ${isLightTheme ? 'text-rose-700' : 'text-red-400'}`} />
          <span>
            <strong>Protocollo Anti-Fallimento:</strong> Se durante la missione scatta un allarme in sala dati, usare IMMEDIATAMENTE il tasto rapido del Supporto Aereo Liset per congelare il timer prima di teletrasportarsi.
          </span>
        </div>
        <span
          className={`font-mono text-[10px] px-2 py-0.5 rounded border self-start sm:self-auto font-bold ${
            isLightTheme
              ? 'text-rose-900 bg-rose-200 border-rose-400'
              : 'text-red-400 bg-red-900/40 border-red-500/40'
          }`}
        >
          FAILSAFE ACTIVE
        </span>
      </div>

      {/* Footer Links & Branding (excluded from PDF print so PDF stays focused strictly on the build) */}
      <div
        className={`pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs no-print ${
          isLightTheme ? 'border-slate-300' : 'border-white/10'
        }`}
      >
        <div className={`flex flex-wrap items-center gap-3 font-chakra ${isLightTheme ? 'text-slate-700' : 'text-slate-400'}`}>
          {onNavigate ? (
            <>
              <button
                onClick={() => onNavigate('project')}
                className={`transition-colors cursor-pointer font-semibold ${
                  isLightTheme ? 'hover:text-sky-800' : 'hover:text-[#00e5ff]'
                }`}
              >
                Il Progetto &amp; L&apos;Idea
              </button>
              <span>•</span>
              <button
                onClick={() => onNavigate('import-prototype')}
                className={`font-bold transition-colors cursor-pointer flex items-center space-x-1 ${
                  isLightTheme ? 'text-sky-800 hover:text-sky-950' : 'hover:text-cyan-400 text-[#00e5ff]'
                }`}
              >
                <span>Prototipo Importa Build (AI)</span>
              </button>
              <span>•</span>
              <button
                onClick={() => onNavigate('project')}
                className={`transition-colors cursor-pointer font-semibold ${
                  isLightTheme ? 'hover:text-purple-800' : 'hover:text-purple-400'
                }`}
              >
                Scalabilità &amp; Piattaforma 2.0
              </button>
              <span>•</span>
              <button
                onClick={() => onNavigate('privacy')}
                className={`transition-colors cursor-pointer font-semibold ${
                  isLightTheme ? 'hover:text-emerald-800' : 'hover:text-[#00ff88]'
                }`}
              >
                Privacy Policy
              </button>
            </>
          ) : (
            <>
              <a href="#/progetto" className={`transition-colors ${isLightTheme ? 'hover:text-sky-800' : 'hover:text-[#00e5ff]'}`}>
                Il Progetto &amp; L&apos;Idea
              </a>
              <span>•</span>
              <a href="#/import-prototype" className={`transition-colors ${isLightTheme ? 'hover:text-sky-800' : 'hover:text-cyan-400'}`}>
                Prototipo Importa Build
              </a>
              <span>•</span>
              <a href="#/privacy" className={`transition-colors ${isLightTheme ? 'hover:text-emerald-800' : 'hover:text-[#00ff88]'}`}>
                Privacy Policy
              </a>
            </>
          )}
        </div>

        <div className={`text-[11px] font-mono text-center sm:text-right ${isLightTheme ? 'text-slate-600' : 'text-[#64748b]'}`}>
          <span>Warframe Speedrun Protocol • Nov 2026</span>
        </div>
      </div>
    </footer>
  );
};
