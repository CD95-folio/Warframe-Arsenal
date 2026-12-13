# MAPPA_FILE_E_CONFINI — Mappa File e Confini (Repo Inventory)

> **Documento 04 • Inventario Repository, Confine Pubblico/Privato & Esportazione**  
> Aggiornato: `2026-12-13` • Stato: `CONFINI REPO • PRE-PUBLISH` • Cartella: `private-docs/` (esclusa dal deploy pubblico `dist/`)

- **Funzione**: Inventario esatto del repository (percorso, contenuto e stato), confine netto tra file pubblici pubblicati vs documentazione privata/bozze e guida sintetica per esportare il modello.
- **Come si usa**: Usata da AI e autore per orientarsi al volo nella struttura delle cartelle e come verifica pre-publish per impedire la pubblicazione di file privati, binari o bozze inutili.

---

## Controllo Assoluto Prima del Push Pubblico

Mantieni una distinzione rigorosa fra sorgenti applicativi compilati in dist/, metadati pubblici del repository e strumenti/documentazione interna residente in private-docs/.

## 1. Inventario Completo delle Cartelle Principali

| Percorso | Contenuto Principale | Stato Pubblicazione |
| --- | --- | --- |
| index.html, public/favicon.ico, public/assets/ | Entry HTML, metadati OG, favicon ufficiale | PUBBLICO (copiato/processato in dist/) |
| src/components/ (19 file) | Navbar, BuildCatalogHome, *ModGrid, ModCard, PrintCarousels, ItemInspector, VideoCard, ProjectSectionPage, PrivacyPolicyPage | PUBBLICO (compilato in bundle JS) |
| src/data/, src/utils/, src/i18n/, src/styles/ | Schemi dati puri, traduzioni IT/EN, token stile, calcolatori e 6 test *.test.ts | PUBBLICO (solo codice runtime; *.test.ts ignorati da Vite) |
| README.md, package.json, vite.config.ts, tsconfig.json, .gitignore, .env.example | Documentazione repo GitHub e config build | PUBBLICO (su repo GitHub; non serviti sul sito dist/) |
| private-docs/ (Brand Book, 9 doc + script .mjs) | Manuali PDF/MD governance, Brand Book tecnico e generatori locali | SOLO PRIVATO — rimuovere prima di push su repo pubblico |
| thumb.jpg, yt-dlp, favicon.ico (root) | Residui temporanei di ispezione locale in root (non importati dal codice) | SCARTO / LOCALE — non includere nel branch pubblico |
| src/components/ProjectAndPlatformSection.tsx | Componente precedente non importato (sostituito da ProjectSectionPage + PrivacyPolicyPage) | LEGACY — candidabile a rimozione di pulizia |

## 2. Confine Netto: Pubblico vs Privato vs Temporaneo

### Deploy Branch gh-pages / Actions Artifact (SE PUBBLICHI SOLO DIST/ (GH-PAGES))

- Il comando `npm run build` genera `dist/` contenente unicamente `index.html`, `favicon.ico` e `assets/*.js|css`.
- `private-docs/`, `yt-dlp`, `thumb.jpg` e `*.test.ts` NON entrano in `dist/`.
- Sicuro anche se il codice sorgente resta in una repository privata e pubblichi solo l’artifact `dist/`.

### Pulizia Obbligatoria Pre-Push Pubblico (SE RENDI PUBBLICO L’INTERO REPO)

- 1. Rimuovi o sposta fuori branch pubblico l’intera cartella `private-docs/`.
- 2. Elimina `yt-dlp`, `thumb.jpg` e il duplicato `favicon.ico` dalla root (tieni solo `public/favicon.ico`).
- 3. Verifica `.gitignore`: aggiungi `private-docs/`, `.playwright-cli/` se mantieni il repo misto in locale.
- 4. Controlla con `git status` che nessuna chiave `.env` reale sia tracciata.

## 3. Guida Sintetica all’Esportazione del Modello per Nuovi Progetti

**Riuso Rapido Template (5 Passi)**

```text
1. Clona il repo mantenendo intatti App.tsx, Navbar.tsx, ItemInspectorModal.tsx, index.css
2. Sostituisci public/favicon.ico, index.html (titolo/meta OG) e README.md
3. Aggiorna src/styles/warframeDesignSystem.ts con i colori del nuovo progetto
4. Popola src/data/about.ts (portfolio + contatto privacy) e i cataloghi in src/data/ + src/utils/
5. Esegui lint + test + build e rigenera private-docs/ per il nuovo dominio
```

**Vantaggio della Struttura Modulare**

- La separazione tra motore UI (`src/components/`) e schemi dati (`src/data/`, `src/utils/`) consente di clonare l’impianto completo in un nuovo progetto cambiando solo i file di configurazione e stile senza riscrivere layout, modal, tema o export PDF.
