# CHANGELOG — Changelog Ufficiale (Codice, Testi & Config)

> **Documento 08 • Cronistoria Sequenziale Release & Modifiche**  
> Aggiornato: `2026-12-13` • Stato: `STORIA COMPLETA v1.0.0 -> v1.9.0` • Cartella: `private-docs/` (esclusa dal deploy pubblico `dist/`)

- **Funzione**: Registra in ordine cronologico tutte le versioni rilasciate e le modifiche puntuali applicate a codice applicativo, testi bilingui, asset e configurazioni.
- **Come si usa**: Aggiornato in coda dopo ogni intervento o rilascio rilevante per tracciare con esattezza l’evoluzione del progetto.

---

## Cronologia Evolutiva di Warframe Arsenal

Dalla prima scheda speedrun statica Titania Spy fino alla piattaforma bilingue IT/EN pronta per GitHub Pages con Carosello PDF A4, Item Inspector interattivo e suite di governance privata.

## Cronologia Completa delle Versioni

| Versione | Area & Titolo Intervento | Modifiche Puntuali Applicate a Codice, Testi & Config |
| --- | --- | --- |
| v1.9.0 | GitHub Pages Readiness, Author About, Privacy GDPR & Private Docs Suite | Aggiunto `src/data/about.ts` (`cd95-folio.github.io`, `daniele.celestino.1995@gmail.com`); aggiornata `ProjectSectionPage.tsx` con sezione "Grazie di essere arrivato fin qui / Perché esiste / Chi sono / Scopri di più" + changelog; riscritta `PrivacyPolicyPage.tsx` per GitHub Pages, Google/YouTube, `localStorage`, Zero Tracking e diritti GDPR; popolato `/README.md`; creati tutti i 9 documenti di governance (`.md` + `.pdf`) in `private-docs/`. |
| v1.8.0 | Item Inspector Interattivo & Schede Video YouTube | Implementati `ItemInspectorContext.tsx`, `ItemInspectorModal.tsx` e `itemAcquisitionCatalog.ts` (+ test) rendendo cliccabili tutte le Mod Card, Arcane, Gear e righe Drop ("Cosa Fa & Dove Trovarlo"); aggiunti `VideoReferenceCard.tsx` con `YouTubeLogoIcon` SVG, `videoUtils.ts` (+ test) ed esposizione video di rilievo su Hero e AI Importer. |
| v1.7.0 | Localizzazione Completa IT / EN & Deep-Link Lingua | Introdotto dizionario centralizzato `src/i18n/translations.ts`, `LanguageContext.tsx`, `langUtils.ts`, `warframeDataEn.ts`, traduzioni `buildCatalog.ts` & `modResolver.ts` e suite `i18n.test.ts`; aggiunti switcher IT/EN in Navbar, auto-rilevazione lingua browser, `?lang=en\|it` negli URL e caroselli PDF localizzati. |
| v1.6.0 | Carosello PDF A4, Doppio Tema & Technical Brand Book | Creato `TitaniaPrintCarousel.tsx` (4 pagine A4 compatte), `BuildPrintDossier.tsx` + `PrintModCard.tsx` (2 pagine A4 per ogni nuova build del catalogo/AI) con classi `@media print` `281mm` in `index.css`; perfezionato contrasto Orokin Light (`sky-800`/`emerald-800`); aggiunto `private-docs/generate-brand-book.mjs` + Brand Book PDF 7 pagine. |
| v1.5.0 | Catalogo Build Multi-Vista & Prototipo AI Importer | Ristrutturato `App.tsx` con hash routing (`#/home`, `#/build`, `#/import-prototype`, `#/progetto`, `#/privacy`), `BuildCatalogHome.tsx` con ricerca e filtri Forma, `BuildImportPrototype.tsx` e `vite.config.ts` (`base: "./"`). |
| v1.4.x | Mod Card Ottagonali 45° SVG & Drawer Full-Height | Implementato `clipPath` a 45° anti-sbordamento su `WarframeModCard.tsx`, slot superiori allineati a 0px (`min-h-[20px] whitespace-nowrap`), drawer mobile `100dvh` via Portal e correzione badge Helminth Chrysalis fuchsia. |
| v1.2 – v1.3 | Calibrazione Build 1-Forma & Varianti Economiche Archon | Validati fotogramma per fotogramma slot Titania (1 Forma, Cap 2/74), Twin Basolk (0 Forma, Rift Strike + Amar), MOA Oloro (Security Override), Parazon e alternative Archon Flow/Continuity a 0 Platini. |
| v1.0.0 | Rilascio Iniziale Motore Drop & Guida Spy | Primo rilascio `warframeData.ts`, `calculator.ts` (+ test `node:test`), `GlassMechanics.tsx` e tabelle drop/mediane 30gg Warframe.market (Pavlov, Pago, Kelpie, Oceanum, Dione). |
