export type ModRarity = 'common' | 'uncommon' | 'rare' | 'primed' | 'flawed' | 'augment';
export type ModPolarity = 'madurai' | 'vazarin' | 'naramon' | 'zenurik' | 'penjaga' | 'universal';

export interface ModItem {
  id: string;
  name: string;
  drain: number;
  baseDrain?: number;
  polarity: ModPolarity;
  rarity: ModRarity;
  imageUrl: string;
  rank: number;
  maxRank: number;
  description: string;
  isAugment?: boolean;
  isStance?: boolean;
  isAura?: boolean;
  isExilus?: boolean;
  isPolarityMatched?: boolean;
  compatibility?: string; // e.g. WARFRAME, MELEE, MOA, PARAZON
  priceEstimate?: string; // e.g. "~20-25p (Già R10 da Kahl)"
  setBonus?: {
    setName: string;
    description: string;
    pieces: string;
  };
}

export interface ArcaneItem {
  id: string;
  name: string;
  imageUrl: string;
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Legendary';
  rank: number;
  maxRank: number;
  description: string;
  triggerCondition: string;
}

export interface WarframeBuildConfig {
  id: string;
  name: string;
  subtitle: string;
  isOfficialVideoBuild?: boolean;
  stats: {
    health: number;
    shield: number;
    armor: number;
    energy: number;
    sprintSpeed: number;
    duration: number; // %
    efficiency: number; // %
    range: number; // %
    strength: number; // %
    strengthAugmented?: number; // e.g. 220% on 4 with Precision Intensify
  };
  aura: ModItem;
  exilus: ModItem;
  mainMods: ModItem[];
  arcanes: ArcaneItem[];
  notes: string;
}

export interface SpyDropReward {
  item: string;
  rarity: 'Common' | 'Uncommon' | 'Rare';
  chance: number; // percentage
  medianPlat: number; // 30-day Warframe.market median Nov 2026
  platRange: string; // min - max fast sell
  dailyVolume: string; // liquidity tier
  notes?: string;
}

export interface SpyRotationPool {
  rotation: 'A' | 'B' | 'C';
  triggerCondition: string;
  keyRewards: SpyDropReward[];
  strategyNote: string;
}

export interface SpyNodeData {
  id: string;
  nodeName: string;
  planet: string;
  faction: 'Grineer' | 'Corpus' | 'Orokin' | 'Mista (Grineer / Corpus)';
  tier: 'Tier 1' | 'Tier 2' | 'Tier 3' | 'Special (Lua)';
  levelRange: string;
  avgClearTimeSec: number;
  platPerHour: number;
  bestRotationForProfit: 'A' | 'B' | 'C' | 'A+B' | 'Tutti';
  whyThisRotation: string;
  rotations: SpyRotationPool[];
}

export const CDN_BASE = 'https://raw.githubusercontent.com/wfcd/warframe-items/master/data/img';

export const CDN_ITEM_ICONS = {
  forma: `${CDN_BASE}/Forma.png`,
  orokinReactor: `${CDN_BASE}/ComponentReactor.png`,
  orokinCatalyst: `${CDN_BASE}/ComponentCatalyst.png`,
  exilusWarframe: `${CDN_BASE}/UtilityModule.png`,
  exilusWeapon: `${CDN_BASE}/UtilityWeaponModule.png`,
} as const;

// =============================================================
// TITANIA PRIME BUILDS: CONFIG A ("Meet The SPY"), B ("Amar Hybrid"), C ("Pure Sprint")
// =============================================================

export const TITANIA_CONFIGS: WarframeBuildConfig[] = [
  {
    id: 'meet-the-spy',
    name: 'Meet The SPY',
    subtitle: 'Build Ufficiale IllusionBoi dal Video (Speedrun Pavlov & Spy Master)',
    isOfficialVideoBuild: true,
    stats: {
      health: 465,
      shield: 370,
      armor: 135,
      energy: 755,
      sprintSpeed: 1.12,
      duration: 194,
      efficiency: 160,
      range: 34,
      strength: 130,
      strengthAugmented: 220, // Precision Intensify (+90% on Razorwing)
    },
    aura: {
      id: 'pistol-amp',
      name: 'Pistol Amp',
      drain: -14, // Aura grants 14 with matching polarity
      polarity: 'madurai',
      rarity: 'uncommon',
      imageUrl: `${CDN_BASE}/PlayerPistolDamageBuff.jpg`,
      rank: 5,
      maxRank: 5,
      description: '+27% Danno Pistola per la squadra. Aumenta il danno delle Dex Pixia in forma Razorwing.',
      isAura: true,
      isPolarityMatched: true,
    },
    exilus: {
      id: 'preparation',
      name: 'Preparation',
      drain: 10,
      polarity: 'zenurik',
      rarity: 'rare',
      imageUrl: `${CDN_BASE}/AvatarSpawnEnergyMod.jpg`,
      rank: 8,
      maxRank: 8,
      description: 'MOD EXILUS PER WARFRAME: +100% Energia Massima riempita istantaneamente allo spawn della missione (barra a 755 di energia immediata).',
      isExilus: true,
      isPolarityMatched: true,
    },
    mainMods: [
      {
        id: 'natural-talent',
        name: 'Natural Talent',
        drain: 9,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: `${CDN_BASE}/AvatarCastSpeedMod.jpg`,
        rank: 3,
        maxRank: 3,
        description: '+50% Velocità di Lancio Abilità. Riduce drasticamente l\'animazione di attivazione di Razorwing e Master\'s Summons.',
        isPolarityMatched: false,
      },
      {
        id: 'fleeting-expertise',
        name: 'Fleeting Expertise',
        drain: 11,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: `${CDN_BASE}/CorruptedDurationForRangeMod.jpg`,
        rank: 5,
        maxRank: 5,
        description: '+60% Efficienza Abilità, -60% Durata Abilità. Raggiunge con Narrow Minded e Primed Continuity il bilanciamento perfetto per consumi minimi di Razorwing.',
        isPolarityMatched: false,
      },
      {
        id: 'primed-flow',
        name: 'Primed Flow',
        drain: 7, // Polarized (original 14)
        polarity: 'naramon',
        rarity: 'primed',
        imageUrl: `${CDN_BASE}/PowerMaxMod.jpg`,
        rank: 10,
        maxRank: 10,
        description: '+185% Energia Massima (porta la riserva a 755 punti). Garantisce autonomia di volo illimitata per l\'intera durata della mappa.',
        isPolarityMatched: true,
      },
      {
        id: 'primed-continuity',
        name: 'Primed Continuity',
        drain: 7, // Polarized (original 14)
        polarity: 'madurai',
        rarity: 'primed',
        imageUrl: `${CDN_BASE}/AbilityDurationMod.jpg`,
        rank: 10,
        maxRank: 10,
        description: '+55% Durata Abilità. Annulla il malus di Fleeting Expertise e mantiene la durata di Razorwing Blitz ad oltre 20 secondi.',
        isPolarityMatched: true,
      },
      {
        id: 'razorwing-blitz',
        name: 'Razorwing Blitz',
        drain: 9,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: `${CDN_BASE}/TitaniaFlightAugment.jpg`,
        rank: 3,
        maxRank: 3,
        description: 'Augment Titania: All\'attivazione di un\'abilità in volo Razorwing, ottiene +25% Velocità di Volo e Cadenza di Fuoco per 8s (si accumula fino a 4 volte, +100% velocità).',
        isAugment: true,
        isPolarityMatched: false,
      },
      {
        id: 'narrow-minded',
        name: 'Narrow Minded',
        drain: 8, // Polarized (rank 8/10)
        polarity: 'vazarin',
        rarity: 'rare',
        imageUrl: `${CDN_BASE}/CorruptedEfficiencyForDurationMod.jpg`,
        rank: 8,
        maxRank: 10,
        description: '+81% Durata Abilità, -54% Raggio Abilità. Il raggio ridotto non impatta Titania poiché non usa crowd control ma solo volo supersonico e laser bypass.',
        isPolarityMatched: true,
      },
      {
        id: 'precision-intensify',
        name: 'Precision Intensify',
        drain: 6, // Polarized (original 11)
        polarity: 'madurai',
        rarity: 'rare',
        imageUrl: `${CDN_BASE}/AvatarAbilityFourStrengthMod.jpg`,
        rank: 5,
        maxRank: 5,
        description: '+90% Potenza per la Quarta Abilità (Razorwing). Porta la Potenza di Razorwing al 220%, incrementando vertiginosamente la velocità di volo di Razorwing Blitz.',
        isPolarityMatched: true,
      },
      {
        id: 'speed-drift',
        name: 'Speed Drift',
        drain: 5, // Polarized (original 9)
        polarity: 'madurai',
        rarity: 'rare',
        imageUrl: `${CDN_BASE}/OrokinChallengeModSpeed.jpg`,
        rank: 5,
        maxRank: 5,
        description: '+12% Velocità di Scatto, +15% Velocità di Lancio Abilità. Sommandosi a Natural Talent velocizza ogni transizione ad oltre +65% casting speed.',
        isPolarityMatched: true,
      },
    ],
    arcanes: [
      {
        id: 'arcane-energize',
        name: 'Arcane Energize',
        imageUrl: `${CDN_BASE}/ArcaneProjectionBI.png`,
        rarity: 'Legendary',
        rank: 5,
        maxRank: 5,
        triggerCondition: 'Raccogliendo una Sfera di Energia',
        description: '60% di probabilità di ripristinare 150 di energia a te e agli alleati entro 15 metri (tempo di recupero 15s). Sicurezza totale contro prosciugamenti.',
      },
      {
        id: 'arcane-pistoleer',
        name: 'Arcane Pistoleer',
        imageUrl: `${CDN_BASE}/ArcaneProjectionAmmoEfficiencyOnPistolHeadshot.png`,
        rarity: 'Rare',
        rank: 5,
        maxRank: 5,
        triggerCondition: 'Uccisione alla Testa con Pistola / Dex Pixia',
        description: '60% di probabilità di concedere +100% Efficienza Munizioni (munizioni infinite senza ricarica) per 12 secondi. Permette raffiche infinite con Dex Pixia.',
      },
    ],
    notes: 'Configurazione esatta mostrata da IllusionBoi nel video (screenshot UPGRADES/TITANIA PRIME [30] "Meet The SPY"). Efficienza al cap di 1.25 energia/sec per Razorwing, Preparation in slot Exilus per iniziare a 755 energia immediata, Precision Intensify porta Razorwing Blitz al +100% velocità moltiplicativa. Richiede SOLO 1 FORMA!',
  },
  {
    id: 'amar-teleport-hybrid',
    name: "Amar's Teleport Hybrid",
    subtitle: 'Variante con Set Amar (Estensione Teletrasporto fino a 30m)',
    isOfficialVideoBuild: false,
    stats: {
      health: 465,
      shield: 370,
      armor: 175,
      energy: 755,
      sprintSpeed: 1.27,
      duration: 155,
      efficiency: 175,
      range: 34,
      strength: 145,
      strengthAugmented: 145,
    },
    aura: {
      id: 'sprint-boost',
      name: 'Sprint Boost',
      drain: -14,
      polarity: 'naramon',
      rarity: 'uncommon',
      imageUrl: `${CDN_BASE}/PlayerSprintBuff.jpg`,
      rank: 5,
      maxRank: 5,
      description: '+15% Velocità di Scatto per l\'intera squadra.',
      compatibility: 'AURA',
      isAura: true,
      isPolarityMatched: true,
    },
    exilus: {
      id: 'preparation-exilus',
      name: 'Preparation',
      drain: 10,
      polarity: 'zenurik',
      rarity: 'rare',
      imageUrl: `${CDN_BASE}/AvatarSpawnEnergyMod.jpg`,
      rank: 8,
      maxRank: 8,
      description: 'MOD EXILUS: +100% Energia Iniziale allo spawn (755 energia piena).',
      compatibility: 'EXILUS',
      isExilus: true,
      isPolarityMatched: true,
    },
    mainMods: [
      {
        id: 'amars-hatred',
        name: "Amar's Hatred",
        drain: 9,
        polarity: 'vazarin',
        rarity: 'rare',
        imageUrl: `${CDN_BASE}/AmarWarframeMod.jpg`,
        rank: 5,
        maxRank: 5,
        compatibility: 'WARFRAME',
        description: '+30% Armatura, +15% Potenza Abilità. SET AMAR: L\'Attacco Pesante teletrasporta fino a 20m su un nemico oltre i vetri.',
        isPolarityMatched: true,
      },
      {
        id: 'fleeting-expertise-hybrid',
        name: 'Fleeting Expertise',
        drain: 11,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: `${CDN_BASE}/CorruptedDurationForRangeMod.jpg`,
        rank: 5,
        maxRank: 5,
        compatibility: 'WARFRAME',
        description: '+60% Efficienza Abilità, -60% Durata Abilità.',
      },
      {
        id: 'primed-flow-hybrid',
        name: 'Primed Flow',
        drain: 7,
        polarity: 'naramon',
        rarity: 'primed',
        imageUrl: `${CDN_BASE}/PowerMaxMod.jpg`,
        rank: 10,
        maxRank: 10,
        compatibility: 'WARFRAME',
        description: '+185% Energia Massima (755 mana).',
        isPolarityMatched: true,
      },
      {
        id: 'primed-continuity-hybrid',
        name: 'Primed Continuity',
        drain: 7,
        polarity: 'madurai',
        rarity: 'primed',
        imageUrl: `${CDN_BASE}/AbilityDurationMod.jpg`,
        rank: 10,
        maxRank: 10,
        compatibility: 'WARFRAME',
        description: '+55% Durata Abilità.',
        isPolarityMatched: true,
      },
      {
        id: 'razorwing-blitz-hybrid',
        name: 'Razorwing Blitz',
        drain: 9,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: `${CDN_BASE}/TitaniaFlightAugment.jpg`,
        rank: 3,
        maxRank: 3,
        compatibility: 'WARFRAME',
        description: 'Augment Razorwing: fino a +100% Velocità di Volo cumulabile.',
        isAugment: true,
      },
      {
        id: 'streamline-hybrid',
        name: 'Streamline',
        drain: 9,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: `${CDN_BASE}/AbilityEfficiencyMod.jpg`,
        rank: 5,
        maxRank: 5,
        compatibility: 'WARFRAME',
        description: '+30% Efficienza Abilità (Cap 175% raggiunto con costo minimo 6.25 per Razorwing).',
      },
      {
        id: 'speed-drift-hybrid',
        name: 'Speed Drift',
        drain: 5,
        polarity: 'madurai',
        rarity: 'rare',
        imageUrl: `${CDN_BASE}/OrokinChallengeModSpeed.jpg`,
        rank: 5,
        maxRank: 5,
        compatibility: 'WARFRAME',
        description: '+12% Velocità di Scatto, +15% Velocità di Lancio Abilità.',
        isPolarityMatched: true,
      },
      {
        id: 'natural-talent-hybrid',
        name: 'Natural Talent',
        drain: 9,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: `${CDN_BASE}/AvatarCastSpeedMod.jpg`,
        rank: 3,
        maxRank: 3,
        compatibility: 'WARFRAME',
        description: '+50% Velocità di Lancio Abilità.',
      },
    ],
    arcanes: [
      {
        id: 'arcane-energize-h',
        name: 'Arcane Energize',
        imageUrl: `${CDN_BASE}/ArcaneProjectionBI.png`,
        rarity: 'Legendary',
        rank: 5,
        maxRank: 5,
        triggerCondition: 'Sfera Energia',
        description: '+150 Energia istantanea a te e agli alleati.',
      },
      {
        id: 'arcane-pistoleer-h',
        name: 'Arcane Pistoleer',
        imageUrl: `${CDN_BASE}/ArcaneProjectionAmmoEfficiencyOnPistolHeadshot.png`,
        rarity: 'Rare',
        rank: 5,
        maxRank: 5,
        triggerCondition: 'Headshot Dex Pixia',
        description: '+100% Efficienza Munizioni per 12 secondi.',
      },
    ],
    notes: 'Variante con Amar\'s Hatred per chi preferisce combinare il teletrasporto del Set Amar (20m-30m) direttamente con le Twin Basolk / Rift Strike per oltrepassare vetri e barriere senza uscire da Razorwing o prima di attivarlo.',
  },
];

// =============================================================
// MOD ALTERNATIVE & BUDGET / ARCHON PER TITANIA
// (Richiesta esplicita: mod Archon che costano meno platini già maxate R10 da Kahl)
// =============================================================

export const TITANIA_BUDGET_ALTERNATIVES: ModItem[] = [
  {
    id: 'archon-flow',
    name: 'Archon Flow',
    drain: 16, // 8 polarized
    polarity: 'naramon',
    rarity: 'primed',
    imageUrl: `${CDN_BASE}/KahlAvatarPowerMaxMod.jpg`,
    rank: 10,
    maxRank: 10,
    compatibility: 'WARFRAME',
    priceEstimate: '~25-30 Platini (Già R10 da Kahl)',
    description: '+185% Energia Massima (stessa identica capacità di Primed Flow, ma acquistabile su Warframe.market a un quinto del prezzo di un Primed maxato, o riscattabile con Stock da Chipper).',
  },
  {
    id: 'archon-continuity',
    name: 'Archon Continuity',
    drain: 16, // 8 polarized
    polarity: 'madurai',
    rarity: 'primed',
    imageUrl: `${CDN_BASE}/KahlAvatarAbilityDurationMod.jpg`,
    rank: 10,
    maxRank: 10,
    compatibility: 'WARFRAME',
    priceEstimate: '~20-25 Platini (Già R10 da Kahl)',
    description: '+55% Durata Abilità (stessa durata di Primed Continuity, con costo in platini drasticamente inferiore e senza il milione di crediti Baro Ki\'Teer).',
  },
  {
    id: 'flow-base',
    name: 'Flow (Standard)',
    drain: 9,
    polarity: 'naramon',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/PowerMaxMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    priceEstimate: '0 Platini (Drop Comune / Gratuito)',
    description: '+100% Energia Massima. Alternativa a costo ZERO platini per chi inizia: porta l\'energia a ~525, ampiamente sufficiente per sprintare il Caveau A.',
  },
  {
    id: 'continuity-base',
    name: 'Continuity (Standard)',
    drain: 9,
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/AbilityDurationMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    priceEstimate: '0 Platini (Drop Comune / Gratuito)',
    description: '+30% Durata Abilità. Zero costi di acquisto: bilancia ottimamente Fleeting Expertise senza richiedere mod Primed o Archon.',
  },
  {
    id: 'amars-hatred-alt',
    name: "Amar's Hatred",
    drain: 9,
    polarity: 'vazarin',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/AmarWarframeMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    priceEstimate: 'Drop Taglie Narmer (Terra / Vallis)',
    description: '+30% Armatura, +15% Potenza Abilità. Sinergia Set Amar (1/3): aumenta il raggio di teletrasporto dell\'attacco pesante.',
  },
];

// =============================================================
// WEAPON MODS: TWIN BASOLK (Exact Video Build from image_614d23a4.png)
// Capacità: 7/40 (0 FORMA, Nessun Catalizzatore Obbligatorio!)
// =============================================================

export const TWIN_BASOLK_STANCE: ModItem = {
  id: 'swirling-tiger',
  name: 'Swirling Tiger',
  drain: -10, // Stance grants +10 capacity
  polarity: 'zenurik',
  rarity: 'uncommon',
  imageUrl: `${CDN_BASE}/DualSwordCombo1a.jpg`,
  rank: 3,
  maxRank: 3,
  compatibility: 'STANCE',
  description: 'Stance Doppie Asce. Conferisce combo agili e +10 capacità mod (porta la capienza a 40 punti senza alcun Catalizzatore Orokin!).',
  isStance: true,
  isPolarityMatched: true,
};

export const TWIN_BASOLK_VIDEO_MODS: ModItem[] = [
  {
    id: 'amalgam-organ-shatter',
    name: 'Amalgam Organ Shatter',
    drain: 6, // 6 V polarizzato nello slot Madurai
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/SwiftShatter.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'MELEE',
    description: '+85% Danno Critico, +60% Velocità di Caricamento Attacco Pesante. Velocizza all\'istante il teletrasporto.',
    isPolarityMatched: true,
  },
  {
    id: 'rift-strike',
    name: 'Rift Strike',
    drain: 7, // 7 - polarizzato nello slot Naramon
    polarity: 'naramon',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/TwinBasolkNightwatchMod.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'AUGMENT',
    description: "AUGMENT ESCLUSIVO TWIN BASOLK: L'Attacco Pesante teletrasporta istantaneamente il Warframe sul bersaglio mirato fino a 25m di distanza, trapassando vetri e barriere laser.",
    isAugment: true,
    isPolarityMatched: true,
  },
  {
    id: 'melee-elementalist',
    name: 'Melee Elementalist',
    drain: 9, // 9 V
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/MeleeStatusDamageDuoMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'MELEE',
    description: '+60% Velocità di Caricamento Attacco Pesante, +90% Danno Effetto. Sommandosi ad Amalgam e Killing Blow abbatte il tempo di carica a 0.25s.',
    isPolarityMatched: true,
  },
  {
    id: 'killing-blow',
    name: 'Killing Blow',
    drain: 11, // 11 V
    polarity: 'madurai',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/ChannelingKillingBlow.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'MELEE',
    description: '+120% Danno Attacco Pesante, +60% Velocità Caricamento Attacco Pesante. Neutralizza i nemici in un solo colpo silenzioso.',
    isPolarityMatched: true,
  },
];

// Mod di potenziamento avanzato per Twin Basolk (per chi desidera la variante a 8 slot)
export const TWIN_BASOLK_OPTIONAL_UPGRADES: ModItem[] = [
  {
    id: 'amars-contempt',
    name: "Amar's Contempt",
    drain: 9,
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/AmarMeleeMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'MELEE',
    priceEstimate: 'Taglie Narmer',
    description: '+90% Danno Taglio. Sinergia Set Amar: estende il teletrasporto fino a 30 metri massimi.',
  },
  {
    id: 'corrupt-charge',
    name: 'Corrupt Charge',
    drain: 7,
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/ChannelingCorruptChargeMod.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'MELEE',
    priceEstimate: '~10-15 Platini',
    description: '+30 Combo Iniziale. Mantiene fisso il moltiplicatore a 2x per attacchi pesanti istantanei.',
  },
  {
    id: 'gladiator-might',
    name: 'Gladiator Might',
    drain: 9,
    polarity: 'madurai',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/GladiatorMight.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'MELEE',
    priceEstimate: 'Taglie Cetus',
    description: '+60% Danno Critico da mischia.',
  },
  {
    id: 'volcanic-edge',
    name: 'Volcanic Edge',
    drain: 7,
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/DualStatFireProcMelee.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'MELEE',
    priceEstimate: 'Spy Tier 2/3 Drop',
    description: '+60% Danno da Calore, +60% Probabilità Effetto.',
  },
  {
    id: 'focus-energy',
    name: 'Focus Energy',
    drain: 9,
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/MeleeFocusEnergyMod.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'MELEE',
    priceEstimate: 'Nightwave / Allerte',
    description: '+60% Danno da Elettricità, +40% Efficienza Attacco Pesante.',
  },
];

// Retrocompatibilità
export const TWIN_BASOLK_MAIN_MODS = TWIN_BASOLK_VIDEO_MODS;

// =============================================================
// COMPANION: MOA OLORO (A.O.M. [30] dal video image_ecb5fcc6.png)
// Capacità: 6/30 (0 FORMA, Solo 4 Mod Essenziali!)
// =============================================================

export const MOA_BUILD_PARTS = {
  modelHead: 'Oloro Head',
  modelRole: 'Fornisce il Precetto Security Override (Hacking automatico 100% in 2s) e Tractor Beam',
  core: 'Drex Core (o Aegisron per massimi scudi)',
  gyro: 'Athelar Gyro (o Halsen)',
  bracket: 'Tian Brackets (Polarità: Vazarin / Madurai)',
  vendor: 'Legs a Fortuna (Venere) - Reputazione Solaris United',
};

export const MOA_VIDEO_MODS: ModItem[] = [
  {
    id: 'security-override',
    name: 'Security Override',
    drain: 4, // 4 Y nello slot Penjaga
    polarity: 'penjaga',
    rarity: 'common',
    imageUrl: `${CDN_BASE}/HackerPrecept.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'MOA',
    description: 'PRECEPTO ESCLUSIVO OLORO: Hackerizza automaticamente le console in 2s al 100% di successo; 30% di probabilità di controllare nemici robotici e torrette entro 30m per 14s.',
    isPolarityMatched: true,
  },
  {
    id: 'calculated-redirection',
    name: 'Calculated Redirection',
    drain: 6, // 6 D polarizzato Vazarin
    polarity: 'vazarin',
    rarity: 'common',
    imageUrl: `${CDN_BASE}/SentinelRedirectionMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'COMPANION',
    description: '+275% Capacità Scudi per il MOA. Gli permette di sopravvivere ad eventuali colpi vaganti.',
    isPolarityMatched: true,
  },
  {
    id: 'vacuum',
    name: 'Vacuum',
    drain: 4, // 4 Y nello slot Penjaga
    polarity: 'penjaga',
    rarity: 'common',
    imageUrl: `${CDN_BASE}/CarrierVaccuumMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'COMPANION',
    description: 'Raccoglie automaticamente sfere di energia, munizioni e crediti nel raggio di 11.5 metri.',
    isPolarityMatched: true,
  },
  {
    id: 'enhanced-vitality',
    name: 'Enhanced Vitality',
    drain: 10, // 10 D polarizzato Vazarin
    polarity: 'vazarin',
    rarity: 'common',
    imageUrl: `${CDN_BASE}/SentinelPlaceholderMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'COMPANION',
    description: '+220% Salute Massima per il compagno robotico.',
    isPolarityMatched: true,
  },
];

// Mod opzionali avanzate compagno
export const MOA_OPTIONAL_UPGRADES: ModItem[] = [
  {
    id: 'primed-animal-instinct',
    name: 'Primed Animal Instinct',
    drain: 11,
    polarity: 'naramon',
    rarity: 'primed',
    imageUrl: `${CDN_BASE}/AnimalInstincts.jpg`,
    rank: 10,
    maxRank: 10,
    compatibility: 'COMPANION',
    priceEstimate: '~50-70 Platini',
    description: '+55m Radar Nemici, +42m Radar Bottino sulla minimappa. Rivela istantaneamente i nemici dietro i vetri.',
  },
  {
    id: 'fetch',
    name: 'Fetch',
    drain: 7,
    polarity: 'penjaga',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/BeastUniversalVacuum.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'COMPANION',
    priceEstimate: 'Drop Comune',
    description: 'Alternativa universale per raccolta risorse.',
  },
  {
    id: 'tractor-beam',
    name: 'Tractor Beam',
    drain: 2,
    polarity: 'penjaga',
    rarity: 'common',
    imageUrl: `${CDN_BASE}/TractorBeamPrecept.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'MOA',
    priceEstimate: 'Incluso con Testa Oloro',
    description: '-50% Gravità durante la planata mirata e +100% Durata Planata.',
  },
  {
    id: 'medi-ray',
    name: 'Medi-Ray',
    drain: 6,
    polarity: 'penjaga',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/SentinelHealthRegenPreceptNightwatchMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'COMPANION',
    priceEstimate: 'Drop Kela De Thaym',
    description: 'Rigenera il 12% della salute del Warframe in 4s.',
  },
  {
    id: 'repair-kit',
    name: 'Repair Kit',
    drain: 5,
    polarity: 'penjaga',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/SentinelRepairKit.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'COMPANION',
    priceEstimate: 'Drop Comune',
    description: '+6 Rigenerazione Salute al secondo per il compagno.',
  },
  {
    id: 'synth-fiber',
    name: 'Synth Fiber',
    drain: 7,
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/SentinelSynthFibersMod.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'COMPANION',
    priceEstimate: 'Taglie Fortuna',
    description: '+100% Armatura compagno raccogliendo sfere di salute.',
  },
];

// Retrocompatibilità
export const MOA_MODS = MOA_VIDEO_MODS;

// =============================================================
// PARAZON MODS (Exact Video Build from image_99f4a551.png)
// =============================================================

export const PARAZON_VIDEO_MODS: ModItem[] = [
  {
    id: 'auto-breach',
    name: 'Auto Breach',
    drain: 0,
    polarity: 'universal',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/AutoHackMod.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'PARAZON',
    description: '+30% di probabilità di completare automaticamente l\'hacking all\'interazione con la console.',
  },
  {
    id: 'untraceable',
    name: 'Untraceable',
    drain: 0,
    polarity: 'universal',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/OnHackInvisMod.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'PARAZON',
    description: 'Conferisce 15 secondi di invisibilità totale e impercettibile subito dopo aver completato un hack.',
  },
  {
    id: 'intruder',
    name: 'Intruder',
    drain: 0,
    polarity: 'universal',
    rarity: 'common',
    imageUrl: `${CDN_BASE}/DataSpikeIntruderMod.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'PARAZON',
    description: '+8 Secondi aggiuntivi al timer di decifratura manuale (buffer di sicurezza in caso di allarme).',
  },
];

// Mod opzionale sprint per Parazon
export const PARAZON_OPTIONAL_UPGRADES: ModItem[] = [
  {
    id: 'runtime',
    name: 'Runtime',
    drain: 0,
    polarity: 'universal',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/OnHackSprintSpeedMod.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'PARAZON',
    priceEstimate: 'Spy Quest Reward',
    description: '+75% Velocità di Scatto per 15s dopo l\'hacking. Ottima per sprintare verso il caveau successivo.',
  },
];

// Retrocompatibilità
export const PARAZON_MODS = PARAZON_VIDEO_MODS;

// =============================================================
// USEFUL GEAR / STRUMENTI UTILI
// =============================================================

export interface GearTool {
  id: string;
  name: string;
  imageUrl: string;
  type: string;
  howToGet: string;
  utilityEffect: string;
}

export const USEFUL_GEAR: GearTool[] = [
  {
    id: 'cipher-x100',
    name: 'Cipher x100 (Decifratore Rapido)',
    imageUrl: `${CDN_BASE}/Cipher.png`,
    type: 'Consumabile Istantaneo',
    howToGet: 'Schema x100 riutilizzabile nel Mercato dell\'Orbiter per 250.000 Crediti. Fabbricazione veloce in Fonderia.',
    utilityEffect: 'Risolve istantaneamente i puzzle di violazione Corpus o Grineer premendo [Y] o la barra spaziatrice (<0.05s). (Non utilizzabile in Sortite/Arconte).',
  },
  {
    id: 'liset-air-support',
    name: 'Liset Air Support (Override)',
    imageUrl: `${CDN_BASE}/LisetAirSupport.png`,
    type: 'Supporto Orbitale Navetta',
    howToGet: 'Fabbricazione Cariche Supporto Aereo in Fonderia con navetta da sbarco Liset predefinita equipaggiata.',
    utilityEffect: 'Attiva l\'abilità Override di Ordis: CONGELA e BLOCCA il timer di purge e autodistruzione dei dati del caveau se scatta un allarme, disattivando telecamere e torrette per tutta la durata!',
  },
  {
    id: 'energy-restore-pad',
    name: 'Squad Energy Restore (Pad Energia)',
    imageUrl: `${CDN_BASE}/LargeTeamEnergySingle.png`,
    type: 'Consumabile di Squadra',
    howToGet: 'Schema Grande x100 nel Laboratorio Energetico del Dojo Clan (o Sindacati).',
    utilityEffect: 'Rilascia a terra un impulso che ripristina 100 energia ogni 3s. Sicurezza supplementare in caso di bolle Nullifier impreviste.',
  },
  {
    id: 'masters-summons',
    name: "Master's Summons (Helminth)",
    imageUrl: `${CDN_BASE}/AbilityStrengthMod.jpg`,
    type: 'Abilità Subsumata Helminth',
    howToGet: 'Sbloccato al Rango 3 dell\'Helminth nel Necralisk (Deimos - Figlio). Sostituisce l\'abilità 2 di Titania (Tribute).',
    utilityEffect: 'Teletrasporta istantaneamente il MOA compagno alle spalle di Titania direttamente sulla console del caveau e lo cura al 100%, forzando l\'attivazione immediata di Security Override.',
  },
];

// =============================================================
// GLASS MECHANICS / COME FUNZIONA (4 STRICT SCENARIOS)
// =============================================================

export interface GlassMechanicRule {
  id: string;
  title: string;
  shortScenario: string;
  triggerCondition: string;
  actionRequired: string;
  outcome: string;
  whyItWorks: string;
  illustrationType: 'horizontal' | 'behind' | 'downward' | 'no-enemy';
}

export const GLASS_MECHANICS: GlassMechanicRule[] = [
  {
    id: 'glass-wall-target-front',
    title: '1. Vetro / Muro con Obiettivo Dietro a Pochi Metri',
    shortScenario: 'Vetro o muro divisorio con nemico/obiettivo visibile entro 25-30 metri',
    triggerCondition: 'Guardia di pattuglia o nemico presente a pochi metri oltre la lastra trasparente o barriera visibile.',
    actionRequired: 'Mirare il reticolo direttamente sulla guardia attraverso il vetro e premere il pulsante Attacco Pesante (Default: Tasto Centrale Mouse / R3 su controller).',
    outcome: 'Il Warframe compie un salto dimensionale istantaneo comparendo direttamente sul corpo del nemico al di là del vetro/muro.',
    whyItWorks: 'Il check di prossimità di Rift Strike e del Set Amar calcola un vettore verso il target; la geometria trasparente del vetro non blocca la linea di aggancio se l\'angolatura è diretta.',
    illustrationType: 'horizontal',
  },
  {
    id: 'glass-enemy-behind',
    title: '2. Vetro con Nemico Dietro (Caveau Sigillato)',
    shortScenario: 'Camera blindata chiusa da vetrata antiproiettile o barriera laser protettiva',
    triggerCondition: 'Nemico in ronda all\'interno della sala dati o in prossimità della console principale protetta da vetro.',
    actionRequired: 'Sfruttare il radar di Primed Animal Instinct per individuare la freccia rossa del mob, centrare la sagoma nel mirino e lanciare l\'Attacco Pesante.',
    outcome: 'Accesso istantaneo nella camera dati: barriere laser e porte chiuse vengono scavalcate senza far scattare allarmi.',
    whyItWorks: 'Il teletrasporto ha priorità sulla collisione del vetro; il posizionamento finale è una traslazione alle spalle della sentinella nemica all\'interno del caveau.',
    illustrationType: 'behind',
  },
  {
    id: 'glass-downward-enemy-below',
    title: '3. Vetro in Basso con Nemico Sotto (Pavimenti a Grata o Vetro)',
    shortScenario: 'Passerella superiore con pavimento in vetro trasparente e pattuglia al piano inferiore',
    triggerCondition: 'La sala caveau si sviluppa su più livelli con pavimento in vetro o grigliato trasparente e un mob posizionato sotto.',
    actionRequired: 'Inclinare la visuale verso il basso puntando la telecamera direttamente attraverso il vetro sul nemico sottostante ed eseguire l\'Attacco Pesante.',
    outcome: 'Il Warframe si teletrasporta direttamente al piano inferiore all\'interno della stanza dell\'obiettivo in meno di 0.2 secondi.',
    whyItWorks: 'L\'attacco pesante calcola l\'angolo di mira verticale (pitch) e copre fino a 30m in diagonale verso il basso senza subire collisioni dal soffitto in vetro.',
    illustrationType: 'downward',
  },
  {
    id: 'glass-no-enemy-detour',
    title: '4. Vetro in Basso SENZA Nemico: Bisogna Fare il Giro',
    shortScenario: 'Superficie in vetro/griglia vuota, nessun nemico presente nel raggio di 30m',
    triggerCondition: 'Nessun nemico presente nella stanza sottostante o nemico riparato dietro una colonna opaca non bersagliabile.',
    actionRequired: 'NON tentare l\'attacco pesante (colpirebbe a vuoto il vetro senza teletrasporto). Procedere immediatamente con il percorso alternativo di aggiramento (condotto di ventilazione laterale o pannello superiore).',
    outcome: 'Superamento del caveau tramite condotti secondari o volo Razorwing Titania in 5-8 secondi senza rischiare penalità di tempo.',
    whyItWorks: 'Rift Strike e le mod Amar richiedono OBBLIGATORIAMENTE un bersaglio nemico agganciabile per innescare il teletrasporto. Senza target, l\'attacco è una normale spadata sul vetro.',
    illustrationType: 'no-enemy',
  },
];

// =============================================================
// VERIFIED SPY QUEST NODES & ROTATION DROPS (NOVEMBER 2026)
// Market data strictly based on 30-day Warframe.market moving medians
// =============================================================

export const SPY_NODES_DATA: SpyNodeData[] = [
  {
    id: 'lua-pavlov',
    nodeName: 'Pavlov',
    planet: 'Lua (Terra)',
    faction: 'Orokin',
    tier: 'Special (Lua)',
    levelRange: '25 - 30',
    avgClearTimeSec: 40, // 40s per Vault A speedrun reset!
    platPerHour: 220,
    bestRotationForProfit: 'A',
    whyThisRotation: 'UNICO CASO NEL GIOCO: Su Lua Pavlov, ogni stanza/caveau (A, B, C) è fisicamente vincolata alla rispettiva rotazione ricompensa. La Rotazione A (Caveau A) conferisce Blood Rush (~11.28%, 20 Plat mediano) e si completa in appena 35-45 secondi! Resettare dopo il Caveau A (estrarre legalmente con 1 caveau per completare la missione in 45s) genera fino a 220 Plat/ora, mentre fare il Caveau C richiede oltre 3 minuti di complessi puzzle dell\'organo temporale abbattendo il rendimento a <90 Plat/ora.',
    rotations: [
      {
        rotation: 'A',
        triggerCondition: 'Completamento Caveau A (Variante rapida portale temporale)',
        keyRewards: [
          { item: 'Blood Rush', rarity: 'Uncommon', chance: 11.28, medianPlat: 20, platRange: '18 - 25p', dailyVolume: 'Altissima (>180 trade/giorno)', notes: 'Mod fondamentale corpo a corpo critico. Vendita immediata in <5 minuti su warframe.market.' },
          { item: 'Astral Twilight', rarity: 'Rare', chance: 5.53, medianPlat: 15, platRange: '12 - 18p', dailyVolume: 'Alta (>60 trade/giorno)', notes: 'Stance per Glaive molto richiesta.' },
          { item: 'Hydraulic Crosshairs', rarity: 'Uncommon', chance: 11.28, medianPlat: 5, platRange: '4 - 7p', dailyVolume: 'Media', notes: 'Mod secondaria Acolyte.' },
          { item: 'Reliquia Neo attiva', rarity: 'Common', chance: 37.94, medianPlat: 4, platRange: '3 - 5p', dailyVolume: 'Molto Alta', notes: 'Fonte primaria di Ducats o parti Prime vendibili.' },
        ],
        strategyNote: 'La Rotazione A è la più redditizia del gioco per minuto investito: 35s per run garantiscono 70-80 run/ora.',
      },
      {
        rotation: 'B',
        triggerCondition: 'Completamento Caveau B (Variante interruttori a pressione e fessure)',
        keyRewards: [
          { item: 'High Noon', rarity: 'Rare', chance: 5.53, medianPlat: 20, platRange: '18 - 25p', dailyVolume: 'Media (>40 trade/giorno)', notes: 'Stance Gunblade rara e ad alto valore.' },
          { item: 'Crushing Ruin', rarity: 'Rare', chance: 5.53, medianPlat: 10, platRange: '8 - 14p', dailyVolume: 'Media', notes: 'Stance per Martelli pesanti.' },
          { item: 'Hell\'s Chamber', rarity: 'Rare', chance: 5.53, medianPlat: 4, platRange: '3 - 6p', dailyVolume: 'Alta' },
          { item: 'Reliquia Neo attiva', rarity: 'Common', chance: 37.94, medianPlat: 4, platRange: '3 - 5p', dailyVolume: 'Molto Alta' },
        ],
        strategyNote: 'Vault B velocizzato dal teletrasporto Twin Basolk attraverso le fessure temporali.',
      },
      {
        rotation: 'C',
        triggerCondition: 'Completamento Caveau C (Percorso dell\'Organo e laser mobili)',
        keyRewards: [
          { item: 'Rime Rounds', rarity: 'Rare', chance: 7.04, medianPlat: 30, platRange: '26 - 35p', dailyVolume: 'Altissima (>120 trade/giorno)', notes: 'Mod 60/60 Ghiaccio e Status per Fucili primari.' },
          { item: 'Scattering Inferno', rarity: 'Rare', chance: 5.64, medianPlat: 18, platRange: '15 - 22p', dailyVolume: 'Alta (>75 trade/giorno)', notes: 'Mod 60/60 Fuoco Shotgun.' },
          { item: 'Ivara Chassis Blueprint', rarity: 'Rare', chance: 7.52, medianPlat: 15, platRange: '12 - 18p', dailyVolume: 'Alta', notes: 'Componente essenziale per set Ivara.' },
          { item: 'Cleaving Whirlwind', rarity: 'Rare', chance: 5.53, medianPlat: 8, platRange: '6 - 12p', dailyVolume: 'Media' },
        ],
        strategyNote: 'Caveau C lungo: sconsigliato per speedrun pura platini/ora; farlo solo se si cerca espressamente Ivara Chassis o Rime Rounds.',
      },
    ],
  },
  {
    id: 'kuva-pago',
    nodeName: 'Pago',
    planet: 'Kuva Fortress',
    faction: 'Grineer',
    tier: 'Tier 3',
    levelRange: '32 - 37',
    avgClearTimeSec: 135,
    platPerHour: 190,
    bestRotationForProfit: 'C',
    whyThisRotation: 'La Rotazione C di Pago ha il drop esclusivo del Blueprint Neurottiche di Harrow (11.28%, 35 Plat mediano) assieme a Covert Lethality (12.91%, 12 Plat mediano) e Frostbite (7.04%, 20 Plat mediano). Con Titania si bypassano le trappole Kuva e i laser in ~2 minuti totali.',
    rotations: [
      {
        rotation: 'A',
        triggerCondition: '1° Caveau violato con successo',
        keyRewards: [
          { item: 'Reliquia Neo / Meso', rarity: 'Common', chance: 45.0, medianPlat: 4, platRange: '3 - 5p', dailyVolume: 'Alta' },
          { item: 'Endo x100', rarity: 'Common', chance: 30.0, medianPlat: 0, platRange: '0p', dailyVolume: 'N/A' },
        ],
        strategyNote: 'Passaggio rapido per raggiungere la rotazione C finale.',
      },
      {
        rotation: 'B',
        triggerCondition: '2° Caveau violato con successo',
        keyRewards: [
          { item: 'Reliquia Neo attiva', rarity: 'Common', chance: 50.0, medianPlat: 5, platRange: '4 - 6p', dailyVolume: 'Alta' },
          { item: 'Endo x150', rarity: 'Common', chance: 25.0, medianPlat: 0, platRange: '0p', dailyVolume: 'N/A' },
          { item: 'Mod Grineer Non Comuni', rarity: 'Uncommon', chance: 25.0, medianPlat: 3, platRange: '2 - 4p', dailyVolume: 'Bassa' },
        ],
        strategyNote: 'Raddoppia il tasso di relic accumulate.',
      },
      {
        rotation: 'C',
        triggerCondition: 'Tutti e 3 i Caveau violati con successo',
        keyRewards: [
          { item: 'Harrow Neuroptics Blueprint', rarity: 'Uncommon', chance: 11.28, medianPlat: 35, platRange: '30 - 45p', dailyVolume: 'Altissima (>100 trade/giorno)', notes: 'Richiestissimo per maestria ed Helminth (Condemn).' },
          { item: 'Frostbite', rarity: 'Rare', chance: 7.04, medianPlat: 20, platRange: '16 - 25p', dailyVolume: 'Alta (>80 trade/giorno)', notes: 'Mod 60/60 Freddo e Status Pistola.' },
          { item: 'Covert Lethality', rarity: 'Rare', chance: 12.91, medianPlat: 12, platRange: '10 - 15p', dailyVolume: 'Alta', notes: 'Mod Pugnali +16 Danno Iniziale.' },
          { item: 'Reliquia Axi attiva', rarity: 'Uncommon', chance: 22.0, medianPlat: 7, platRange: '5 - 9p', dailyVolume: 'Molto Alta' },
        ],
        strategyNote: 'Obiettivo prioritario della missione Pago: 11.28% Harrow Neuroptics rende ogni run remunerativa.',
      },
    ],
  },
  {
    id: 'sedna-kelpie',
    nodeName: 'Kelpie / Rosalind',
    planet: 'Sedna / Urano',
    faction: 'Grineer',
    tier: 'Tier 3',
    levelRange: '36 - 42',
    avgClearTimeSec: 120,
    platPerHour: 180,
    bestRotationForProfit: 'C',
    whyThisRotation: 'Tutti i 3 caveau sono necessari per la Rotazione C che offre Rime Rounds (7.04%, 30 Plat mediano), Frostbite (7.04%, 20 Plat mediano), Covert Lethality (12.91%) e i pezzi Ivara Systems / Neuroptics (7.52%, 15 Plat cad.). Con Titania si completa l\'intera mappa in 2 minuti.',
    rotations: [
      {
        rotation: 'A',
        triggerCondition: '1° Caveau violato con successo',
        keyRewards: [
          { item: 'Reliquia Neo', rarity: 'Common', chance: 40.0, medianPlat: 4, platRange: '3 - 5p', dailyVolume: 'Alta' },
          { item: 'Endo x100', rarity: 'Common', chance: 35.0, medianPlat: 0, platRange: '0p', dailyVolume: 'N/A' },
        ],
        strategyNote: 'Warmup rapido.',
      },
      {
        rotation: 'B',
        triggerCondition: '2° Caveau violato con successo',
        keyRewards: [
          { item: 'Reliquia Neo / Axi', rarity: 'Common', chance: 45.0, medianPlat: 5, platRange: '4 - 7p', dailyVolume: 'Alta' },
          { item: 'Endo x150', rarity: 'Common', chance: 30.0, medianPlat: 0, platRange: '0p', dailyVolume: 'N/A' },
        ],
        strategyNote: 'Fornisce stabilità di drop relic.',
      },
      {
        rotation: 'C',
        triggerCondition: 'Tutti e 3 i Caveau violati con successo',
        keyRewards: [
          { item: 'Rime Rounds', rarity: 'Rare', chance: 7.04, medianPlat: 30, platRange: '26 - 35p', dailyVolume: 'Altissima', notes: '60/60 Ghiaccio Fucile: top price del mercato.' },
          { item: 'Frostbite', rarity: 'Rare', chance: 7.04, medianPlat: 20, platRange: '16 - 25p', dailyVolume: 'Alta', notes: '60/60 Ghiaccio Secondaria.' },
          { item: 'Covert Lethality', rarity: 'Rare', chance: 12.91, medianPlat: 12, platRange: '10 - 15p', dailyVolume: 'Alta' },
          { item: 'Ivara Systems Blueprint', rarity: 'Rare', chance: 7.52, medianPlat: 15, platRange: '12 - 18p', dailyVolume: 'Alta' },
          { item: 'Ivara Neuroptics Blueprint', rarity: 'Rare', chance: 7.52, medianPlat: 15, platRange: '12 - 18p', dailyVolume: 'Alta' },
        ],
        strategyNote: 'La combinazione di 2 mod 60/60 Ghiaccio e 2 pezzi Ivara rende la Rotazione C una miniera.',
      },
    ],
  },
  {
    id: 'pluto-oceanum',
    nodeName: 'Oceanum',
    planet: 'Pluto',
    faction: 'Corpus',
    tier: 'Tier 3',
    levelRange: '36 - 40',
    avgClearTimeSec: 110,
    platPerHour: 175,
    bestRotationForProfit: 'C',
    whyThisRotation: 'I Caveau Corpus sono i più facili per il MOA Oloro con Security Override: le barriere laser vengono ignorate dal teletrasporto e il MOA hackerizza all\'istante senza allarmi. Drop C: Rime Rounds (7.04%), Frostbite (7.04%), Ivara Parts e Reliquie Axi.',
    rotations: [
      {
        rotation: 'A',
        triggerCondition: '1° Caveau violato con successo',
        keyRewards: [
          { item: 'Reliquia Neo', rarity: 'Common', chance: 42.0, medianPlat: 4, platRange: '3 - 5p', dailyVolume: 'Alta' },
          { item: 'Endo x100', rarity: 'Common', chance: 30.0, medianPlat: 0, platRange: '0p', dailyVolume: 'N/A' },
        ],
        strategyNote: 'Violazione in 20 secondi con Titania.',
      },
      {
        rotation: 'B',
        triggerCondition: '2° Caveau violato con successo',
        keyRewards: [
          { item: 'Reliquia Axi', rarity: 'Uncommon', chance: 38.0, medianPlat: 6, platRange: '5 - 8p', dailyVolume: 'Alta' },
          { item: 'Endo x150', rarity: 'Common', chance: 32.0, medianPlat: 0, platRange: '0p', dailyVolume: 'N/A' },
        ],
        strategyNote: 'Ottimo drop per farm relic Axi.',
      },
      {
        rotation: 'C',
        triggerCondition: 'Tutti e 3 i Caveau violati con successo',
        keyRewards: [
          { item: 'Rime Rounds', rarity: 'Rare', chance: 7.04, medianPlat: 30, platRange: '26 - 35p', dailyVolume: 'Altissima' },
          { item: 'Frostbite', rarity: 'Rare', chance: 7.04, medianPlat: 20, platRange: '16 - 25p', dailyVolume: 'Alta' },
          { item: 'Ivara Systems Blueprint', rarity: 'Rare', chance: 7.52, medianPlat: 15, platRange: '12 - 18p', dailyVolume: 'Alta' },
          { item: 'Ivara Neuroptics Blueprint', rarity: 'Rare', chance: 7.52, medianPlat: 15, platRange: '12 - 18p', dailyVolume: 'Alta' },
        ],
        strategyNote: 'Run veloci da 1 minuto e 50 secondi totali per estrazione completa.',
      },
    ],
  },
  {
    id: 'tier-2-dione',
    nodeName: 'Dione / Amalthea',
    planet: 'Saturno / Giove',
    faction: 'Mista (Grineer / Corpus)',
    tier: 'Tier 2',
    levelRange: '15 - 25',
    avgClearTimeSec: 95,
    platPerHour: 150,
    bestRotationForProfit: 'C',
    whyThisRotation: 'La Rotazione C del Tier 2 contiene i mod 60/60 Fuoco: Thermite Rounds (5.64%, 18 Plat mediano), Scattering Inferno (5.64%, 18 Plat mediano) e Volcanic Edge (5.64%, 15 Plat mediano), insieme a Ivara Chassis (5.64%, 12 Plat). Mod fondamentali per status combinati Gas, Blast e Corrosivo.',
    rotations: [
      {
        rotation: 'A',
        triggerCondition: '1° Caveau violato con successo',
        keyRewards: [
          { item: 'Reliquia Meso', rarity: 'Common', chance: 45.0, medianPlat: 3, platRange: '2 - 4p', dailyVolume: 'Alta' },
          { item: 'Endo x80', rarity: 'Common', chance: 35.0, medianPlat: 0, platRange: '0p', dailyVolume: 'N/A' },
        ],
        strategyNote: 'Primi caveau velocissimi.',
      },
      {
        rotation: 'B',
        triggerCondition: '2° Caveau violato con successo',
        keyRewards: [
          { item: 'Natural Talent', rarity: 'Rare', chance: 7.04, medianPlat: 8, platRange: '6 - 12p', dailyVolume: 'Media', notes: 'Mod velocità di lancio utile per molte build Warframe.' },
          { item: 'Reliquia Meso', rarity: 'Common', chance: 40.0, medianPlat: 3, platRange: '2 - 4p', dailyVolume: 'Alta' },
        ],
        strategyNote: 'Natural Talent costituisce un valore bonus inaspettato al B.',
      },
      {
        rotation: 'C',
        triggerCondition: 'Tutti e 3 i Caveau violati con successo',
        keyRewards: [
          { item: 'Thermite Rounds', rarity: 'Rare', chance: 5.64, medianPlat: 18, platRange: '15 - 22p', dailyVolume: 'Alta', notes: '60/60 Fuoco Fucile Primario.' },
          { item: 'Scattering Inferno', rarity: 'Rare', chance: 5.64, medianPlat: 18, platRange: '15 - 22p', dailyVolume: 'Alta', notes: '60/60 Fuoco Shotgun.' },
          { item: 'Volcanic Edge', rarity: 'Rare', chance: 5.64, medianPlat: 15, platRange: '12 - 18p', dailyVolume: 'Alta', notes: '60/60 Fuoco Mischia.' },
          { item: 'Ivara Chassis Blueprint', rarity: 'Rare', chance: 5.64, medianPlat: 12, platRange: '10 - 15p', dailyVolume: 'Alta' },
        ],
        strategyNote: 'Ideale se il mercato del platino ha scarsità di 60/60 Fuoco.',
      },
    ],
  },
];

// =============================================================
// TWO-LINE CONCEPT SYNTHESIS (RIGOROSAMENTE IN FONDO)
// =============================================================

export interface TechnicalSummaryConcept {
  id: string;
  title: string;
  summaryTwoLines: string;
}

export const TECHNICAL_EXPLANATIONS: TechnicalSummaryConcept[] = [
  {
    id: 'spy-rotation-concept',
    title: '1. Spy Quest e Rotazione Ricompensa',
    summaryTwoLines:
      'Nelle missioni Spionaggio standard ogni caveau decifrato senza purge dati assegna in ordine le Rotazioni A (1°), B (2°) e C (3°);\nnel nodo Lua Pavlov, ogni specifico caveau A, B e C è fisicamente ancorato alla rispettiva rotazione senza dipendere dall\'ordine di violazione.',
  },
  {
    id: 'warframe-mods-concept',
    title: '2. Perché Funziona il Warframe con Quelle Mod',
    summaryTwoLines:
      'Titania unisce l\'estrema velocità di volo miniaturizzato di Razorwing per aggirare i condotti e Preparation in slot Exilus per avere il 100% di energia iniziale allo spawn,\nattivando con Precision Intensify e Razorwing Blitz una velocità di navigazione moltiplicativa senza pari.',
  },
  {
    id: 'melee-heavy-attack-concept',
    title: '3. Perché Funzionano le Armi Fisiche con Attacco Pesante',
    summaryTwoLines:
      'Le Twin Basolk con Rift Strike e il set Amar sfruttano un raycast di aggancio che ignora le superfici trasparenti,\ntraslando istantaneamente il Warframe alle spalle del nemico bersagliato entro 30 metri e oltrepassando vetri e barriere laser.',
  },
  {
    id: 'companion-unlock-concept',
    title: '4. Perché Funziona il Compagno e Come Sbloccarlo e Assemblarlo',
    summaryTwoLines:
      'Il MOA con testa Oloro si assembla da Legs a Fortuna (Venere) e con la mod Security Override hackerizza autonomamente ogni caveau o allarme in 2 secondi al 100%,\neliminando alla radice ogni margine di errore umano o fallimento manuale.',
  },
];
