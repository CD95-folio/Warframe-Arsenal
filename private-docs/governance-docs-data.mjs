/**
 * Sorgente dati strutturata unica per la generazione coordinata
 * di tutti i 9 documenti privati (.md + .pdf stilizzati Brand Book)
 * in `private-docs/`.
 *
 * Ogni documento ha un ruolo univoco (zero sovrapposizioni).
 */

export const GOVERNANCE_DOCS = [
  // =========================================================================
  // 1. BLUEPRINT_STILE_E_UI
  // =========================================================================
  {
    id: 'BLUEPRINT_STILE_E_UI',
    kicker: 'Documento 01 • Specifica Tecnica Design System & Componenti',
    title: 'Blueprint Stile e UI (1:1 Design Spec)',
    badge: 'LEGGERE PRIMA DI TOCCARE UI/CSS',
    roleSummary:
      'Specifica tecnica 1:1 di stile, token cromatici, temi e contrasti WCAG, geometrie dei componenti Mod Card/Video/Modal e agganci isolati per caratterizzare i progetti derivati.',
    whenToUse:
      'Creato insieme al design iniziale; lettura obbligatoria per qualsiasi AI o sviluppatore prima di modificare UI, stili o CSS al fine di impedire regressioni visive.',
    hero: {
      theme: 'void',
      pills: [
        { label: 'SINGLE SOURCE: warframeDesignSystem.ts + index.css', tone: 'gold' },
        { label: 'WCAG >= 4.5:1 VERIFICATO', tone: 'cyan' },
      ],
      heading: 'Invarianti Grafici: Void Scuro + Orokin Chiaro',
      text: 'Ogni modifica visiva deve consumare esclusivamente i token centralizzati e rispettare le regole di allineamento 0px, gli smussi Tenno 45° e la resa identica a schermo e su PDF A4.',
    },
    sections: [
      {
        tag: '1. Registro Token Cromatici (WARFRAME_COLORS)',
        layout: 'table',
        columns: ['Token / Contesto', 'Void Scuro (Default)', 'Orokin Chiaro (light-theme)', 'Uso Vincolante'],
        rows: [
          ['Sfondo Principale', '#080c12 (Deep Void)', '#f1f3f7 (Orokin Marble)', 'Background root App.tsx + @media print body'],
          ['Superficie Card', '#070b12 / #0a0f18', '#ffffff / #f8fafc', 'Pannelli schede, modal ItemInspector, drawer'],
          ['Accento Oro Orokin', '#ffd54f / #c5a059', '#8d6928 / #b48324', 'Titoli sezione, bordi Rare, bottoni CTA primari'],
          ['Accento Ciano Tenno', '#00e5ff / #38bdf8', '#0369a1 (Sky Deep)', 'MAI usare #00e5ff su sfondo chiaro (illeggibile)'],
          ['Accento Verde Emerald', '#00ff88 / #34d399', '#047857 (Emerald 800)', 'Efficienza, resa Platino/ora, stato attivo'],
          ['Helminth Chrysalis', '#d946ef / #e879f9 / #581c87', 'Badge dedicato Fucsia', 'Obbligatorio su ogni abilità infusa Helminth'],
        ],
      },
      {
        tag: '2. Palette Rarità Mod Card & Polarità',
        layout: 'grid-2',
        cards: [
          {
            style: 'orokin',
            badge: 'MOD_RARITY_THEMES',
            title: '7 Cornici Metalliche Ufficiali',
            bullets: [
              'Common (Bronzo): #8d694b / #5a4231 — testo #e5cfb8',
              'Uncommon (Argento): #94a3b8 / #64748b — testo #f1f5f9',
              'Rare (Oro Orokin): #c5a059 / #8d6928 — titolo #ffd54f',
              'Primed (Orokin Primed): #00e5ff + bordo interno #c5a059',
              'Archon (Kahl Narmer): #f97316 / #c2410c — titolo #ffedd5',
              'Augment (Sindacato): #a855f7 / #6b21a8 — titolo #f3e8ff',
              'Helminth (Infusa): #f0abfc / #d946ef — titolo #fdf4ff',
            ],
          },
          {
            style: 'void',
            badge: 'POLARITIES & TIPOGRAFIA',
            title: 'Glifi Polarità & Scala Font',
            bullets: [
              'V Madurai (Danno) • — Naramon (Utility/Eff.) • D Vazarin (Difesa)',
              '= Zenurik (Energia) • Y Penjaga (Compagno) • r Unairu • ❖ Universale',
              'Titoli & Header: Chakra Petch (700/800, uppercase, tracking-wider)',
              'HUD & Compatibilità: Rajdhani (600/700) • Corpo: Inter (11–14px)',
              'Metriche, Drain, % Drop & Snippet: JetBrains Mono (tabular numbers)',
            ],
          },
        ],
      },
      {
        tag: '3. Geometrie Componenti & Classi Critiche',
        layout: 'code-and-rules',
        codeLabel: 'src/index.css + WarframeModCard.tsx + VideoReferenceCard.tsx',
        code: `.tenno-corner     { clip-path: polygon(0 8px, 8px 0, calc(100% - 8px) 0, ...); }
.tenno-corner-lg  { clip-path: polygon(0 16px, 16px 0, calc(100% - 16px) 0, ...); }
.mod-card-shape   { clip-path: polygon(0 12px, 12px 0, calc(100% - 12px) 0, ...); }
/* Allineamento slot superiori (Aura/Exilus/Parazon): scarto 0px garantito */
<div className="min-h-[20px] flex items-center justify-between gap-1 whitespace-nowrap" />
/* Carosello Stampa A4 Strict */
.print-carousel-sheet { height: 281mm; max-height: 281mm; overflow: hidden; break-after: page; }`,
        rulesTitle: 'Regole Geometriche Non Negoziabili',
        bullets: [
          'Z-Index Mod Card (4 livelli): Z-0 artwork full-bleed in clip-path ottagonale 45°, Z-10 top/bottom badge & testo, Z-20 cornice SVG bevel viewBox="0 0 220 340" + Rank Pips #00e5ff.',
          'Allineamento Slot Superiori: tutte le griglie con mod card sopra/affiancate usano `items-end` + intestazione `min-h-[20px] whitespace-nowrap` per evitare slittamenti verticali.',
          'VideoReferenceCard: variante `hero` (w-full lg:w-[445px]) e `banner` con YouTubeLogoIcon SVG dedicata (#FF0000), miniatura 16:9 e CTA ad alto contrasto.',
          'Modali & Drawer: `ItemInspectorModal` e drawer mobile Navbar renderizzati esclusivamente via `createPortal(..., document.body)` con altezza `100dvh` e chiusura con `Esc`.',
          'Regola Stampa A4: `.no-print` nasconde navigazione e widget web; `.print-only` mostra `TitaniaPrintCarousel` (4 fogli) o `BuildPrintDossier` (2 fogli) mantenendo il tema attivo.',
        ],
      },
      {
        tag: '4. Agganci Isolati per Personalizzare Altri Progetti (Template Hooks)',
        layout: 'table',
        columns: ['Livello Hook', 'Dove Agire', 'Cosa Cambiare per Nuovo Progetto', 'Cosa Resta Intoccato'],
        rows: [
          ['Palette & Accenti', 'src/styles/warframeDesignSystem.ts', 'Solo chiavi colore in WARFRAME_COLORS e MOD_RARITY_THEMES', 'Classi layout griglie e @media print CSS'],
          ['Font & Smussi', 'index.html + src/index.css', 'Google Fonts link e angoli polygon(...) Tenno/Custom', 'Regole .print-carousel-sheet (281mm) e .no-print'],
          ['Dati Autore & Brand', 'src/data/about.ts + metadata.json', 'AUTHOR_PORTFOLIO_URL, PRIVACY_CONTACT, titolo e favicon', 'Struttura card ProjectSectionPage & PrivacyPolicyPage'],
          ['Schemi & Testi UI', 'src/i18n/translations.ts + buildCatalog.ts', 'Voci dizionario IT/EN e array schede/progetti', 'Navbar drawer portal, mod card SVG, modale Inspector'],
        ],
      },
    ],
  },

  // =========================================================================
  // 2. GUIDA_BRAND_E_ASSET
  // =========================================================================
  {
    id: 'GUIDA_BRAND_E_ASSET',
    kicker: 'Documento 02 • Identità, Media, Metadati Social & Fonti Esterne',
    title: 'Guida Brand e Asset (Comunicazione & Media)',
    badge: 'IDENTITÀ • MEDIA • METADATI',
    roleSummary:
      'Definisce identità del progetto, tono di voce editoriale, uso corretto di loghi/immagini/video, metadati social/HTML e regole operative su risorse e servizi esterni.',
    whenToUse:
      'Riferimento fisso per testi UI, grafiche, icone e coerenza comunicativa; si aggiorna solo al variare di brand, asset multimediali o collegamenti esterni.',
    hero: {
      theme: 'orokin-gold',
      pills: [
        { label: 'TONO: TECNICO, DIRETTO, ANTI-INFLAZIONE', tone: 'gold-light' },
        { label: 'BILINGUE NATIVO: IT / EN', tone: 'emerald-light' },
      ],
      heading: 'Identità Warframe Arsenal: Precisione + Godibilità',
      text: 'Comunica scelte ingegneristiche verificabili ("1 solo Forma basta", "mediane reali 30gg") con linguaggio chiaro e asciutto, evitando hype vuoto, gergo speculativo o consigli costosi superflui.',
    },
    sections: [
      {
        tag: '1. Identità Verbale & Tono di Voce',
        layout: 'grid-2',
        cards: [
          {
            style: 'orokin',
            badge: 'VOCE & STILE',
            title: 'Regole di Scrittura IT & EN',
            bullets: [
              'Titoli brevi e scandibili in stile HUD tattico (es. "Protocollo Dati Verificati").',
              'Numeri sempre espliciti e verificabili: probabilità DE (es. 11.28%), mediane Platino (30gg), tempo in secondi.',
              'Parità bilingue totale: i nomi ufficiali di gioco in-game (Mod, Arcane, Nodi, Abilità) restano in inglese canonico; spiegazioni e UI commutano tra IT e EN.',
              'Zero claim ingannevoli nella Privacy: descrivi sempre esattamente quali asset esterni contatta il browser.',
            ],
          },
          {
            style: 'void',
            badge: 'LOGHI & ICONE DI SISTEMA',
            title: 'Uso Corretto del Logo & Asset Locali',
            bullets: [
              'Favicon ufficiale in `public/favicon.ico`: referenziata SEMPRE in percorso relativo `./favicon.ico` (compatibile con sottocartelle GitHub Pages).',
              'Header stampa PDF (`BuildPrintDossier`, `TitaniaPrintCarousel`) usa `./favicon.ico` incorniciato in Oro Orokin `#c5a059`.',
              'Icona YouTube proprietaria (`YouTubeLogoIcon`): badge rosso #FF0000 SVG inline con triangolo bianco, affiancato a Play + ExternalLink.',
              'Vietato inserire watermark pubblicitari o placeholder generici al posto di asset WFCD.',
            ],
          },
        ],
      },
      {
        tag: '2. Asset Esterni, CDN Immagini & Video YouTube',
        layout: 'table',
        columns: ['Servizio / Risorsa Esterna', 'Endpoint / Modulo', 'Regola d’Uso & Sicurezza', 'Fallback / Resilienza'],
        rows: [
          ['WFCD Warframe Items CDN', 'raw.githubusercontent.com/wfcd/warframe-items/...', 'Usare sempre referrerPolicy="no-referrer" e percorsi ufficiali verificati', 'onError -> AbilityStrengthMod.jpg / icona locale'],
          ['YouTube Thumbnails', 'i.ytimg.com/vi/<ID>/hqdefault.jpg', 'Richiedere miniatura SOLO se ID YouTube valido a 11 caratteri (videoUtils.ts)', 'Gradiente Void + Play icon su thumbnail assente o fallita'],
          ['Link Video YouTube', 'youtube.com/watch?v=... via VideoReferenceCard', 'Sempre target="_blank" rel="noopener noreferrer" con attribution autore', 'Mai usare embed autoplay non dichiarati in Privacy'],
          ['Google Fonts CDN', 'fonts.googleapis.com (Chakra Petch, Rajdhani, Inter)', 'Caricamento statico da index.html; coerente con menzione Google in Privacy', 'Stack system sans-serif fallback (-apple-system, Roboto)'],
          ['Economia & Builder Esterni', 'Warframe.market, Overframe.gg, Digital Extremes', 'Riferimenti testuali/link a scopo didattico & Fair Use', 'Mediane annotate con data rilevazione (Nov 2026)'],
        ],
      },
      {
        tag: '3. Metadati HTML, Social Cards & Stato PWA',
        layout: 'code-and-rules',
        codeLabel: 'index.html + metadata.json + LanguageContext.tsx',
        code: `<link rel="icon" type="image/x-icon" href="./favicon.ico" />
<meta property="og:type" content="website" />
<meta name="twitter:card" content="summary_large_image" />
<!-- Document title sincronizzato dinamicamente con IT / EN -->
document.documentElement.lang = lang; // 'it' | 'en'`,
        rulesTitle: 'Coerenza Metadati & Social',
        bullets: [
          'index.html e metadata.json mantengono nome, descrizione e OpenGraph coerenti al progetto (senza cambiare nome in `metadata.json` dopo il primo rilascio).',
          'LanguageContext aggiorna dinamicamente `<html lang>` e `<title>` al cambio lingua IT/EN impedendo il popup automatico di Google Translate.',
          'PWA: attualmente SPA statica pura (nessun Service Worker né manifest offline abilitato finché non richiesto esplicitamente).',
        ],
      },
    ],
  },

  // =========================================================================
  // 3. MAPPA_TECNICA_E_PIPELINE
  // =========================================================================
  {
    id: 'MAPPA_TECNICA_E_PIPELINE',
    kicker: 'Documento 03 • Architettura Moduli, Schema Dati, Test & Deploy',
    title: 'Mappa Tecnica e Pipeline (Code & Build)',
    badge: 'ARCHITETTURA • TEST • GH PAGES',
    roleSummary:
      'Descrive l’architettura modulare del codice, gli schemi dati separati dalla UI, le suite di test unitari e l’intera pipeline di build e pubblicazione su GitHub Pages.',
    whenToUse:
      'Letta il giorno 1 da qualsiasi sviluppatore o AI subentrante in manutenzione per orientarsi subito tra i moduli, aggiornare i dati ed eseguire compilazione/test senza rompere l’impianto.',
    hero: {
      theme: 'void-cyan',
      pills: [
        { label: 'REACT 19 + VITE 8 + TAILWIND V4', tone: 'cyan' },
        { label: 'HASH ROUTING + BASE ./', tone: 'emerald' },
      ],
      heading: 'Separazione Netta: Dati Puri / Logica / Componenti / Stampa',
      text: 'Tutta la matematica probabilistica, risoluzione mod, parsing video, cataloghi acquisizione e traduzioni vive in moduli TypeScript puri testabili in millisecondi con Node, separata dalla presentazione React.',
    },
    sections: [
      {
        tag: '1. Architettura a 4 Strati & Flusso Applicativo',
        layout: 'table',
        columns: ['Strato', 'File Chiave', 'Responsabilità Esatta', 'Dipendenze'],
        rows: [
          ['Shell & Router', 'src/App.tsx, Navbar.tsx', 'Hash routing (#/home, #/build, #/import-prototype, #/progetto, #/privacy), tema light/dark, modal/inspector providers', 'LanguageContext, ItemInspectorContext'],
          ['Dati & Traduzioni', 'warframeData.ts, warframeDataEn.ts, itemAcquisitionCatalog.ts, about.ts, translations.ts', 'Tipi canonici, iconografia CDN, rotazioni Spy, info autore/privacy e dizionario IT/EN type-safe', 'Nessuna dipendenza DOM/React'],
          ['Motori Puri (Utils)', 'buildCatalog.ts, calculator.ts, modResolver.ts, videoUtils.ts, langUtils.ts', 'Filtri catalogo, confidenza drop 50–99%, risoluzione ModItem per stampa/AI, estrazione ID YouTube, init lingua', 'Solo moduli dati puri (testati con node:test)'],
          ['UI & Print Engine', '*ModGrid.tsx, WarframeModCard.tsx, VideoReferenceCard.tsx, ItemInspectorModal.tsx, TitaniaPrintCarousel.tsx, BuildPrintDossier.tsx', 'Rendering interattivo a schermo + viste gemelle .print-only A4 a pagine fisse', 'Tailwind v4, warframeDesignSystem.ts'],
        ],
      },
      {
        tag: '2. Schemi Dati Separati (Personalizzabili Senza Toccare UI)',
        layout: 'grid-2',
        cards: [
          {
            style: 'orokin',
            badge: 'SCHEMA BUILD & ITEM',
            title: 'BuildSummary & ItemInspectionInfo',
            bullets: [
              'BuildSummary (src/utils/buildCatalog.ts): id, name, category, formaCount, capacityUsed/Max, helminthSkill, keyMods[], videoUrl, stats, whyItWorks, howItWorks[].',
              'Localizzazione EN separata in `BUILD_TRANSLATIONS_EN` fusa via `getLocalizedBuild(build, lang)`.',
              'ItemAcquisitionInfo (`src/data/itemAcquisitionCatalog.ts`): associa ogni nome Mod/Arcane/Gear/Drop a `whatItDoes`, `tacticalRole`, `whereToGet`, `marketTip` bilingue.',
              'Author & Legal (`src/data/about.ts`): centralizza `AUTHOR_PORTFOLIO_URL`, `PRIVACY_CONTACT` e `EXTERNAL_PRIVACY_LINKS`.',
            ],
          },
          {
            style: 'void',
            badge: '6 SUITE TEST UNITARI (20+ ASSERZIONI)',
            title: 'Copertura Automatica via node:test + tsx',
            bullets: [
              'calculator.test.ts: rendimenti Platino e confronto Lua Pavlov Caveau A vs A+B+C.',
              'buildCatalog.test.ts: validazione schede, filtri categoria/Forma/ricerca, deep-link #/home?build=.',
              'modResolver.test.ts: normalizzazione chiavi mod, Drain Aura negativo, output stampa 8+2 slot.',
              'videoUtils.test.ts: watch?v=, youtu.be, shorts e rifiuto thumbnail finte.',
              'i18n.test.ts + itemAcquisitionCatalog.test.ts: parità chiavi IT/EN e copertura al 100% di mod, arcane, gear e drop.',
            ],
          },
        ],
      },
      {
        tag: '3. Pipeline Comandi Build, Test & Deploy GitHub Pages',
        layout: 'code-and-rules',
        codeLabel: 'Sequenza Operativa di Manutenzione & Pubblicazione',
        code: `# 1. Controllo tipi statico TypeScript
npm run lint

# 2. Esecuzione completa suite test unitari (deve essere 100% verde)
npx --yes tsx --test src/utils/*.test.ts src/i18n/i18n.test.ts src/data/itemAcquisitionCatalog.test.ts

# 3. Build di produzione ottimizzato (Vite base: './' -> dist/)
npm run build

# 4. Rigenerazione opzionale dei PDF privati (solo in locale / repo privato)
node private-docs/generate-brand-book.mjs
node private-docs/generate-governance-docs.mjs`,
        rulesTitle: 'Note Deploy GitHub Pages',
        bullets: [
          '`vite.config.ts` imposta `base: "./"` per supportare sia root domain (`cd95-folio.github.io`) che subpath (`/warframe-arsenal/`).',
          'Il routing basato su Hash (`window.location.hash`) previene errori HTTP 404 al ricaricamento pagina su hosting statico privo di rewrite server.',
          '`npm run build` emette esclusivamente `dist/` includendo `index.html`, bundle JS/CSS e `public/favicon.ico`: nessuna cartella `private-docs/` finisce nel bundle pubblico.',
        ],
      },
    ],
  },

  // =========================================================================
  // 4. MAPPA_FILE_E_CONFINI
  // =========================================================================
  {
    id: 'MAPPA_FILE_E_CONFINI',
    kicker: 'Documento 04 • Inventario Repository, Confine Pubblico/Privato & Esportazione',
    title: 'Mappa File e Confini (Repo Inventory)',
    badge: 'CONFINI REPO • PRE-PUBLISH',
    roleSummary:
      'Inventario esatto del repository (percorso, contenuto e stato), confine netto tra file pubblici pubblicati vs documentazione privata/bozze e guida sintetica per esportare il modello.',
    whenToUse:
      'Usata da AI e autore per orientarsi al volo nella struttura delle cartelle e come verifica pre-publish per impedire la pubblicazione di file privati, binari o bozze inutili.',
    hero: {
      theme: 'void',
      pills: [
        { label: 'PUBBLICO: dist/ (src + public + index.html)', tone: 'emerald' },
        { label: 'PRIVATO: private-docs/ (ESCLUSO DAL DEPLOY)', tone: 'gold' },
      ],
      heading: 'Controllo Assoluto Prima del Push Pubblico',
      text: 'Mantieni una distinzione rigorosa fra sorgenti applicativi compilati in dist/, metadati pubblici del repository e strumenti/documentazione interna residente in private-docs/.',
    },
    sections: [
      {
        tag: '1. Inventario Completo delle Cartelle Principali',
        layout: 'table',
        columns: ['Percorso', 'Contenuto Principale', 'Stato Pubblicazione'],
        rows: [
          ['index.html, public/favicon.ico, public/assets/', 'Entry HTML, metadati OG, favicon ufficiale', 'PUBBLICO (copiato/processato in dist/)'],
          ['src/components/ (19 file)', 'Navbar, BuildCatalogHome, *ModGrid, ModCard, PrintCarousels, ItemInspector, VideoCard, ProjectSectionPage, PrivacyPolicyPage', 'PUBBLICO (compilato in bundle JS)'],
          ['src/data/, src/utils/, src/i18n/, src/styles/', 'Schemi dati puri, traduzioni IT/EN, token stile, calcolatori e 6 test *.test.ts', 'PUBBLICO (solo codice runtime; *.test.ts ignorati da Vite)'],
          ['README.md, package.json, vite.config.ts, tsconfig.json, .gitignore, .env.example', 'Documentazione repo GitHub e config build', 'PUBBLICO (su repo GitHub; non serviti sul sito dist/)'],
          ['private-docs/ (Brand Book, 9 doc + script .mjs)', 'Manuali PDF/MD governance, Brand Book tecnico e generatori locali', 'SOLO PRIVATO — rimuovere prima di push su repo pubblico'],
          ['thumb.jpg, yt-dlp, favicon.ico (root)', 'Residui temporanei di ispezione locale in root (non importati dal codice)', 'SCARTO / LOCALE — non includere nel branch pubblico'],
          ['src/components/ProjectAndPlatformSection.tsx', 'Componente precedente non importato (sostituito da ProjectSectionPage + PrivacyPolicyPage)', 'LEGACY — candidabile a rimozione di pulizia'],
        ],
      },
      {
        tag: '2. Confine Netto: Pubblico vs Privato vs Temporaneo',
        layout: 'grid-2',
        cards: [
          {
            style: 'orokin',
            badge: 'SE PUBBLICHI SOLO DIST/ (GH-PAGES)',
            title: 'Deploy Branch gh-pages / Actions Artifact',
            bullets: [
              'Il comando `npm run build` genera `dist/` contenente unicamente `index.html`, `favicon.ico` e `assets/*.js|css`.',
              '`private-docs/`, `yt-dlp`, `thumb.jpg` e `*.test.ts` NON entrano in `dist/`.',
              'Sicuro anche se il codice sorgente resta in una repository privata e pubblichi solo l’artifact `dist/`.',
            ],
          },
          {
            style: 'void',
            badge: 'SE RENDI PUBBLICO L’INTERO REPO',
            title: 'Pulizia Obbligatoria Pre-Push Pubblico',
            bullets: [
              '1. Rimuovi o sposta fuori branch pubblico l’intera cartella `private-docs/`.',
              '2. Elimina `yt-dlp`, `thumb.jpg` e il duplicato `favicon.ico` dalla root (tieni solo `public/favicon.ico`).',
              '3. Verifica `.gitignore`: aggiungi `private-docs/`, `.playwright-cli/` se mantieni il repo misto in locale.',
              '4. Controlla con `git status` che nessuna chiave `.env` reale sia tracciata.',
            ],
          },
        ],
      },
      {
        tag: '3. Guida Sintetica all’Esportazione del Modello per Nuovi Progetti',
        layout: 'code-and-rules',
        codeLabel: 'Riuso Rapido Template (5 Passi)',
        code: `1. Clona il repo mantenendo intatti App.tsx, Navbar.tsx, ItemInspectorModal.tsx, index.css
2. Sostituisci public/favicon.ico, index.html (titolo/meta OG) e README.md
3. Aggiorna src/styles/warframeDesignSystem.ts con i colori del nuovo progetto
4. Popola src/data/about.ts (portfolio + contatto privacy) e i cataloghi in src/data/ + src/utils/
5. Esegui lint + test + build e rigenera private-docs/ per il nuovo dominio`,
        rulesTitle: 'Vantaggio della Struttura Modulare',
        bullets: [
          'La separazione tra motore UI (`src/components/`) e schemi dati (`src/data/`, `src/utils/`) consente di clonare l’impianto completo in un nuovo progetto cambiando solo i file di configurazione e stile senza riscrivere layout, modal, tema o export PDF.',
        ],
      },
    ],
  },

  // =========================================================================
  // 5. PROTOCOLLO_AI_E_INCIDENTI
  // =========================================================================
  {
    id: 'PROTOCOLLO_AI_E_INCIDENTI',
    kicker: 'Documento 05 • Governance Anti-Deriva & Registro Incidenti Storici',
    title: 'Protocollo AI e Incidenti (Invarianti & Fix)',
    badge: 'ANTI-DERIVA • REGRESSION GUARD',
    roleSummary:
      'Stabilisce le regole vincolanti per le sessioni AI future, gli invarianti non negoziabili, i criteri di verifica obbligatoria e il registro storico degli errori risolti con le rispettive contromisure.',
    whenToUse:
      'Letto obbligatoriamente prima di ogni sessione AI di fix, manutenzione o estensione affinché ritocchi rapidi non degradino layout, temi, stampe PDF o traduzioni.',
    hero: {
      theme: 'void',
      pills: [
        { label: 'ZERO INIZIATIVE NON RICHIESTE', tone: 'fuchsia' },
        { label: 'VERIFICA VISIVA REALE OBBLIGATORIA', tone: 'cyan' },
      ],
      heading: 'Invarianti Operativi per Ogni Sessione AI Subentrante',
      text: 'Modifica sempre in modo chirurgico. Non riscrivere da zero componenti funzionanti, non aggiungere backend/chatbot non richiesti e non dichiarare concluso un intervento senza aver compilato, testato e ispezionato il browser.',
    },
    sections: [
      {
        tag: '1. Regole Vincolanti Anti-Deriva',
        layout: 'grid-2',
        cards: [
          {
            style: 'void',
            badge: 'DIVIETI ASSOLUTI',
            title: 'Cosa Non Fare Mai',
            bullets: [
              'Non alterare la grafica approvata, i colori Void Dark / Orokin Light o le geometrie delle Mod Card senza richiesta esplicita.',
              'Non inserire colori neon chiari (#00e5ff, #00ff88) su superfici bianche/chiare.',
              'Non hardcodare testi visibili in italiano ignorando `t()`/`tr()` e `src/i18n/translations.ts`.',
              'Non rimuovere o aggirare `npx tsx --test` né indebolire controlli TypeScript.',
              'Non montare drawer o modali dentro contenitori con `overflow-hidden` o `transform` (usare `createPortal`).',
            ],
          },
          {
            style: 'orokin',
            badge: 'CRITERI DI VERIFICA OBBLIGATORI',
            title: 'Definition of Done ad Ogni Intervento',
            bullets: [
              '1. `npm run lint` (`tsc --noEmit`) deve passare con 0 errori.',
              '2. Tutte le 6 suite `npx --yes tsx --test ...` devono passare al 100%.',
              '3. `npm run build` deve produrre `dist/` senza errori.',
              '4. Verifica in browser Chromium reale: Tema Chiaro + Tema Scuro, lingua IT + EN, Desktop 1440px + Mobile 390px, zero errori JS in console.',
              '5. Se toccati file di stampa/PDF: verificare conteggio e impaginazione PDF senza pagine spezzate o vuote.',
            ],
          },
        ],
      },
      {
        tag: '2. Registro Storico Errori & Contromisure Verificate',
        layout: 'table',
        columns: ['ID & Sintomo Segnalato', 'Causa Radice Individuata', 'Contromisura Applicata (Da Non Rompere)', 'File Protetto'],
        rows: [
          ['INC-01: PDF Titania su 13 pagine spezzate/vuote', 'Stampa diretta della UI web verticale causava overflow A4 e card tagliate', 'Creato `TitaniaPrintCarousel.tsx` (4 fogli A4 esatti 281mm) e `.no-print` sulla UI interattiva', 'TitaniaPrintCarousel.tsx, index.css'],
          ['INC-02: Nuove build esportate mal impaginate', 'Mancava layout automatico per build del catalogo o AI Importer', '`BuildPrintDossier.tsx` + `modResolver.ts` generano sempre Carosello A4 a 2 pagine per ogni build', 'BuildPrintDossier.tsx, modResolver.ts'],
          ['INC-03: Testi ciano/verde illeggibili in Orokin Chiaro', 'Colori neon #00e5ff e #00ff88 pensati per Void Dark avevano contrasto < 2:1 su bianco', 'Switch condizionale `isLightTheme ? text-sky-800 : text-[#00e5ff]` su ogni componente', 'warframeDesignSystem.ts, *'],
          ['INC-04: Slot Exilus/Parazon disallineati verticalmente', 'Etichette con icone andavano a capo su 2 righe spingendo giù una sola card', 'Griglie `items-end` + header slot `min-h-[20px] whitespace-nowrap`', 'WarframeModGrid.tsx, ParazonAndGear.tsx'],
          ['INC-05: Richieste 404 su miniature YouTube finte o icona /favicon', 'URL segnaposto come watch?v=example-... attivavano i.ytimg.com; `/favicon.ico` falliva in subpath', 'Regex stretto ID 11 char in `getYouTubeThumbnailUrl`; percorso relativo `./favicon.ico` + `#/` routing', 'videoUtils.ts, Navbar.tsx, vite.config.ts'],
          ['INC-06: Click su Mod o Drop senza spiegazioni né provenienza', 'Le card e le righe tabella erano solo decorative', 'Introdotto `ItemInspectorContext` + `ItemInspectorModal` + `itemAcquisitionCatalog.ts` (100% copertura)', 'ItemInspectorModal.tsx, itemAcquisitionCatalog.ts'],
        ],
      },
    ],
  },

  // =========================================================================
  // 6. CHECKLIST_QUALITA_E_RILASCIO
  // =========================================================================
  {
    id: 'CHECKLIST_QUALITA_E_RILASCIO',
    kicker: 'Documento 06 • Controlli Operativi Pre-Publish & Privacy-First Gate',
    title: 'Checklist Qualità e Rilascio (Pre-Deploy)',
    badge: 'SPUNTA OBBLIGATORIA PRE-RELEASE',
    roleSummary:
      'Lista di controllo operativa sequenziale su privacy (prima analisi privacy di nuovi strumenti, poi codice), coerenza testi/lingue, responsività, accessibilità e integrità tecnica prima del deploy su GitHub Pages.',
    whenToUse:
      'Spuntata al termine di ogni fase di sviluppo e prima di qualsiasi pubblicazione o aggiornamento su GitHub / GitHub Pages.',
    hero: {
      theme: 'orokin-gold',
      pills: [
        { label: 'ORDINE TASSATIVO: 1° PRIVACY -> 2° CODICE -> 3° DEPLOY', tone: 'gold-light' },
        { label: 'ZERO COOKIE / ZERO TRACKING', tone: 'emerald-light' },
      ],
      heading: 'Sequenza Controllo Finale Prima di Ogni Pubblicazione',
      text: 'Ogni nuovo strumento o script esterno va valutato prima sotto il profilo privacy; solo dopo aver aggiornato l’informativa si scrive il codice e si procede ai controlli visivi e tecnici.',
    },
    sections: [
      {
        tag: 'Fase A • Gate Privacy-First (Eseguire PRIMA di Integrare Nuovi Servizi)',
        layout: 'table',
        columns: ['Check', 'Voce di Verifica Privacy & Sicurezza', 'Esito Atteso / Azione'],
        rows: [
          ['[ ] P1', 'Nuovi endpoint, font, embed o API esterne chiamati dal browser sono stati censiti prima del codice?', 'Se sì: verificare se trasmettono IP/dati utente e aggiornare PrivacyPolicyPage.tsx'],
          ['[ ] P2', 'Zero cookie di profilazione, zero Google Analytics/Pixel e zero telemetria nascosta', 'Solo `warframe_theme` e `warframe_lang` in localStorage'],
          ['[ ] P3', 'Link Privacy GitHub, Google/YouTube e contatto GDPR (`daniele.celestino.1995@gmail.com`) attivi', 'Verificare href validi e leggibilità su Chiaro e Scuro'],
          ['[ ] P4', 'Nessuna API Key privata o segreto presente nei file client o in git history', 'Solo `.env.example` senza segreti reali'],
        ],
      },
      {
        tag: 'Fase B • Coerenza Testi, Lingue IT/EN & Accessibilità UI',
        layout: 'table',
        columns: ['Check', 'Voce di Verifica Contenuti & UX', 'Strumento / Prova'],
        rows: [
          ['[ ] C1', 'Parità totale dizionario IT/EN: nessuna chiave mancante o fallback involontario', '`npx tsx --test src/i18n/i18n.test.ts` verde'],
          ['[ ] C2', 'Tutte le Mod, Arcane, Gear e Drop rispondono al click aprendo `ItemInspectorModal`', '`itemAcquisitionCatalog.test.ts` + click live'],
          ['[ ] C3', 'Card video YouTube visibili e chiare (logo YouTube + miniatura + Play) con link funzionanti', 'Ispezione Hero + AI Importer + link `cd95-folio.github.io`'],
          ['[ ] C4', 'Navigazione accessibile da tastiera (`Tab`, `Esc` chiude drawer & modal, contrasto >= 4.5:1)', 'Controllo Void Dark + Orokin Light + viewport 390px'],
          ['[ ] C5', 'Esportazione PDF A4 priva di pagine bianche, spezzate o troncate in entrambi i temi', 'Anteprima stampa `#/build` e `#/home` -> Esporta PDF'],
        ],
      },
      {
        tag: 'Fase C • Verifiche Tecniche Finali & Confini GitHub Pages',
        layout: 'code-and-rules',
        codeLabel: 'Comandi di Rilascio Verificati Prima del Push',
        code: `npm run lint
npx --yes tsx --test src/utils/*.test.ts src/i18n/i18n.test.ts src/data/itemAcquisitionCatalog.test.ts
npm run build
ls -la dist/   # Deve contenere solo index.html, favicon.ico, assets/`,
        rulesTitle: 'Controllo Branch Pubblico',
        bullets: [
          '[ ] D1 — `private-docs/`, `yt-dlp`, `thumb.jpg` esclusi dal branch pubblico / non presenti in `dist/`.',
          '[ ] D2 — README.md aggiornato con URL, istruzioni reali e attribuzioni Fair Use Digital Extremes / Warframe.market.',
          '[ ] D3 — Test manuale su preview di `dist/` (`npm run preview`) verificando refresh F5 su `#/build`, `#/progetto`, `#/privacy`.',
        ],
      },
    ],
  },

  // =========================================================================
  // 7. DIARIO_STATO_E_DECISIONI
  // =========================================================================
  {
    id: 'DIARIO_STATO_E_DECISIONI',
    kicker: 'Documento 07 • Snapshot Attuale, Decisioni Chiuse & Punti Aperti',
    title: 'Diario Stato e Decisioni (Decision Log)',
    badge: 'STATO: READY FOR GH PAGES • v1.9.0',
    roleSummary:
      'Fotografa lo stato esatto del progetto, registra in forma numerata le decisioni chiuse con la loro motivazione e tiene tracciati gli unici punti aperti residui.',
    whenToUse:
      'Aggiornato a ogni snodo decisionale per evitare che l’autore o una futura AI ridiscutano o ribaltino scelte architetturali e grafiche già consolidate.',
    hero: {
      theme: 'void-cyan',
      pills: [
        { label: 'VERSIONE ATTIVA: v1.9.0', tone: 'emerald' },
        { label: 'ARCHITETTURA: STATIC SPA CLIENT-ONLY', tone: 'cyan' },
      ],
      heading: 'Fotografia Attuale: Piattaforma Completa Pronta al Rilascio Statico',
      text: 'Tutte le viste core (Catalogo Build, Guida Titania Spy 1-Forma, Item Inspector, Card Video YouTube, Prototipo AI Importer, Sezione Autore/Progetto, Privacy Policy GDPR, Export PDF A4, IT/EN) sono implementate, testate e pronte per GitHub Pages.',
    },
    sections: [
      {
        tag: '1. Registro Numerato delle Decisioni Chiuse (Non Ridiscutere)',
        layout: 'table',
        columns: ['ID Decisione', 'Scelta Consolidata', 'Motivazione Tecnica / Prodotto'],
        rows: [
          ['DEC-01', 'Filosofia "1-Forma Budget Truth" vs Endgame Inflation', 'Mostrare con dati verificati come setup accessibili battano o eguaglino build da 5-6 Forma super costose.'],
          ['DEC-02', 'Doppio Tema Nativo: Void Scuro + Orokin Chiaro adattivo', 'Soddisfa sia la lettura immersiva in stile Arsenal sia la stampa/lettura diurna ad alto contrasto (sky-800/emerald-800 su chiaro).'],
          ['DEC-03', 'Export PDF A4 a "Carosello Informativo" dedicato', 'Stampare la UI web verticale generava 13 pagine spezzate; slide fisse `281mm` garantiscono 4 pagine dense per Titania e 2 per le altre build.'],
          ['DEC-04', 'Zero Backend Attivo in Fase 1 (SPA + Hash Routing + base ./)', 'Permette hosting gratuito immediato su GitHub Pages senza costi server né errori 404 al refresh.'],
          ['DEC-05', 'Localizzazione Bilingue Nativa IT/EN senza Google Translate', 'Dizionario `translations.ts` + auto-detect lingua browser + `<html lang>` + query `?lang=` evitano traduzioni automatiche rotte sui termini di gioco.'],
          ['DEC-06', 'Item Inspector Cliccabile Universale (Cosa Fa & Dove Trovarlo)', 'Rende ogni Mod, Arcane, Gear e Drop autoesplicativo senza appesantire le Mod Card con muri di testo.'],
          ['DEC-07', 'Valorizzazione Riferimenti Video con YouTube Card 16:9', 'Un link testuale piccolo passava inosservato; `VideoReferenceCard` evidenzia fonte e autore con logo YouTube e thumbnail reale.'],
          ['DEC-08', 'Privacy Zero-Tracking Trasparente con `localStorage` locale', 'Solo preferenze tema/lingua salvate sul dispositivo; nota esplicita su GitHub Pages IP logs, Google/YouTube e contatto GDPR `daniele.celestino.1995@gmail.com`.'],
          ['DEC-09', 'Separazione Netta `private-docs/` dal Sito Pubblico', 'Brand Book e i 9 documenti di governance restano privati/locali; solo l’app compilata viene pubblicata online.'],
        ],
      },
      {
        tag: '2. Punti Ancora Aperti Prima / Dopo il Lancio',
        layout: 'grid-2',
        cards: [
          {
            style: 'orokin',
            badge: 'APERTO • PRE-PUBLISH (BASSO IMPATTO)',
            title: 'Pulizia File Locali in Root Prima del Push Pubblico',
            bullets: [
              'Valutare rimozione manuale di `yt-dlp`, `thumb.jpg` e `favicon.ico` duplicato in root (non finiscono in `dist/`, ma sporcano un eventuale repo pubblico).',
              'Opzionale: eliminare il file legacy inutilizzato `src/components/ProjectAndPlatformSection.tsx`.',
              'Rimuovere o escludere `private-docs/` dal branch pubblico GitHub prima di abilitare la visibilità pubblica del repo.',
            ],
          },
          {
            style: 'void',
            badge: 'APERTO • FASE FUTURA (FUORI PERIMETRO v1.x)',
            title: 'Evoluzione Verso Piattaforma 2.0',
            bullets: [
              'Eventuale introduzione di backend reale per AI Importer (Gemini), database utenti e sync automatico Warframe.market è isolata in `ROADMAP_E_INTEGRAZIONI`.',
              'Fino a nuova decisione esplicita dell’autore, l’applicazione resta 100% statica, gratuita e priva di account.',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 8. CHANGELOG
  // =========================================================================
  {
    id: 'CHANGELOG',
    kicker: 'Documento 08 • Cronistoria Sequenziale Release & Modifiche',
    title: 'Changelog Ufficiale (Codice, Testi & Config)',
    badge: 'STORIA COMPLETA v1.0.0 -> v1.9.0',
    roleSummary:
      'Registra in ordine cronologico tutte le versioni rilasciate e le modifiche puntuali applicate a codice applicativo, testi bilingui, asset e configurazioni.',
    whenToUse:
      'Aggiornato in coda dopo ogni intervento o rilascio rilevante per tracciare con esattezza l’evoluzione del progetto.',
    hero: {
      theme: 'void',
      pills: [
        { label: 'RELEASE CORRENTE: v1.9.0', tone: 'emerald' },
        { label: 'TUTTI I TEST: 6 SUITE PASSING', tone: 'cyan' },
      ],
      heading: 'Cronologia Evolutiva di Warframe Arsenal',
      text: 'Dalla prima scheda speedrun statica Titania Spy fino alla piattaforma bilingue IT/EN pronta per GitHub Pages con Carosello PDF A4, Item Inspector interattivo e suite di governance privata.',
    },
    sections: [
      {
        tag: 'Cronologia Completa delle Versioni',
        layout: 'table',
        columns: ['Versione', 'Area & Titolo Intervento', 'Modifiche Puntuali Applicate a Codice, Testi & Config'],
        rows: [
          ['v1.9.0', 'GitHub Pages Readiness, Author About, Privacy GDPR & Private Docs Suite', 'Aggiunto `src/data/about.ts` (`cd95-folio.github.io`, `daniele.celestino.1995@gmail.com`); aggiornata `ProjectSectionPage.tsx` con sezione "Grazie di essere arrivato fin qui / Perché esiste / Chi sono / Scopri di più" + changelog; riscritta `PrivacyPolicyPage.tsx` per GitHub Pages, Google/YouTube, `localStorage`, Zero Tracking e diritti GDPR; popolato `/README.md`; creati tutti i 9 documenti di governance (`.md` + `.pdf`) in `private-docs/`.'],
          ['v1.8.0', 'Item Inspector Interattivo & Schede Video YouTube', 'Implementati `ItemInspectorContext.tsx`, `ItemInspectorModal.tsx` e `itemAcquisitionCatalog.ts` (+ test) rendendo cliccabili tutte le Mod Card, Arcane, Gear e righe Drop ("Cosa Fa & Dove Trovarlo"); aggiunti `VideoReferenceCard.tsx` con `YouTubeLogoIcon` SVG, `videoUtils.ts` (+ test) ed esposizione video di rilievo su Hero e AI Importer.'],
          ['v1.7.0', 'Localizzazione Completa IT / EN & Deep-Link Lingua', 'Introdotto dizionario centralizzato `src/i18n/translations.ts`, `LanguageContext.tsx`, `langUtils.ts`, `warframeDataEn.ts`, traduzioni `buildCatalog.ts` & `modResolver.ts` e suite `i18n.test.ts`; aggiunti switcher IT/EN in Navbar, auto-rilevazione lingua browser, `?lang=en|it` negli URL e caroselli PDF localizzati.'],
          ['v1.6.0', 'Carosello PDF A4, Doppio Tema & Technical Brand Book', 'Creato `TitaniaPrintCarousel.tsx` (4 pagine A4 compatte), `BuildPrintDossier.tsx` + `PrintModCard.tsx` (2 pagine A4 per ogni nuova build del catalogo/AI) con classi `@media print` `281mm` in `index.css`; perfezionato contrasto Orokin Light (`sky-800`/`emerald-800`); aggiunto `private-docs/generate-brand-book.mjs` + Brand Book PDF 7 pagine.'],
          ['v1.5.0', 'Catalogo Build Multi-Vista & Prototipo AI Importer', 'Ristrutturato `App.tsx` con hash routing (`#/home`, `#/build`, `#/import-prototype`, `#/progetto`, `#/privacy`), `BuildCatalogHome.tsx` con ricerca e filtri Forma, `BuildImportPrototype.tsx` e `vite.config.ts` (`base: "./"`).'],
          ['v1.4.x', 'Mod Card Ottagonali 45° SVG & Drawer Full-Height', 'Implementato `clipPath` a 45° anti-sbordamento su `WarframeModCard.tsx`, slot superiori allineati a 0px (`min-h-[20px] whitespace-nowrap`), drawer mobile `100dvh` via Portal e correzione badge Helminth Chrysalis fuchsia.'],
          ['v1.2 – v1.3', 'Calibrazione Build 1-Forma & Varianti Economiche Archon', 'Validati fotogramma per fotogramma slot Titania (1 Forma, Cap 2/74), Twin Basolk (0 Forma, Rift Strike + Amar), MOA Oloro (Security Override), Parazon e alternative Archon Flow/Continuity a 0 Platini.'],
          ['v1.0.0', 'Rilascio Iniziale Motore Drop & Guida Spy', 'Primo rilascio `warframeData.ts`, `calculator.ts` (+ test `node:test`), `GlassMechanics.tsx` e tabelle drop/mediane 30gg Warframe.market (Pavlov, Pago, Kelpie, Oceanum, Dione).'],
        ],
      },
    ],
  },

  // =========================================================================
  // 9. ROADMAP_E_INTEGRAZIONI
  // =========================================================================
  {
    id: 'ROADMAP_E_INTEGRAZIONI',
    kicker: 'Documento 09 • Backlog Opzionale Fuori Perimetro Attuale',
    title: 'Roadmap e Integrazioni (Funzioni Future)',
    badge: 'FUORI PERIMETRO ATTUALE — NON IMPLEMENTARE SENZA OK',
    roleSummary:
      'Raccoglie in un contenitore separato le idee evolutive (Piattaforma 2.0) fuori dal perimetro attuale, definendo per ciascuna i vincoli preliminari obbligatori da verificare prima di scrivere codice.',
    whenToUse:
      'Usato per mantenere pulito e leggero il progetto attivo impedendo alle AI di introdurre backend, database o funzionalità non richieste durante la manutenzione ordinaria.',
    hero: {
      theme: 'orokin-gold',
      pills: [
        { label: 'PERIMETRO ATTUALE: 100% STATICO CLIENT-ONLY', tone: 'gold-light' },
        { label: 'BACKLOG CONDIZIONATO A VERIFICA PRIVACY & COSTI', tone: 'cyan-light' },
      ],
      heading: 'Confine di Sicurezza Contro Feature Creep',
      text: 'Le voci seguenti descrivono l’orizzonte "Piattaforma 2.0" già illustrato nella sezione Visione dell’app, ma sono esplicitamente congelate finché l’autore non ne approverà fase, stack e impatti legali/privacy.',
    },
    sections: [
      {
        tag: 'Idee Future & Vincoli Preliminari Obbligatori',
        layout: 'table',
        columns: ['Iniziativa Futura (Piattaforma 2.0)', 'Valore Atteso', 'Vincoli Preliminari Obbligatori Prima dell’Implementazione'],
        rows: [
          ['F1. AI Build Engine Reale (Gemini Server-Side)', 'Parsing reale da prompt naturale, screenshot Arsenal o URL YouTube/Overframe in schema BuildSummary JSON', '1) Richiede backend Node/Express o Cloud Function (GitHub Pages solo statico non basta); 2) API key Gemini SOLO lato server (`process.env`); 3) Output vincolato a JSON Schema per non alterare la UI; 4) Aggiornare Privacy Policy per invio prompt/immagini.'],
          ['F2. Database Utenti, Voti & Profili Creator', 'Salvataggio build pubbliche condivisibili, votazioni community e profili creator verificati', '1) Scelta DB ospitato (Cloud SQL Postgres o Firebase Firestore); 2) Auth sicura (Discord/Google OAuth); 3) Regole sicurezza/permessi lato server; 4) Adeguamento completo Privacy GDPR (base giuridica, cancellazione account).'],
          ['F3. Worker Live Sync Warframe.market (24h)', 'Aggiornamento automatico quotidiano mediane 30gg in Platino', '1) Job asincrono server-side con rate limiting rispettoso delle API Warframe.market; 2) Cache locale/CDN con timestamp visibile; 3) Fallback ai valori statici in caso di API offline.'],
          ['F4. Visual Arsenal Builder Drag-and-Drop', 'Composizione interattiva mod con calcolo live Capacità, Polarità, Forma e Stats Warframe', '1) Estendere motore matematico puro in `src/utils/` con unit test prima della UI; 2) Rispettare esattamente geometria `WarframeModCard` e contrasti Chiaro/Scuro.'],
          ['F5. Player Video Inline Privacy-Enhanced', 'Apertura video YouTube in modale `youtube-nocookie.com` dentro l’app', '1) Attivazione SOLO su click esplicito dell’utente (zero caricamento automatico iframe al page load); 2) Verifica `PrivacyPolicyPage` e banner informativo pre-caricamento verso Google/YouTube.'],
        ],
      },
      {
        tag: 'Regola Operativa per AI & Sviluppatori',
        layout: 'grid-2',
        cards: [
          {
            style: 'void',
            badge: 'REGOLA DI BLOCCO',
            title: 'Quando Non Toccare Questa Roadmap',
            bullets: [
              'Durante fix bug, aggiunta di nuove build al catalogo statico, aggiornamenti testi IT/EN o export GitHub Pages, ignorare completamente le voci F1–F5.',
              'Non aggiungere SDK backend, client DB, pacchetti auth o chiamate AI reali senza mandato esplicito dell’autore.',
            ],
          },
          {
            style: 'orokin',
            badge: 'QUANDO ATTIVARE UNA VOCE',
            title: 'Procedura di Promozione in Sviluppo Attivo',
            bullets: [
              '1. L’autore approva l’iniziativa e l’hosting backend necessario.',
              '2. Si soddisfano prima i vincoli Privacy & Sicurezza (`CHECKLIST_QUALITA_E_RILASCIO` Fase A).',
              '3. La decisione viene registrata in `DIARIO_STATO_E_DECISIONI` prima di scrivere codice.',
            ],
          },
        ],
      },
    ],
  },
];
