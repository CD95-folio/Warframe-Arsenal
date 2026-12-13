# DIARIO_STATO_E_DECISIONI — Diario Stato e Decisioni (Decision Log)

> **Documento 07 • Snapshot Attuale, Decisioni Chiuse & Punti Aperti**  
> Aggiornato: `2026-12-13` • Stato: `STATO: READY FOR GH PAGES • v1.9.0` • Cartella: `private-docs/` (esclusa dal deploy pubblico `dist/`)

- **Funzione**: Fotografa lo stato esatto del progetto, registra in forma numerata le decisioni chiuse con la loro motivazione e tiene tracciati gli unici punti aperti residui.
- **Come si usa**: Aggiornato a ogni snodo decisionale per evitare che l’autore o una futura AI ridiscutano o ribaltino scelte architetturali e grafiche già consolidate.

---

## Fotografia Attuale: Piattaforma Completa Pronta al Rilascio Statico

Tutte le viste core (Catalogo Build, Guida Titania Spy 1-Forma, Item Inspector, Card Video YouTube, Prototipo AI Importer, Sezione Autore/Progetto, Privacy Policy GDPR, Export PDF A4, IT/EN) sono implementate, testate e pronte per GitHub Pages.

## 1. Registro Numerato delle Decisioni Chiuse (Non Ridiscutere)

| ID Decisione | Scelta Consolidata | Motivazione Tecnica / Prodotto |
| --- | --- | --- |
| DEC-01 | Filosofia "1-Forma Budget Truth" vs Endgame Inflation | Mostrare con dati verificati come setup accessibili battano o eguaglino build da 5-6 Forma super costose. |
| DEC-02 | Doppio Tema Nativo: Void Scuro + Orokin Chiaro adattivo | Soddisfa sia la lettura immersiva in stile Arsenal sia la stampa/lettura diurna ad alto contrasto (sky-800/emerald-800 su chiaro). |
| DEC-03 | Export PDF A4 a "Carosello Informativo" dedicato | Stampare la UI web verticale generava 13 pagine spezzate; slide fisse `281mm` garantiscono 4 pagine dense per Titania e 2 per le altre build. |
| DEC-04 | Zero Backend Attivo in Fase 1 (SPA + Hash Routing + base ./) | Permette hosting gratuito immediato su GitHub Pages senza costi server né errori 404 al refresh. |
| DEC-05 | Localizzazione Bilingue Nativa IT/EN senza Google Translate | Dizionario `translations.ts` + auto-detect lingua browser + `<html lang>` + query `?lang=` evitano traduzioni automatiche rotte sui termini di gioco. |
| DEC-06 | Item Inspector Cliccabile Universale (Cosa Fa & Dove Trovarlo) | Rende ogni Mod, Arcane, Gear e Drop autoesplicativo senza appesantire le Mod Card con muri di testo. |
| DEC-07 | Valorizzazione Riferimenti Video con YouTube Card 16:9 | Un link testuale piccolo passava inosservato; `VideoReferenceCard` evidenzia fonte e autore con logo YouTube e thumbnail reale. |
| DEC-08 | Privacy Zero-Tracking Trasparente con `localStorage` locale | Solo preferenze tema/lingua salvate sul dispositivo; nota esplicita su GitHub Pages IP logs, Google/YouTube e contatto GDPR `daniele.celestino.1995@gmail.com`. |
| DEC-09 | Separazione Netta `private-docs/` dal Sito Pubblico | Brand Book e i 9 documenti di governance restano privati/locali; solo l’app compilata viene pubblicata online. |

## 2. Punti Ancora Aperti Prima / Dopo il Lancio

### Pulizia File Locali in Root Prima del Push Pubblico (APERTO • PRE-PUBLISH (BASSO IMPATTO))

- Valutare rimozione manuale di `yt-dlp`, `thumb.jpg` e `favicon.ico` duplicato in root (non finiscono in `dist/`, ma sporcano un eventuale repo pubblico).
- Opzionale: eliminare il file legacy inutilizzato `src/components/ProjectAndPlatformSection.tsx`.
- Rimuovere o escludere `private-docs/` dal branch pubblico GitHub prima di abilitare la visibilità pubblica del repo.

### Evoluzione Verso Piattaforma 2.0 (APERTO • FASE FUTURA (FUORI PERIMETRO v1.x))

- Eventuale introduzione di backend reale per AI Importer (Gemini), database utenti e sync automatico Warframe.market è isolata in `ROADMAP_E_INTEGRAZIONI`.
- Fino a nuova decisione esplicita dell’autore, l’applicazione resta 100% statica, gratuita e priva di account.
