# GUIDA_BRAND_E_ASSET — Guida Brand e Asset (Comunicazione & Media)

> **Documento 02 • Identità, Media, Metadati Social & Fonti Esterne**  
> Aggiornato: `2026-12-13` • Stato: `IDENTITÀ • MEDIA • METADATI` • Cartella: `private-docs/` (esclusa dal deploy pubblico `dist/`)

- **Funzione**: Definisce identità del progetto, tono di voce editoriale, uso corretto di loghi/immagini/video, metadati social/HTML e regole operative su risorse e servizi esterni.
- **Come si usa**: Riferimento fisso per testi UI, grafiche, icone e coerenza comunicativa; si aggiorna solo al variare di brand, asset multimediali o collegamenti esterni.

---

## Identità Warframe Arsenal: Precisione + Godibilità

Comunica scelte ingegneristiche verificabili ("1 solo Forma basta", "mediane reali 30gg") con linguaggio chiaro e asciutto, evitando hype vuoto, gergo speculativo o consigli costosi superflui.

## 1. Identità Verbale & Tono di Voce

### Regole di Scrittura IT & EN (VOCE & STILE)

- Titoli brevi e scandibili in stile HUD tattico (es. "Protocollo Dati Verificati").
- Numeri sempre espliciti e verificabili: probabilità DE (es. 11.28%), mediane Platino (30gg), tempo in secondi.
- Parità bilingue totale: i nomi ufficiali di gioco in-game (Mod, Arcane, Nodi, Abilità) restano in inglese canonico; spiegazioni e UI commutano tra IT e EN.
- Zero claim ingannevoli nella Privacy: descrivi sempre esattamente quali asset esterni contatta il browser.

### Uso Corretto del Logo & Asset Locali (LOGHI & ICONE DI SISTEMA)

- Favicon ufficiale in `public/favicon.ico`: referenziata SEMPRE in percorso relativo `./favicon.ico` (compatibile con sottocartelle GitHub Pages).
- Header stampa PDF (`BuildPrintDossier`, `TitaniaPrintCarousel`) usa `./favicon.ico` incorniciato in Oro Orokin `#c5a059`.
- Icona YouTube proprietaria (`YouTubeLogoIcon`): badge rosso #FF0000 SVG inline con triangolo bianco, affiancato a Play + ExternalLink.
- Vietato inserire watermark pubblicitari o placeholder generici al posto di asset WFCD.

## 2. Asset Esterni, CDN Immagini & Video YouTube

| Servizio / Risorsa Esterna | Endpoint / Modulo | Regola d’Uso & Sicurezza | Fallback / Resilienza |
| --- | --- | --- | --- |
| WFCD Warframe Items CDN | raw.githubusercontent.com/wfcd/warframe-items/... | Usare sempre referrerPolicy="no-referrer" e percorsi ufficiali verificati | onError -> AbilityStrengthMod.jpg / icona locale |
| YouTube Thumbnails | i.ytimg.com/vi/<ID>/hqdefault.jpg | Richiedere miniatura SOLO se ID YouTube valido a 11 caratteri (videoUtils.ts) | Gradiente Void + Play icon su thumbnail assente o fallita |
| Link Video YouTube | youtube.com/watch?v=... via VideoReferenceCard | Sempre target="_blank" rel="noopener noreferrer" con attribution autore | Mai usare embed autoplay non dichiarati in Privacy |
| Google Fonts CDN | fonts.googleapis.com (Chakra Petch, Rajdhani, Inter) | Caricamento statico da index.html; coerente con menzione Google in Privacy | Stack system sans-serif fallback (-apple-system, Roboto) |
| Economia & Builder Esterni | Warframe.market, Overframe.gg, Digital Extremes | Riferimenti testuali/link a scopo didattico & Fair Use | Mediane annotate con data rilevazione (Nov 2026) |

## 3. Metadati HTML, Social Cards & Stato PWA

**index.html + metadata.json + LanguageContext.tsx**

```text
<link rel="icon" type="image/x-icon" href="./favicon.ico" />
<meta property="og:type" content="website" />
<meta name="twitter:card" content="summary_large_image" />
<!-- Document title sincronizzato dinamicamente con IT / EN -->
document.documentElement.lang = lang; // 'it' | 'en'
```

**Coerenza Metadati & Social**

- index.html e metadata.json mantengono nome, descrizione e OpenGraph coerenti al progetto (senza cambiare nome in `metadata.json` dopo il primo rilascio).
- LanguageContext aggiorna dinamicamente `<html lang>` e `<title>` al cambio lingua IT/EN impedendo il popup automatico di Google Translate.
- PWA: attualmente SPA statica pura (nessun Service Worker né manifest offline abilitato finché non richiesto esplicitamente).
