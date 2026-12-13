# MAPPA_TECNICA_E_PIPELINE — Mappa Tecnica e Pipeline (Code & Build)

> **Documento 03 • Architettura Moduli, Schema Dati, Test & Deploy**  
> Aggiornato: `2026-12-13` • Stato: `ARCHITETTURA • TEST • GH PAGES` • Cartella: `private-docs/` (esclusa dal deploy pubblico `dist/`)

- **Funzione**: Descrive l’architettura modulare del codice, gli schemi dati separati dalla UI, le suite di test unitari e l’intera pipeline di build e pubblicazione su GitHub Pages.
- **Come si usa**: Letta il giorno 1 da qualsiasi sviluppatore o AI subentrante in manutenzione per orientarsi subito tra i moduli, aggiornare i dati ed eseguire compilazione/test senza rompere l’impianto.

---

## Separazione Netta: Dati Puri / Logica / Componenti / Stampa

Tutta la matematica probabilistica, risoluzione mod, parsing video, cataloghi acquisizione e traduzioni vive in moduli TypeScript puri testabili in millisecondi con Node, separata dalla presentazione React.

## 1. Architettura a 4 Strati & Flusso Applicativo

| Strato | File Chiave | Responsabilità Esatta | Dipendenze |
| --- | --- | --- | --- |
| Shell & Router | src/App.tsx, Navbar.tsx | Hash routing (#/home, #/build, #/import-prototype, #/progetto, #/privacy), tema light/dark, modal/inspector providers | LanguageContext, ItemInspectorContext |
| Dati & Traduzioni | warframeData.ts, warframeDataEn.ts, itemAcquisitionCatalog.ts, about.ts, translations.ts | Tipi canonici, iconografia CDN, rotazioni Spy, info autore/privacy e dizionario IT/EN type-safe | Nessuna dipendenza DOM/React |
| Motori Puri (Utils) | buildCatalog.ts, calculator.ts, modResolver.ts, videoUtils.ts, langUtils.ts | Filtri catalogo, confidenza drop 50–99%, risoluzione ModItem per stampa/AI, estrazione ID YouTube, init lingua | Solo moduli dati puri (testati con node:test) |
| UI & Print Engine | *ModGrid.tsx, WarframeModCard.tsx, VideoReferenceCard.tsx, ItemInspectorModal.tsx, TitaniaPrintCarousel.tsx, BuildPrintDossier.tsx | Rendering interattivo a schermo + viste gemelle .print-only A4 a pagine fisse | Tailwind v4, warframeDesignSystem.ts |

## 2. Schemi Dati Separati (Personalizzabili Senza Toccare UI)

### BuildSummary & ItemInspectionInfo (SCHEMA BUILD & ITEM)

- BuildSummary (src/utils/buildCatalog.ts): id, name, category, formaCount, capacityUsed/Max, helminthSkill, keyMods[], videoUrl, stats, whyItWorks, howItWorks[].
- Localizzazione EN separata in `BUILD_TRANSLATIONS_EN` fusa via `getLocalizedBuild(build, lang)`.
- ItemAcquisitionInfo (`src/data/itemAcquisitionCatalog.ts`): associa ogni nome Mod/Arcane/Gear/Drop a `whatItDoes`, `tacticalRole`, `whereToGet`, `marketTip` bilingue.
- Author & Legal (`src/data/about.ts`): centralizza `AUTHOR_PORTFOLIO_URL`, `PRIVACY_CONTACT` e `EXTERNAL_PRIVACY_LINKS`.

### Copertura Automatica via node:test + tsx (6 SUITE TEST UNITARI (20+ ASSERZIONI))

- calculator.test.ts: rendimenti Platino e confronto Lua Pavlov Caveau A vs A+B+C.
- buildCatalog.test.ts: validazione schede, filtri categoria/Forma/ricerca, deep-link #/home?build=.
- modResolver.test.ts: normalizzazione chiavi mod, Drain Aura negativo, output stampa 8+2 slot.
- videoUtils.test.ts: watch?v=, youtu.be, shorts e rifiuto thumbnail finte.
- i18n.test.ts + itemAcquisitionCatalog.test.ts: parità chiavi IT/EN e copertura al 100% di mod, arcane, gear e drop.

## 3. Pipeline Comandi Build, Test & Deploy GitHub Pages

**Sequenza Operativa di Manutenzione & Pubblicazione**

```text
# 1. Controllo tipi statico TypeScript
npm run lint

# 2. Esecuzione completa suite test unitari (deve essere 100% verde)
npx --yes tsx --test src/utils/*.test.ts src/i18n/i18n.test.ts src/data/itemAcquisitionCatalog.test.ts

# 3. Build di produzione ottimizzato (Vite base: './' -> dist/)
npm run build

# 4. Rigenerazione opzionale dei PDF privati (solo in locale / repo privato)
node private-docs/generate-brand-book.mjs
node private-docs/generate-governance-docs.mjs
```

**Note Deploy GitHub Pages**

- `vite.config.ts` imposta `base: "./"` per supportare sia root domain (`cd95-folio.github.io`) che subpath (`/warframe-arsenal/`).
- Il routing basato su Hash (`window.location.hash`) previene errori HTTP 404 al ricaricamento pagina su hosting statico privo di rewrite server.
- `npm run build` emette esclusivamente `dist/` includendo `index.html`, bundle JS/CSS e `public/favicon.ico`: nessuna cartella `private-docs/` finisce nel bundle pubblico.
