import React from 'react';
import { BuildSummary, getBuildExactUrl } from '../utils/buildCatalog';
import { CDN_ITEM_ICONS } from '../data/warframeData';

interface BuildPrintDossierProps {
  build: BuildSummary;
  isLightTheme: boolean;
}

export const BuildPrintDossier: React.FC<BuildPrintDossierProps> = ({
  build,
  isLightTheme,
}) => {
  const exactUrl =
    typeof window !== 'undefined'
      ? getBuildExactUrl(build.id, window.location.origin, window.location.pathname)
      : `https://warframe-arsenal.app/#/home?build=${build.id}`;

  const cardBg = isLightTheme
    ? 'bg-white border-slate-300 text-slate-900'
    : 'bg-[#0a0f18] border-[#1e293b] text-slate-100';

  const mutedBg = isLightTheme
    ? 'bg-slate-100 border-slate-300 text-slate-800'
    : 'bg-black/60 border-white/10 text-slate-200';

  const headingGold = isLightTheme ? 'text-[#8d6928]' : 'text-[#ffd54f]';
  const accentCyan = isLightTheme ? 'text-[#0369a1]' : 'text-[#00e5ff]';
  const accentEmerald = isLightTheme ? 'text-[#047857]' : 'text-[#00ff88]';

  return (
    <div
      id="build-print-dossier"
      className={`print-only flex-col w-full space-y-3 p-1 ${
        isLightTheme ? 'text-slate-900 bg-[#f8fafc]' : 'text-slate-100 bg-[#080c12]'
      }`}
    >
      {/* Official Header: Site Name + Logo + Exact Origin Link */}
      <div className="flex items-center justify-between pb-2.5 border-b-2 border-[#c5a059]">
        <div className="flex items-center space-x-3">
          <img
            src="./favicon.ico"
            alt="Warframe Arsenal Logo"
            className="w-9 h-9 rounded border-2 border-[#c5a059] object-cover shrink-0"
          />
          <div>
            <div className={`font-chakra font-black text-base uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
              WARFRAME ARSENAL • DOSSIER BUILD
            </div>
            <div className={`text-[10px] font-mono ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>
              Scheda Tecnica Compatta • Esportazione Verificata
            </div>
          </div>
        </div>

        <div className="text-right font-mono text-[10px]">
          <div className={`font-bold uppercase ${headingGold}`}>
            {build.name} ({build.formaCount} FORMA)
          </div>
          <a
            href={exactUrl}
            className={`underline font-bold break-all ${accentCyan}`}
          >
            {exactUrl}
          </a>
        </div>
      </div>

      {/* Warframe Identity & Helminth + Stats Row */}
      <div className={`rounded-xl border-2 p-3.5 grid grid-cols-12 gap-3 items-center ${cardBg}`}>
        <div className="col-span-7 flex items-center space-x-3">
          <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#1a2333] to-[#090d16] border-2 border-[#c5a059] p-1 shrink-0 flex items-center justify-center">
            <img
              src={build.imageUrl}
              alt={build.name}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-chakra text-2xl font-black uppercase tracking-wider leading-none">
                {build.name}
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-black text-[#ffd54f] border border-[#c5a059] font-mono text-[10px] font-bold">
                <img
                  src={CDN_ITEM_ICONS.forma}
                  alt="Forma"
                  className="w-3.5 h-3.5 object-contain shrink-0"
                  referrerPolicy="no-referrer"
                />
                <span>{build.formaCount} FORMA</span>
                <span className="opacity-60">•</span>
                <img
                  src={CDN_ITEM_ICONS.orokinReactor}
                  alt="Reattore Orokin"
                  className="w-3.5 h-3.5 object-contain shrink-0"
                  referrerPolicy="no-referrer"
                />
                <span>CAP {build.capacityUsed}/{build.capacityMax}</span>
              </span>
            </div>
            <p className={`text-xs font-bold ${headingGold}`}>{build.subTitle}</p>
            <div className={`text-[11px] font-mono font-bold ${accentEmerald}`}>
              Rendimento: {build.platYieldPerHour}
            </div>
          </div>
        </div>

        {/* Helminth Highlight */}
        <div className="col-span-5 space-y-2">
          <div className="p-2 rounded-lg bg-gradient-to-r from-purple-950 via-fuchsia-950 to-purple-900 border-2 border-fuchsia-400 text-white">
            <div className="text-[9px] font-chakra font-black uppercase tracking-widest text-fuchsia-200">
              ⚡ HELMINTH INFUSA:
            </div>
            <div className="text-xs font-mono font-bold truncate">
              {build.helminthSkill}
            </div>
          </div>

          <div className={`grid grid-cols-4 gap-1 p-1.5 rounded-lg border text-center font-mono text-[10px] ${mutedBg}`}>
            <div>
              <span className="text-[8px] opacity-75 block">DUR</span>
              <strong className={accentEmerald}>{build.stats.duration}%</strong>
            </div>
            <div>
              <span className="text-[8px] opacity-75 block">EFF</span>
              <strong className={accentEmerald}>{build.stats.efficiency}%</strong>
            </div>
            <div>
              <span className="text-[8px] opacity-75 block">RNG</span>
              <strong className={build.stats.range < 100 ? 'text-rose-500' : accentCyan}>
                {build.stats.range}%
              </strong>
            </div>
            <div>
              <span className="text-[8px] opacity-75 block">STR</span>
              <strong className={headingGold}>{build.stats.strength}%</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Mod Config Grid (Visual 4x2 Slots + Aura/Exilus + Sinergia) */}
      <div className={`rounded-xl border p-3.5 space-y-2.5 ${cardBg}`}>
        <div className="flex items-center justify-between border-b border-[#c5a059]/30 pb-1.5">
          <span className={`font-chakra text-xs font-black uppercase tracking-wider ${headingGold}`}>
            Alloggiamento Mod &amp; Setup Equipaggiamento
          </span>
          <span className="text-[10px] font-mono font-semibold">
            Sinergia: <strong>{build.primarySynergy}</strong>
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className={`p-2 rounded-lg border flex items-center justify-between ${mutedBg}`}>
            <span className="font-chakra font-bold uppercase text-[10px]">SLOT AURA:</span>
            <span className="font-mono font-bold">{build.auraMod}</span>
          </div>
          <div className={`p-2 rounded-lg border flex items-center justify-between ${mutedBg}`}>
            <span className="font-chakra font-bold uppercase text-[10px]">SLOT EXILUS:</span>
            <span className="font-mono font-bold">{build.exilusMod}</span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {build.keyMods.slice(0, 8).map((modName, index) => (
            <div
              key={index}
              className="p-2 rounded-lg bg-[#0d1420] border-2 border-[#c5a059]/70 text-white flex flex-col justify-between min-h-[54px]"
            >
              <div className="flex items-center justify-between text-[8px] font-mono text-[#ffd54f]">
                <span>SLOT 0{index + 1}</span>
                <span>◆ MAX</span>
              </div>
              <div className="font-chakra font-bold text-[11px] uppercase leading-tight text-center my-1">
                {modName}
              </div>
              <div className="flex justify-center space-x-1">
                <span className="w-1 h-1 rounded-full bg-cyan-400" />
                <span className="w-1 h-1 rounded-full bg-cyan-400" />
                <span className="w-1 h-1 rounded-full bg-cyan-400" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Why It Works + How It Works + Extra Notes (Concise 2-Column Visual Layout) */}
      <div className="grid grid-cols-12 gap-3">
        <div className={`col-span-5 rounded-xl border p-3.5 space-y-2 ${cardBg}`}>
          <h2 className={`font-chakra text-xs font-black uppercase tracking-wider border-b border-[#c5a059]/30 pb-1 ${accentCyan}`}>
            Perché Funziona
          </h2>
          <p className="text-[11px] leading-snug">{build.whyItWorks}</p>

          <h2 className={`font-chakra text-xs font-black uppercase tracking-wider border-b border-[#c5a059]/30 pb-1 pt-1 ${headingGold}`}>
            Note Aggiuntive
          </h2>
          <p className="text-[11px] leading-snug">{build.extraNotes}</p>
        </div>

        <div className={`col-span-7 rounded-xl border p-3.5 space-y-2 ${cardBg}`}>
          <h2 className={`font-chakra text-xs font-black uppercase tracking-wider border-b border-[#c5a059]/30 pb-1 ${accentEmerald}`}>
            Come Funziona (Esecuzione in Missione)
          </h2>
          <ol className="space-y-1.5 text-[11px]">
            {build.howItWorks.map((step, i) => (
              <li key={i} className={`p-2 rounded border flex items-start space-x-2 ${mutedBg}`}>
                <span className={`font-mono font-black shrink-0 ${headingGold}`}>0{i + 1}.</span>
                <span className="leading-snug">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Print-only Footer Link */}
      <div className="pt-2 border-t border-[#c5a059]/50 flex items-center justify-between text-[9px] font-mono">
        <div className="flex items-center space-x-2">
          <img src="./favicon.ico" alt="Logo" className="w-4 h-4 rounded" />
          <span className="font-bold">WARFRAME ARSENAL • Piattaforma Build Speedrun</span>
        </div>
        <a href={exactUrl} className={`underline font-bold ${accentCyan}`}>
          Link Diretto Build: {exactUrl}
        </a>
      </div>
    </div>
  );
};
