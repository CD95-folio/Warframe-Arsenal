# Warframe Arsenal UI — Specifiche e Guida di Stile Ufficiale

Questo documento raccoglie le regole grafiche e architetturali implementate per riprodurre fedelmente l'interfaccia Arsenal di **Warframe** (Digital Extremes) all'interno dell'applicazione web.

---

## 1. Struttura Anatomica di una Mod Card Warframe

Ogni Mod Card deve seguire questa gerarchia a livelli sovrapposti (Z-index):

```
┌──────────────────────────────────────────────────┐
│  [EXILUS / AURA NOTCH]     [DRAIN & POLARITÀ]    │  <-- Livello Top (Z-20)
│                                                  │
│   ┌──────────────────────────────────────────┐   │
│   │                                          │   │
│   │           IMMAGINE ARTWORK COMPLETA      │   │  <-- Livello Sfondo (Z-0)
│   │               (Full-Bleed 3:4)           │   │
│   │                                          │   │
│   │   ┌──────────────────────────────────┐   │   │
│   │   │ TITOLO MOD BOLD CHAKRA PETCH     │   │   │  <-- Livello Testo Sovrapposto
│   │   │ Descrizione Statistiche In-Game  │   │   │      con gradiente scuro
│   │   │ [TAG COMPATIBILITÀ: WARFRAME]    │   │   │
│   │   └──────────────────────────────────┘   │   │
│   └──────────────────────────────────────────┘   │
│        ● ● ● ● ● ● ● ●  [RANK PIP LIGHTS]        │  <-- Barra Rango Orokin (Z-20)
└──────────────────────────────────────────────────┘
```

1. **Cornice Esterna (Rarity Border)**: 
   - *Comune*: Bronzo ramato (`#8d694b`)
   - *Non Comune*: Argento argentato (`#94a3b8`)
   - *Rara*: Oro Orokin metallico (`#c5a059`) con ombra luminescente
   - *Primed*: Cornice interna oro e cornice esterna ciano Orokin (`#00e5ff`)
   - *Archon*: Arancione Narmer Tau (`#f97316`)
   - *Helminth*: Fucsia Chrysalis fluorescente (`#d946ef` / `#f0abfc`)
   - *Augment*: Viola ametista Sindacato (`#a855f7`)

2. **Drain e Polarità (Top-Right Badge)**:
   - Alloggiato in alto a destra sopra l'artwork (`top-2 right-2`).
   - Sfondo nero semitrasparente `bg-black/85` con bordo metallico coordinato.
   - Mostra il costo numerico (o `^` per Aura) seguito dal glifo della polarità:
     - `V` = Madurai
     - `—` = Naramon
     - `D` = Vazarin
     - `=` = Zenurik
     - `Y` = Penjaga
     - `r` = Unairu

3. **Indicatori di Rango (Rank Pip Lights)**:
   - Pallini rotondi posizionati sul piedistallo inferiore della carta.
   - Punti attivi: ciano fluorescente (`#00e5ff`) con `shadow-[0_0_6px_#00e5ff]`.
   - Punti inattivi: grigio scuro con bordo tenue.

---

## 2. Tipografia Ufficiale

- **Titoli Principali e Mod Names**: `Chakra Petch`, Uppercase, tracking wider (`tracking-wider` o `tracking-widest`), font-weight 700 o 800.
- **Numeri, Drain, Capacità e Statistiche**: `font-mono` (Chakra/JetBrains mono) con colori ad alto contrasto (`#ffd54f` oro, `#00ff88` verde energia piena, `#00e5ff` ciano).
- **Descrizioni Abilità e Note Tattiche**: `Inter` / Sans pulito a 11-12px per garantire massima leggibilità anche da mobile.

---

## 3. Modalità Tema Chiaro / Scuro

- **Tema Scuro (Void Arsenal — Default)**:
  - Sfondi: `#080c12`, `#0a0f18`, riflessi ciano e oro nello spazio profondo.
  - Testo: bianco e slate chiaro `#d6e2ed`.
- **Tema Chiaro (Orokin Celestial Court)**:
  - Sfondi: marmo avorio Orokin `#f1f3f7`, carte `#ffffff` o `#f8fafc`.
  - Bordi: ottone lucido e ardesia `#cbd5e1`.
  - Testo: carbone scuro profondo `#0f172a` con accenti in oro lucido `#b48324`.

---

## 4. Come Usare il File nel Codice

Tutti i token e classi possono essere importati da:
```ts
import { WARFRAME_COLORS, MOD_RARITY_THEMES, POLARITIES, WARFRAME_UI_PRESETS } from '../styles/warframeDesignSystem';
```
