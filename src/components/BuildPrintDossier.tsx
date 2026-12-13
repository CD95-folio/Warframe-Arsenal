import React from 'react';
import { BuildSummary, getBuildExactUrl, getCategoryLabel } from '../utils/buildCatalog';
import { buildSummaryToPrintData } from '../utils/modResolver';
import { CDN_ITEM_ICONS } from '../data/warframeData';
import { PrintModCard } from './PrintModCard';
import { getPolarityName, getPolaritySymbol } from './WarframeModCard';
import { useLanguage } from '../i18n/LanguageContext';
import { appendLangToUrl } from '../i18n/langUtils';
import { formatVideoDisplayUrl } from '../utils/videoUtils';

interface BuildPrintDossierProps {
  build: BuildSummary;
  isLightTheme: boolean;
  overrideExactUrl?: string;
}

/**
 * Carosello A4 Automatico a 2 Pagine per qualsiasi build (presente o futura)
 * del Catalogo o dell'Importatore AI — bilingue (IT/EN).
 * - Pagina 1/2: Scheda Warframe Arsenal completa con Aura, Exilus e tutte le 8 Mod Card grafiche
 * - Pagina 2/2: Esecuzione passo-passo, Analisi Statistiche, Tabella 10 Mod & Note Aggiuntive
 */
export const BuildPrintDossier: React.FC<BuildPrintDossierProps> = ({
  build,
  isLightTheme,
  overrideExactUrl,
}) => {
  const { lang, t } = useLanguage();

  const rawExactUrl =
    overrideExactUrl ||
    (typeof window !== 'undefined'
      ? getBuildExactUrl(build.id, window.location.origin, window.location.pathname)
      : `https://warframe-arsenal.app/#/home?build=${build.id}`);
  const exactUrl = appendLangToUrl(rawExactUrl, lang);

  const { auraMod, exilusMod, mainMods } = buildSummaryToPrintData(build, lang);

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

  const categoryLabel = getCategoryLabel(build.category, lang);

  const renderTopHeader = (pageNum: number, sectionLabel: string) => (
    <div className="flex items-center justify-between pb-1.5 border-b-2 border-[#c5a059] shrink-0">
      <div className="flex items-center space-x-2.5 min-w-0">
        <img
          src="./favicon.ico"
          alt="Warframe Arsenal Logo"
          className="w-7 h-7 rounded border border-[#c5a059] object-cover shrink-0 bg-[#080c12]"
        />
        <div className="min-w-0">
          <div
            className={`font-chakra font-black text-xs uppercase tracking-wider leading-none ${
              isLightTheme ? 'text-slate-900' : 'text-white'
            }`}
          >
            WARFRAME ARSENAL • {build.name} — {build.subTitle}
          </div>
          <div className={`text-[8.5px] font-mono mt-0.5 flex items-center gap-1.5 flex-wrap ${mutedText}`}>
            <span>
              {sectionLabel} • {t('Categoria:', 'Category:')} {categoryLabel} ({build.videoAuthor || t('Comunità', 'Community')})
            </span>
            {build.videoUrl && (
              <>
                <span>•</span>
                <a href={build.videoUrl} className="font-bold text-red-500 no-underline">
                  ▶ {formatVideoDisplayUrl(build.videoUrl)}
                </a>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="text-right font-mono text-[8.5px] shrink-0 ml-2">
        <div className="inline-block px-2 py-0.5 rounded bg-[#060b14] text-[#ffd54f] border border-[#c5a059] font-bold">
          {t('PAGINA', 'PAGE')} {pageNum} / 2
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
        {t('Build Diretta:', 'Direct Build:')} {exactUrl}
      </a>
      <span className="font-bold">{pageNum} / 2</span>
    </div>
  );

  const statBars = [
    {
      label: t('Durata Abilità', 'Ability Duration'),
      value: `${build.stats.duration}%`,
      pct: Math.min(100, Math.round((build.stats.duration / 280) * 100)),
      barColor: 'bg-[#10b981]',
      textColor: emeraldAccent,
    },
    {
      label: t('Efficienza Abilità', 'Ability Efficiency'),
      value: `${build.stats.efficiency}%`,
      pct: Math.min(100, Math.round((build.stats.efficiency / 175) * 100)),
      barColor: 'bg-[#06b6d4]',
      textColor: cyanAccent,
    },
    {
      label: t('Portata Abilità', 'Ability Range'),
      value: `${build.stats.range}%`,
      pct: Math.min(100, Math.round((build.stats.range / 280) * 100)),
      barColor: build.stats.range < 100 ? 'bg-rose-500' : 'bg-[#38bdf8]',
      textColor:
        build.stats.range < 100
          ? isLightTheme
            ? 'text-rose-700'
            : 'text-rose-400'
          : cyanAccent,
    },
    {
      label: t('Potenza Abilità', 'Ability Strength'),
      value: `${build.stats.strength}%`,
      pct: Math.min(100, Math.round((build.stats.strength / 300) * 100)),
      barColor: 'bg-[#c5a059]',
      textColor: goldAccent,
    },
  ];

  const allTenMods = [
    { slot: 'AURA', mod: auraMod },
    { slot: 'EXILUS', mod: exilusMod },
    ...mainMods.map((mod, idx) => ({ slot: `SLOT 0${idx + 1}`, mod })),
  ];

  return (
    <div id="build-print-dossier" className={`print-only w-full ${sheetBase}`}>
      {/* =================================================================== */}
      {/* SLIDE 1 / 2: SCHEDA TECNICA ARSENAL COMPLETA + 10 MOD CARD GRAFICHE */}
      {/* =================================================================== */}
      <section className={`print-carousel-sheet ${sheetBase}`}>
        {renderTopHeader(
          1,
          t('SEZIONE 1 • SCHEDA TECNICA ARSENAL COMPLETA', 'SECTION 1 • COMPLETE ARSENAL TECHNICAL SHEET')
        )}

        <div className="flex-1 flex flex-col gap-2.5 py-2 min-h-0">
          {/* Warframe Identity & Helminth Banner */}
          <div className="rounded-lg bg-[#060b14] border-2 border-[#c5a059] p-3 text-slate-100 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center space-x-3 min-w-0">
              <div className="w-14 h-14 rounded-md bg-[#0b1220] border-2 border-[#c5a059] p-1 shrink-0 flex items-center justify-center">
                <img
                  src={build.imageUrl}
                  alt={build.name}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="min-w-0 space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-chakra text-base font-extrabold uppercase text-white tracking-wider leading-none">
                    UPGRADES / {build.name} [30]
                  </h2>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#141c2b] border border-[#c5a059] text-[#ffd54f] font-mono text-[8.5px] font-bold">
                    <img
                      src={CDN_ITEM_ICONS.forma}
                      alt="Forma"
                      className="w-3.5 h-3.5"
                      referrerPolicy="no-referrer"
                    />
                    <span>{build.formaCount} FORMA</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#083344] border border-cyan-400/60 text-cyan-200 font-mono text-[8.5px] font-bold">
                    <img
                      src={CDN_ITEM_ICONS.orokinReactor}
                      alt="Orokin Reactor"
                      className="w-3.5 h-3.5"
                      referrerPolicy="no-referrer"
                    />
                    <span>
                      {t('REATTORE', 'REACTOR')} (CAP {build.capacityUsed}/{build.capacityMax})
                    </span>
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-gradient-to-r from-purple-950 via-fuchsia-950 to-purple-900 border border-fuchsia-400 text-[8.8px]">
                  <span className="font-chakra font-black text-fuchsia-200">
                    ⚡ {t('HELMINTH INFUSA:', 'HELMINTH INFUSED:')}
                  </span>
                  <span className="font-mono font-bold text-white">
                    {build.helminthSkill}
                  </span>
                </div>
              </div>
            </div>

            {/* Compact 6-Box Arsenal Stats Matrix */}
            <div className="grid grid-cols-3 gap-x-3 gap-y-1.5 bg-black/75 border border-white/15 rounded-md px-3 py-2 font-mono text-[8.5px] shrink-0">
              <div>
                <span className="text-slate-400 block text-[7px]">{t('DURATA', 'DURATION')}</span>
                <strong className="text-[#00ff88]">{build.stats.duration}%</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[7px]">{t('EFFICIENZA', 'EFFICIENCY')}</span>
                <strong className="text-[#00ff88]">{build.stats.efficiency}%</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[7px]">{t('PORTATA', 'RANGE')}</span>
                <strong
                  className={
                    build.stats.range < 100 ? 'text-rose-400' : 'text-[#00e5ff]'
                  }
                >
                  {build.stats.range}%
                </strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[7px]">{t('POTENZA', 'STRENGTH')}</span>
                <strong className="text-[#ffd54f]">{build.stats.strength}%</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[7px]">FORMA</span>
                <strong className="text-white">{build.formaCount} {t('Rich.', 'Req.')}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[7px]">{t('CAPACITÀ', 'CAPACITY')}</span>
                <strong className="text-[#00e5ff]">
                  {build.capacityUsed}/{build.capacityMax}
                </strong>
              </div>
            </div>
          </div>

          {/* Row 2: Aura & Exilus Mod Cards (Left 5 cols) + Synergy & Core Thesis (Right 7 cols) */}
          <div className="grid grid-cols-12 gap-2.5 items-stretch shrink-0">
            <div className="col-span-5 grid grid-cols-2 gap-2">
              <PrintModCard
                mod={auraMod}
                slotTag="AURA"
                slotTagRight={`${getPolarityName(auraMod.polarity, lang).toUpperCase()} (${getPolaritySymbol(auraMod.polarity)})`}
                heightClass="h-[222px]"
                isLightTheme={isLightTheme}
              />
              <PrintModCard
                mod={exilusMod}
                slotTag="EXILUS"
                slotTagRight={`${getPolarityName(exilusMod.polarity, lang).toUpperCase()} (${getPolaritySymbol(exilusMod.polarity)})`}
                heightClass="h-[222px]"
                isLightTheme={isLightTheme}
              />
            </div>

            <div className="col-span-7 flex flex-col justify-between gap-2">
              {/* Primary Synergy & Yield Highlights */}
              <div className={`rounded-lg border p-2.5 ${cardSurface}`}>
                <div className="grid grid-cols-2 gap-2">
                  <div className={`rounded border p-2 ${subtleBox}`}>
                    <div className={`font-chakra font-bold text-[8.2px] uppercase ${goldAccent}`}>
                      {t('SINERGIA EQUIPAGGIAMENTO', 'LOADOUT SYNERGY')}
                    </div>
                    <div className="text-[8.5px] font-bold leading-snug mt-0.5">
                      {build.primarySynergy}
                    </div>
                  </div>
                  <div className={`rounded border p-2 ${subtleBox}`}>
                    <div className={`font-chakra font-bold text-[8.2px] uppercase ${emeraldAccent}`}>
                      {t('RENDIMENTO & RUOLO', 'YIELD & ROLE')}
                    </div>
                    <div className="text-[8.5px] font-bold leading-snug mt-0.5">
                      {build.platYieldPerHour}
                    </div>
                  </div>
                </div>
              </div>

              {/* Perché Funziona & Obiettivo Tattico */}
              <div className={`rounded-lg border p-2.5 flex-1 flex flex-col justify-between gap-1.5 ${cardSurface}`}>
                <div>
                  <div className={`font-chakra font-bold text-[8.8px] uppercase tracking-wider mb-1 ${cyanAccent}`}>
                    {t('OBIETTIVO DELLA BUILD & PERCHÉ FUNZIONA', 'BUILD OBJECTIVE & WHY IT WORKS')}
                  </div>
                  <p className="text-[8.2px] leading-snug mb-1.5">
                    {build.description}
                  </p>
                </div>
                <div className={`rounded border-l-4 border-[#00ff88] px-2.5 py-1.5 text-[8.2px] leading-snug ${subtleBox}`}>
                  <strong className={emeraldAccent}>{t('Logica Ingegneristica:', 'Engineering Logic:')}</strong>{' '}
                  {build.whyItWorks}
                </div>
              </div>
            </div>
          </div>

          {/* Row 3 & 4: All 8 Main Warframe Mod Cards */}
          <div className="flex-1 flex flex-col justify-between min-h-0">
            <div
              className={`font-chakra font-bold text-[9px] uppercase tracking-wider flex items-center justify-between border-b border-[#c5a059]/45 pb-1 mb-1.5 shrink-0 ${goldAccent}`}
            >
              <span>
                {t(
                  'ALLOGGIAMENTI MOD PRINCIPALI (8 SLOT ARSENAL COMPLETAMENTE VISIBILI)',
                  'CORE MOD SLOTS (ALL 8 ARSENAL CARDS VISIBLE)'
                )}
              </span>
              <span className={`font-mono text-[8.2px] ${mutedText}`}>
                {build.name} • {categoryLabel.toUpperCase()}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2.5 flex-1">
              {mainMods.map((mod) => (
                <PrintModCard
                  key={mod.id}
                  mod={mod}
                  heightClass="h-[246px]"
                  isLightTheme={isLightTheme}
                />
              ))}
            </div>
          </div>
        </div>

        {renderFooter(1, `${t('SCHEDA WARFRAME', 'WARFRAME SHEET')} ${build.name}`)}
      </section>

      {/* =================================================================== */}
      {/* SLIDE 2 / 2: ESECUZIONE IN MISSIONE, STATISTICHE & NOTE OPERATIVE   */}
      {/* =================================================================== */}
      <section className={`print-carousel-sheet ${sheetBase}`}>
        {renderTopHeader(
          2,
          t('SEZIONE 2 • ESECUZIONE IN MISSIONE, ANALISI MOD & NOTE', 'SECTION 2 • MISSION EXECUTION, MOD BREAKDOWN & NOTES')
        )}

        <div className="flex-1 flex flex-col gap-3 py-2 min-h-0">
          {/* Block 1: Come Funziona */}
          <div className={`rounded-xl border-2 border-[#10b981]/60 p-3 space-y-2 ${cardSurface}`}>
            <div className="flex items-center justify-between border-b border-[#10b981]/30 pb-1.5">
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded bg-[#10b981] text-black font-chakra font-black text-[8.5px] uppercase">
                  {t('ESECUZIONE IN MISSIONE', 'MISSION EXECUTION')}
                </span>
                <h2 className="font-chakra font-extrabold text-sm uppercase tracking-wider">
                  {t(
                    `COME FUNZIONA LA ROTAZIONE ABILITÀ DI ${build.name}`,
                    `HOW ${build.name}'S ABILITY ROTATION WORKS`
                  )}
                </h2>
              </div>
              <span className={`font-mono text-[8.2px] font-bold ${emeraldAccent}`}>
                {t(
                  `Sequenza Verificata • ${build.howItWorks.length} Step Chiave`,
                  `Verified Loop • ${build.howItWorks.length} Key Steps`
                )}
              </span>
            </div>

            <div
              className={`grid gap-2.5 ${
                build.howItWorks.length >= 4 ? 'grid-cols-2' : 'grid-cols-3'
              }`}
            >
              {build.howItWorks.map((step, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg border p-2.5 flex flex-col justify-between text-[8.5px] leading-snug ${subtleBox}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className={`font-mono font-black text-[9px] ${goldAccent}`}>
                        STEP 0{idx + 1}
                      </span>
                      <span className={`font-mono text-[7.5px] uppercase px-1.5 py-0.5 rounded bg-black/20 border border-current/15 ${cyanAccent}`}>
                        {t('Fase Operativa', 'Execution Step')}
                      </span>
                    </div>
                    <p>{step}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Block 2: Analisi Bilanciamento Statistiche + Perché Funziona */}
          <div className="grid grid-cols-12 gap-3">
            <div className={`col-span-6 rounded-xl border p-3 space-y-2 ${cardSurface}`}>
              <div className={`font-chakra font-bold text-[9.5px] uppercase border-b border-current/15 pb-1 ${cyanAccent}`}>
                {t('PROFILO STATISTICHE ARSENAL', 'ARSENAL STATS PROFILE')}
              </div>
              <div className="space-y-2">
                {statBars.map((st) => (
                  <div key={st.label} className="space-y-0.5">
                    <div className="flex items-center justify-between text-[8.3px] font-mono">
                      <span className="font-bold">{st.label}</span>
                      <strong className={st.textColor}>{st.value}</strong>
                    </div>
                    <div className={`w-full h-2 rounded-full overflow-hidden ${isLightTheme ? 'bg-slate-200' : 'bg-black/70 border border-white/10'}`}>
                      <div className={`h-full ${st.barColor}`} style={{ width: `${st.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`col-span-6 rounded-xl border p-3 flex flex-col justify-between gap-2 ${cardSurface}`}>
              <div>
                <div className={`font-chakra font-bold text-[9.5px] uppercase border-b border-current/15 pb-1 mb-1.5 ${goldAccent}`}>
                  {t('SINERGIA HELMINTH & EQUIPAGGIAMENTO', 'HELMINTH & LOADOUT SYNERGY')}
                </div>
                <p className="text-[8.4px] leading-snug mb-2">
                  <strong>{t('Infusione Helminth:', 'Helminth Infusion:')}</strong> {build.helminthSkill} —{' '}
                  {t('combinata con', 'paired with')} <strong>{build.primarySynergy}</strong>.
                </p>
                <p className="text-[8.3px] leading-snug opacity-95">
                  {build.whyItWorks}
                </p>
              </div>
              <div className={`rounded border p-2 text-[8px] font-mono ${subtleBox}`}>
                <strong>{t('Investimento Richiesto:', 'Investment Required:')}</strong> {build.formaCount} Forma •{' '}
                {t('Capacità', 'Capacity')} {build.capacityUsed}/{build.capacityMax} • {t('Reattore Orokin', 'Orokin Reactor')}
              </div>
            </div>
          </div>

          {/* Block 3: Tabella Tecnica Completa dei 10 Slot Mod */}
          <div className={`rounded-xl border p-3 flex-1 flex flex-col justify-between ${cardSurface}`}>
            <div>
              <div className="flex items-center justify-between border-b border-[#c5a059]/40 pb-1 mb-1.5">
                <div className={`font-chakra font-bold text-[9.5px] uppercase ${goldAccent}`}>
                  {t(
                    'RIEPILOGO TECNICO DEI 10 ALLOGGIAMENTI MOD (AURA, EXILUS & CORE)',
                    'TECHNICAL SUMMARY OF ALL 10 MOD SLOTS (AURA, EXILUS & CORE)'
                  )}
                </div>
                <span className={`font-mono text-[8px] ${mutedText}`}>
                  {t('Asset & Drenaggi Verificati WFCD', 'WFCD Verified Assets & Drains')}
                </span>
              </div>
              <table className="w-full text-left text-[8px] border-collapse">
                <thead>
                  <tr className="bg-[#060b14] text-[#ffd54f] font-chakra uppercase text-[7.8px]">
                    <th className="p-1.5 w-[70px]">Slot</th>
                    <th className="p-1.5 w-[135px]">{t('Nome Mod', 'Mod Name')}</th>
                    <th className="p-1.5 w-[80px]">{t('Polarità / Costo', 'Polarity / Cost')}</th>
                    <th className="p-1.5">{t('Effetto & Funzione Tattica nella Build', 'Effect & Tactical Role in Build')}</th>
                  </tr>
                </thead>
                <tbody>
                  {allTenMods.map(({ slot, mod }) => {
                    const drainStr = mod.isAura ? `^${Math.abs(mod.drain)}` : `${mod.drain}`;
                    return (
                      <tr key={mod.id} className="border-b border-current/15">
                        <td className={`p-1.5 font-mono font-bold text-[7.5px] ${cyanAccent}`}>
                          {slot}
                        </td>
                        <td className="p-1.5 font-bold">{mod.name}</td>
                        <td className="p-1.5 font-mono text-[7.5px]">
                          {getPolarityName(mod.polarity, lang)} ({getPolaritySymbol(mod.polarity)}) • {drainStr}
                        </td>
                        <td className="p-1.5 leading-snug">{mod.description}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Block 4: Note Aggiuntive & Raccomandazioni Finali */}
          <div
            className={`rounded-xl border-2 border-[#c5a059]/70 p-3 flex items-center justify-between gap-4 shrink-0 ${cardSurface}`}
          >
            <div className="space-y-1 flex-1">
              <div className={`font-chakra font-black text-[9.5px] uppercase ${goldAccent}`}>
                {t(
                  'NOTE AGGIUNTIVE, BUDGET ALTERNATIVO & CHECKLIST PRE-MISSIONE',
                  'ADDITIONAL NOTES, BUDGET OPTIONS & PRE-MISSION CHECKLIST'
                )}
              </div>
              <p className="text-[8.4px] leading-snug">{build.extraNotes}</p>
            </div>
            <div
              className={`rounded-lg border p-2.5 text-[8px] font-mono shrink-0 w-[235px] ${subtleBox}`}
            >
              <div className={`font-bold uppercase mb-0.5 ${emeraldAccent}`}>
                {t('Riferimento Fonte:', 'Source Reference:')}
              </div>
              <div className="truncate font-semibold">{build.videoAuthor || 'Warframe Arsenal'}</div>
              <a
                href={exactUrl}
                className={`underline block break-all text-[7.3px] leading-tight mt-0.5 ${cyanAccent}`}
              >
                {exactUrl}
              </a>
            </div>
          </div>
        </div>

        {renderFooter(2, `${t('ESECUZIONE & NOTE', 'EXECUTION & NOTES')} ${build.name}`)}
      </section>
    </div>
  );
};
