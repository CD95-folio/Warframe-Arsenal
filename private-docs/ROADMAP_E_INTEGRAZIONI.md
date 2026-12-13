# ROADMAP_E_INTEGRAZIONI — Roadmap e Integrazioni (Funzioni Future)

> **Documento 09 • Backlog Opzionale Fuori Perimetro Attuale**  
> Aggiornato: `2026-12-13` • Stato: `FUORI PERIMETRO ATTUALE — NON IMPLEMENTARE SENZA OK` • Cartella: `private-docs/` (esclusa dal deploy pubblico `dist/`)

- **Funzione**: Raccoglie in un contenitore separato le idee evolutive (Piattaforma 2.0) fuori dal perimetro attuale, definendo per ciascuna i vincoli preliminari obbligatori da verificare prima di scrivere codice.
- **Come si usa**: Usato per mantenere pulito e leggero il progetto attivo impedendo alle AI di introdurre backend, database o funzionalità non richieste durante la manutenzione ordinaria.

---

## Confine di Sicurezza Contro Feature Creep

Le voci seguenti descrivono l’orizzonte "Piattaforma 2.0" già illustrato nella sezione Visione dell’app, ma sono esplicitamente congelate finché l’autore non ne approverà fase, stack e impatti legali/privacy.

## Idee Future & Vincoli Preliminari Obbligatori

| Iniziativa Futura (Piattaforma 2.0) | Valore Atteso | Vincoli Preliminari Obbligatori Prima dell’Implementazione |
| --- | --- | --- |
| F1. AI Build Engine Reale (Gemini Server-Side) | Parsing reale da prompt naturale, screenshot Arsenal o URL YouTube/Overframe in schema BuildSummary JSON | 1) Richiede backend Node/Express o Cloud Function (GitHub Pages solo statico non basta); 2) API key Gemini SOLO lato server (`process.env`); 3) Output vincolato a JSON Schema per non alterare la UI; 4) Aggiornare Privacy Policy per invio prompt/immagini. |
| F2. Database Utenti, Voti & Profili Creator | Salvataggio build pubbliche condivisibili, votazioni community e profili creator verificati | 1) Scelta DB ospitato (Cloud SQL Postgres o Firebase Firestore); 2) Auth sicura (Discord/Google OAuth); 3) Regole sicurezza/permessi lato server; 4) Adeguamento completo Privacy GDPR (base giuridica, cancellazione account). |
| F3. Worker Live Sync Warframe.market (24h) | Aggiornamento automatico quotidiano mediane 30gg in Platino | 1) Job asincrono server-side con rate limiting rispettoso delle API Warframe.market; 2) Cache locale/CDN con timestamp visibile; 3) Fallback ai valori statici in caso di API offline. |
| F4. Visual Arsenal Builder Drag-and-Drop | Composizione interattiva mod con calcolo live Capacità, Polarità, Forma e Stats Warframe | 1) Estendere motore matematico puro in `src/utils/` con unit test prima della UI; 2) Rispettare esattamente geometria `WarframeModCard` e contrasti Chiaro/Scuro. |
| F5. Player Video Inline Privacy-Enhanced | Apertura video YouTube in modale `youtube-nocookie.com` dentro l’app | 1) Attivazione SOLO su click esplicito dell’utente (zero caricamento automatico iframe al page load); 2) Verifica `PrivacyPolicyPage` e banner informativo pre-caricamento verso Google/YouTube. |

## Regola Operativa per AI & Sviluppatori

### Quando Non Toccare Questa Roadmap (REGOLA DI BLOCCO)

- Durante fix bug, aggiunta di nuove build al catalogo statico, aggiornamenti testi IT/EN o export GitHub Pages, ignorare completamente le voci F1–F5.
- Non aggiungere SDK backend, client DB, pacchetti auth o chiamate AI reali senza mandato esplicito dell’autore.

### Procedura di Promozione in Sviluppo Attivo (QUANDO ATTIVARE UNA VOCE)

- 1. L’autore approva l’iniziativa e l’hosting backend necessario.
- 2. Si soddisfano prima i vincoli Privacy & Sicurezza (`CHECKLIST_QUALITA_E_RILASCIO` Fase A).
- 3. La decisione viene registrata in `DIARIO_STATO_E_DECISIONI` prima di scrivere codice.
