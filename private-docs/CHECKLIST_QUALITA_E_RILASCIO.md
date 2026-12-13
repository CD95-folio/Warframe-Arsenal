# CHECKLIST_QUALITA_E_RILASCIO — Checklist Qualità e Rilascio (Pre-Deploy)

> **Documento 06 • Controlli Operativi Pre-Publish & Privacy-First Gate**  
> Aggiornato: `2026-12-13` • Stato: `SPUNTA OBBLIGATORIA PRE-RELEASE` • Cartella: `private-docs/` (esclusa dal deploy pubblico `dist/`)

- **Funzione**: Lista di controllo operativa sequenziale su privacy (prima analisi privacy di nuovi strumenti, poi codice), coerenza testi/lingue, responsività, accessibilità e integrità tecnica prima del deploy su GitHub Pages.
- **Come si usa**: Spuntata al termine di ogni fase di sviluppo e prima di qualsiasi pubblicazione o aggiornamento su GitHub / GitHub Pages.

---

## Sequenza Controllo Finale Prima di Ogni Pubblicazione

Ogni nuovo strumento o script esterno va valutato prima sotto il profilo privacy; solo dopo aver aggiornato l’informativa si scrive il codice e si procede ai controlli visivi e tecnici.

## Fase A • Gate Privacy-First (Eseguire PRIMA di Integrare Nuovi Servizi)

| Check | Voce di Verifica Privacy & Sicurezza | Esito Atteso / Azione |
| --- | --- | --- |
| [ ] P1 | Nuovi endpoint, font, embed o API esterne chiamati dal browser sono stati censiti prima del codice? | Se sì: verificare se trasmettono IP/dati utente e aggiornare PrivacyPolicyPage.tsx |
| [ ] P2 | Zero cookie di profilazione, zero Google Analytics/Pixel e zero telemetria nascosta | Solo `warframe_theme` e `warframe_lang` in localStorage |
| [ ] P3 | Link Privacy GitHub, Google/YouTube e contatto GDPR (`daniele.celestino.1995@gmail.com`) attivi | Verificare href validi e leggibilità su Chiaro e Scuro |
| [ ] P4 | Nessuna API Key privata o segreto presente nei file client o in git history | Solo `.env.example` senza segreti reali |

## Fase B • Coerenza Testi, Lingue IT/EN & Accessibilità UI

| Check | Voce di Verifica Contenuti & UX | Strumento / Prova |
| --- | --- | --- |
| [ ] C1 | Parità totale dizionario IT/EN: nessuna chiave mancante o fallback involontario | `npx tsx --test src/i18n/i18n.test.ts` verde |
| [ ] C2 | Tutte le Mod, Arcane, Gear e Drop rispondono al click aprendo `ItemInspectorModal` | `itemAcquisitionCatalog.test.ts` + click live |
| [ ] C3 | Card video YouTube visibili e chiare (logo YouTube + miniatura + Play) con link funzionanti | Ispezione Hero + AI Importer + link `cd95-folio.github.io` |
| [ ] C4 | Navigazione accessibile da tastiera (`Tab`, `Esc` chiude drawer & modal, contrasto >= 4.5:1) | Controllo Void Dark + Orokin Light + viewport 390px |
| [ ] C5 | Esportazione PDF A4 priva di pagine bianche, spezzate o troncate in entrambi i temi | Anteprima stampa `#/build` e `#/home` -> Esporta PDF |

## Fase C • Verifiche Tecniche Finali & Confini GitHub Pages

**Comandi di Rilascio Verificati Prima del Push**

```text
npm run lint
npx --yes tsx --test src/utils/*.test.ts src/i18n/i18n.test.ts src/data/itemAcquisitionCatalog.test.ts
npm run build
ls -la dist/   # Deve contenere solo index.html, favicon.ico, assets/
```

**Controllo Branch Pubblico**

- [ ] D1 — `private-docs/`, `yt-dlp`, `thumb.jpg` esclusi dal branch pubblico / non presenti in `dist/`.
- [ ] D2 — README.md aggiornato con URL, istruzioni reali e attribuzioni Fair Use Digital Extremes / Warframe.market.
- [ ] D3 — Test manuale su preview di `dist/` (`npm run preview`) verificando refresh F5 su `#/build`, `#/progetto`, `#/privacy`.
