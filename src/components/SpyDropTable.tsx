import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useItemInspector } from '../i18n/ItemInspectorContext';
import { getLocalizedSpyNodes } from '../i18n/warframeDataEn';
import { calculateRunsForDropConfidence, comparePavlovStrategies } from '../utils/calculator';
import {
  Coins,
  TrendingUp,
  Calculator,
  AlertTriangle,
  RotateCcw,
  Flame,
  Clock,
  Info,
} from 'lucide-react';

interface SpyDropTableProps {
  isLightTheme?: boolean;
}

export const SpyDropTable: React.FC<SpyDropTableProps> = ({ isLightTheme }) => {
  const { lang, t, tr } = useLanguage();
  const { openItemInspector } = useItemInspector();
  const [selectedNodeId, setSelectedNodeId] = useState<string>('lua-pavlov');
  const [calcConfidence, setCalcConfidence] = useState<number>(0.9);

  const nodes = getLocalizedSpyNodes(lang);
  const selectedNode = nodes.find((n) => n.id === selectedNodeId) || nodes[0];
  const pavlovNode = nodes.find((n) => n.id === 'lua-pavlov')!;
  const pavlovComparison = comparePavlovStrategies(pavlovNode);

  return (
    <section id="drop-rotazioni" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-[#c5a059]/30 gap-2">
        <div>
          <span
            className={`text-xs font-chakra font-bold tracking-widest uppercase flex items-center gap-1.5 ${
              isLightTheme ? 'text-amber-900 font-extrabold' : 'text-[#e6c175]'
            }`}
          >
            <Coins className={`w-3.5 h-3.5 ${isLightTheme ? 'text-emerald-800' : 'text-[#00ff88]'}`} />{' '}
            {tr('spy.kicker')}
          </span>
          <h2
            className={`font-chakra text-2xl md:text-3xl font-bold uppercase tracking-wider ${
              isLightTheme ? 'text-slate-900' : 'text-white'
            }`}
          >
            {tr('spy.title')}
          </h2>
        </div>
        <div
          className={`flex items-center space-x-2 text-xs border px-3 py-1.5 rounded-full self-start md:self-auto font-mono ${
            isLightTheme
              ? 'bg-emerald-100 text-emerald-900 border-emerald-400 font-bold shadow-sm'
              : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>{tr('spy.verifiedPlatHr')}</span>
        </div>
      </div>

      {/* ============================================================= */}
      {/* CRITICAL OPERATIONAL GUIDE: COSA SIGNIFICA E COME SI "RESETTA" */}
      {/* ============================================================= */}
      <div
        className={`rounded-xl border-2 p-5 shadow-2xl relative overflow-hidden ${
          isLightTheme
            ? 'border-sky-700/40 bg-white text-slate-800 shadow-slate-200'
            : 'border-[#00e5ff]/40 bg-gradient-to-br from-[#0c1a24] via-[#081219] to-[#04080d]'
        }`}
      >
        <div className="flex items-start space-x-3 mb-3">
          <div
            className={`p-2.5 rounded-lg border shrink-0 ${
              isLightTheme
                ? 'bg-sky-100 border-sky-300 text-sky-800'
                : 'bg-[#00e5ff]/20 border-[#00e5ff]/40 text-[#00e5ff]'
            }`}
          >
            <RotateCcw className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider font-chakra ${
                  isLightTheme ? 'bg-sky-800 text-white' : 'bg-[#00e5ff] text-black'
                }`}
              >
                {tr('spy.opGuideBadge')}
              </span>
              <span className={`text-xs font-mono font-bold ${isLightTheme ? 'text-emerald-800' : 'text-[#00ff88]'}`}>
                SPEEDRUN RESET METRIC
              </span>
            </div>
            <h3
              className={`font-chakra text-lg md:text-xl font-bold uppercase tracking-wider mt-0.5 ${
                isLightTheme ? 'text-slate-900' : 'text-white'
              }`}
            >
              {tr('spy.resetTitle')}
            </h3>
          </div>
        </div>

        {/* Warning Callout: What "Reset" DOES NOT Mean */}
        <div
          className={`mb-4 p-3 rounded-lg border flex items-start space-x-2.5 text-xs ${
            isLightTheme
              ? 'bg-rose-50 border-rose-300 text-rose-950'
              : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
          }`}
        >
          <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5 ${isLightTheme ? 'text-rose-700' : 'text-rose-400'}`} />
          <div>
            <strong className={`uppercase font-chakra tracking-wide ${isLightTheme ? 'text-rose-900' : 'text-white'}`}>
              {tr('spy.warningLabel')}
            </strong>{' '}
            {t(
              '"Resettare" NON SIGNIFICA ASSOLUTAMENTE aprire il menu di pausa con ESC e cliccare "Abbandona Missione" (Abort Mission)! Se abbandoni manualmente la missione, il gioco ',
              '"Resetting" NEVER means opening the pause menu with ESC and clicking "Abort Mission"! Manual mission aborts '
            )}
            <span className={`font-bold underline ${isLightTheme ? 'text-rose-800' : 'text-rose-300'}`}>
              {t("cancella l'inventario della run", 'wipe your current run inventory')}
            </span>{' '}
            {t('e perdi tutti i mod, le reliquie e i crediti appena raccolti.', 'and delete all mods, relics, and credits collected.')}
          </div>
        </div>

        {/* The Exact Step-by-Step Procedure */}
        <div className="grid grid-cols-1 md:grid-cols-4 print-grid-4 gap-3 text-xs">
          <div
            className={`p-3 rounded-lg border space-y-1.5 ${
              isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/60 border-white/10'
            }`}
          >
            <div className={`flex items-center justify-between font-bold uppercase font-chakra ${isLightTheme ? 'text-sky-800' : 'text-[#00e5ff]'}`}>
              <span>{t('1. Touchdown & Spawna', '1. Touchdown & Spawn')}</span>
              <span className={`font-mono text-[10px] ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>00:00</span>
            </div>
            <p className={`leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-slate-300'}`}>
              {t(
                "Spawni con 755 di energia piena grazie a Preparation in slot Exilus. Premi 4 per attivare Razorwing e lancia un'abilità per far scattare Blitz (+100% velocità di volo).",
                'Spawn with full 755 Energy via Preparation in Exilus. Press 4 for Razorwing and cast abilities to stack Razorwing Blitz (+100% Flight Speed).'
              )}
            </p>
          </div>

          <div
            className={`p-3 rounded-lg border space-y-1.5 ${
              isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/60 border-white/10'
            }`}
          >
            <div className={`flex items-center justify-between font-bold uppercase font-chakra ${isLightTheme ? 'text-sky-800' : 'text-[#00e5ff]'}`}>
              <span>{t('2. Caveau A Violato', '2. Vault A Hacked')}</span>
              <span className={`font-mono text-[10px] ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>00:25</span>
            </div>
            <p className={`leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-slate-300'}`}>
              {t(
                'Voli diretto al Caveau A (la stanza con il portale temporale Orokin). Il MOA Oloro o il cipher violano la console in 2 secondi netti. La notifica di Rotazione A viene registrata!',
                'Fly straight into Vault A (the Orokin time-portal room). Your MOA Oloro or Cipher clears the console in 2s flat, locking in Rotation A!'
              )}
            </p>
          </div>

          <div
            className={`p-3 rounded-lg border space-y-1.5 ${
              isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/60 border-white/10'
            }`}
          >
            <div className={`flex items-center justify-between font-bold uppercase font-chakra ${isLightTheme ? 'text-emerald-800' : 'text-[#00ff88]'}`}>
              <span>{t('3. Volo a Estrazione', '3. Fly to Extraction')}</span>
              <span className={`font-mono text-[10px] ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>00:40</span>
            </div>
            <p className={`leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-slate-300'}`}>
              {t(
                "1 solo caveau estratto è sufficiente per completare con successo la missione. Ignori completamente il Caveau B e C e voli a razzo verso l'indicatore di Estrazione Verde.",
                '1 completed vault is enough to win the mission legally. Skip Vaults B and C completely and boost straight to the green Extraction marker.'
              )}
            </p>
          </div>

          <div
            className={`p-3 rounded-lg border space-y-1.5 ${
              isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/60 border-white/10'
            }`}
          >
            <div className={`flex items-center justify-between font-bold uppercase font-chakra ${isLightTheme ? 'text-amber-800' : 'text-[#ffd54f]'}`}>
              <span>{t('4. Rilancio da Orbiter', '4. Repeat Mission')}</span>
              <span className={`font-mono text-[10px] ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>00:45</span>
            </div>
            <p className={`leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-slate-300'}`}>
              {t(
                'La Liset decolla, la missione è CONCLUSA CON VITTORIA e riscuoti permanentemente il drop (Blood Rush 11.28%, ecc.). Clicchi su "Riprova Missione" e riparti.',
                'Your Landing Craft extracts with MISSION COMPLETE and you permanently keep your reward (Blood Rush 11.28%, etc.). Hit Repeat Mission and repeat.'
              )}
            </p>
          </div>
        </div>

        {/* Mathematical Comparison Box */}
        <div
          className={`mt-4 pt-3 border-t grid grid-cols-1 sm:grid-cols-2 print-grid-2 gap-3 text-xs font-mono ${
            isLightTheme ? 'border-slate-200' : 'border-white/10'
          }`}
        >
          <div
            className={`p-2.5 rounded border flex justify-between items-center gap-2 ${
              isLightTheme ? 'bg-emerald-50 border-emerald-300' : 'bg-emerald-950/40 border-emerald-500/30'
            }`}
          >
            <span className={isLightTheme ? 'text-slate-800 font-medium' : 'text-slate-300'}>
              {t('Resa Farm Solo Caveau A (45s per run):', 'Vault-A-Only Farm Yield (45s/run):')}
            </span>
            <strong className={`text-sm ${isLightTheme ? 'text-emerald-800' : 'text-[#00ff88]'}`}>
              {t('~220 Platino / Ora (75-80 run)', '~220 Platinum / Hour (75-80 runs)')}
            </strong>
          </div>
          <div
            className={`p-2.5 rounded border flex justify-between items-center gap-2 ${
              isLightTheme ? 'bg-rose-50 border-rose-300' : 'bg-rose-950/30 border-rose-500/30'
            }`}
          >
            <span className={isLightTheme ? 'text-slate-700 font-medium' : 'text-slate-400'}>
              {t('Resa Completa A+B+C (3-4 min per run):', 'Full A+B+C Clear Yield (3-4 min/run):')}
            </span>
            <strong className={`text-sm ${isLightTheme ? 'text-rose-800' : 'text-rose-300'}`}>
              {t('~85 Platino / Ora (16 run)', '~85 Platinum / Hour (16 runs)')}
            </strong>
          </div>
        </div>
      </div>

      {/* ============================================================= */}
      {/* CERTIFICAZIONE PREZZI MEDIANI WARFRAME.MARKET (NOVEMBRE 2026)  */}
      {/* General market methodology note — excluded from build PDF      */}
      {/* ============================================================= */}
      <div
        className={`rounded-xl border p-5 shadow-2xl relative overflow-hidden no-print ${
          isLightTheme
            ? 'border-amber-300 bg-white text-slate-800 shadow-slate-200'
            : 'border-[#c5a059]/40 bg-gradient-to-br from-[#1a140b] via-[#100d07] to-[#080603]'
        }`}
      >
        <div className="flex items-start space-x-3 mb-4">
          <div
            className={`p-2 rounded-lg border shrink-0 ${
              isLightTheme
                ? 'bg-amber-100 border-amber-300 text-amber-800'
                : 'bg-[#c5a059]/20 border-[#c5a059]/40 text-[#e6c175]'
            }`}
          >
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h3
              className={`font-chakra text-lg font-bold uppercase tracking-wider ${
                isLightTheme ? 'text-slate-900' : 'text-white'
              }`}
            >
              {tr('spy.marketCertTitle')}
            </h3>
            <p className={`text-xs mt-0.5 font-sans ${isLightTheme ? 'text-slate-700' : 'text-slate-400'}`}>
              {t(
                'I prezzi indicati in questa guida rappresentano la mediana mobile calcolata a 30 giorni su Warframe.market (aggiornata a Novembre 2026) per acquirenti e venditori verificati con stato Online In-Game.',
                'All prices reflect the 30-day rolling median on Warframe.market (November 2026) filtered for verified Online In-Game traders.'
              )}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-sans">
          <div
            className={`p-3 rounded-lg border space-y-1 ${
              isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/60 border-white/10'
            }`}
          >
            <span className={`text-[11px] font-bold uppercase tracking-wider font-chakra block ${isLightTheme ? 'text-amber-800' : 'text-amber-300'}`}>
              {t('1. Perché la Mediana e non la Media?', '1. Why Median Instead of Mean?')}
            </span>
            <p className={`text-[11px] leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-slate-300'}`}>
              {t(
                'La media aritmetica viene falsata da inserzioni speculative a prezzi assurdi (es. 200p per una mod che ne vale 20). La mediana isola il punto reale di scambio effettivo dove si chiude il 90% delle transazioni entro 10 minuti.',
                'Averages get skewed by meme or speculative listings (e.g., 200p for a 20p mod). Medians pinpoint the true clearing price where 90% of trades close within 10 minutes.'
              )}
            </p>
          </div>

          <div
            className={`p-3 rounded-lg border space-y-1 ${
              isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/60 border-white/10'
            }`}
          >
            <span className={`text-[11px] font-bold uppercase tracking-wider font-chakra block ${isLightTheme ? 'text-sky-800' : 'text-cyan-300'}`}>
              {t('2. Metriche di Liquidità Immediata', '2. Instant Liquidity Metrics')}
            </span>
            <p className={`text-[11px] leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-slate-300'}`}>
              {t(
                "Mod come Blood Rush, Rime Rounds e Frostbite vantano oltre 100-180 scambi registrati ogni 24 ore. Piazzando l'annuncio al valore mediano o -1p, la vendita avviene istantaneamente.",
                'Mods like Blood Rush, Rime Rounds, and Frostbite clear 100-180+ daily trades. Listing at median or -1p guarantees near-instant sales.'
              )}
            </p>
          </div>

          <div
            className={`p-3 rounded-lg border space-y-1 ${
              isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/60 border-white/10'
            }`}
          >
            <span className={`text-[11px] font-bold uppercase tracking-wider font-chakra block ${isLightTheme ? 'text-purple-800' : 'text-purple-300'}`}>
              {t('3. Reliquie e Valore Aggiunto', '3. Relics & Bonus Yield')}
            </span>
            <p className={`text-[11px] leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-slate-300'}`}>
              {t(
                'Oltre ai mod rari, ogni run eroga Reliquie Neo e Axi attive con una frequenza del 37-50%. Vendute in pacchetti "Trash Prime" o aperte in Fessure Void, generano ulteriori 25-40 platini extra all\'ora.',
                'Beyond rare mods, active Neo and Axi Relics drop at 37-50% per run—adding another 25-40 Platinum/hour from Prime sets or Void Fissures.'
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Node Selection Buttons (UI selector - hidden in print) */}
      <div className="flex flex-wrap gap-2 pb-1 no-print">
        {nodes.map((node) => {
          const isSelected = node.id === selectedNodeId;
          return (
            <button
              key={node.id}
              onClick={() => setSelectedNodeId(node.id)}
              className={`px-3.5 py-2 rounded-lg font-chakra font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 border cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-r from-[#c5a059] to-[#99732e] text-black border-[#ffd54f] shadow-[0_0_15px_rgba(197,160,89,0.4)]'
                  : isLightTheme
                  ? 'bg-white text-slate-700 border-slate-300 hover:border-[#b48324] hover:text-slate-900 shadow-sm'
                  : 'bg-[#0a0f18] text-slate-400 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              <span>
                {node.nodeName} ({node.planet})
              </span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                  isSelected
                    ? 'bg-black/80 text-[#ffd54f]'
                    : isLightTheme
                    ? 'bg-slate-200 text-slate-800'
                    : 'bg-white/10 text-slate-400'
                }`}
              >
                {node.tier}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Node View with Full Drop Tables */}
      <div
        className={`border rounded-xl p-4 md:p-6 shadow-2xl relative overflow-hidden ${
          isLightTheme
            ? 'bg-white border-slate-300 text-slate-900 shadow-slate-200'
            : 'bg-[#070b12] border-[#1e293b]'
        }`}
      >
        <div
          className={`flex flex-col lg:flex-row lg:items-center justify-between pb-4 border-b gap-3 ${
            isLightTheme ? 'border-slate-200' : 'border-white/10'
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className={`font-chakra text-xl md:text-2xl font-bold uppercase tracking-wider ${
                  isLightTheme ? 'text-slate-900' : 'text-white'
                }`}
              >
                {selectedNode.nodeName} • {selectedNode.planet}
              </h3>
              <span
                className={`px-2 py-0.5 rounded text-xs font-bold border ${
                  isLightTheme
                    ? 'bg-sky-100 text-sky-900 border-sky-300'
                    : 'bg-[#00e5ff]/20 text-[#00e5ff] border-[#00e5ff]/30'
                }`}
              >
                {tr('spy.factionLabel')} {selectedNode.faction}
              </span>
              <span
                className={`px-2 py-0.5 rounded text-xs font-bold border ${
                  isLightTheme
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                }`}
              >
                {tr('spy.levelLabel')} {selectedNode.levelRange}
              </span>
            </div>
            <p className={`text-xs mt-1 font-mono ${isLightTheme ? 'text-slate-700' : 'text-slate-400'}`}>
              {tr('spy.avgTime')}{' '}
              <strong className={isLightTheme ? 'text-slate-900' : 'text-white'}>{selectedNode.avgClearTimeSec} sec</strong> •{' '}
              {tr('spy.estYield')}{' '}
              <strong className={isLightTheme ? 'text-emerald-800' : 'text-[#00ff88]'}>
                ~{selectedNode.platPerHour} {tr('spy.platPerHour')}
              </strong>
            </p>
          </div>

          <div
            className={`p-3 border rounded-lg max-w-lg ${
              isLightTheme
                ? 'bg-amber-50/70 border-amber-300'
                : 'bg-black/60 border-[#c5a059]/30'
            }`}
          >
            <span
              className={`text-[10px] uppercase font-bold block mb-0.5 flex items-center font-chakra ${
                isLightTheme ? 'text-amber-900' : 'text-[#c5a059]'
              }`}
            >
              <Flame className={`w-3.5 h-3.5 mr-1 ${isLightTheme ? 'text-amber-700' : 'text-amber-400'}`} /> {tr('spy.nodeAnalysis')}
            </span>
            <p className={`text-xs leading-relaxed font-sans ${isLightTheme ? 'text-slate-800' : 'text-slate-300'}`}>
              {selectedNode.whyThisRotation}
            </p>
          </div>
        </div>

        {/* Drop Pools per Rotation */}
        <div className="mt-5 space-y-5">
          {selectedNode.rotations.map((pool) => {
            const rotColor = isLightTheme
              ? pool.rotation === 'A'
                ? 'border-sky-300 text-sky-900 bg-sky-100'
                : pool.rotation === 'B'
                ? 'border-amber-300 text-amber-900 bg-amber-100'
                : 'border-purple-300 text-purple-900 bg-purple-100'
              : pool.rotation === 'A'
              ? 'border-cyan-500/40 text-cyan-300 bg-cyan-950/40'
              : pool.rotation === 'B'
              ? 'border-amber-500/40 text-amber-300 bg-amber-950/40'
              : 'border-purple-500/40 text-purple-300 bg-purple-950/40';

            return (
              <div
                key={pool.rotation}
                className={`border rounded-lg p-3.5 sm:p-4 ${
                  isLightTheme ? 'border-slate-200 bg-slate-50/70' : 'border-white/10 bg-[#0a0f18]'
                }`}
              >
                <div
                  className={`flex flex-col sm:flex-row sm:items-center justify-between pb-2.5 mb-3 border-b gap-2 ${
                    isLightTheme ? 'border-slate-200' : 'border-white/10'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs font-chakra font-bold px-2 py-0.5 rounded border ${rotColor}`}>
                      {tr('spy.rotation')} {pool.rotation}
                    </span>
                    <span className={`text-xs ${isLightTheme ? 'text-slate-700' : 'text-slate-300'}`}>
                      {tr('spy.unlockCond')}{' '}
                      <strong className={isLightTheme ? 'text-slate-900' : 'text-white'}>
                        {pool.triggerCondition}
                      </strong>
                    </span>
                  </div>
                  <span className={`text-[11px] font-mono ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>
                    {pool.strategyNote}
                  </span>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr
                        className={`border-b uppercase tracking-wider text-[10px] font-chakra ${
                          isLightTheme ? 'border-slate-300 text-slate-700' : 'border-white/10 text-slate-400'
                        }`}
                      >
                        <th className="pb-2">{tr('spy.colReward')}</th>
                        <th className="pb-2">{tr('spy.colRarity')}</th>
                        <th className="pb-2">{tr('spy.colChance')}</th>
                        <th className="pb-2">{tr('spy.colMedian')}</th>
                        <th className="pb-2">{tr('spy.colRange')}</th>
                        <th className="pb-2">{tr('spy.colLiquidity')}</th>
                        <th className="pb-2">{t(`Run al ${Math.round(calcConfidence * 100)}% Confidenza`, `Runs @ ${Math.round(calcConfidence * 100)}% Confidence`)}</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y font-sans ${isLightTheme ? 'divide-slate-200' : 'divide-white/5'}`}>
                      {pool.keyRewards.map((reward, rIdx) => {
                        const runsNeeded = calculateRunsForDropConfidence(reward.chance, calcConfidence);
                        const isHigh = reward.medianPlat >= 20;

                        return (
                          <tr
                            key={rIdx}
                            className={`transition-colors ${
                              isLightTheme ? 'hover:bg-slate-100/80' : 'hover:bg-white/[0.03]'
                            }`}
                          >
                            <td className="py-2.5 font-bold">
                              <button
                                type="button"
                                onClick={() =>
                                  openItemInspector({
                                    kind: 'drop',
                                    itemName: reward.item,
                                    rarity: reward.rarity,
                                    chance: reward.chance,
                                    medianPlat: reward.medianPlat,
                                    platRange: reward.platRange,
                                    nodeContext: `${selectedNode.nodeName} (${selectedNode.planet}) - Rot. ${pool.rotation}`,
                                    notes: pool.strategyNote,
                                  })
                                }
                                title={tr('grid.clickForDetails')}
                                className={`group inline-flex items-center text-left cursor-pointer transition-colors ${
                                  isLightTheme
                                    ? 'text-slate-900 hover:text-sky-800'
                                    : 'text-white hover:text-[#00e5ff]'
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full mr-2 shrink-0 ${
                                    isLightTheme ? 'bg-sky-700' : 'bg-cyan-400'
                                  }`}
                                />
                                <span className="underline decoration-dotted underline-offset-4 decoration-current/40 group-hover:decoration-current">
                                  {reward.item}
                                </span>
                                <Info
                                  className={`no-print w-3.5 h-3.5 ml-1.5 opacity-60 group-hover:opacity-100 shrink-0 ${
                                    isLightTheme ? 'text-sky-700' : 'text-[#00e5ff]'
                                  }`}
                                />
                                {isHigh && (
                                  <span
                                    className={`ml-2 text-[9px] px-1 py-0.2 rounded border font-mono ${
                                      isLightTheme
                                        ? 'bg-amber-100 text-amber-900 border-amber-400 font-bold'
                                        : 'bg-amber-400/20 text-amber-300 border-amber-400/40'
                                    }`}
                                  >
                                    HOT
                                  </span>
                                )}
                              </button>
                            </td>
                            <td className="py-2.5">
                              <span
                                className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-semibold ${
                                  isLightTheme
                                    ? reward.rarity === 'Rare'
                                      ? 'bg-amber-100 text-amber-900'
                                      : reward.rarity === 'Uncommon'
                                      ? 'bg-slate-200 text-slate-800'
                                      : 'bg-stone-200 text-stone-700'
                                    : reward.rarity === 'Rare'
                                    ? 'bg-amber-500/20 text-amber-300'
                                    : reward.rarity === 'Uncommon'
                                    ? 'bg-slate-700 text-slate-200'
                                    : 'bg-stone-800 text-stone-400'
                                }`}
                              >
                                {reward.rarity}
                              </span>
                            </td>
                            <td className={`py-2.5 font-mono font-bold ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
                              {reward.chance.toFixed(2)}%
                            </td>
                            <td className="py-2.5 font-mono">
                              {reward.medianPlat > 0 ? (
                                <span className={`font-bold ${isLightTheme ? 'text-emerald-800' : 'text-[#00ff88]'}`}>
                                  {reward.medianPlat} {tr('spy.platinumWord')}
                                </span>
                              ) : (
                                <span className={isLightTheme ? 'text-slate-600' : 'text-slate-500'}>{t('N/D (Endo)', 'N/A (Endo)')}</span>
                              )}
                            </td>
                            <td className={`py-2.5 font-mono ${isLightTheme ? 'text-slate-800' : 'text-slate-300'}`}>
                              {reward.platRange}
                            </td>
                            <td className={`py-2.5 text-[11px] ${isLightTheme ? 'text-slate-700' : 'text-slate-400'}`}>
                              {reward.dailyVolume}
                            </td>
                            <td className={`py-2.5 font-mono font-bold ${isLightTheme ? 'text-sky-800' : 'text-cyan-300'}`}>
                              {reward.chance > 0 ? `~${runsNeeded} ${tr('spy.runsWord')}` : '-'}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>

        {/* Confidence Simulator Controller (interactive control - excluded from print) */}
        <div
          className={`mt-5 p-3.5 rounded-lg border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs no-print ${
            isLightTheme ? 'bg-slate-50 border-slate-300' : 'bg-black/60 border-white/10'
          }`}
        >
          <div className="flex items-center space-x-2">
            <Calculator className={`w-4 h-4 ${isLightTheme ? 'text-sky-800' : 'text-cyan-400'}`} />
            <span className={`font-bold font-chakra uppercase ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
              {tr('spy.confidenceCalc')}
            </span>
            <span className={isLightTheme ? 'text-slate-700' : 'text-slate-400'}>
              {tr('spy.confidencePrompt')}
            </span>
          </div>

          <div className="flex items-center space-x-1.5">
            {[0.5, 0.75, 0.9, 0.99].map((val) => (
              <button
                key={val}
                onClick={() => setCalcConfidence(val)}
                className={`px-3 py-1 rounded font-mono text-xs cursor-pointer border ${
                  calcConfidence === val
                    ? isLightTheme
                      ? 'bg-sky-800 text-white font-bold border-sky-950 shadow-sm'
                      : 'bg-[#00e5ff] text-black font-bold border-[#00e5ff] shadow-[0_0_8px_rgba(0,229,255,0.4)]'
                    : isLightTheme
                    ? 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                    : 'bg-slate-800 text-slate-300 border-white/10 hover:text-white'
                }`}
              >
                {Math.round(val * 100)}%
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
