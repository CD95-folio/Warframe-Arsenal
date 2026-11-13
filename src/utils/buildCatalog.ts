import { CDN_BASE } from '../data/warframeData';

export type BuildCategory =
  | 'Spionaggi Speedrun'
  | 'Farm Platini & Risorse'
  | 'Nuke & ESO'
  | 'Fessure Void & Capture'
  | 'Boss & Eidolon'
  | 'Steel Path';

export interface BuildSummary {
  id: string;
  name: string;
  subTitle: string;
  category: BuildCategory;
  formaCount: number;
  capacityUsed: number;
  capacityMax: number;
  imageUrl: string;
  helminthSkill: string;
  exilusMod: string;
  auraMod: string;
  platYieldPerHour: string;
  primarySynergy: string;
  description: string;
  keyMods: string[];
  isOfficialVideoBuild: boolean;
  videoAuthor?: string;
  videoUrl?: string;
  isDetailedGuideAvailable: boolean;
  stats: {
    duration: number;
    efficiency: number;
    range: number;
    strength: number;
  };
  whyItWorks: string;
  howItWorks: string[];
  extraNotes: string;
}

export const ARCHIVE_BUILDS: BuildSummary[] = [
  {
    id: 'titania-spy',
    name: 'TITANIA PRIME',
    subTitle: 'The Forbidden Spy Farm & Platinum Vaults',
    category: 'Spionaggi Speedrun',
    formaCount: 1,
    capacityUsed: 2,
    capacityMax: 74,
    imageUrl: `${CDN_BASE}/TitaniaPrime.png`,
    helminthSkill: "Master's Summons (Slot 2)",
    exilusMod: 'Preparation (Max)',
    auraMod: 'Aerodynamic / Growing Power',
    platYieldPerHour: '~220 Platino / Ora',
    primarySynergy: 'Twin Basolk (Rift Strike) + MOA Oloro (Security Override)',
    description:
      'Speedrun sub-40s per i caveau di Pago e Pavlov. Teletrasporto attraverso i vetri con raycast dell\'attacco pesante ed hacking automatico istantaneo senza rischi.',
    keyMods: [
      'Preparation (Exilus)',
      'Razorwing Blitz',
      'Fleeting Expertise',
      'Precision Intensify',
      'Primed Flow',
      'Narrow Minded',
      'Streamline',
      'Amar\'s Anguish',
    ],
    isOfficialVideoBuild: true,
    videoAuthor: 'IllusionBoi',
    videoUrl: 'https://www.youtube.com/watch?v=cB1pb-rg-Iw',
    isDetailedGuideAvailable: true,
    stats: {
      duration: 194,
      efficiency: 160,
      range: 34,
      strength: 220,
    },
    whyItWorks:
      'Preparation fornisce 755 energia piena allo spawn; 160% efficienza e 194% durata riducono il drenaggio di Razorwing a 1.25 energia/s. L\'infusione Master\'s Summons richiama il MOA Oloro direttamente davanti alla console per violarla in 2s.',
    howItWorks: [
      'Attiva Razorwing (4) allo spawn e lancia 1 Spellbind per innescare la velocità Razorwing Blitz.',
      'Vola verso il Caveau A, individua il nemico oltre il vetro ed esegui un Attacco Pesante con Twin Basolk (Rift Strike + Set Amar = 30m teletrasporto).',
      'Lancia Master\'s Summons (2): il MOA Oloro appare accanto al terminale e attiva Security Override (hacking automatico).',
      'Completa il Caveau A e vola subito all\'estrazione (45s totali per resettare la Rotazione A ad alto rendimento).',
    ],
    extraNotes:
      'Richiede 1 solo Forma. Varianti economiche: Archon Flow / Archon Continuity acquistabili da Chipper (Kahl-175) a 0 Platini risparmiando oltre 250p rispetto alle Primed maxate.',
  },
  {
    id: 'khora-loot',
    name: 'KHORA PRIME',
    subTitle: 'Steel Path Resource & Platinum Loot Master',
    category: 'Farm Platini & Risorse',
    formaCount: 0,
    capacityUsed: 4,
    capacityMax: 70,
    imageUrl: `${CDN_BASE}/KhoraPrime.png`,
    helminthSkill: 'Spectrorphe (Slot 3 - Spectrosiphon)',
    exilusMod: 'Cunning Drift',
    auraMod: 'Brief Respite / Steel Charge',
    platYieldPerHour: '~150 Platino / Ora',
    primarySynergy: 'Venari Bodyguard + Smeeta Kavat / Chesa Kubrow',
    description:
      'Cupola raggio massimizzato per catturare intere ondate. Raddoppia i drop di Toroidi, Essenze d\'Acciaio e Reliquie Prime con costo 0 Forma.',
    keyMods: [
      'Pilfering Strangledome',
      'Accumulating Whipclaw',
      'Overextended',
      'Streamline',
      'Augur Reach',
      'Stretch',
      'Primed Continuity',
      'Equilibrium',
    ],
    isOfficialVideoBuild: true,
    videoAuthor: 'Community Meta',
    isDetailedGuideAvailable: false,
    stats: {
      duration: 100,
      efficiency: 160,
      range: 280,
      strength: 130,
    },
    whyItWorks:
      'Il raggio al 280% con Overextended, Stretch, Augur Reach e Cunning Drift copre interi corridoi bloccando tutti i nemici nella Strangledome. Pilfering Strangledome garantisce +65% probabilità di drop extra su ogni uccisione.',
    howItWorks: [
      'Posizionati in una stanza chiusa con pochi accessi (dead-end tile) per concentrare gli spawn.',
      'Lancia Strangledome (4) e attiva Spectrosiphon (3) sui nemici intrappolati per generare sfere di energia infinite.',
      'Colpisci la cupola con Whipclaw (1): il danno ad area si propaga istantaneamente a tutti i nemici appesi.',
    ],
    extraNotes:
      'Funziona a 0 Forma con qualsiasi stat-stick corpo a corpo dotata di danno critico e combo iniziale. Ideale per Cells Orokin, Mutalist Alad V, Essenza d\'Acciaio e Argento.',
  },
  {
    id: 'saryn-eso',
    name: 'SARYN PRIME',
    subTitle: 'Elite Sanctuary Onslaught (ESO) Full Map Wiper',
    category: 'Nuke & ESO',
    formaCount: 1,
    capacityUsed: 2,
    capacityMax: 74,
    imageUrl: `${CDN_BASE}/SarynPrime.png`,
    helminthSkill: 'Gloom (Slot 2) / Roar',
    exilusMod: 'Cunning Drift',
    auraMod: 'Corrosive Projection',
    platYieldPerHour: 'Max Focus & Livellamento Armi 0-30 in 2 min',
    primarySynergy: 'Kuva Sobek (Acid Shells) + Spore Proliferation',
    description:
      'Catena virale a raggio 280% per polverizzare istantaneamente le 8 zone di Santuario Élite accumulando milioni di punti Focus.',
    keyMods: [
      'Venom Dose',
      'Revealing Spores',
      'Overextended',
      'Primed Continuity',
      'Regenerative Molt',
      'Stretch',
      'Augur Reach',
      'Adaptation',
    ],
    isOfficialVideoBuild: true,
    videoAuthor: 'Speedrun Division',
    isDetailedGuideAvailable: false,
    stats: {
      duration: 128,
      efficiency: 130,
      range: 280,
      strength: 155,
    },
    whyItWorks:
      'Con il 280% di Portata ogni spora esplosa propaga il contagio corrosivo fino a 44.8m di raggio attraverso i muri, scalando il danno progressivamente fino a migliaia di DPS passivi.',
    howItWorks: [
      'Applica le Spore (1) sul primo gruppo di nemici allo start della Zona.',
      'Attiva Toxic Lash (3) e colpisci un nemico infetto per far scoppiare istantaneamente tutte le spore.',
      'Usa Miasma (4) solo quando il numero di nemici infetti supera 20 per propagare il Virale e resettare le ondate.',
    ],
    extraNotes:
      'Attenzione a non uccidere troppo in fretta l\'ultimo nemico isolato prima del contagio: mantieni sempre almeno 1-2 portatori di spore attivi tra gli spawn.',
  },
  {
    id: 'wukong-rusher',
    name: 'WUKONG PRIME',
    subTitle: 'Speed Fissure & Rush Capture (Sub-35s Run)',
    category: 'Fessure Void & Capture',
    formaCount: 0,
    capacityUsed: 6,
    capacityMax: 70,
    imageUrl: `${CDN_BASE}/WukongPrime.png`,
    helminthSkill: 'Perspicacity (Slot 4 - Auto Hacking 100%)',
    exilusMod: 'Rush (+30% Sprint)',
    auraMod: 'Sprint Boost',
    platYieldPerHour: '~180 Platino / Ora (Prime Junk & Relics)',
    primarySynergy: 'Celestial Twin + Tenet Arca Plasmor',
    description:
      'Volo supersonico Cloud Walker con immunità totale ai sensori laser. Ottimizzato per fessure cattura Lith/Meso/Neo a ciclo continuo.',
    keyMods: [
      'Primal Rage',
      'Speed Drift',
      'Narrow Minded',
      'Streamline',
      'Primed Continuity',
      'Constitution',
      'Preparation',
      'Flow',
    ],
    isOfficialVideoBuild: true,
    videoAuthor: 'Relic Rushers',
    isDetailedGuideAvailable: false,
    stats: {
      duration: 220,
      efficiency: 130,
      range: 45,
      strength: 130,
    },
    whyItWorks:
      'La durata al 220% estende Cloud Walker (2) rendendoti invisibile, invulnerabile, curato al 100% e completamente immune alle barriere laser durante lo sprint verso il bersaglio.',
    howItWorks: [
      'Evoca il Gemello Celeste (1) all\'inizio per fargli raccogliere automaticamente i reagenti dai nemici uccisi.',
      'Attraversa l\'intera mappa con Cloud Walker (2) scavalcando scale e corridoi.',
      'In caso di console bloccata attiva Perspicacity (4) per violare al 100% al primo clic.',
    ],
    extraNotes:
      'Zero Forma necessari. La portata negativa (45%) non influenza Cloud Walker ed evita che il gemello si allontani troppo.',
  },
  {
    id: 'volt-eidolon',
    name: 'VOLT PRIME',
    subTitle: 'Eidolon Hydrolyst & Profit-Taker Speed Burst',
    category: 'Boss & Eidolon',
    formaCount: 2,
    capacityUsed: 1,
    capacityMax: 74,
    imageUrl: `${CDN_BASE}/VoltPrime.png`,
    helminthSkill: 'Eclipse (Slot 1) / Shock Trooper',
    exilusMod: 'Power Drift',
    auraMod: 'Dead Eye / Enemy Radar',
    platYieldPerHour: 'Caccia Arcani Leggendari (~300 PL/set)',
    primarySynergy: 'Rubico Prime + Zenith + Madurai Void Strike',
    description:
      'Barriere elettriche sovrapposte che moltiplicano il danno critico e moltiplicatore elettrico per distruggere sinovia e scudi in un battito di ciglia.',
    keyMods: [
      'Shock Trooper',
      'Capacitance',
      'Transient Fortitude',
      'Narrow Minded',
      'Primed Flow',
      'Blind Rage',
      'Primed Continuity',
      'Streamline',
    ],
    isOfficialVideoBuild: true,
    videoAuthor: 'Eidolon Hunters EU',
    isDetailedGuideAvailable: false,
    stats: {
      duration: 155,
      efficiency: 100,
      range: 79,
      strength: 285,
    },
    whyItWorks:
      'Electric Shield (3) fornisce +200% Danno Critico fisso e +50% Elettrico per ogni scudo attraversato dai proiettili (cumulabile fino a 6 scudi per i colpi Operatore Amp).',
    howItWorks: [
      'Piazza 3-6 Electric Shield inclinati verso l\'Eidolon per potenziare l\'Amp dell\'Operatore.',
      'Mantieni attivo Shock Trooper (1 tenendo premuto) + Eclipse per aggiungere danno Radiazione puro al cecchino.',
      'Spara attraverso lo scudo subito dopo il crollo degli scudi per one-shottare ogni sinovia.',
    ],
    extraNotes:
      'Richiede 2 Forma e Arcane Nullifier R5 per ignorare completamente gli impulsi magnetici degli Eidolon.',
  },
  {
    id: 'mesa-peacemaker',
    name: 'MESA PRIME',
    subTitle: 'Peacemaker Room Clearer (Zero-Drain Continuous)',
    category: 'Steel Path',
    formaCount: 1,
    capacityUsed: 2,
    capacityMax: 74,
    imageUrl: `${CDN_BASE}/MesaPrime.png`,
    helminthSkill: 'Pillage (Slot 1 - Strip Armor 100%)',
    exilusMod: "Mesa's Waltz (Move in Peacemaker)",
    auraMod: 'Pistol Amp / Growing Power',
    platYieldPerHour: 'Bounty Zariman & Incursioni Steel Path',
    primarySynergy: 'Regulators Prime (Corrosive / Heat + Velocity)',
    description:
      'Eliminazione istantanea di ogni armatura e fuoco ad altissima cadenza a 360 gradi camminando liberamente con l\'augment Mesa\'s Waltz.',
    keyMods: [
      "Mesa's Waltz",
      'Precision Intensify',
      'Primed Continuity',
      'Fleeting Expertise',
      'Narrow Minded',
      'Shatter Shield',
      'Equilibrium',
      'Flow',
    ],
    isOfficialVideoBuild: true,
    videoAuthor: 'Tenno Armory',
    isDetailedGuideAvailable: false,
    stats: {
      duration: 180,
      efficiency: 160,
      range: 70,
      strength: 195,
    },
    whyItWorks:
      'Precision Intensify (+90% Forza sull\'abilità 4) unita a 160% Efficienza e 180% Durata abbatte il costo di Peacemaker al minimo assoluto mantenendo il 95% di riduzione danni con Shatter Shield.',
    howItWorks: [
      'Attiva Shatter Shield (3) per la riduzione del 95% ai danni da proiettile.',
      'Lancia Pillage (1) nei gruppi Steel Path per rimuovere scudi e armatura nemica.',
      'Attiva Peacemaker (4), spazia con la visuale ruotando e spara a raffica mentre ti muovi grazie a Mesa\'s Waltz.',
    ],
    extraNotes:
      'Abbina Arcane Velocity R5 (+120% Fire Rate Pistole sui colpi critici) per raddoppiare istantaneamente il DPS delle Regulators Prime.',
  },
];

export interface BuildFilterOptions {
  searchQuery: string;
  category: string;
  forma: string;
}

export function filterBuilds(
  builds: BuildSummary[],
  options: BuildFilterOptions
): BuildSummary[] {
  const { searchQuery, category, forma } = options;
  return builds.filter((build) => {
    if (category !== 'Tutte' && build.category !== category) {
      return false;
    }

    if (forma === '0' && build.formaCount !== 0) return false;
    if (forma === '1' && build.formaCount !== 1) return false;
    if (forma === '2+' && build.formaCount < 2) return false;

    if (searchQuery.trim() !== '') {
      const query = searchQuery.trim().toLowerCase();
      const matchName = build.name.toLowerCase().includes(query);
      const matchSub = build.subTitle.toLowerCase().includes(query);
      const matchHelminth = build.helminthSkill.toLowerCase().includes(query);
      const matchSynergy = build.primarySynergy.toLowerCase().includes(query);
      const matchDesc = build.description.toLowerCase().includes(query);
      const matchMods = build.keyMods.some((m) => m.toLowerCase().includes(query));
      if (
        !matchName &&
        !matchSub &&
        !matchHelminth &&
        !matchSynergy &&
        !matchDesc &&
        !matchMods
      ) {
        return false;
      }
    }

    return true;
  });
}

export function getBuildExactUrl(
  buildId: string,
  origin: string,
  pathname: string
): string {
  const cleanPath = pathname.endsWith('/') ? pathname : `${pathname}`;
  if (buildId === 'titania-spy') {
    return `${origin}${cleanPath}#/build`;
  }
  return `${origin}${cleanPath}#/home?build=${encodeURIComponent(buildId)}`;
}

export function parseBuildIdFromHash(hash: string): string | null {
  const idx = hash.indexOf('?build=');
  if (idx === -1) return null;
  const raw = hash.slice(idx + 7).split('&')[0];
  return raw ? decodeURIComponent(raw) : null;
}
