import {
  ArcaneItem,
  CDN_BASE,
  GearTool,
  ModItem,
  ModPolarity,
} from './warframeData';
import type { AppLang } from '../i18n/langUtils';
import {
  MOD_CATALOG_DB,
  normalizeModLookupKey,
  resolveModItem,
} from '../utils/modResolver';

export type InspectorItemPayload =
  | { kind: 'mod'; mod: ModItem }
  | { kind: 'mod-name'; modName: string }
  | { kind: 'arcane'; arcane: ArcaneItem }
  | { kind: 'gear'; gear: GearTool }
  | { kind: 'equipment'; id: 'titania-prime' | 'twin-basolk' | 'moa-oloro' | 'parazon' }
  | {
      kind: 'drop';
      itemName: string;
      rarity?: string;
      chance?: number;
      medianPlat?: number;
      platRange?: string;
      nodeContext?: string;
      notes?: string;
    };

export interface ItemKnowledge {
  id: string;
  title: string;
  categoryBadge: string;
  rarityBadge?: string;
  imageUrl?: string;
  polarityLabel?: string;
  drainLabel?: string;
  rankLabel?: string;
  whatItDoes: string;
  tacticalRole: string;
  whereToGet: string[];
  marketValue: string;
  farmingTip?: string;
}

interface BilingualAcquisitionEntry {
  whatItDoes?: { it: string; en: string };
  tacticalRole: { it: string; en: string };
  whereToGet: { it: string[]; en: string[] };
  marketValue: { it: string; en: string };
  farmingTip?: { it: string; en: string };
  imageUrl?: string;
  categoryBadge?: { it: string; en: string };
  rarityBadge?: string;
}

function getPolarityLabel(polarity: ModPolarity, lang: AppLang): string {
  switch (polarity) {
    case 'madurai':
      return 'Madurai (V)';
    case 'vazarin':
      return 'Vazarin (D)';
    case 'naramon':
      return 'Naramon (—)';
    case 'zenurik':
      return 'Zenurik (=)';
    case 'penjaga':
      return 'Penjaga (Y)';
    default:
      return lang === 'en' ? 'Universal (⯎)' : 'Universale (⯎)';
  }
}

function normalizeKnowledgeKey(raw: string): string {
  const cleaned = normalizeModLookupKey(raw)
    .replace(/\b(standard|max|prime|blueprint)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned;
}

const MOD_ACQUISITION_DB: Record<string, BilingualAcquisitionEntry> = {
  // === AURA MODS ===
  'pistol amp': {
    tacticalRole: {
      it: 'Aumenta del +27% il danno delle pistole ed è compatibile con le Dex Pixia di Titania e le Regulators di Mesa.',
      en: 'Adds +27% Pistol Damage for the squad, boosting Titania Dex Pixia and Mesa Regulators output.',
    },
    whereToGet: {
      it: [
        'Negozio Nightwave (Cred Offerings) a rotazione settimanale — costo 20 Cred Nightwave',
        'Scambio tra giocatori su Warframe.market',
      ],
      en: [
        'Nightwave Cred Offerings store (rotating weekly stock — 20 Nightwave Creds)',
        'Player trading via Warframe.market',
      ],
    },
    marketValue: {
      it: '~10 - 15 Platini (Warframe.market) o Gratis con Cred Nightwave',
      en: '~10 - 15 Platinum (Warframe.market) or Free via Nightwave Creds',
    },
    farmingTip: {
      it: 'Ha polarità Madurai (V) nativa che coincide con Titania e Mesa: garantisce subito +14 di capacità senza Forma.',
      en: 'Matches native Madurai (V) polarity on Titania & Mesa—grants full +14 Capacity immediately.',
    },
  },
  'brief respite': {
    tacticalRole: {
      it: 'Aura fondamentale per lo shield-gating attivo: ogni lancio di abilità rigenera Scudi istantaneamente.',
      en: 'Core Shield-Gating Aura: every ability cast immediately restores Shields.',
    },
    whereToGet: {
      it: [
        'Drop garantito dagli Spettri del Bosco d’Argento (Knave Specter — Altare sulla Terra con Apotic Tramonto)',
        'Scambio tra giocatori',
      ],
      en: [
        'Drops from The Silver Grove Apothic Specters (Knave Specter on Earth via Nightfall Apothic)',
        'Player trading',
      ],
    },
    marketValue: { it: '~15 - 20 Platini', en: '~15 - 20 Platinum' },
  },
  'steel charge': {
    tacticalRole: {
      it: 'Unica Aura a conferire +18 di capacità invece di +14, perfetta per evitare Forma extra.',
      en: 'Only Aura granting +18 Capacity instead of +14—saves Forma on capacity-tight builds.',
    },
    whereToGet: {
      it: ['Negozio Nightwave (Cred Offerings) per 20 Cred', 'Scambio rapido tra Tenno'],
      en: ['Nightwave Cred Offerings (20 Creds)', 'Quick Tenno trading'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'enemy radar': {
    tacticalRole: {
      it: 'Rivela i nemici sulla minimappa senza occupare slot su compagno o Exilus.',
      en: 'Reveals enemies on the minimap without spending Warframe Exilus or Companion slots.',
    },
    whereToGet: {
      it: ['Negozio Nightwave (Cred Offerings)', 'Conversione Mod (Transmutazione)'],
      en: ['Nightwave Cred Offerings', 'Mod Transmutation'],
    },
    marketValue: { it: '~8 - 12 Platini', en: '~8 - 12 Platinum' },
  },
  'corrosive projection': {
    tacticalRole: {
      it: 'Riduce l’armatura base di tutti i nemici in mappa (-18%), amplificando i danni ad area e delle abilità.',
      en: 'Strips -18% base Armor from all enemies across the map, multiplying ability & AoE damage.',
    },
    whereToGet: {
      it: ['Negozio Nightwave (Cred Offerings) a rotazione settimanale', 'Scambio su Warframe.market'],
      en: ['Nightwave Cred Offerings weekly rotation', 'Warframe.market player trading'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'sprint boost': {
    tacticalRole: {
      it: 'Aumenta la velocità di movimento di base e lo sprint in speedrun/fessure.',
      en: 'Boosts base sprint speed across Capture, Relic Fissure, and speedrun clears.',
    },
    whereToGet: {
      it: ['Negozio Nightwave (Cred Offerings) — 20 Cred', 'Scambio su Warframe.market'],
      en: ['Nightwave Cred Offerings (20 Creds)', 'Warframe.market trading'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'dead eye': {
    tacticalRole: {
      it: 'Moltiplicatore base Fucili di Precisione per one-shottare gli arti (sinovie) degli Eidolon.',
      en: 'Base Sniper damage Aura multiplier for one-shotting Eidolon synovia limbs.',
    },
    whereToGet: {
      it: ['Negozio Nightwave (Cred Offerings) a rotazione'],
      en: ['Nightwave Cred Offerings rotation'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  aerodynamic: {
    tacticalRole: {
      it: 'Riduce i danni subiti mentre sei in aria (+24%) — sinergia diretta con il volo perenne in Razorwing.',
      en: 'Reduces airborne incoming damage (+24%) — natural synergy with constant Razorwing flight.',
    },
    whereToGet: {
      it: ['Negozio Nightwave (Cred Offerings)', 'Rotazione Taglie/Arbitration store'],
      en: ['Nightwave Cred Offerings', 'Arbitration Honors Shop'],
    },
    marketValue: { it: '~15 - 20 Platini', en: '~15 - 20 Platinum' },
  },
  'growing power': {
    tacticalRole: {
      it: 'Concede +25% Potenza Abilità attivabile sparando un colpo con effetto di stato prima di lanciare Razorwing (snapshotting).',
      en: 'Grants +25% Ability Strength triggered by weapon status procs—great for snapshotting Razorwing.',
    },
    whereToGet: {
      it: ['Spettri del Bosco d’Argento (Knave Specter — Altare sulla Terra con Apotic Tramonto)'],
      en: ['Silver Grove Specter (Knave Specter — Nightfall Apothic on Earth)'],
    },
    marketValue: { it: '~30 - 40 Platini', en: '~30 - 40 Platinum' },
  },

  // === EXILUS & DRIFT / MOBILITY ===
  preparation: {
    tacticalRole: {
      it: 'Garantisce il 100% di Energia Massima già piena al secondo 0:00 dello spawn: elimini completamente le pastiglie energia ad inizio run.',
      en: 'Fills 100% Max Energy at 00:00 mission spawn—zero Energy Restores or Zenurik waiting needed.',
    },
    whereToGet: {
      it: [
        'Negozio Arbitrati (Arbiters of Hexis — qualsiasi Stazione Tenno) per 30 Essenza Vitus',
        'Scambio tra giocatori su Warframe.market',
      ],
      en: [
        'Arbitration Honors Vendor (Arbiters of Hexis in any Relay) for 30 Vitus Essence',
        'Warframe.market player trading',
      ],
    },
    marketValue: { it: '~15 - 25 Platini (non maxata) / ~35p Maxata R8', en: '~15 - 25 Platinum (Unranked) / ~35p Maxed R8' },
    farmingTip: {
      it: 'Va polarizzata in Zenurik (=) nello slot Exilus oppure lasciata a rango 7-8; è il cuore della speedrun sub-40s.',
      en: 'Keep it slotted in Exilus with Zenurik (=) polarity—it is the backbone of sub-40s speedruns.',
    },
  },
  'cunning drift': {
    tacticalRole: {
      it: 'Aggiunge quel +15% di Portata extra nello slot Exilus per raggiungere il cap massimo di 280% Portata.',
      en: 'Adds an extra +15% Ability Range inside Exilus to hit the 280% hard cap.',
    },
    whereToGet: {
      it: ['Test dell’Astuzia Orokin (Puzzle delle Sale Ascensione su Lua — es. Pavlov / Plato)'],
      en: ['Orokin Cunning Test (Halls of Ascension Puzzle Room on Lua)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'power drift': {
    tacticalRole: {
      it: 'Bonus +15% Potenza Abilità in slot Exilus senza sacrificare slot principali.',
      en: '+15% extra Ability Strength in Exilus without consuming a main mod slot.',
    },
    whereToGet: {
      it: ['Test della Potenza Orokin (Sale Ascensione su Lua)'],
      en: ['Orokin Power Test (Halls of Ascension Puzzle Room on Lua)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'speed drift': {
    tacticalRole: {
      it: 'Aggiunge velocità di scatto (+12%) e velocità di lancio (+15%) impilandosi con Natural Talent per trasformazioni quasi istantanee.',
      en: 'Stacks +12% Sprint and +15% Cast Speed on top of Natural Talent for near-instant ability transitions.',
    },
    whereToGet: {
      it: ['Test della Velocità Orokin (Percorso a ostacoli Cronometrato su Lua)'],
      en: ['Orokin Speed Test (Timed Agility Obstacle Course on Lua)'],
    },
    marketValue: { it: '~15 - 20 Platini (molto ricercata dai speedrunner)', en: '~15 - 20 Platinum' },
  },
  rush: {
    tacticalRole: {
      it: '+30% Velocità di scatto per accelerare spostamenti a piedi prima/dopo i salti.',
      en: '+30% Sprint Speed to accelerate ground traversal and extraction sprints.',
    },
    whereToGet: {
      it: ['Drop comune da nemici Grineer (Powerfist / Butcher / Lancieri) o contenitori Orokin'],
      en: ['Common drop from Grineer troops (Powerfist / Butcher) & Orokin Void containers'],
    },
    marketValue: { it: '0 - 5 Platini (Gratis in poche missioni)', en: '0 - 5 Platinum (Free early drop)' },
  },
  handspring: {
    tacticalRole: {
      it: 'Impedisce di perdere secondi preziosi in animazioni di atterramento.',
      en: 'Prevents fatal time loss during knockdown recovery animations.',
    },
    whereToGet: {
      it: ['Boss Raptor (Europa) o nemici Corrupted Lancer nel Void'],
      en: ['Drops from Corpus Tech / Raptor Boss (Europa) and Corrupted units'],
    },
    marketValue: { it: '~5 - 10 Platini', en: '~5 - 10 Platinum' },
  },
  "amar's anguish": {
    tacticalRole: {
      it: 'Velocizza parkour/sprint nello slot Exilus e contribuisce al Set Amar (aumenta raggio teletrasporto Attacco Pesante).',
      en: 'Boosts parkour & sprint in Exilus while building toward the Amar Set teleport range bonus.',
    },
    whereToGet: {
      it: ['Taglie Narmer (Piane di Eidolon sulla Terra / Orb Vallis su Venere, rotazione post-New War)'],
      en: ['Narmer Bounties (Plains of Eidolon / Orb Vallis, unlocked after The New War)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },

  // === TITANIC / CORE / CORRUPTED / PRIMED / ARCHON ===
  'natural talent': {
    tacticalRole: {
      it: 'Dimezza (-50% tempo) le animazioni di Razorwing e Master’s Summons rendendo il gameplay fluido e fulmineo.',
      en: 'Halves cast animation times on Razorwing & Master’s Summons for snappy speedruns.',
    },
    whereToGet: {
      it: [
        'Missioni Intercettazione (Grustrag Three / Rotazioni C) & Spionaggio Tier 2 (es. Dione / Amalthea Rotazione B, 7.04%)',
        'Scambio rapido su Warframe.market',
      ],
      en: [
        'Tier 2 Spy Missions (e.g., Dione / Amalthea Rotation B, 7.04%) & Interception waves',
        'Warframe.market trading',
      ],
    },
    marketValue: { it: '~8 - 12 Platini', en: '~8 - 12 Platinum' },
  },
  'fleeting expertise': {
    tacticalRole: {
      it: 'Da sola concede +60% Efficienza, portando Razorwing quasi al minimo consumo possibile di energia al secondo.',
      en: 'Singlehandedly adds +60% Efficiency to cut Razorwing channeled energy drain near cap.',
    },
    whereToGet: {
      it: [
        'Caveau Orokin su Deimos (Horend / Hepit) usando le Chiavi del Drago (Dragon Keys del Laboratorio Orokin nel Dojo Clan)',
      ],
      en: [
        'Orokin Derelict Vaults on Deimos (using Clan Dojo Dragon Keys — 1/23 drop chance per Vault)',
      ],
    },
    marketValue: { it: '~15 - 20 Platini', en: '~15 - 20 Platinum' },
  },
  'primed flow': {
    tacticalRole: {
      it: 'Porta la riserva energetica di Titania Prime a 755 punti, garantendo volo continuo infinito con 1.25 energia/s.',
      en: 'Pushes Titania Prime Energy pool to 755, giving virtually endless flight time at 1.25 energy/s.',
    },
    whereToGet: {
      it: [
        'Mercante Void Baro Ki’Teer (ogni ~2-4 mesi nelle Stazioni) per 350 Ducats + 110.000 Crediti',
        'Scambio su Warframe.market (oppure usa Archon Flow da Chipper per risparmiare platini!)',
      ],
      en: [
        'Baro Ki’Teer Void Trader (350 Ducats + 110,000 Credits)',
        'Warframe.market trading (or swap in Archon Flow from Kahl-175/Chipper at same stats!)',
      ],
    },
    marketValue: { it: '~30 - 40 Platini (R0) / ~130 - 150 Platini (R10 Maxato)', en: '~30 - 40p (R0) / ~130 - 150p (Maxed R10)' },
    farmingTip: {
      it: 'Consiglio anti-spreco: Archon Flow ha lo stesso identico +185% Energia e costa ~25p già maxata R10 su market o gratis con Stock Kahl!',
      en: 'Anti-burnout tip: Archon Flow gives the exact same +185% Energy and sells pre-maxed R10 for ~25p or free via Kahl Stock!',
    },
  },
  'primed continuity': {
    tacticalRole: {
      it: 'Compensa esattamente il malus di durata di Fleeting Expertise e raddoppia la durata degli stack di Razorwing Blitz.',
      en: 'Neutralizes Fleeting Expertise duration loss and keeps Razorwing Blitz speed stacks active past 20s.',
    },
    whereToGet: {
      it: [
        'Mercante Void Baro Ki’Teer (350 Ducats + 100.000 Crediti)',
        'Oppure alternativa identica: Archon Continuity da Chipper (Kahl-175)',
      ],
      en: [
        'Baro Ki’Teer Void Trader (350 Ducats + 100,000 Credits)',
        'Or identical stat alternative: Archon Continuity from Chipper (Kahl-175)',
      ],
    },
    marketValue: { it: '~35 - 45 Platini (R0) / ~120 - 140 Platini (R10 Maxato)', en: '~35 - 45p (R0) / ~120 - 140p (Maxed R10)' },
  },
  'razorwing blitz': {
    tacticalRole: {
      it: 'Il motore supersonico della build: lanciando 4 abilità in volo raddoppi la velocità di Titania fino a oltre +100% moltiplicativo.',
      en: 'The supersonic engine of the build: casting 4 abilities stacks Flight Speed past +100% multiplicatively.',
    },
    whereToGet: {
      it: [
        'Sindacati Red Veil o New Loka (Grado 5 — 25.000 Reputazione)',
        'Scambio economico su Warframe.market',
      ],
      en: [
        'Syndicate Offerings: Red Veil or New Loka (Rank 5 — 25,000 Standing)',
        'Inexpensive trade on Warframe.market',
      ],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'narrow minded': {
    tacticalRole: {
      it: '+81% / +99% Durata Abilità riducendo il raggio (completamente ininfluente per volo Razorwing e Master’s Summons).',
      en: '+81% / +99% Ability Duration with negative Range—zero downside for Razorwing flight or Master’s Summons.',
    },
    whereToGet: {
      it: ['Caveau Orokin su Deimos (Chiavi del Drago / Dragon Keys — Horend Capture Speedrun)'],
      en: ['Orokin Derelict Vaults on Deimos (Dragon Keys — Horend Capture)'],
    },
    marketValue: { it: '~15 - 20 Platini (R0)', en: '~15 - 20 Platinum (R0)' },
  },
  'precision intensify': {
    tacticalRole: {
      it: '+90% Potenza esclusivo per la 4ª abilità (Razorwing), spingendo l’accelerazione di Razorwing Blitz a livelli assurdi a costo drenaggio 11.',
      en: '+90% Strength exclusively for your 4th Ability (Razorwing), turbocharging Blitz velocity for only 11 drain.',
    },
    whereToGet: {
      it: [
        'Sussurri nelle Mura / Sanctum Anatomica su Deimos (Missioni Alchimia/Netracelle o Anatomizer nemici)',
        'Venditore Loid (Sanctum Anatomica)',
      ],
      en: [
        'Whispers in the Walls / Sanctum Anatomica on Deimos (Scathing/Severed Whisper & Anatomizer drops)',
        'Player trading via Warframe.market',
      ],
    },
    marketValue: { it: '~15 - 25 Platini', en: '~15 - 25 Platinum' },
  },
  'archon flow': {
    tacticalRole: {
      it: 'Identica al 100% a Primed Flow (+185% Energia), ma costa ~1/5 su mercato ed esce già maxabile/scambiabile da Kahl senza attendere Baro!',
      en: '100% identical +185% Energy to Primed Flow, costing a fraction of the Platinum with zero Baro wait.',
    },
    whereToGet: {
      it: [
        'Chipper nella Guarnigione di Kahl-175 (Campo del Viaggiatore — Terra, dopo Quest Veilbreaker) per 40 Stock',
      ],
      en: [
        "Chipper in Kahl's Garrison (Drifter's Camp, unlocked after Veilbreaker) for 40 Stock",
      ],
    },
    marketValue: { it: '~25 - 30 Platini già a Rango 10 (o 0p da Kahl)', en: '~25 - 30 Platinum pre-R10 (or 0p via Kahl)' },
  },
  'archon continuity': {
    tacticalRole: {
      it: 'Identico +55% Durata di Primed Continuity a costi ridotti e senza attendere la rotazione di Baro Ki’Teer.',
      en: 'Same +55% Duration as Primed Continuity with far lower Platinum/Credit barrier.',
    },
    whereToGet: {
      it: [
        'Chipper nella Guarnigione di Kahl-175 (Campo del Viaggiatore — dopo Veilbreaker) per 40 Stock',
      ],
      en: ["Chipper in Kahl's Garrison (after Veilbreaker quest) for 40 Stock"],
    },
    marketValue: { it: '~20 - 25 Platini già a Rango 10', en: '~20 - 25 Platinum pre-R10' },
  },
  flow: {
    tacticalRole: {
      it: '+100% Energia Massima gratuita: ideale come sostituto a costo zero finché non sblocchi Archon/Primed Flow.',
      en: '+100% Max Energy zero-budget starter staple before upgrading to Archon or Primed Flow.',
    },
    whereToGet: {
      it: ['Drop comune da Container Orokin nel Void (Hepit/Ukko) e nemici Grineer/Corpus base'],
      en: ['Common drop from Void Treasure Containers (Hepit/Ukko) & early star-chart enemies'],
    },
    marketValue: { it: '0 - 2 Platini (Gratis in Clan)', en: '0 - 2 Platinum (Usually free from Clan)' },
  },
  continuity: {
    tacticalRole: {
      it: '+30% Durata Abilità gratuita e a basso costo capacità.',
      en: 'Free +30% Ability Duration with modest Endo & Capacity cost.',
    },
    whereToGet: {
      it: ['Container Orokin nel Void (Stanza segreta tesoro)', 'Boss Vor / Sargas Ruk (Saturno)'],
      en: ['Orokin Void Treasure Rooms', 'Sargas Ruk Boss (Saturn) or early Defense rewards'],
    },
    marketValue: { it: '0 - 5 Platini', en: '0 - 5 Platinum' },
  },
  "amar's hatred": {
    tacticalRole: {
      it: '+30% Armatura +15% Potenza + pezzo Set Amar per aumentare il raggio di teletrasporto dell’Attacco Pesante.',
      en: '+30% Armor & +15% Strength plus Amar Set piece extending Heavy Attack teleport range.',
    },
    whereToGet: {
      it: ['Taglie Narmer su Piane di Eidolon (Terra) o Orb Vallis (Venere)'],
      en: ['Narmer Bounties on Plains of Eidolon (Earth) or Orb Vallis (Venus)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  streamline: {
    tacticalRole: {
      it: 'Riduce il costo energetico base delle abilità (+30% Efficienza) avvicinando il cap di 175%.',
      en: 'Cuts base energy cost (+30% Efficiency) to hit or sustain the 175% efficiency cap.',
    },
    whereToGet: {
      it: ['Container Orokin nel Void', 'Allerte/Taglie Cetus o Scavi (Excavation Tier 1-2)'],
      en: ['Orokin Void Containers', 'Cetus Bounties & Tier 1-2 Excavation rotations'],
    },
    marketValue: { it: '~2 - 5 Platini (facile drop gratuito)', en: '~2 - 5 Platinum (Easy free drop)' },
  },
  stretch: {
    tacticalRole: {
      it: '+45% Portata base obbligatoria su ogni build ad area (Khora, Saryn).',
      en: 'Core +45% Range staple for area-control frames (Khora, Saryn).',
    },
    whereToGet: {
      it: ['Drop comune da Phorid, Corpus Crewman e Container Orokin nel Void'],
      en: ['Common drop from Phorid Infested, Corpus Crewmen & Void Containers'],
    },
    marketValue: { it: '0 - 3 Platini', en: '0 - 3 Platinum' },
  },
  overextended: {
    tacticalRole: {
      it: '+90% Portata Abilità (-60% Forza) per coprire intere stanze in ESO o Steel Path.',
      en: '+90% Ability Range (-60% Strength) to blanket entire rooms in ESO or Steel Path.',
    },
    whereToGet: {
      it: ['Caveau Orokin su Deimos con Chiavi del Drago (Dragon Keys)'],
      en: ['Orokin Derelict Vaults on Deimos using Dragon Keys'],
    },
    marketValue: { it: '~15 - 20 Platini', en: '~15 - 20 Platinum' },
  },
  equilibrium: {
    tacticalRole: {
      it: 'Motore energetico perpetuo su Khora/Mesa/Nekros trasformando ogni sfera salute in energia (+110%).',
      en: 'Perpetual energy engine converting Health Orbs into +110% Energy.',
    },
    whereToGet: {
      it: ['Boss Lephantis (Magnacidium — Deimos) — drop ad alta frequenza', 'Venditore Circo/Duviri'],
      en: ['Lephantis Boss Fight (Magnacidium, Deimos) — reliable drop', 'Circuits / Duviri rotation'],
    },
    marketValue: { it: '~10 - 15 Platini (R0)', en: '~10 - 15 Platinum (R0)' },
  },
  'augur reach': {
    tacticalRole: {
      it: '+30% Portata + effetto Set Augur per rigenerare scudi a ogni abilità.',
      en: '+30% Ability Range + Augur Set passive Shield regeneration.',
    },
    whereToGet: {
      it: ['Taglie di Cetus (Piane di Eidolon — rotazioni Taglia Livello 20-40)'],
      en: ['Cetus Bounties on Plains of Eidolon (Tier 3 Bounty rotations)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'augur message': {
    tacticalRole: {
      it: '+24% Durata compatta da 7 drenaggio per allungare abilità di movimento.',
      en: 'Low-drain +24% Duration + Shield conversion to extend movement abilities.',
    },
    whereToGet: {
      it: ['Taglie di Cetus (Piane di Eidolon — Livello 5-15 & 10-30)'],
      en: ['Cetus Bounties on Plains of Eidolon (Level 5-15 & 10-30)'],
    },
    marketValue: { it: '~5 - 8 Platini', en: '~5 - 8 Platinum' },
  },
  adaptation: {
    tacticalRole: {
      it: 'Fino al 90% di riduzione danni progressiva per sopravvivere comodamente in Steel Path ed ESO.',
      en: 'Stacks up to 90% progressive Damage Resistance for Steel Path and ESO survivability.',
    },
    whereToGet: {
      it: ['Rotazioni A/B degli Arbitrati (2% drop) oppure Negozio Arbiters of Hexis per 25 Essenza Vitus'],
      en: ['Arbitration Mission Rotations or Arbiters of Hexis shop for 25 Vitus Essence'],
    },
    marketValue: { it: '~15 - 25 Platini', en: '~15 - 25 Platinum' },
  },
  'pilfering strangledome': {
    tacticalRole: {
      it: '+65% di probabilità drop extra per ogni nemico intrappolato nella cupola di Khora.',
      en: '+65% bonus loot roll on every enemy dangling inside Khora’s Strangledome.',
    },
    whereToGet: {
      it: ['Sindacati Steel Meridian o Red Veil (Grado 5 — 25.000 Reputazione)'],
      en: ['Syndicate Offerings: Steel Meridian or Red Veil (Rank 5 — 25,000 Standing)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'accumulating whipclaw': {
    tacticalRole: {
      it: 'Moltiplica esponenzialmente il danno della frusta (1) di Khora fino al +350%.',
      en: 'Multiplies Khora’s Whipclaw damage up to +350% upon hitting packs of 3+ enemies.',
    },
    whereToGet: {
      it: ['Sindacati Steel Meridian o Red Veil (Grado 5 — 25.000 Reputazione)'],
      en: ['Steel Meridian or Red Veil Syndicate (Rank 5 — 25,000 Standing)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'venom dose': {
    tacticalRole: {
      it: 'Aggiunge +100% Danno Corrosivo (scalabile) alle armi di Saryn tenendo premuto 1.',
      en: 'Hold [1] to infuse allies & weapons with scalable +100% Corrosive Damage.',
    },
    whereToGet: {
      it: ['Sindacati Steel Meridian o Red Veil (Grado 5 — 25.000 Reputazione)'],
      en: ['Steel Meridian or Red Veil Syndicate (Rank 5 — 25,000 Standing)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'revealing spores': {
    tacticalRole: {
      it: 'Evidenzia sulla minimappa ogni nemico infetto entro 40m per non perdere mai la carica delle Spore.',
      en: 'Marks spore-infected targets within 40m on the minimap to prevent Spore decay.',
    },
    whereToGet: {
      it: ['Sindacati Steel Meridian o Red Veil (Grado 5 — 25.000 Reputazione)'],
      en: ['Steel Meridian or Red Veil Syndicate (Rank 5 — 25,000 Standing)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'regenerative molt': {
    tacticalRole: {
      it: 'Cure rapide + rimozione status ad ogni pressione di Molt.',
      en: 'Instant status cleanse plus rapid health regeneration every time Molt is cast.',
    },
    whereToGet: {
      it: ['Sindacati Steel Meridian o Red Veil (Grado 5 — 25.000 Reputazione)'],
      en: ['Steel Meridian or Red Veil Syndicate (Rank 5 — 25,000 Standing)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'primal rage': {
    tacticalRole: {
      it: 'Potenzia lo scettro Iron Staff di Wukong con probabilità critica crescente fino al +150%.',
      en: 'Scales Wukong Iron Staff Critical Chance up to +150% on kills.',
    },
    whereToGet: {
      it: ['Sindacati Arbiters of Hexis o Cephalon Suda (Grado 5 — 25.000 Reputazione)'],
      en: ['Arbiters of Hexis or Cephalon Suda (Rank 5 — 25,000 Standing)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  constitution: {
    tacticalRole: {
      it: '+28% Durata extra + recupero immediato dagli atterramenti per Cloud Walker.',
      en: '+28% extra Duration + faster knockdown recovery to keep Cloud Walker momentum.',
    },
    whereToGet: {
      it: ['Missioni Nightmare (Incubo) Tier 2/3 su tutto il Sistema Origine'],
      en: ['Nightmare Mode missions (Tier 2/3 across the Star Chart)'],
    },
    marketValue: { it: '~8 - 12 Platini', en: '~8 - 12 Platinum' },
  },
  'shock trooper': {
    tacticalRole: {
      it: 'Infonde danno Elettrico extra al fucile da cecchino contro gli Eidolon (si combina in Radiazione).',
      en: 'Adds massive Electricity Damage onto your Sniper against Eidolons (combines into Radiation).',
    },
    whereToGet: {
      it: ['Sindacati Arbiters of Hexis o Red Veil (Grado 5 — 25.000 Reputazione)'],
      en: ['Arbiters of Hexis or Red Veil Syndicate (Rank 5 — 25,000 Standing)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  capacitance: {
    tacticalRole: {
      it: 'Ricarica continuamente Sovrasscudi alla squadra ad ogni Scarica di Volt.',
      en: 'Continuously tops off Overshields for allies whenever Discharge hits enemies.',
    },
    whereToGet: {
      it: ['Sindacati Arbiters of Hexis o Red Veil (Grado 5 — 25.000 Reputazione)'],
      en: ['Arbiters of Hexis or Red Veil Syndicate (Rank 5 — 25,000 Standing)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'transient fortitude': {
    tacticalRole: {
      it: 'Concede +55% Potenza Abilità ad alto impatto per boss ed Eidolon.',
      en: '+55% raw Ability Strength burst for boss/Eidolon DPS setups.',
    },
    whereToGet: {
      it: ['Caveau Orokin su Deimos con Chiavi del Drago (Dragon Keys)'],
      en: ['Orokin Derelict Vaults on Deimos (Dragon Keys)'],
    },
    marketValue: { it: '~15 - 25 Platini (R0)', en: '~15 - 25 Platinum (R0)' },
  },
  'blind rage': {
    tacticalRole: {
      it: '+99% Potenza Abilità pura per spingere i buff oltre il 280%.',
      en: 'Maximum +99% Strength boost to push weapon buffs past 280% Strength.',
    },
    whereToGet: {
      it: ['Caveau Orokin su Deimos con Chiavi del Drago (Dragon Keys)'],
      en: ['Orokin Derelict Vaults on Deimos (Dragon Keys)'],
    },
    marketValue: { it: '~15 - 25 Platini (R0)', en: '~15 - 25 Platinum (R0)' },
  },
  intensify: {
    tacticalRole: {
      it: '+30% Potenza Abilità base, zero costi elevati.',
      en: '+30% baseline Ability Strength with zero Forma overhead.',
    },
    whereToGet: {
      it: ['Drop comune da Cpt. Vor, Alad V e Container Orokin'],
      en: ['Common drop from Captain Vor, Alad V & Void Containers'],
    },
    marketValue: { it: '0 - 3 Platini', en: '0 - 3 Platinum' },
  },
  "mesa's waltz": {
    tacticalRole: {
      it: 'Ti permette di camminare e schivare liberamente mentre spari con Peacemaker in slot Exilus.',
      en: 'Lets Mesa walk and combat-roll freely while channeling Peacemaker from Exilus.',
    },
    whereToGet: {
      it: ['Sindacati Steel Meridian o Cephalon Suda (Grado 5 — 25.000 Reputazione)', 'Conclave Shop'],
      en: ['Steel Meridian or Cephalon Suda Syndicate (Rank 5 — 25k Standing)'],
    },
    marketValue: { it: '~12 - 15 Platini', en: '~12 - 15 Platinum' },
  },
  'staggering shield': {
    tacticalRole: {
      it: 'Rende i proiettili rimbalzati da Shatter Shield capaci di stordire qualsiasi nemico.',
      en: 'Deflected bullets stagger enemies in addition to Shatter Shield’s 95% DR.',
    },
    whereToGet: {
      it: ['Sindacati Steel Meridian o Cephalon Suda (Grado 5 — 25.000 Reputazione)'],
      en: ['Steel Meridian or Cephalon Suda (Rank 5 — 25,000 Standing)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'shatter shield': {
    tacticalRole: {
      it: 'Riduce del 95% tutti i danni da proiettile in ingresso; abbinata a Staggering Shield controlla la stanza.',
      en: '95% incoming projectile damage reduction paired with Staggering Shield reflection.',
    },
    whereToGet: {
      it: ['Abilità 3 nativa di Mesa; Augment da Steel Meridian / Cephalon Suda'],
      en: ['Innate Mesa Ability 3; Staggering Shield Augment via Steel Meridian / Cephalon Suda'],
    },
    marketValue: { it: '~10 - 15 Platini (Augment)', en: '~10 - 15 Platinum (Augment)' },
  },
  vitality: {
    tacticalRole: {
      it: 'Aumenta la Salute massima di base per assorbire eventuali danni tossici.',
      en: 'Increases baseline Health pool against Toxin bypass hits.',
    },
    whereToGet: {
      it: ['Drop comunissimo ovunque fin dalla prima missione su Terra'],
      en: ['Ultra-common drop from earliest Earth & Star Chart enemies'],
    },
    marketValue: { it: '0 Platini', en: '0 Platinum' },
  },
  'armored agility': {
    tacticalRole: {
      it: 'Aggiunge +15% Sprint e +45% Armatura in un solo slot compatto.',
      en: 'Combines +15% Sprint Speed and +45% Armor in a single utility slot.',
    },
    whereToGet: {
      it: ['Missioni Nightmare (Incubo) su pianeti di medio livello'],
      en: ['Nightmare Mode missions on mid-tier planets'],
    },
    marketValue: { it: '~8 - 12 Platini', en: '~8 - 12 Platinum' },
  },

  // === TWIN BASOLK STANCE & MELEE MODS ===
  'swirling tiger': {
    tacticalRole: {
      it: 'Dona +10 capacità gratuita alle Twin Basolk portandole a 40 di capacità senza nemmeno usare un Catalizzatore Orokin!',
      en: 'Grants +10 free Mod Capacity to Twin Basolk (40 total) with zero Orokin Catalyst needed.',
    },
    whereToGet: {
      it: ['Drop da Infested Anti-MOA / Corpus Leech Osprey / Sabotaggio Terrestre', 'Scambio rapidissimo tra giocatori'],
      en: ['Drops from Infested/Corpus units & Transmutation', 'Very cheap Clan/Market trade'],
    },
    marketValue: { it: '~2 - 5 Platini (spesso regalata nei Clan)', en: '~2 - 5 Platinum (Often free in Clans)' },
  },
  'amalgam organ shatter': {
    tacticalRole: {
      it: 'Riduce drasticamente il tempo di caricamento dell’Attacco Pesante (+60% Wind Up Speed) rendendo il teletrasporto quasi istantaneo.',
      en: 'Drastically cuts Heavy Attack Wind Up time (+60%), turning the Rift Strike blink nearly instant.',
    },
    whereToGet: {
      it: [
        'Evento Thermia Fractures su Orb Vallis (Venere) — Ricompensa garantita a 25 Punti Frattura (permanente)',
      ],
      en: [
        'Thermia Fractures Event on Orb Vallis (Venus) — Guaranteed milestone reward at 25 Fractures',
      ],
    },
    marketValue: { it: 'Non scambiabile (Gratuita e garantita su Orb Vallis!)', en: 'Untradeable (Free guaranteed Orb Vallis milestone!)' },
    farmingTip: {
      it: 'Ricorda: NON è scambiabile tra giocatori. Serve completare solo 25 punti nell’evento ciclico Thermia Fractures su Venere.',
      en: 'Heads up: cannot be traded. Seals cleanly in ~15 mins during any Thermia Fractures cycle on Orb Vallis.',
    },
  },
  'rift strike': {
    tacticalRole: {
      it: 'CUORE DELLA STRATEGIA VETRO: l’Attacco Pesante teletrasporta Titania fino a 25 metri attraverso vetri e barriere laser su qualsiasi nemico mirato.',
      en: 'HEART OF THE GLASS STRATEGY: Heavy Attack blinks Titania up to 25m straight through glass & lasers onto targeted enemies.',
    },
    whereToGet: {
      it: [
        'Boss Kela De Thaym (Merrow su Sedna — richiede 25 Punti Giudizio Arena Rathuum, ~16% drop)',
        'Negozio Nightwave a rotazione',
        'Scambio rapido su Warframe.market (~10-15 Platini)',
      ],
      en: [
        'Kela De Thaym Boss (Merrow, Sedna — ~16.6% drop)',
        'Nightwave Cred Offerings rotation',
        'Quick trade on Warframe.market (~10-15p)',
      ],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'melee elementalist': {
    tacticalRole: {
      it: 'Aggiunge +60% Wind Up Speed extra che sommato ad Amalgam e Killing Blow porta la carica pesante ad appena ~0.25s.',
      en: 'Stacks an additional +60% Heavy Attack Wind Up Speed with Amalgam & Killing Blow down to ~0.25s.',
    },
    whereToGet: {
      it: [
        'Ordis nella Relè Larunda / missione Ascensione (Brutus su Urano — operazione Jade Shadows / Moti Atom)',
        'Drop dai nemici Sister of Parvos / Kuva / Jade Eximus su Urano Brutus',
      ],
      en: [
        'Brutus Node on Uranus (Ascension mission / Ordis shop for Volatile Motes)',
        'Warframe.market trading',
      ],
    },
    marketValue: { it: '~10 - 18 Platini', en: '~10 - 18 Platinum' },
  },
  'killing blow': {
    tacticalRole: {
      it: '+120% Danno Attacco Pesante + +60% Wind Up Speed: uccide la guardia dietro il vetro all’arrivo nello stesso fotogramma del teletrasporto.',
      en: '+120% Heavy Attack Damage + +60% Wind Up Speed: silently one-shots the target guard upon landing.',
    },
    whereToGet: {
      it: ['Drop da nemici Orokin Corrupted, Difese & Contenitori Void', 'Scambio semplicissimo'],
      en: ['Common drop from Orokin Void Corrupted & early Defense rewards'],
    },
    marketValue: { it: '0 - 3 Platini', en: '0 - 3 Platinum' },
  },
  "amar's contempt": {
    tacticalRole: {
      it: 'Opzionale (Set Amar 2/3 o 3/3): spinge il raggio massimo di teletrasporto delle Twin Basolk da 25m fino a 30m.',
      en: 'Optional (Amar Set upgrade): stretches Twin Basolk Rift Strike blink range from 25m up to 30m.',
    },
    whereToGet: {
      it: ['Taglie Narmer (Piane di Eidolon sulla Terra / Orb Vallis su Venere)'],
      en: ['Narmer Bounties (Plains of Eidolon / Orb Vallis)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'corrupt charge': {
    tacticalRole: {
      it: 'Mantiene permanentemente il moltiplicatore combo a 2x per raddoppiare istantaneamente il danno dell’attacco pesante.',
      en: 'Locks permanent 2x Initial Combo so every snap Heavy Attack hits twice as hard.',
    },
    whereToGet: {
      it: ['Caveau Orokin su Deimos con Chiavi del Drago (Dragon Keys)'],
      en: ['Orokin Derelict Vaults on Deimos using Dragon Keys'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  'gladiator might': {
    tacticalRole: {
      it: '+60% Danno Critico economico da inserire negli slot liberi se installi un Catalizzatore.',
      en: '+60% Critical Damage filler if you invest a Catalyst.',
    },
    whereToGet: {
      it: ['Taglie di Cetus (Piane di Eidolon — Rotazioni Livello 20-40)'],
      en: ['Cetus Bounties on Plains of Eidolon'],
    },
    marketValue: { it: '~5 - 10 Platini', en: '~5 - 10 Platinum' },
  },
  'volcanic edge': {
    tacticalRole: {
      it: '60/60 Calore/Status utile sia in build mischia pesanti che come drop altamente rivendibile.',
      en: 'Dual 60/60 Heat & Status Melee mod—strong both for builds and Platinum resale.',
    },
    whereToGet: {
      it: ['Missioni Spionaggio Tier 2 Rotazione C (es. Dione su Saturno / Amalthea su Giove, 5.64%)'],
      en: ['Tier 2 Spy Missions Rotation C (Dione on Saturn / Amalthea on Jupiter, 5.64%)'],
    },
    marketValue: { it: '~12 - 18 Platini', en: '~12 - 18 Platinum' },
  },
  'focus energy': {
    tacticalRole: {
      it: '+60% Elettrico + 40% Efficienza Attacco Pesante per spammare teletrasporti multipli consecutivi.',
      en: '+60% Electricity + 40% Heavy Attack Efficiency to preserve combo across back-to-back blinks.',
    },
    whereToGet: {
      it: ['Missioni Nightmare (Incubo) Tier 1/2 su Venere, Terra o Marte'],
      en: ['Tier 1/2 Nightmare Missions across Earth, Venus, or Mars'],
    },
    marketValue: { it: '~8 - 12 Platini', en: '~8 - 12 Platinum' },
  },

  // === COMPANION: MOA OLORO MODS ===
  'security override': {
    tacticalRole: {
      it: 'PRECETTO CHIAVE: Appena evochi il MOA sulla console con Master’s Summons, hackera automaticamente la serratura al 100% in 2.0s senza mai sbagliare!',
      en: 'BUILD-DEFINING PRECEPT: Warped next to a vault terminal via Master’s Summons, it auto-hacks 100% cleanly in 2.0s flat!',
    },
    whereToGet: {
      it: [
        'Incluso GRATUITAMENTE assemblando la Testa MOA “Oloro” da Legs a Fortuna (Venere)',
      ],
      en: [
        'Granted automatically for FREE when crafting the “Oloro” MOA Model Head from Legs in Fortuna (Venus)',
      ],
    },
    marketValue: { it: 'Incluso gratis con MOA Oloro (~5p su market)', en: 'Free with Oloro MOA Head (~5p if bought solo)' },
  },
  'calculated redirection': {
    tacticalRole: {
      it: '+275% Scudi per impedire che il MOA venga abbattuto durante l’hacking dei caveau di livello alto.',
      en: '+275% Shield pool so your MOA never goes down while hacking high-level vaults.',
    },
    whereToGet: {
      it: ['Drop comunissimo da qualsiasi missione / nemici Corpus o Grineer'],
      en: ['Ultra-common drop from standard Star Chart Corpus & Grineer missions'],
    },
    marketValue: { it: '0 Platini', en: '0 Platinum' },
  },
  vacuum: {
    tacticalRole: {
      it: 'Raccoglie sfere energia, mod droppate e crediti automaticamente attorno a te in volo.',
      en: 'Pulls Energy Orbs, mod drops, and resources automatically toward you during flight.',
    },
    whereToGet: {
      it: ['Incluso con sentinelle base / drop comune da Moa Corpus'],
      en: ['Free drop from Corpus MOAs and early Junction / Sentinel rewards'],
    },
    marketValue: { it: '0 - 2 Platini', en: '0 - 2 Platinum' },
  },
  'enhanced vitality': {
    tacticalRole: {
      it: '+220% Salute Massima compagno con costo capacità bassissimo.',
      en: '+220% Companion Max Health at low mod drain.',
    },
    whereToGet: {
      it: ['Drop comunissimo dalle unità base su tutto il sistema'],
      en: ['Common drop across early Star Chart missions'],
    },
    marketValue: { it: '0 Platini', en: '0 Platinum' },
  },
  'primed animal instinct': {
    tacticalRole: {
      it: 'RIVELATORE NEMICI PER RIFT STRIKE: mostra le frecce rosse delle guardie oltre i vetri fino a 55 metri sulla minimappa!',
      en: 'GAME-CHANGER FOR RIFT STRIKE: highlights guard arrows behind sealed vault glass up to 55m away!',
    },
    whereToGet: {
      it: ['Mercante Void Baro Ki’Teer (300 Ducats + 200.000 Crediti) oppure Warframe.market'],
      en: ['Baro Ki’Teer Void Trader (300 Ducats + 200,000 Credits) or Warframe.market'],
    },
    marketValue: { it: '~50 - 70 Platini (R10)', en: '~50 - 70 Platinum (R10)' },
    farmingTip: {
      it: 'Prima di comprare il Primed, puoi usare gratis il normale Animal Instinct (Nightmare) che dà già +30m di radar!',
      en: 'Tip: Standard Animal Instinct (from Nightmare missions) already gives +30m radar for ~8p if you want a cheaper start.',
    },
  },
  fetch: {
    tacticalRole: {
      it: 'Alternativa per compagni Bestia (Kavat/Kubrow) per raccogliere loot ad ampio raggio.',
      en: 'Beast-companion (Kavat/Kubrow) Vacuum equivalent for wide resource pickup.',
    },
    whereToGet: {
      it: ['Drop da Hyena Pack su Orb Vallis (Venere) / Taglie Fortuna'],
      en: ['Drops from Hyena enemies in Orb Vallis (Venus) & Fortuna Bounties'],
    },
    marketValue: { it: '~5 - 10 Platini', en: '~5 - 10 Platinum' },
  },
  'tractor beam': {
    tacticalRole: {
      it: 'Precetto secondario della testa Oloro per estendere le planate mirate.',
      en: 'Secondary Oloro precept reducing gravity while Aim Gliding.',
    },
    whereToGet: {
      it: ['Incluso gratuitamente costruendo la Testa MOA Oloro da Legs (Fortuna)'],
      en: ['Included free when crafting the Oloro MOA Head from Legs (Fortuna)'],
    },
    marketValue: { it: '0 Platini (Incluso con Oloro)', en: '0 Platinum (Included with Oloro)' },
  },
  'medi-ray': {
    tacticalRole: {
      it: 'Il compagno cura passivamente il tuo Warframe durante gli spostamenti.',
      en: 'Passive Warframe health regeneration pulse between vaults.',
    },
    whereToGet: {
      it: ['Boss Kela De Thaym (Merrow, Sedna)'],
      en: ['Kela De Thaym Boss (Merrow, Sedna)'],
    },
    marketValue: { it: '~8 - 12 Platini', en: '~8 - 12 Platinum' },
  },
  'repair kit': {
    tacticalRole: {
      it: 'Mantiene costantemente al 100% gli HP del MOA compagno.',
      en: 'Keeps your MOA companion topped off passively.',
    },
    whereToGet: {
      it: ['Drop da unità Amalgama su Giove (Ropalolyst / Disruption Ganymede)'],
      en: ['Drops from Amalgam units on Jupiter (Disruption / Gas City)'],
    },
    marketValue: { it: '~5 - 8 Platini', en: '~5 - 8 Platinum' },
  },
  'synth fiber': {
    tacticalRole: {
      it: 'Aumenta l’armatura compagno ed è spesso usata in sinergia con Equilibrium su altre build.',
      en: '+100% Companion Armor on Health Orb pickup (and synergy with Equilibrium).',
    },
    whereToGet: {
      it: ['Taglie di Fortuna su Orb Vallis (Venere — Livello 20-40)'],
      en: ['Fortuna Bounties on Orb Vallis (Venus)'],
    },
    marketValue: { it: '~8 - 12 Platini', en: '~8 - 12 Platinum' },
  },

  // === PARAZON MODS ===
  'auto breach': {
    tacticalRole: {
      it: '30% di probabilità istantanea di violare qualsiasi terminale toccato manualmente senza consumare Cipher.',
      en: '30% instant hack chance upon touching any console manually—saving Ciphers every 3 vaults.',
    },
    whereToGet: {
      it: [
        'Missioni Spionaggio Tier 2/3 (es. Rosalind Urano, Oceanum Plutone, Kappa Sedna — Rotazione A/B/C)',
        'Drop da Boss Jackal (Fossa, Venere)',
      ],
      en: [
        'Tier 2/3 Spy Mission vaults (Oceanum, Kappa, Rosalind)',
        'Jackal Boss fight (Fossa, Venus)',
      ],
    },
    marketValue: { it: '~8 - 12 Platini', en: '~8 - 12 Platinum' },
  },
  untraceable: {
    tacticalRole: {
      it: 'Subito dopo l’hack ti rende invisibile per 15s: puoi uscire liberamente attraverso telecamere e laser!',
      en: 'Turns Titania invisible for 15s post-hack so you glide past exit cameras and laser barriers safely.',
    },
    whereToGet: {
      it: ['Boss Ambulas (Hades, Plutone) & Missioni Spionaggio Corpus/Grineer Tier 3'],
      en: ['Ambulas Boss (Hades, Pluto) & Tier 3 Corpus/Grineer Spy vaults'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
  intruder: {
    tacticalRole: {
      it: '+8 secondi al timer di violazione manuale (utile nelle Sortite/Arconte dove i Cipher sono bloccati).',
      en: '+8s extra manual hacking time—crucial safety buffer in Sorties & Archon Hunts where Ciphers are disabled.',
    },
    whereToGet: {
      it: ['Drop comunissimo nelle missioni Spionaggio Tier 1/2 (Terra, Venere, Marte)'],
      en: ['Ultra-common drop in Tier 1/2 Spy missions (Earth, Venus, Mars)'],
    },
    marketValue: { it: '0 - 2 Platini', en: '0 - 2 Platinum' },
  },
  runtime: {
    tacticalRole: {
      it: '+75% Velocità di scatto per 15s subito dopo aver violato il caveau per volare verso l’estrazione.',
      en: '+75% Sprint Speed boost for 15s post-hack to blaze toward the next vault or extraction.',
    },
    whereToGet: {
      it: ['Missioni Spionaggio Tier 3 (Oceanum Plutone, Kappa Sedna, Pago Kuva Fortress — Rotazione B/C)'],
      en: ['Tier 3 Spy vaults (Oceanum on Pluto, Kappa on Sedna — Rotation B/C)'],
    },
    marketValue: { it: '~10 - 15 Platini', en: '~10 - 15 Platinum' },
  },
};

const EQUIPMENT_DB: Record<
  'titania-prime' | 'twin-basolk' | 'moa-oloro' | 'parazon',
  BilingualAcquisitionEntry & {
    name: string;
    imageUrl: string;
    whatItDoes: { it: string; en: string };
  }
> = {
  'titania-prime': {
    name: 'TITANIA PRIME',
    imageUrl: `${CDN_BASE}/TitaniaPrime.png`,
    categoryBadge: { it: 'WARFRAME SPEEDRUN', en: 'SPEEDRUN WARFRAME' },
    rarityBadge: 'PRIME',
    whatItDoes: {
      it: 'Warframe capace di miniaturizzarsi in volo libero tridimensionale (Razorwing 4) attraversando condotti minuscoli e saltando enigmi laser. Con Preparation ed Efficienza 160% mantiene il volo a consumo minimo con appena 1 Forma.',
      en: 'Airborne micro-frame capable of 3D free-flight via Razorwing [4] to slip past air vents and vertical shafts. With Preparation and 160% Efficiency it flies nonstop with just 1 Forma.',
    },
    tacticalRole: {
      it: 'Pilota principale della run sub-40s su Pavlov/Pago: unisce Razorwing Blitz (+100% velocità) + Helminth Master’s Summons nello Slot 2.',
      en: 'Core sub-40s speedrunner for Pavlov & Pago: pairs Razorwing Blitz (+100% flight speed) with Helminth Master’s Summons subsumed onto Slot 2.',
    },
    whereToGet: {
      it: [
        'Reliquie Void di Titania Prime (quando fuori dal Prime Vault tramite Prime Resurgence di Varzia al Bazar di Maroo)',
        'Acquistabile come Set completo da giocatori su Warframe.market',
        'Alternativa 100% Gratuita identica nei potenziamenti: Titania Standard (Quest "Il Bosco d’Argento" — New Loka)',
      ],
      en: [
        'Titania Prime Void Relics (or Varzia Prime Resurgence at Maroo’s Bazaar when unvaulted)',
        'Complete Prime Set traded on Warframe.market',
        '100% Free identical alternative: Base Titania from "The Silver Grove" Quest (New Loka)',
      ],
    },
    marketValue: { it: '~75 - 95 Platini (Set Prime Completo) | 0p Titania Base', en: '~75 - 95p (Full Prime Set) | 0p Base Titania' },
    farmingTip: {
      it: 'Se sei all’inizio, Titania normale ottenuta dalla quest The Silver Grove funziona identica con questa build (solo leggermente meno energia massima).',
      en: 'New players can use standard Titania from The Silver Grove quest with identical mechanics.',
    },
  },
  'twin-basolk': {
    name: 'TWIN BASOLK',
    imageUrl: `${CDN_BASE}/TwinBasolk.png`,
    categoryBadge: { it: 'ARMA DA MISCHIA TELETRASPORTO', en: 'TELEPORT MELEE WEAPON' },
    rarityBadge: 'GRINEER CHEM LAB',
    whatItDoes: {
      it: 'Doppie asce Grineer uniche nel gioco grazie al mod esclusivo Rift Strike: trasformano ogni Attacco Pesante in un teletrasporto istantaneo fino a 25-30 metri sul nemico mirato, ignorando vetri e laser!',
      en: 'Unique Grineer Dual Axes thanks to exclusive augment Rift Strike: turns Heavy Attacks into an instant 25-30m blink straight onto targeted guards—passing cleanly through glass & lasers.',
    },
    tacticalRole: {
      it: 'Richiede 0 Forma e 0 Catalizzatore Orokin: basta montare la Stance Swirling Tiger (+10 capacità) e 4 mod chiave.',
      en: 'Needs 0 Forma and 0 Orokin Catalyst: just slot Swirling Tiger (+10 cap) plus the 4 core speed mods.',
    },
    whereToGet: {
      it: [
        'Ricerca nel Laboratorio Chimico Grineer del tuo Dojo di Clan (Schema replicabile per 15.000 Crediti)',
        'Richiede: Dual Zoren + Dual Cleavers + 2 Argon Crystal + Forma (costruzione in Fonderia in 24h)',
      ],
      en: [
        'Research & replicate Blueprint in Clan Dojo Chem Lab (15,000 Credits)',
        'Crafting requirements: Dual Zoren + Dual Cleavers + Argon Crystals',
      ],
    },
    marketValue: { it: '0 Platini (Craftabile al 100% nel Dojo di Clan)', en: '0 Platinum (100% Clan Dojo Craftable)' },
  },
  'moa-oloro': {
    name: 'MOA OLORO (COMPAGNO AUTO-HACKER)',
    imageUrl: `${CDN_BASE}/HackerPrecept.jpg`,
    categoryBadge: { it: 'COMPAGNO MODULARE FORTUNA', en: 'FORTUNA MODULAR COMPANION' },
    rarityBadge: 'SOLARIS UNITED',
    whatItDoes: {
      it: 'Compagno robotico modulare che ottiene l’abilità esclusiva Security Override: viola qualsiasi terminale Spy/Allarme al 100% in 2 secondi senza enigmi né Cipher!',
      en: 'Modular robotic companion unlocking Security Override: auto-hacks Spy vault terminals at 100% success in 2.0s without manual puzzles or Ciphers.',
    },
    tacticalRole: {
      it: 'Viene teletrasportato sulla console grazie all’abilità Helminth Master’s Summons su Titania: 0 secondi persi a risolvere hack.',
      en: 'Warped onto consoles via Titania’s Helminth Master’s Summons—zero time spent solving terminals.',
    },
    whereToGet: {
      it: [
        'Venditore LEGS a Fortuna (Orb Vallis, Venere — Reputazione Solaris United)',
        'Compra lo schema Modello Testa "Oloro" + Nucleo Drex/Aegisron + Giroscopio + Staffe Tian',
        'Fabbrica i 4 pezzi in Fonderia, assembla da Legs, porta al Rango 30 e fai "Gild" (Dora) da Legs per sbloccare le polarità!',
      ],
      en: [
        'Vendor LEGS in Fortuna (Venus — Solaris United Standing)',
        'Craft "Oloro" Model Head + Core + Gyro + Bracket in Foundry and assemble at Legs',
        'Level to Rank 30 and "Gild" at Legs to unlock mod polarities and full stats!',
      ],
    },
    marketValue: { it: '0 Platini (Reputazione Fortuna + Materiali Orb Vallis)', en: '0 Platinum (Fortuna Standing + Orb Vallis Gems/Fish)' },
  },
  parazon: {
    name: 'PARAZON (HACKING UTILITY)',
    imageUrl: `${CDN_BASE}/AutoHackMod.jpg`,
    categoryBadge: { it: 'STRUMENTO TENNO SEMPRE EQUIPAGGIATO', en: 'UNIVERSAL TENNO HACK TOOL' },
    rarityBadge: 'INNATO',
    whatItDoes: {
      it: 'Strumento fisso disponibile su tutti i Warframe con 3 slot hack: consente il 30% di Auto Breach istantaneo, 15s di invisibilità (Untraceable) dopo ogni terminale e +8s di buffer manuale (Intruder).',
      en: 'Innate omni-tool on every Warframe: offers 30% instant Auto Breach, 15s Untraceable invisibility after every hack, and +8s Intruder buffer.',
    },
    tacticalRole: {
      it: 'Rende sicure e fulminee tutte le violazioni manuali di emergenza o nelle Sortite in cui i Cipher sono vietati.',
      en: 'Makes manual emergency consoles & Sortie hacks effortless even when Ciphers are locked out.',
    },
    whereToGet: {
      it: ['Già sbloccato gratuitamente su ogni account dall’inizio del gioco (Personalizzabile nell’Arsenal)'],
      en: ['Unlocked free by default on every Tenno account (Moddable inside Arsenal)'],
    },
    marketValue: { it: '0 Platini (Equipaggiamento gratuito predefinito)', en: '0 Platinum (Free Default Equipment)' },
  },
};

const DROP_REWARDS_DB: Record<string, BilingualAcquisitionEntry & { imageUrl?: string; rarityBadge?: string }> = {
  'blood rush': {
    imageUrl: `${CDN_BASE}/ComboCritChanceMod.jpg`,
    rarityBadge: 'UNCOMMON',
    whatItDoes: {
      it: '+40% Probabilità Critica Mischia per Moltiplicatore Combo (fino a +440% a 12x combo!). È la mod più importante e venduta per armi corpo a corpo endgame.',
      en: '+40% Melee Critical Chance per Combo Multiplier (scales up to +440% at 12x combo!). The #1 melee endgame crit staple.',
    },
    tacticalRole: {
      it: 'Drop top-ROI su Lua Pavlov Rotazione A (Caveau A — 11.28%): venduta in <5 minuti su Warframe.market a 18-25 Platini.',
      en: 'Top-ROI speedrun drop from Lua Pavlov Vault A (11.28%): clears within minutes on Warframe.market for 18-25p.',
    },
    whereToGet: {
      it: [
        'Lua — Pavlov (Spionaggio Rotazione A / Caveau A): 11.28% (40 secondi a run!)',
        'Necralisk Deimos — Taglie Cambion Drift (Rotazione C)',
      ],
      en: [
        'Lua — Pavlov (Spy Vault A / Rotation A): 11.28% (40s speedrun cycle!)',
        'Deimos — Cambion Drift Bounties (Rotation C)',
      ],
    },
    marketValue: { it: '18 - 25 Platini (Altissima Liquidità: >180 scambi/giorno)', en: '18 - 25 Platinum (Very High Liquidity: 180+ trades/day)' },
  },
  'astral twilight': {
    imageUrl: `${CDN_BASE}/AstralTwilight.jpg`,
    rarityBadge: 'RARE STANCE',
    whatItDoes: {
      it: 'Stance rara e rapidissima per armi Glaive (Glaive Prime, Xoris, Falcor) con combo a lancio rapido e danno moltiplicato.',
      en: 'Fluid Rare Stance for Glaive weapons (Glaive Prime, Xoris, Falcor) featuring rapid throw combos.',
    },
    tacticalRole: {
      it: 'Bonus secondario da 15 Platini durante lo speedrun del Caveau A su Lua Pavlov (5.53%).',
      en: 'Lucrative 15p bonus drop alongside Blood Rush in Lua Pavlov Vault A (5.53%).',
    },
    whereToGet: {
      it: ['Lua — Pavlov (Caveau A — 5.53%)', 'Nemici Kuva Jester & Denizen Orokin'],
      en: ['Lua — Pavlov (Vault A — 5.53%)', 'Kuva Jester enemies'],
    },
    marketValue: { it: '12 - 18 Platini (>60 scambi/giorno)', en: '12 - 18 Platinum (60+ trades/day)' },
  },
  'hydraulic crosshairs': {
    imageUrl: `${CDN_BASE}/CritChanceWhileAimingMods.jpg`,
    rarityBadge: 'UNCOMMON',
    whatItDoes: {
      it: 'Mirando dopo un colpo alla testa con Pistola garantisce +135% Probabilità Critica per 9s.',
      en: 'On Headshot while Aiming: +135% Critical Chance on Pistols for 9s.',
    },
    tacticalRole: {
      it: 'Drop secondario da Acolyte incluso nella Rotazione A di Pavlov (11.28%).',
      en: 'Bonus Acolyte mod dropping cleanly from Pavlov Rotation A (11.28%).',
    },
    whereToGet: {
      it: ['Lua — Pavlov (Rotazione A — 11.28%)', 'Taglie Deimos (Cambion Drift)'],
      en: ['Lua — Pavlov (Rotation A — 11.28%)', 'Cambion Drift Bounties'],
    },
    marketValue: { it: '4 - 7 Platini', en: '4 - 7 Platinum' },
  },
  'high noon': {
    imageUrl: `${CDN_BASE}/HighNoon.jpg`,
    rarityBadge: 'RARE STANCE',
    whatItDoes: {
      it: 'Stance rara ad altissimo valore per Gunblade (Redeemer Prime, Stropha, Sarpa).',
      en: 'Sought-after Rare Stance for Gunblade weapons (Redeemer Prime, Stropha, Sarpa).',
    },
    tacticalRole: {
      it: 'Drop principale della Rotazione B su Lua Pavlov (5.53%, ~20p mediano).',
      en: 'Flagship Lua Pavlov Vault B drop (5.53%, ~20p median).',
    },
    whereToGet: {
      it: ['Lua — Pavlov (Caveau B / Rotazione B — 5.53%)', 'Brood Mother Infested'],
      en: ['Lua — Pavlov (Vault B / Rotation B — 5.53%)', 'Infested Brood Mothers'],
    },
    marketValue: { it: '18 - 25 Platini (>40 scambi/giorno)', en: '18 - 25 Platinum (40+ trades/day)' },
  },
  'crushing ruin': {
    imageUrl: `${CDN_BASE}/HammerCombo2b.jpg`,
    rarityBadge: 'RARE STANCE',
    whatItDoes: {
      it: 'Stance rara per Martelli Pesanti (Arca Titron, Fragor Prime, Wolf Sledge).',
      en: 'Rare Stance for Heavy Hammers (Arca Titron, Fragor Prime, Wolf Sledge).',
    },
    tacticalRole: {
      it: 'Drop secondario da Lua Pavlov Caveau B (5.53%).',
      en: 'Secondary drop from Lua Pavlov Vault B (5.53%).',
    },
    whereToGet: {
      it: ['Lua — Pavlov (Caveau B — 5.53%)', 'Grineer Seeker'],
      en: ['Lua — Pavlov (Vault B — 5.53%)', 'Grineer Seekers'],
    },
    marketValue: { it: '8 - 14 Platini', en: '8 - 14 Platinum' },
  },
  "hell's chamber": {
    imageUrl: `${CDN_BASE}/ShotgunFireIterationsMod.jpg`,
    rarityBadge: 'RARE',
    whatItDoes: {
      it: '+120% Multishot obbligatorio su ogni Fucile a Pompa (Shotgun).',
      en: '+120% Mandatory Multishot for all Shotgun builds.',
    },
    tacticalRole: {
      it: 'Drop utile e costante dalla Rotazione B di Pavlov.',
      en: 'Consistent utility mod drop from Pavlov Rotation B.',
    },
    whereToGet: {
      it: ['Lua — Pavlov (Caveau B — 5.53%)', 'Missioni Difesa & Grustrag Three'],
      en: ['Lua — Pavlov (Vault B — 5.53%)', 'Defense Tier 2/3 & Grustrag Three'],
    },
    marketValue: { it: '3 - 6 Platini', en: '3 - 6 Platinum' },
  },
  'rime rounds': {
    imageUrl: `${CDN_BASE}/IceEventRifleMod.jpg`,
    rarityBadge: 'RARE (60/60)',
    whatItDoes: {
      it: '+60% Danno Ghiaccio +60% Probabilità Effetto per Fucili Primari: fondamentale per qualsiasi arma status Virale o Magnetico!',
      en: '+60% Cold Damage & +60% Status Chance for Rifles—mandatory for Viral and Corrosive/Cold endgame builds!',
    },
    tacticalRole: {
      it: 'Uno dei mod più pagati dello Spionaggio Tier 3 (26-35 Platini con liquidità altissima).',
      en: 'Highest-value Tier 3 Spy 60/60 mod (26-35p clearing instantaneously).',
    },
    whereToGet: {
      it: [
        'Spionaggio Tier 3 Rotazione C (3/3 caveau): Oceanum (Plutone), Kelpie (Sedna), Rosalind (Urano), Pavlov Caveau C — 7.04%',
      ],
      en: [
        'Tier 3 Spy Rotation C (3/3 Vaults): Oceanum (Pluto), Kelpie (Sedna), Rosalind (Uranus), Lua Pavlov C — 7.04%',
      ],
    },
    marketValue: { it: '26 - 35 Platini (>120 scambi/giorno!)', en: '26 - 35 Platinum (120+ trades/day!)' },
  },
  'scattering inferno': {
    imageUrl: `${CDN_BASE}/DualStatFireProcShotgun.jpg`,
    rarityBadge: 'RARE (60/60)',
    whatItDoes: {
      it: '+60% Danno Calore +60% Probabilità Effetto per Fucili a Pompa (Shotgun).',
      en: '+60% Heat Damage & +60% Status Chance for Shotguns.',
    },
    tacticalRole: {
      it: 'Mod 60/60 Fuoco molto ricercata: drop da Tier 2 Rotazione C e Pavlov C.',
      en: 'High-demand 60/60 Heat Shotgun mod from Tier 2 Spy C and Pavlov C.',
    },
    whereToGet: {
      it: ['Spionaggio Tier 2 Rotazione C (Dione / Amalthea — 5.64%) & Lua Pavlov Caveau C (5.64%)'],
      en: ['Tier 2 Spy Rotation C (Dione / Amalthea — 5.64%) & Lua Pavlov Vault C (5.64%)'],
    },
    marketValue: { it: '15 - 22 Platini', en: '15 - 22 Platinum' },
  },
  'thermite rounds': {
    imageUrl: `${CDN_BASE}/DualStatFireProcRifle.jpg`,
    rarityBadge: 'RARE (60/60)',
    whatItDoes: {
      it: '+60% Danno Calore +60% Probabilità Effetto per Fucili Primari.',
      en: '+60% Heat Damage & +60% Status Chance for Primary Rifles.',
    },
    tacticalRole: {
      it: 'Drop esclusivo delle missioni Spionaggio Tier 2 Rotazione C (Dione / Amalthea).',
      en: 'Signature Tier 2 Spy Rotation C drop alongside Scattering Inferno and Volcanic Edge.',
    },
    whereToGet: {
      it: ['Spionaggio Tier 2 Rotazione C (Dione su Saturno / Amalthea su Giove / Bode su Cerere — 5.64%)'],
      en: ['Tier 2 Spy Rotation C (Dione on Saturn / Amalthea on Jupiter — 5.64%)'],
    },
    marketValue: { it: '15 - 22 Platini', en: '15 - 22 Platinum' },
  },
  frostbite: {
    imageUrl: `${CDN_BASE}/IceEventPistolMod.jpg`,
    rarityBadge: 'RARE (60/60)',
    whatItDoes: {
      it: '+60% Danno Ghiaccio +60% Probabilità Effetto per Pistole / Secondarie (Virale istantaneo sui primer!).',
      en: '+60% Cold Damage & +60% Status Chance for Pistols—mandatory for Viral secondary primers!',
    },
    tacticalRole: {
      it: 'Drop Tier 3 Spionaggio Rotazione C assieme a Rime Rounds e Harrow Neuroptics (~20 Platini).',
      en: 'Tier 3 Spy Rotation C staple drop (~20p) alongside Rime Rounds & Harrow Neuroptics.',
    },
    whereToGet: {
      it: ['Spionaggio Tier 3 Rotazione C: Pago (Kuva Fortress), Oceanum (Plutone), Kelpie (Sedna) — 7.04%'],
      en: ['Tier 3 Spy Rotation C: Pago (Kuva Fortress), Oceanum (Pluto), Kelpie (Sedna) — 7.04%'],
    },
    marketValue: { it: '16 - 25 Platini (>80 scambi/giorno)', en: '16 - 25 Platinum (80+ trades/day)' },
  },
  'covert lethality': {
    imageUrl: `${CDN_BASE}/WeaponMeleeStealthLethalMod.jpg`,
    rarityBadge: 'RARE',
    whatItDoes: {
      it: '+16 Combo Iniziale +100% Danno Finisher sui Pugnali: ottimo su Balla / Rakta Dark Dagger.',
      en: '+16 Initial Combo & +100% Finisher Damage for Daggers.',
    },
    tacticalRole: {
      it: 'Drop frequente al 12.91% su Pago/Kelpie Rotazione C vendibile a 10-15 Platini.',
      en: 'High 12.91% drop rate in Pago/Kelpie Rotation C for steady 10-15p profit.',
    },
    whereToGet: {
      it: ['Spionaggio Tier 3 Rotazione C: Pago (Kuva Fortress), Kelpie (Sedna) — 12.91%'],
      en: ['Tier 3 Spy Rotation C: Pago (Kuva Fortress), Kelpie (Sedna) — 12.91%'],
    },
    marketValue: { it: '10 - 15 Platini', en: '10 - 15 Platinum' },
  },
  'cleaving whirlwind': {
    imageUrl: `${CDN_BASE}/AxeCombo2a.jpg`,
    rarityBadge: 'RARE STANCE',
    whatItDoes: {
      it: 'Stance ad alto moltiplicatore per Lame Pesanti (Gram Prime, Galatine Prime, Paracesis).',
      en: 'High-multiplier spin Stance for Heavy Blades (Gram Prime, Galatine Prime, Paracesis).',
    },
    tacticalRole: {
      it: 'Drop extra dalla Rotazione C di Lua Pavlov.',
      en: 'Bonus Stance drop from Lua Pavlov Rotation C.',
    },
    whereToGet: {
      it: ['Lua — Pavlov (Caveau C — 5.53%)', 'Infested Tar-Mutalist MOA'],
      en: ['Lua — Pavlov (Vault C — 5.53%)', 'Infested Tar-Mutalist MOAs'],
    },
    marketValue: { it: '6 - 12 Platini', en: '6 - 12 Platinum' },
  },
  'harrow neuroptics': {
    imageUrl: `${CDN_BASE}/HarrowPrime.png`,
    rarityBadge: 'WARFRAME BLUEPRINT',
    whatItDoes: {
      it: 'Schema Neurottiche necessario per fabbricare Harrow (Warframe da supporto critico e sussunzione Helminth "Condemn").',
      en: 'Component Blueprint required to craft Harrow (critical support frame & Helminth Condemn subsumption).',
    },
    tacticalRole: {
      it: 'Il pezzo di maggior valore dell’intera Kuva Fortress Pago (30-45 Platini equivalenti al set / scambio indiretti o risparmio farm frustrante — NB: non è scambiabile singolarmente in Dojo, ma rende Pago famosissima per completare Harrow!).',
      en: 'Pago’s signature vault reward (saves hours of slow Kuva farming to unlock Harrow or Helminth Condemn!).',
    },
    whereToGet: {
      it: ['ESCLUSIVO: Kuva Fortress — Pago (Spionaggio Rotazione C — 11.28% a 3/3 caveau)', 'Duviri / Circuiti quando in rotazione'],
      en: ['EXCLUSIVE: Kuva Fortress — Pago (Spy Rotation C — 11.28% at 3/3 vaults)', 'The Circuit when featured'],
    },
    marketValue: { it: 'Valore risparmiato ~35p / Ricercato per Helminth', en: '~35p Farm Value / Must-have for Helminth' },
  },
  'ivara chassis': {
    imageUrl: `${CDN_BASE}/IvaraPrime.png`,
    rarityBadge: 'WARFRAME BLUEPRINT',
    whatItDoes: {
      it: 'Schema Telaio di Ivara, il Warframe stealth definitivo per caccia, conservazione e spionaggi lenti.',
      en: 'Chassis Blueprint required to craft Ivara, the stealth & conservation Queen.',
    },
    tacticalRole: {
      it: 'Sblocca il pezzo Tier 2 di Ivara mentre farmi mod 60/60 Fuoco o Pavlov C.',
      en: 'Unlocks Ivara’s Tier 2 Chassis part while farming 60/60 Heat mods or Pavlov C.',
    },
    whereToGet: {
      it: ['Spionaggio Tier 2 Rotazione C (Dione Saturno, Amalthea Giove — 5.64%) & Lua Pavlov Caveau C (7.52%)'],
      en: ['Tier 2 Spy Rotation C (Dione / Amalthea — 5.64%) & Lua Pavlov Vault C (7.52%)'],
    },
    marketValue: { it: 'Valore farm ~12-15p (Componenti standard non scambiabili, usati per craftare Ivara & Helminth Quiver)', en: '~12-15p Saved Farm Value (Non-tradeable component for crafting Ivara / Quiver)' },
  },
  'ivara systems': {
    imageUrl: `${CDN_BASE}/IvaraPrime.png`,
    rarityBadge: 'WARFRAME BLUEPRINT',
    whatItDoes: {
      it: 'Schema Sistemi necessario per costruire Ivara base.',
      en: 'Systems Blueprint required to craft base Ivara.',
    },
    tacticalRole: {
      it: 'Ottenuto nello stesso pool di Rime Rounds e Frostbite (Tier 1 o Tier 3 a seconda della tabella storica, qui Tier 3 Rotazione C su Kelpie/Oceanum).',
      en: 'Earned alongside Rime Rounds & Frostbite during Tier 3 Spy Rotation C clears.',
    },
    whereToGet: {
      it: ['Spionaggio Tier 1/3 Rotazione C (Cambria Terra, Oceanum Plutone, Kelpie Sedna — 7.52%)'],
      en: ['Tier 1/3 Spy Rotation C (Cambria Earth, Oceanum Pluto, Kelpie Sedna — 7.52%)'],
    },
    marketValue: { it: 'Componente Ivara (Non scambiabile, farm rapido con Titania)', en: 'Ivara Component (Craftable via Titania Spy)' },
  },
  'ivara neuroptics': {
    imageUrl: `${CDN_BASE}/IvaraPrime.png`,
    rarityBadge: 'WARFRAME BLUEPRINT',
    whatItDoes: {
      it: 'Schema Neurottiche necessario per completare il set completo di Ivara (insieme allo Schema Principale).',
      en: 'Neuroptics Blueprint required to complete the full base Ivara set.',
    },
    tacticalRole: {
      it: 'Ottenuto alla Rotazione C di spionaggi Tier 3 con Titania Speedrun in <2 minuti.',
      en: 'Dropped in Tier 3 Spy Rotation C during <2m Titania clears.',
    },
    whereToGet: {
      it: ['Spionaggio Tier 3 Rotazione C: Oceanum (Plutone), Kelpie (Sedna), Rosalind (Urano) — 7.52%'],
      en: ['Tier 3 Spy Rotation C: Oceanum (Pluto), Kelpie (Sedna), Rosalind (Uranus) — 7.52%'],
    },
    marketValue: { it: 'Componente Ivara (Usato per Maestria ed Helminth Quiver)', en: 'Ivara Component (Mastery & Helminth Quiver)' },
  },
};

function resolveArcane(arcane: ArcaneItem, lang: AppLang): ItemKnowledge {
  const isEnergize = arcane.id.includes('energize');
  return {
    id: arcane.id,
    title: arcane.name.toUpperCase(),
    categoryBadge: lang === 'en' ? 'WARFRAME ARCANE • RANK 5' : 'ARCANE WARFRAME • RANGO 5',
    rarityBadge: arcane.rarity.toUpperCase(),
    imageUrl: arcane.imageUrl,
    rankLabel: `${arcane.rank} / ${arcane.maxRank}`,
    whatItDoes: arcane.description,
    tacticalRole: isEnergize
      ? lang === 'en'
        ? `Trigger: ${arcane.triggerCondition}. Acts as an emergency energy safety net if you touch Nullifier fields or Energy Leech Eximus.`
        : `Attivazione: ${arcane.triggerCondition}. Rete di sicurezza totale contro bolle Nullifier o nemici Energy Leech Eximus.`
      : lang === 'en'
      ? `Trigger: ${arcane.triggerCondition}. Gives Dex Pixia unlimited magazine fire without reload delays during Vault defense or Capture kills.`
      : `Attivazione: ${arcane.triggerCondition}. Regala raffiche infinite con le Dex Pixia senza tempi morti di ricarica.`,
    whereToGet: {
      it: isEnergize
        ? [
            'Caccia Eidolon Hydrolyst (Piane di Eidolon — Cattura notturna, ~5% drop)',
            'Dissoluzione Arcane da Loid (Sanctum Anatomica — Pacchetti Eidolon! Metodo più veloce nel 2026)',
            'Eventi Operazioni speciali (es. Gargoyle’s Cry / Belly of the Beast)',
          ]
        : [
            'Arbiter of Hexis — Negozio Arbitrati per Essenza Vitus',
            'Dissoluzione Arcane da Loid (Sanctum Anatomica — Pacchetti Arbitration)',
          ],
      en: isEnergize
        ? [
            'Eidolon Hydrolyst Capture (Plains of Eidolon night cycle, ~5%)',
            'Arcane Dissolution via Loid (Sanctum Anatomica — Eidolon Packs! Fastest modern method)',
            'Recurring Operation Events (Gargoyle’s Cry / Belly of the Beast)',
          ]
        : [
            'Arbiters of Hexis — Arbitration Shop (Vitus Essence)',
            'Arcane Dissolution via Loid (Sanctum Anatomica — Arbitration Packs)',
          ],
    }[lang],
    marketValue: isEnergize
      ? lang === 'en'
        ? '~400 - 550 Platinum (Max R5) / ~20p (R0). Optional luxury upgrade (build works cleanly without it!).'
        : '~400 - 550 Platini (R5 Maxato) / ~20p (R0). Upgrade facoltativo (la build funziona benissimo anche a R0/senza!).'
      : lang === 'en'
      ? '~45 - 65 Platinum (Max R5) or Earned Free via Vitus Essence.'
      : '~45 - 65 Platini (R5 Maxato) o Gratuito con Essenza Vitus in Arbitrati.',
    farmingTip: isEnergize
      ? lang === 'en'
        ? 'With Preparation + 160% Efficiency, even Rank 0-1 Energize (or none at all) sustains sub-45s Spy runs cleanly!'
        : 'Con Preparation + 160% Efficienza, anche senza Energize R5 completi decine di run Spy senza mai rimanere a secco!'
      : undefined,
  };
}

function resolveGear(gear: GearTool, lang: AppLang): ItemKnowledge {
  const tips: Record<string, { it: string; en: string }> = {
    'cipher-x100': {
      it: 'Ricorda di associare un tasto rapido comodo alla Ruota Dotazioni (es. Y risolve istantaneamente qualsiasi console Corpus/Grineer!).',
      en: 'Just press [Y] on keyboard at any Corpus/Grineer hack screen to consume a Cipher in <0.05s!',
    },
    'liset-air-support': {
      it: 'FONDAMENTALE: nella personalizzazione Navicella scegli LISET come Supporto Aereo attivo, altrimenti le Cariche lanciano un effetto diverso!',
      en: 'CRITICAL: Make sure your Air Support Charges ability is set to LISET Override in your Orbiter Landing Craft menu!',
    },
    'energy-restore-pad': {
      it: 'Lo schema x100 costa pochissime risorse comuni nel Dojo e ti salva in Sortite con modificatore Energy Reduction.',
      en: 'The x100 Blueprint inside Clan Dojo Energy Lab costs pennies in polymer/nano spores and saves Sortie runs.',
    },
    'masters-summons': {
      it: 'Per sbloccarlo basta nutrire l’Helminth nel Necralisk con risorse normali fino al Rango 3 — non serve sacrificare alcun Warframe!',
      en: 'Unlocks natively at Helminth Rank 3 just by feeding resources—no Warframe sacrifice required!',
    },
  };

  return {
    id: gear.id,
    title: gear.name.toUpperCase(),
    categoryBadge: gear.type.toUpperCase(),
    rarityBadge: lang === 'en' ? 'GEAR & TACTICAL TOOL' : 'DOTAZIONE & SUPPORTO',
    imageUrl: gear.imageUrl,
    whatItDoes: gear.utilityEffect,
    tacticalRole:
      tips[gear.id]?.[lang] ??
      (lang === 'en'
        ? 'Essential speedrun safety layer inside your Gear Wheel.'
        : 'Livello di sicurezza indispensabile sulla tua Ruota Dotazioni.'),
    whereToGet: [gear.howToGet],
    marketValue:
      lang === 'en'
        ? '0 Platinum (100% Craftable / Free Unlock)'
        : '0 Platini (100% Fabbricabile o Sbloccabile Gratuitamente)',
  };
}

function resolveDrop(
  payload: Extract<InspectorItemPayload, { kind: 'drop' }>,
  lang: AppLang
): ItemKnowledge {
  const key = normalizeKnowledgeKey(payload.itemName);
  const directDrop = DROP_REWARDS_DB[key];
  const modEntry = MOD_ACQUISITION_DB[key];

  // Check Relics or Endo generic drops
  if (key.includes('reliquia') || key.includes('relic')) {
    return {
      id: `drop-${key}`,
      title: payload.itemName.toUpperCase(),
      categoryBadge: lang === 'en' ? 'VOID RELIC REWARD' : 'RICOMPENSA RELIQUIA VOID',
      rarityBadge: (payload.rarity || 'COMMON').toUpperCase(),
      imageUrl: `${CDN_BASE}/RelicAxiA.png`,
      whatItDoes:
        lang === 'en'
          ? 'Void Relics drop Prime Warframe & Weapon blueprints inside Void Fissure missions, convertible into Platinum sets or Ducats for Baro Ki’Teer.'
          : 'Le Reliquie Void erogano schemi Prime nelle missioni Fessura Void: vendibili in blocchi Prime Junk o convertibili in Ducats per Baro Ki’Teer.',
      tacticalRole:
        payload.notes ||
        (lang === 'en'
          ? `Bonus passive Platinum income (~${payload.platRange || '3-7p'} each) stacked automatically while farming Spy mods.`
          : `Rendita passiva automatica (~${payload.platRange || '3-7p'} cad.) che si somma ai mod rari dello spionaggio.`),
      whereToGet: [
        payload.nodeContext
          ? `${payload.nodeContext} (${payload.chance?.toFixed(2) ?? '40'}%)`
          : lang === 'en'
          ? 'Spy Vault Rotations A/B/C & Capture Speedruns (Hepit / Ukko)'
          : 'Rotazioni A/B/C Spionaggio & Catture Speedrun (Hepit / Ukko)',
      ],
      marketValue:
        lang === 'en'
          ? `30d Median: ~${payload.medianPlat ?? 4}p (${payload.platRange || '3 - 5p'})`
          : `Mediana 30gg: ~${payload.medianPlat ?? 4}p (${payload.platRange || '3 - 5p'})`,
    };
  }

  if (key.includes('endo')) {
    return {
      id: `drop-endo`,
      title: payload.itemName.toUpperCase(),
      categoryBadge: 'RISORSA POTENZIAMENTO',
      rarityBadge: 'COMMON',
      imageUrl: `${CDN_BASE}/EndoIconRenderLarge.png`,
      whatItDoes:
        lang === 'en'
          ? 'Primary resource required to fuse and level up Warframe, Weapon, and Companion Mods up to Rank 10.'
          : 'Risorsa fondamentale per potenziare e portare al Rango 10 tutte le Mod Warframe, Armi e Compagni.',
      tacticalRole:
        lang === 'en'
          ? 'Helps sustain the Endo upgrades of Primed/Archon mods.'
          : 'Aiuta a finanziare il potenziamento di mod Primed e Archon.',
      whereToGet: [
        payload.nodeContext || (lang === 'en' ? 'Spy Rotation A/B, Arbitrations & Rathuum' : 'Spionaggio Rot. A/B, Arbitrati & Rathuum'),
      ],
      marketValue: lang === 'en' ? 'Used internally for Mod fusion' : 'Utilizzato per fusione Mod in nave',
    };
  }

  if (directDrop) {
    return {
      id: `drop-${key}`,
      title: payload.itemName.toUpperCase(),
      categoryBadge: lang === 'en' ? 'SPY REWARD DROP' : 'DROP MISSIONE SPIONAGGIO',
      rarityBadge: directDrop.rarityBadge || payload.rarity?.toUpperCase(),
      imageUrl: directDrop.imageUrl,
      whatItDoes: directDrop.whatItDoes?.[lang] ?? payload.notes ?? '',
      tacticalRole: directDrop.tacticalRole[lang],
      whereToGet: [
        ...(payload.nodeContext
          ? [
              lang === 'en'
                ? `Active Node: ${payload.nodeContext}${payload.chance ? ` (${payload.chance.toFixed(2)}% chance)` : ''}`
                : `Nodo Attivo: ${payload.nodeContext}${payload.chance ? ` (probabilità ${payload.chance.toFixed(2)}%)` : ''}`,
            ]
          : []),
        ...directDrop.whereToGet[lang],
      ],
      marketValue: directDrop.marketValue[lang],
    };
  }

  if (modEntry) {
    const resolvedMod = resolveModItem(payload.itemName, { lang });
    return {
      id: `drop-mod-${key}`,
      title: resolvedMod.name.toUpperCase(),
      categoryBadge: lang === 'en' ? 'MOD REWARD DROP' : 'DROP MOD SPIONAGGIO',
      rarityBadge: (payload.rarity || resolvedMod.rarity).toUpperCase(),
      imageUrl: resolvedMod.imageUrl,
      polarityLabel: getPolarityLabel(resolvedMod.polarity, lang),
      drainLabel: String(resolvedMod.drain),
      rankLabel: `${resolvedMod.rank} / ${resolvedMod.maxRank}`,
      whatItDoes: resolvedMod.description,
      tacticalRole: modEntry.tacticalRole[lang],
      whereToGet: modEntry.whereToGet[lang],
      marketValue: modEntry.marketValue[lang],
      farmingTip: modEntry.farmingTip?.[lang],
    };
  }

  return {
    id: `drop-generic-${key}`,
    title: payload.itemName.toUpperCase(),
    categoryBadge: lang === 'en' ? 'MISSION REWARD' : 'RICOMPENSA MISSIONE',
    rarityBadge: payload.rarity?.toUpperCase(),
    whatItDoes:
      payload.notes ||
      (lang === 'en'
        ? 'Mission rotation reward collectible upon extracting Spy data terminals cleanly.'
        : 'Ricompensa ottenibile violando con successo i terminali del caveau prima dell’estrazione.'),
    tacticalRole:
      lang === 'en'
        ? 'Contributes to overall Spy speedrun Platinum/hour value.'
        : 'Contribuisce alla resa oraria complessiva del farm Spionaggi.',
    whereToGet: [
      payload.nodeContext ||
        (lang === 'en' ? 'Tier 1-3 Spy Missions' : 'Missioni Spionaggio Tier 1-3'),
    ],
    marketValue:
      payload.medianPlat && payload.medianPlat > 0
        ? `${payload.medianPlat} PL (${payload.platRange || ''})`
        : lang === 'en'
        ? 'Mission Resource'
        : 'Risorsa di Missione',
  };
}

/**
 * Pure helper: resolves ANY clicked Mod, Arcane, Gear tool, Equipment header,
 * or Spy Drop reward into complete bilingual "What It Does" + "Where to Get It" dossier data.
 */
export function resolveItemKnowledge(
  payload: InspectorItemPayload,
  lang: AppLang
): ItemKnowledge {
  if (payload.kind === 'arcane') {
    return resolveArcane(payload.arcane, lang);
  }

  if (payload.kind === 'gear') {
    return resolveGear(payload.gear, lang);
  }

  if (payload.kind === 'equipment') {
    const eq = EQUIPMENT_DB[payload.id];
    return {
      id: payload.id,
      title: eq.name,
      categoryBadge: eq.categoryBadge ? eq.categoryBadge[lang] : 'EQUIPMENT',
      rarityBadge: eq.rarityBadge,
      imageUrl: eq.imageUrl,
      whatItDoes: eq.whatItDoes[lang],
      tacticalRole: eq.tacticalRole[lang],
      whereToGet: eq.whereToGet[lang],
      marketValue: eq.marketValue[lang],
      farmingTip: eq.farmingTip?.[lang],
    };
  }

  if (payload.kind === 'drop') {
    return resolveDrop(payload, lang);
  }

  // Handle ModItem or mod-name
  const mod: ModItem =
    payload.kind === 'mod'
      ? payload.mod
      : resolveModItem(payload.modName, { lang });

  const lookupKey = normalizeKnowledgeKey(mod.name);
  const catalogMatch = MOD_ACQUISITION_DB[lookupKey] || MOD_ACQUISITION_DB[normalizeModLookupKey(mod.name)];
  const dbFallback = MOD_CATALOG_DB[normalizeModLookupKey(mod.name)];

  const whatItDoes =
    lang === 'en'
      ? mod.description || dbFallback?.descriptionEn || ''
      : mod.description || dbFallback?.description || '';

  const categoryBadge = mod.isAura
    ? 'AURA MOD'
    : mod.isStance
    ? 'STANCE MOD'
    : mod.isExilus
    ? 'EXILUS MOD'
    : mod.isAugment
    ? 'AUGMENT MOD'
    : `${mod.compatibility || 'WARFRAME'} MOD`;

  const displayDrain =
    mod.isAura || mod.isStance
      ? `+${Math.abs(mod.drain)} ${lang === 'en' ? 'Capacity' : 'Capacità'}`
      : `${mod.drain}`;

  if (catalogMatch) {
    return {
      id: mod.id,
      title: mod.name.toUpperCase(),
      categoryBadge,
      rarityBadge: mod.rarity.toUpperCase(),
      imageUrl: mod.imageUrl,
      polarityLabel: getPolarityLabel(mod.polarity, lang),
      drainLabel: displayDrain,
      rankLabel: `${mod.rank} / ${mod.maxRank}`,
      whatItDoes,
      tacticalRole: catalogMatch.tacticalRole[lang],
      whereToGet: catalogMatch.whereToGet[lang],
      marketValue: mod.priceEstimate || catalogMatch.marketValue[lang],
      farmingTip: catalogMatch.farmingTip?.[lang],
    };
  }

  // Resilient fallback if an AI-parsed mod isn't listed explicitly
  return {
    id: mod.id,
    title: mod.name.toUpperCase(),
    categoryBadge,
    rarityBadge: mod.rarity.toUpperCase(),
    imageUrl: mod.imageUrl,
    polarityLabel: getPolarityLabel(mod.polarity, lang),
    drainLabel: displayDrain,
    rankLabel: `${mod.rank} / ${mod.maxRank}`,
    whatItDoes,
    tacticalRole:
      lang === 'en'
        ? `Slotted in ${mod.compatibility || 'Warframe'} configuration to round out core stats & build synergy.`
        : `Alloggiata nella configurazione ${mod.compatibility || 'Warframe'} per completare statistiche e sinergia della build.`,
    whereToGet:
      lang === 'en'
        ? [
            mod.isAugment
              ? 'Rank 5 Tenno Syndicate Offerings (25,000 Standing) matching this Warframe'
              : 'Star Chart missions, Bounties, or Orokin Vaults matching Mod tier',
            `Check exact node/drop rate on Warframe Wiki or trade directly on Warframe.market (${mod.name})`,
          ]
        : [
            mod.isAugment
              ? 'Offerte Sindacati Tenno (Grado 5 — 25.000 Reputazione) associati al Warframe'
              : 'Missioni Mappa Stellare, Taglie Open World o Caveau Orokin',
            `Verifica il nodo esatto sul Codex/Wiki o scambia rapidamente su Warframe.market (${mod.name})`,
          ],
    marketValue:
      mod.priceEstimate ||
      (lang === 'en'
        ? '~10 - 20 Platinum (Warframe.market median estimate)'
        : '~10 - 20 Platini (stima mediana Warframe.market)'),
  };
}
