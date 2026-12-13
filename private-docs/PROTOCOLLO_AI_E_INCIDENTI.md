# PROTOCOLLO_AI_E_INCIDENTI — Protocollo AI e Incidenti (Invarianti & Fix)

> **Documento 05 • Governance Anti-Deriva & Registro Incidenti Storici**  
> Aggiornato: `2026-12-13` • Stato: `ANTI-DERIVA • REGRESSION GUARD` • Cartella: `private-docs/` (esclusa dal deploy pubblico `dist/`)

- **Funzione**: Stabilisce le regole vincolanti per le sessioni AI future, gli invarianti non negoziabili, i criteri di verifica obbligatoria e il registro storico degli errori risolti con le rispettive contromisure.
- **Come si usa**: Letto obbligatoriamente prima di ogni sessione AI di fix, manutenzione o estensione affinché ritocchi rapidi non degradino layout, temi, stampe PDF o traduzioni.

---

## Invarianti Operativi per Ogni Sessione AI Subentrante

Modifica sempre in modo chirurgico. Non riscrivere da zero componenti funzionanti, non aggiungere backend/chatbot non richiesti e non dichiarare concluso un intervento senza aver compilato, testato e ispezionato il browser.

## 1. Regole Vincolanti Anti-Deriva

### Cosa Non Fare Mai (DIVIETI ASSOLUTI)

- Non alterare la grafica approvata, i colori Void Dark / Orokin Light o le geometrie delle Mod Card senza richiesta esplicita.
- Non inserire colori neon chiari (#00e5ff, #00ff88) su superfici bianche/chiare.
- Non hardcodare testi visibili in italiano ignorando `t()`/`tr()` e `src/i18n/translations.ts`.
- Non rimuovere o aggirare `npx tsx --test` né indebolire controlli TypeScript.
- Non montare drawer o modali dentro contenitori con `overflow-hidden` o `transform` (usare `createPortal`).

### Definition of Done ad Ogni Intervento (CRITERI DI VERIFICA OBBLIGATORI)

- 1. `npm run lint` (`tsc --noEmit`) deve passare con 0 errori.
- 2. Tutte le 6 suite `npx --yes tsx --test ...` devono passare al 100%.
- 3. `npm run build` deve produrre `dist/` senza errori.
- 4. Verifica in browser Chromium reale: Tema Chiaro + Tema Scuro, lingua IT + EN, Desktop 1440px + Mobile 390px, zero errori JS in console.
- 5. Se toccati file di stampa/PDF: verificare conteggio e impaginazione PDF senza pagine spezzate o vuote.

## 2. Registro Storico Errori & Contromisure Verificate

| ID & Sintomo Segnalato | Causa Radice Individuata | Contromisura Applicata (Da Non Rompere) | File Protetto |
| --- | --- | --- | --- |
| INC-01: PDF Titania su 13 pagine spezzate/vuote | Stampa diretta della UI web verticale causava overflow A4 e card tagliate | Creato `TitaniaPrintCarousel.tsx` (4 fogli A4 esatti 281mm) e `.no-print` sulla UI interattiva | TitaniaPrintCarousel.tsx, index.css |
| INC-02: Nuove build esportate mal impaginate | Mancava layout automatico per build del catalogo o AI Importer | `BuildPrintDossier.tsx` + `modResolver.ts` generano sempre Carosello A4 a 2 pagine per ogni build | BuildPrintDossier.tsx, modResolver.ts |
| INC-03: Testi ciano/verde illeggibili in Orokin Chiaro | Colori neon #00e5ff e #00ff88 pensati per Void Dark avevano contrasto < 2:1 su bianco | Switch condizionale `isLightTheme ? text-sky-800 : text-[#00e5ff]` su ogni componente | warframeDesignSystem.ts, * |
| INC-04: Slot Exilus/Parazon disallineati verticalmente | Etichette con icone andavano a capo su 2 righe spingendo giù una sola card | Griglie `items-end` + header slot `min-h-[20px] whitespace-nowrap` | WarframeModGrid.tsx, ParazonAndGear.tsx |
| INC-05: Richieste 404 su miniature YouTube finte o icona /favicon | URL segnaposto come watch?v=example-... attivavano i.ytimg.com; `/favicon.ico` falliva in subpath | Regex stretto ID 11 char in `getYouTubeThumbnailUrl`; percorso relativo `./favicon.ico` + `#/` routing | videoUtils.ts, Navbar.tsx, vite.config.ts |
| INC-06: Click su Mod o Drop senza spiegazioni né provenienza | Le card e le righe tabella erano solo decorative | Introdotto `ItemInspectorContext` + `ItemInspectorModal` + `itemAcquisitionCatalog.ts` (100% copertura) | ItemInspectorModal.tsx, itemAcquisitionCatalog.ts |
