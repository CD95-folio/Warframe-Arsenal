# BLUEPRINT_STILE_E_UI — Blueprint Stile e UI (1:1 Design Spec)

> **Documento 01 • Specifica Tecnica Design System & Componenti**  
> Aggiornato: `2026-12-13` • Stato: `LEGGERE PRIMA DI TOCCARE UI/CSS` • Cartella: `private-docs/` (esclusa dal deploy pubblico `dist/`)

- **Funzione**: Specifica tecnica 1:1 di stile, token cromatici, temi e contrasti WCAG, geometrie dei componenti Mod Card/Video/Modal e agganci isolati per caratterizzare i progetti derivati.
- **Come si usa**: Creato insieme al design iniziale; lettura obbligatoria per qualsiasi AI o sviluppatore prima di modificare UI, stili o CSS al fine di impedire regressioni visive.

---

## Invarianti Grafici: Void Scuro + Orokin Chiaro

Ogni modifica visiva deve consumare esclusivamente i token centralizzati e rispettare le regole di allineamento 0px, gli smussi Tenno 45° e la resa identica a schermo e su PDF A4.

## 1. Registro Token Cromatici (WARFRAME_COLORS)

| Token / Contesto | Void Scuro (Default) | Orokin Chiaro (light-theme) | Uso Vincolante |
| --- | --- | --- | --- |
| Sfondo Principale | #080c12 (Deep Void) | #f1f3f7 (Orokin Marble) | Background root App.tsx + @media print body |
| Superficie Card | #070b12 / #0a0f18 | #ffffff / #f8fafc | Pannelli schede, modal ItemInspector, drawer |
| Accento Oro Orokin | #ffd54f / #c5a059 | #8d6928 / #b48324 | Titoli sezione, bordi Rare, bottoni CTA primari |
| Accento Ciano Tenno | #00e5ff / #38bdf8 | #0369a1 (Sky Deep) | MAI usare #00e5ff su sfondo chiaro (illeggibile) |
| Accento Verde Emerald | #00ff88 / #34d399 | #047857 (Emerald 800) | Efficienza, resa Platino/ora, stato attivo |
| Helminth Chrysalis | #d946ef / #e879f9 / #581c87 | Badge dedicato Fucsia | Obbligatorio su ogni abilità infusa Helminth |

## 2. Palette Rarità Mod Card & Polarità

### 7 Cornici Metalliche Ufficiali (MOD_RARITY_THEMES)

- Common (Bronzo): #8d694b / #5a4231 — testo #e5cfb8
- Uncommon (Argento): #94a3b8 / #64748b — testo #f1f5f9
- Rare (Oro Orokin): #c5a059 / #8d6928 — titolo #ffd54f
- Primed (Orokin Primed): #00e5ff + bordo interno #c5a059
- Archon (Kahl Narmer): #f97316 / #c2410c — titolo #ffedd5
- Augment (Sindacato): #a855f7 / #6b21a8 — titolo #f3e8ff
- Helminth (Infusa): #f0abfc / #d946ef — titolo #fdf4ff

### Glifi Polarità & Scala Font (POLARITIES & TIPOGRAFIA)

- V Madurai (Danno) • — Naramon (Utility/Eff.) • D Vazarin (Difesa)
- = Zenurik (Energia) • Y Penjaga (Compagno) • r Unairu • ❖ Universale
- Titoli & Header: Chakra Petch (700/800, uppercase, tracking-wider)
- HUD & Compatibilità: Rajdhani (600/700) • Corpo: Inter (11–14px)
- Metriche, Drain, % Drop & Snippet: JetBrains Mono (tabular numbers)

## 3. Geometrie Componenti & Classi Critiche

**src/index.css + WarframeModCard.tsx + VideoReferenceCard.tsx**

```text
.tenno-corner     { clip-path: polygon(0 8px, 8px 0, calc(100% - 8px) 0, ...); }
.tenno-corner-lg  { clip-path: polygon(0 16px, 16px 0, calc(100% - 16px) 0, ...); }
.mod-card-shape   { clip-path: polygon(0 12px, 12px 0, calc(100% - 12px) 0, ...); }
/* Allineamento slot superiori (Aura/Exilus/Parazon): scarto 0px garantito */
<div className="min-h-[20px] flex items-center justify-between gap-1 whitespace-nowrap" />
/* Carosello Stampa A4 Strict */
.print-carousel-sheet { height: 281mm; max-height: 281mm; overflow: hidden; break-after: page; }
```

**Regole Geometriche Non Negoziabili**

- Z-Index Mod Card (4 livelli): Z-0 artwork full-bleed in clip-path ottagonale 45°, Z-10 top/bottom badge & testo, Z-20 cornice SVG bevel viewBox="0 0 220 340" + Rank Pips #00e5ff.
- Allineamento Slot Superiori: tutte le griglie con mod card sopra/affiancate usano `items-end` + intestazione `min-h-[20px] whitespace-nowrap` per evitare slittamenti verticali.
- VideoReferenceCard: variante `hero` (w-full lg:w-[445px]) e `banner` con YouTubeLogoIcon SVG dedicata (#FF0000), miniatura 16:9 e CTA ad alto contrasto.
- Modali & Drawer: `ItemInspectorModal` e drawer mobile Navbar renderizzati esclusivamente via `createPortal(..., document.body)` con altezza `100dvh` e chiusura con `Esc`.
- Regola Stampa A4: `.no-print` nasconde navigazione e widget web; `.print-only` mostra `TitaniaPrintCarousel` (4 fogli) o `BuildPrintDossier` (2 fogli) mantenendo il tema attivo.

## 4. Agganci Isolati per Personalizzare Altri Progetti (Template Hooks)

| Livello Hook | Dove Agire | Cosa Cambiare per Nuovo Progetto | Cosa Resta Intoccato |
| --- | --- | --- | --- |
| Palette & Accenti | src/styles/warframeDesignSystem.ts | Solo chiavi colore in WARFRAME_COLORS e MOD_RARITY_THEMES | Classi layout griglie e @media print CSS |
| Font & Smussi | index.html + src/index.css | Google Fonts link e angoli polygon(...) Tenno/Custom | Regole .print-carousel-sheet (281mm) e .no-print |
| Dati Autore & Brand | src/data/about.ts + metadata.json | AUTHOR_PORTFOLIO_URL, PRIVACY_CONTACT, titolo e favicon | Struttura card ProjectSectionPage & PrivacyPolicyPage |
| Schemi & Testi UI | src/i18n/translations.ts + buildCatalog.ts | Voci dizionario IT/EN e array schede/progetti | Navbar drawer portal, mod card SVG, modale Inspector |
