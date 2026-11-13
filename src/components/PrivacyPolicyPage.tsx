import React from 'react';
import { Shield, ArrowLeft, Lock, Database, Award } from 'lucide-react';

export const PrivacyPolicyPage: React.FC<{ onNavigateHome: () => void; isLightTheme?: boolean }> = ({
  onNavigateHome,
  isLightTheme = false,
}) => {
  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
      {/* Top Breadcrumb */}
      <div
        className={`flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b gap-3 ${
          isLightTheme ? 'border-slate-300' : 'border-white/10'
        }`}
      >
        <div className="flex items-center space-x-3">
          <button
            onClick={onNavigateHome}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border transition-all text-xs font-chakra font-bold cursor-pointer ${
              isLightTheme
                ? 'bg-white border-slate-300 text-slate-800 hover:border-sky-700 hover:text-sky-900 shadow-sm'
                : 'bg-black/60 border-white/15 text-slate-300 hover:text-white hover:border-[#00e5ff]'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Torna al Catalogo Build</span>
          </button>
          <span className={`hidden sm:inline ${isLightTheme ? 'text-slate-400' : 'text-slate-600'}`}>•</span>
          <div
            className={`flex items-center space-x-2 text-xs font-chakra ${
              isLightTheme ? 'text-emerald-800' : 'text-[#00ff88]'
            }`}
          >
            <Shield className={`w-4 h-4 ${isLightTheme ? 'text-emerald-700' : 'text-[#00ff88]'}`} />
            <span className="font-bold uppercase tracking-wider">Informativa sulla Privacy &amp; Note Legali</span>
          </div>
        </div>

        <span
          className={`font-mono text-[11px] px-2.5 py-1 rounded-full border font-bold self-start sm:self-auto ${
            isLightTheme
              ? 'text-emerald-900 bg-emerald-100 border-emerald-400'
              : 'text-emerald-400 bg-emerald-950/40 border-emerald-500/30'
          }`}
        >
          ZERO TRACKING • GDPR COMPLIANT
        </span>
      </div>

      {/* Main Privacy Card */}
      <div
        className={`p-6 md:p-8 rounded-2xl border space-y-6 ${
          isLightTheme
            ? 'bg-white border-slate-300 text-slate-800 shadow-lg'
            : 'bg-[#070b12] border-[#1e293b]'
        }`}
      >
        <div className={`space-y-2 border-b pb-4 ${isLightTheme ? 'border-slate-200' : 'border-white/10'}`}>
          <h2
            className={`font-chakra text-2xl md:text-3xl font-bold uppercase tracking-wider flex items-center space-x-3 ${
              isLightTheme ? 'text-slate-900' : 'text-white'
            }`}
          >
            <Lock className={`w-6 h-6 shrink-0 ${isLightTheme ? 'text-emerald-700' : 'text-[#00ff88]'}`} />
            <span>Informativa sulla Riservatezza &amp; Tracciamento Zero</span>
          </h2>
          <p className={`text-xs md:text-sm font-sans leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-slate-400'}`}>
            La nostra architettura è progettata secondo il principio di privacy by design. Rispettiamo l&apos;anonimato di ogni giocatore e non conserviamo né monetizziamo i tuoi dati.
          </p>
        </div>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-5 text-xs font-sans leading-relaxed ${
            isLightTheme ? 'text-slate-700' : 'text-slate-300'
          }`}
        >
          <div
            className={`p-5 rounded-xl border space-y-3 ${
              isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/60 border-white/10'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-lg border flex items-center justify-center ${
                isLightTheme
                  ? 'bg-sky-100 border-sky-300 text-sky-800'
                  : 'bg-cyan-500/20 border-cyan-400/40 text-[#00e5ff]'
              }`}
            >
              <Database className="w-4 h-4" />
            </div>
            <strong className={`font-chakra uppercase block text-sm ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
              1. Nessun Cookie di Profilazione né Telemetria
            </strong>
            <p>
              Questo sito <strong>non installa cookie di tracciamento pubblicitario o profilazione comportamentale</strong>.
              Non sono presenti script di terze parti come Google Analytics, Facebook Pixel o reti di inserzioni.
              L&apos;unica memorizzazione utilizzata riguarda le preferenze della sessione (es. scelta tema Chiaro/Scuro o parametri del simulatore) che rimangono unicamente nel browser dell&apos;utente (
              <code className={`px-1 py-0.5 rounded font-mono ${isLightTheme ? 'bg-sky-100 text-sky-900' : 'text-cyan-300'}`}>
                localStorage
              </code>
              ).
            </p>
          </div>

          <div
            className={`p-5 rounded-xl border space-y-3 ${
              isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/60 border-white/10'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-lg border flex items-center justify-center ${
                isLightTheme
                  ? 'bg-amber-100 border-amber-300 text-amber-800'
                  : 'bg-amber-500/20 border-amber-400/40 text-[#ffd54f]'
              }`}
            >
              <Award className="w-4 h-4" />
            </div>
            <strong className={`font-chakra uppercase block text-sm ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
              2. Proprietà Intellettuale &amp; Fair Use
            </strong>
            <p>
              Warframe, i marchi e gli elementi visivi (inclusi artwork delle mod, simboli di polarità e nomi degli oggetti) sono di proprietà esclusiva di{' '}
              <strong className={isLightTheme ? 'text-slate-900' : 'text-slate-200'}>Digital Extremes Ltd.</strong>.
              I dati di mercato sono aggregati a scopo divulgativo tramite le API pubbliche della community di{' '}
              <strong className={isLightTheme ? 'text-slate-900' : 'text-slate-200'}>Warframe.market</strong>.
              Questo portale è realizzato come strumento analitico per uso personale, didattico e speedrun farming nel rispetto della dottrina del Fair Use.
            </p>
          </div>
        </div>

        {/* Contact & Integrity Banner */}
        <div
          className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs ${
            isLightTheme
              ? 'bg-slate-100 border-slate-300 text-slate-700'
              : 'bg-white/5 border-white/10 text-slate-400'
          }`}
        >
          <span>
            Ultimo aggiornamento della policy: <strong>Novembre 2026</strong>
          </span>
          <button
            onClick={onNavigateHome}
            className={`hover:underline font-chakra font-bold uppercase cursor-pointer ${
              isLightTheme ? 'text-sky-800' : 'text-[#00e5ff]'
            }`}
          >
            ← Torna al Catalogo Build
          </button>
        </div>
      </div>
    </div>
  );
};
