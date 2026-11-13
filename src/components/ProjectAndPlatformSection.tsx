import React, { useState } from 'react';
import {
  Shield,
  Layers,
  Sparkles,
  GitBranch,
  History,
  Info,
  CheckCircle2,
} from 'lucide-react';

export const ProjectAndPlatformSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'progetto' | 'changelog' | 'scalabilita' | 'privacy'>('progetto');

  return (
    <section id="progetto-visione" className="space-y-8 pt-6 border-t-2 border-[#1e293b] break-inside-avoid">
      {/* Navigation Tabs for Platform Sections */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-chakra font-bold text-[#e6c175] uppercase tracking-widest mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#00e5ff]" />
            <span>Trasparenza, Visione & Architettura della Piattaforma</span>
          </div>
          <h2 className="font-chakra text-2xl md:text-3xl font-bold uppercase text-white tracking-wider">
            Il Progetto, Changelog & Scalabilità
          </h2>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center bg-[#0d131f] border border-white/10 rounded-xl p-1 gap-1">
          <button
            onClick={() => setActiveTab('progetto')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-chakra font-bold tracking-wider uppercase transition-all ${
              activeTab === 'progetto'
                ? 'bg-gradient-to-r from-[#c5a059] to-[#99732e] text-black shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            L'Idea & Visione
          </button>
          <button
            onClick={() => setActiveTab('changelog')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-chakra font-bold tracking-wider uppercase transition-all ${
              activeTab === 'changelog'
                ? 'bg-gradient-to-r from-[#c5a059] to-[#99732e] text-black shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Changelog Sviluppo
          </button>
          <button
            onClick={() => setActiveTab('scalabilita')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-chakra font-bold tracking-wider uppercase transition-all ${
              activeTab === 'scalabilita'
                ? 'bg-gradient-to-r from-[#c5a059] to-[#99732e] text-black shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Scalabilità & Piattaforma 2.0
          </button>
          <button
            onClick={() => setActiveTab('privacy')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-chakra font-bold tracking-wider uppercase transition-all ${
              activeTab === 'privacy'
                ? 'bg-gradient-to-r from-[#c5a059] to-[#99732e] text-black shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Privacy & Disclaimer
          </button>
        </div>
      </div>

      {/* ============================================================= */}
      {/* TAB 1: IL PROGETTO, L'IDEA & A COSA SERVE                     */}
      {/* ============================================================= */}
      {activeTab === 'progetto' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-xl bg-gradient-to-br from-[#0e1624] to-[#070b12] border border-cyan-500/30 shadow-xl space-y-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-[#00e5ff]">
                <Info className="w-5 h-5" />
              </div>
              <h3 className="font-chakra text-lg font-bold text-white uppercase tracking-wider">
                1. Perché Nasce Questo Sito
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                La maggior parte delle guide di Warframe online pecca di <strong>"Endgame Inflation"</strong>: consigliano
                costose build da 5-6 Forma, mod Primed maxate al Rango 10 da centinaia di platini e set assurdi per fare ciò
                che in realtà richiede un investimento minimo. Questo sito nasce per ristabilire la verità operativa: mostrare
                come con <strong>1 solo Forma</strong> e le mod corrette si ottengano performance da record.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-gradient-to-br from-[#1a140b] to-[#080603] border border-amber-500/30 shadow-xl space-y-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-[#ffd54f]">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-chakra text-lg font-bold text-white uppercase tracking-wider">
                2. Protocollo Dati Verificati
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Zero supposizioni o statistiche inventate. Ogni drop rate rispetta le tabelle ufficiali Digital Extremes,
                ogni valore in Platini riflette la <strong>mediana mobile a 30 giorni calcolata su Warframe.market (Novembre 2026)</strong>,
                e ogni equipaggiamento (Titania, Twin Basolk, MOA Oloro, Parazon) riflette fotogramma per fotogramma la guida
                speedrun di IllusionBoi.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-gradient-to-br from-[#131f17] to-[#060d09] border border-emerald-500/30 shadow-xl space-y-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-[#00ff88]">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-chakra text-lg font-bold text-white uppercase tracking-wider">
                3. Design Ufficiale Tenno Arsenal
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Non ci limitiamo a fornire tabelle di testo: abbiamo ricostruito le <strong>Mod Card autentiche di Warframe</strong>,
                con artwork ad alta risoluzione a schermo pieno, angoli tagliati a 45° anti-sbordamento, cornici metalliche SVG,
                targhette di compatibilità e binari luminescenti con i pips di rango, ottimizzati sia per visualizzazione da desktop
                e smartphone sia per la stampa pulita in PDF.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* TAB 2: CHANGELOG TRASPARENTE DI SVILUPPO                      */}
      {/* ============================================================= */}
      {activeTab === 'changelog' && (
        <div id="changelog-sviluppo" className="p-5 rounded-xl bg-[#070b12] border border-[#1e293b] space-y-5">
          <div className="flex items-center space-x-2 text-white font-chakra font-bold text-lg uppercase tracking-wider">
            <History className="w-5 h-5 text-[#00e5ff]" />
            <span>Registro delle Versioni & Iterazioni di Sviluppo</span>
          </div>

          <div className="space-y-4 border-l-2 border-white/10 pl-4 ml-2 text-xs">
            {/* v1.4.2 */}
            <div className="relative space-y-1">
              <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#00ff88] shadow-[0_0_8px_#00ff88]" />
              <div className="flex items-center space-x-2">
                <span className="font-chakra font-bold text-sm text-[#00ff88]">v1.4.2</span>
                <span className="text-slate-400 font-mono text-[11px]">• Versione Corrente (Novembre 2026)</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Risoluzione del difetto visivo su dispositivi mobile: implementato <code className="bg-black/60 px-1 py-0.5 rounded text-cyan-300">clipPath</code> poligonale
                a 45° che isola l'artwork all'interno dei bordi metallici chamfered senza alcuno sbordamento angolare.
                Semplificazione della barra di navigazione con Menu Hamburger a cassetto rapido. Integrazione sezioni Progetto,
                Changelog, Privacy Policy e piattaforma di Import/Export JSON.
              </p>
            </div>

            {/* v1.4.0 */}
            <div className="relative space-y-1">
              <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-cyan-400" />
              <div className="flex items-center space-x-2">
                <span className="font-chakra font-bold text-sm text-white">v1.4.0</span>
                <span className="text-slate-400 font-mono text-[11px]">• Riprogettazione Totale Mod Card</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Superamento dei precedenti layout a riquadro: le carte ora presentano artwork a tutto sfondo che sfuma verso la base,
                cornice SVG Tenno con rilievi dorati e argentati, distintivo di drenaggio poligonale in alto a destra e dimensioni
                uniformi in griglie responsive a 4 colonne per tutti gli elementi (Titania, Twin Basolk, MOA e Parazon).
              </p>
            </div>

            {/* v1.3.0 */}
            <div className="relative space-y-1">
              <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-amber-400" />
              <div className="flex items-center space-x-2">
                <span className="font-chakra font-bold text-sm text-white">v1.3.0</span>
                <span className="text-slate-400 font-mono text-[11px]">• Mod Archon & Economia a Zero Platini</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Aggiunta delle varianti economiche per Titania: documentato l'uso di <em>Archon Flow</em> e <em>Archon Continuity</em>
                (acquistabili a soli 20-25p maxate da Chipper/Kahl invece dei 150p di un Primed) e varianti base a 0 platini per i nuovi giocatori.
              </p>
            </div>

            {/* v1.2.0 */}
            <div className="relative space-y-1">
              <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-slate-500" />
              <div className="flex items-center space-x-2">
                <span className="font-chakra font-bold text-sm text-white">v1.2.0</span>
                <span className="text-slate-400 font-mono text-[11px]">• Fedeltà Assoluta al Video IllusionBoi</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Rettifica delle configurazioni: Titania impostata rigidamente a 1 Forma (Capacità 2/74 con Preparation in Exilus),
                Twin Basolk a 0 Forma (4 sole mod essenziali, Capacità 7/40), MOA Oloro a 0 Forma (Capacità 6/30) e Parazon con 3 mod.
              </p>
            </div>

            {/* v1.0.0 */}
            <div className="relative space-y-1">
              <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-slate-600" />
              <div className="flex items-center space-x-2">
                <span className="font-chakra font-bold text-sm text-white">v1.0.0</span>
                <span className="text-slate-400 font-mono text-[11px]">• Rilascio Iniziale</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Primo rilascio del protocollo dati, simulatore probabilistico di run e tabelle di drop per Pavlov (Lua), Pago (Kuva Fortress),
                Kelpie (Sedna), Oceanum (Pluto) e Dione (Saturno).
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* TAB 3: SCALABILITÀ DELLA PIATTAFORMA & ARCHITETTURA 2.0       */}
      {/* ============================================================= */}
      {activeTab === 'scalabilita' && (
        <div id="scalabilita-import" className="p-5 rounded-xl bg-[#070b12] border border-[#1e293b] space-y-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-white/10 gap-3">
            <div>
              <div className="flex items-center space-x-2 text-xs font-chakra font-bold text-[#ffd54f] uppercase tracking-wider">
                <GitBranch className="w-4 h-4 text-[#00e5ff]" />
                <span>Roadmap di Evoluzione & Scalabilità della Piattaforma</span>
              </div>
              <h3 className="font-chakra text-xl md:text-2xl font-bold text-white uppercase tracking-wider mt-1">
                Verso la Piattaforma 2.0: Hub Comunitario & AI Build Creator
              </h3>
            </div>
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-cyan-950/40 border border-cyan-500/40 text-xs font-chakra text-cyan-300">
              <Sparkles className="w-3.5 h-3.5 text-[#00e5ff]" />
              <span>Visione Strategica & Obiettivo Finale</span>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* IL MANIFESTO: VERSO COSA PUNTA TUTTO QUESTO (IL TRAGUARDO FINALE)        */}
          {/* ========================================================================= */}
          <div className="p-5 md:p-6 rounded-2xl bg-gradient-to-r from-[#111927] via-[#1a140d] to-[#0d1c15] border-2 border-[#e6c175]/60 shadow-[0_0_30px_rgba(230,193,117,0.15)] space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-[#e6c175]/20 pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#e6c175]/20 border border-[#e6c175]/40 flex items-center justify-center text-[#ffd54f]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h4 className="font-chakra text-lg md:text-xl font-bold uppercase text-white tracking-wider">
                  VERSO COSA PUNTA TUTTO QUESTO? IL TRAGUARDO FINALE
                </h4>
              </div>
              <span className="font-mono text-xs text-[#00ff88] bg-black/60 px-3 py-1 rounded-full border border-[#00ff88]/30">
                OBIETTIVO: NUOVO STANDARD MONDIALE PER WARFRAME
              </span>
            </div>

            <p className="text-sm text-slate-200 leading-relaxed font-sans">
              Tutto il lavoro di ingegnerizzazione, la fedeltà visiva 1:1 e l'integrazione del motore AI puntano a un unico, chiaro traguardo:
              <strong> superare ed eliminare le piattaforme attuali (come Overframe, screenshot sgranati o fogli di calcolo disordinati)</strong>,
              creando il <strong>primo Portale SaaS Comunitario di nuova generazione</strong> per il theorycrafting, le guide e l'economia di Warframe.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-black/60 border border-cyan-500/30 space-y-1.5">
                <div className="text-xs font-chakra font-bold text-[#00e5ff] uppercase flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#00e5ff]" />
                  <span>1. Il Nuovo Overframe</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-normal">
                  Sostituire le vecchie UI piatte con le <strong>vere Mod Card 3D animate di Warframe</strong>, calcolo esatto di drain, polarità e asset ufficiali da CDN.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-black/60 border border-amber-500/30 space-y-1.5">
                <div className="text-xs font-chakra font-bold text-[#ffd54f] uppercase flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#ffd54f]" />
                  <span>2. Democratizzazione AI</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-normal">
                  Permettere a <strong>qualsiasi giocatore o creator</strong> di generare una guida completa di livello editoriale in 30 secondi semplicemente parlando all'AI.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-black/60 border border-emerald-500/30 space-y-1.5">
                <div className="text-xs font-chakra font-bold text-[#00ff88] uppercase flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#00ff88]" />
                  <span>3. Stop Endgame Inflation</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-normal">
                  Risolvere il problema delle guide ingannevoli: indicizzare le build per <strong>costo reale di Platini e Forma</strong> (es. 1 Forma vs 5 Forma) con metriche oggettive di ROI.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-black/60 border border-purple-500/30 space-y-1.5">
                <div className="text-xs font-chakra font-bold text-purple-300 uppercase flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span>4. Ecosistema Monetizzabile</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-normal">
                  Un prodotto scalabile con profili creator verificati, badge clan, pagine sponsorizzabili e partnership con content creator e community di gioco.
                </p>
              </div>
            </div>
          </div>

          {/* 3 Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* 1. Come Funzionerebbe */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-[#0a101d] to-[#04070c] border border-cyan-500/30 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-[#00e5ff]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="font-chakra text-base font-bold text-white uppercase tracking-wider">
                  1. Come Funzionerebbe (Flusso Utente + AI)
                </h4>
                <div className="text-xs text-slate-300 space-y-2 font-sans leading-relaxed">
                  <p>
                    <strong className="text-cyan-300">Descrizione Naturale o Screenshot:</strong> Il giocatore accede e descrive
                    la propria build in linguaggio naturale (es. <em>"Khora Steel Path farm con Pilfering Strangledome a 0 Forma"</em>)
                    o carica lo screenshot del suo Arsenal / link YouTube.
                  </p>
                  <p>
                    <strong className="text-cyan-300">Elaborazione AI con Rigido Schema:</strong> L'AI analizza la sinergia,
                    mappa le mod nei rispettivi alloggiamenti (Aura, Exilus, 8 slot) calcolando capacità residua, polarità e drop source.
                  </p>
                  <p>
                    <strong className="text-cyan-300">Generazione Pagina Ufficiale:</strong> Viene creata all'istante la pagina web
                    completa, con le Mod Card tridimensionali autentiche, note tattiche e prezzi di mercato in tempo reale.
                  </p>
                  <p>
                    <strong className="text-cyan-300">Editor e Pubblicazione:</strong> L'autore può rifinire visivamente gli slot con
                    catalogo mod a ricerca rapida e pubblicare la pagina con un link unico e PDF stampabile.
                  </p>
                </div>
              </div>
              <div className="pt-2 border-t border-white/5 text-[11px] font-mono text-[#00e5ff]">
                Zero codice richiesto all'utente: l'AI adatta tutto al nostro Design System.
              </div>
            </div>

            {/* 2. Cosa Servirebbe */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-[#17120a] to-[#080603] border border-amber-500/30 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-[#ffd54f]">
                  <Layers className="w-5 h-5" />
                </div>
                <h4 className="font-chakra text-base font-bold text-white uppercase tracking-wider">
                  2. Cosa Servirebbe (Stack Tecnico & Database)
                </h4>
                <div className="text-xs text-slate-300 space-y-2 font-sans leading-relaxed">
                  <p>
                    <strong className="text-amber-300">Database Dedicato:</strong> Un database relazionale (PostgreSQL / Cloud SQL)
                    o NoSQL (Firebase Firestore) per memorizzare account utente, schede build, voti, commenti e cronologia revisioni.
                  </p>
                  <p>
                    <strong className="text-amber-300">Autenticazione & Profili:</strong> Login sicuro con Discord, Google o account
                    Warframe per attribuire paternità, crediti dell'autore e badge di affidabilità.
                  </p>
                  <p>
                    <strong className="text-amber-300">Microservizio AI Server-Side:</strong> Endpoint protetto che usa Gemini con
                    output JSON strutturato vincolato, così che l'AI popoli solo i dati grezzi senza alterare la grafica.
                  </p>
                  <p>
                    <strong className="text-amber-300">Live Sync con Warframe.market:</strong> Worker asincrono che mantiene aggiornati
                    automaticamente i prezzi mediani in Platini ogni 24 ore.
                  </p>
                </div>
              </div>
              <div className="pt-2 border-t border-white/5 text-[11px] font-mono text-amber-400">
                Tempi stimati MVP completo: 4-6 settimane (1 sviluppatore full-stack).
              </div>
            </div>

            {/* 3. A Chi è Rivolto */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-[#0c1811] to-[#040906] border border-emerald-500/30 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-[#00ff88]">
                  <Shield className="w-5 h-5" />
                </div>
                <h4 className="font-chakra text-base font-bold text-white uppercase tracking-wider">
                  3. A Chi è Rivolto (Target & Valore)
                </h4>
                <div className="text-xs text-slate-300 space-y-2 font-sans leading-relaxed">
                  <p>
                    <strong className="text-emerald-300">Content Creator & Streamer:</strong> Possono sostituire documenti spogli o
                    fogli Excel con una landing page spettacolare con animazioni 3D da mostrare in diretta o linkare sotto i video.
                  </p>
                  <p>
                    <strong className="text-emerald-300">Clan & Community:</strong> Possono creare la propria enciclopedia interna di
                    strategie verificate (Tricap Eidolon, Level Cap, Steel Path) accessibile a tutti i membri.
                  </p>
                  <p>
                    <strong className="text-emerald-300">Giocatori Free-to-Play & Nuovi Utenti:</strong> Trovano alternative economiche
                    a basso investimento senza cadere nelle trappole delle build costose ed inefficienti.
                  </p>
                  <p>
                    <strong className="text-emerald-300">Sponsor & Investitori:</strong> Una piattaforma di riferimento per il theorycrafting
                    estetico e tecnico di Warframe, ad altissimo valore di permanenza utente.
                  </p>
                </div>
              </div>
              <div className="pt-2 border-t border-white/5 text-[11px] font-mono text-[#00ff88]">
                Alternativa moderna, rigorosa e visivamente fedele a Overframe.
              </div>
            </div>
          </div>

          {/* Timeline and Cost Estimate Table */}
          <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3">
            <h4 className="font-chakra text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <History className="w-4 h-4 text-[#ffd54f]" />
              <span>Cronoprogramma di Realizzazione & Risorse Necessarie</span>
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400 font-chakra uppercase text-[11px]">
                    <th className="pb-2 font-bold">Fase</th>
                    <th className="pb-2 font-bold">Modulo Tecnico</th>
                    <th className="pb-2 font-bold">Descrizione Operativa</th>
                    <th className="pb-2 font-bold text-right">Durata Stimata</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  <tr>
                    <td className="py-2 font-mono text-cyan-300 font-bold">Fase 1</td>
                    <td className="py-2 text-white font-semibold">Database & Auth Utente</td>
                    <td className="py-2 text-slate-400">Setup PostgreSQL/Firestore, autenticazione Discord/Google, ruoli creatore/utente, schema per build e mod.</td>
                    <td className="py-2 text-right font-mono text-amber-400">1 - 2 Settimane</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-mono text-cyan-300 font-bold">Fase 2</td>
                    <td className="py-2 text-white font-semibold">AI Build Engine (Gemini)</td>
                    <td className="py-2 text-slate-400">Microservizio di elaborazione testuale e da screenshot con JSON Schema rigido per generare nodi Arsenal.</td>
                    <td className="py-2 text-right font-mono text-amber-400">1 Settimana</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-mono text-cyan-300 font-bold">Fase 3</td>
                    <td className="py-2 text-white font-semibold">Visual Arsenal Builder</td>
                    <td className="py-2 text-slate-400">Editor interattivo drag-and-drop con ricerca mod da CDN ufficiale, controllo polarità, drain e calcolo capacità.</td>
                    <td className="py-2 text-right font-mono text-amber-400">1.5 - 2 Settimane</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-mono text-cyan-300 font-bold">Fase 4</td>
                    <td className="py-2 text-white font-semibold">Community Hub & Market API</td>
                    <td className="py-2 text-slate-400">Feed pubblico di build con filtri (Warframe, attività, popolarità), votazioni, URL univoci e sync Warframe.market.</td>
                    <td className="py-2 text-right font-mono text-amber-400">1 Settimana</td>
                  </tr>
                  <tr className="bg-white/5 font-semibold text-white">
                    <td className="py-2.5 font-chakra text-[#00ff88]" colSpan={3}>TOTALE STIMATO MVP DI PRODUZIONE</td>
                    <td className="py-2.5 text-right font-mono text-[#00ff88] text-sm">4 - 6 Settimane</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* TAB 4: PRIVACY POLICY & DISCLAIMER LEGALE                     */}
      {/* ============================================================= */}
      {activeTab === 'privacy' && (
        <div id="privacy-policy" className="p-5 rounded-xl bg-[#070b12] border border-[#1e293b] space-y-4">
          <div className="flex items-center space-x-2 text-white font-chakra font-bold text-lg uppercase tracking-wider">
            <Shield className="w-5 h-5 text-[#00ff88]" />
            <span>Informativa sulla Privacy & Disclaimer Legale</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans leading-relaxed text-slate-300">
            <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-2">
              <strong className="text-white font-chakra uppercase block text-sm">
                1. Riservatezza & Tracciamento Zero
              </strong>
              <p>
                Questo portale è concepito per la massima privacy. <strong>Non utilizziamo cookie di profilazione,
                telemetria intrusiva, pixel di terze parti o strumenti di monitoraggio comportamentale</strong>.
                Qualsiasi preferenza (es. stato del simulatore probabilistico o build importate) viene salvata
                esclusivamente sul dispositivo dell'utente tramite archiviazione locale (<code className="text-cyan-300">localStorage</code>).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-2">
              <strong className="text-white font-chakra uppercase block text-sm">
                2. Proprietà Intellettuale & Fair-Use
              </strong>
              <p>
                Warframe, i relativi loghi, illustrazioni grafiche, icone e nomi dei marchi appartengono a{' '}
                <strong className="text-slate-200">Digital Extremes Ltd.</strong>. I dati di mercato sono ricavati
                a scopo informativo dalla community di <strong className="text-slate-200">Warframe.market</strong>.
                Questo sito è uno strumento creato per uso personale, didattico e divulgativo non a scopo di lucro,
                in conformità ai principi di fair-use.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
