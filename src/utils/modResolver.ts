import { CDN_BASE, ModItem, ModPolarity, ModRarity } from '../data/warframeData';
import type { AppLang } from '../i18n/langUtils';
import type { BuildSummary } from './buildCatalog';

const WFCD_FALLBACK_IMG = `${CDN_BASE}/AbilityStrengthMod.jpg`;

export type ModCatalogEntry = Omit<ModItem, 'id'> & {
  descriptionEn: string;
};

/**
 * Dizionario centralizzato dei Mod con asset verificati su WFCD CDN,
 * polarità, rarità, drain e descrizioni tecniche bilingue (IT/EN).
 * Qualsiasi nuova build (da catalogo, file dati o importatore AI) attinge
 * automaticamente a questo catalogo per generare card grafiche + PDF Carosello A4.
 */
export const MOD_CATALOG_DB: Record<string, ModCatalogEntry> = {
  // === AURA MODS ===
  'brief respite': {
    name: 'Brief Respite',
    drain: -14,
    polarity: 'zenurik',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/FairyQuestAbilityToShieldsAura.jpg`,
    rank: 5,
    maxRank: 5,
    isAura: true,
    compatibility: 'AURA',
    description: 'Converte il 150% dell’energia spesa per le abilità in Scudi per shield-gating attivo (+14 Capacità).',
    descriptionEn: 'Converts 150% of Energy spent on abilities into Shields for active shield-gating (+14 Capacity).',
  },
  'steel charge': {
    name: 'Steel Charge',
    drain: -18,
    polarity: 'madurai',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/PlayerMeleeBuff.jpg`,
    rank: 5,
    maxRank: 5,
    isAura: true,
    compatibility: 'AURA',
    description: '+60% Danno Mischia per la squadra. Conferisce +18 capacità extra (+4 rispetto alle altre Aura).',
    descriptionEn: '+60% Squad Melee Damage. Grants +18 extra Mod Capacity (+4 over standard Auras).',
  },
  'enemy radar': {
    name: 'Enemy Radar',
    drain: -14,
    polarity: 'naramon',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/PlayerEnemyRadarBuff.jpg`,
    rank: 5,
    maxRank: 5,
    isAura: true,
    compatibility: 'AURA',
    description: '+30m Radar Nemici sulla minimappa per localizzare subito gruppi e target.',
    descriptionEn: '+30m Enemy Radar on minimap to spot packs and priority targets instantly.',
  },
  'corrosive projection': {
    name: 'Corrosive Projection',
    drain: -14,
    polarity: 'naramon',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/EnemyArmorReductionBuff.jpg`,
    rank: 5,
    maxRank: 5,
    isAura: true,
    compatibility: 'AURA',
    description: '-18% Armatura ai nemici attivi sulla mappa, moltiplicando i danni ad area.',
    descriptionEn: '-18% Armor on active enemies across the map, multiplying AoE ability damage.',
  },
  'sprint boost': {
    name: 'Sprint Boost',
    drain: -14,
    polarity: 'naramon',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/PlayerSprintBuff.jpg`,
    rank: 5,
    maxRank: 5,
    isAura: true,
    compatibility: 'AURA',
    description: '+15% Velocità di Scatto per la squadra durante run rapide e Fessure Void.',
    descriptionEn: '+15% Squad Sprint Speed for fast Void Fissure captures and extraction runs.',
  },
  'dead eye': {
    name: 'Dead Eye',
    drain: -14,
    polarity: 'madurai',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/PlayerSniperDamageBuff.jpg`,
    rank: 5,
    maxRank: 5,
    isAura: true,
    compatibility: 'AURA',
    description: '+52.5% Danno Fucile di Precisione per distruggere le sinovie Eidolon.',
    descriptionEn: '+52.5% Sniper Rifle Damage for one-shotting Eidolon synovia limbs.',
  },
  'pistol amp': {
    name: 'Pistol Amp',
    drain: -14,
    polarity: 'madurai',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/PlayerPistolDamageBuff.jpg`,
    rank: 5,
    maxRank: 5,
    isAura: true,
    compatibility: 'AURA',
    description: '+27% Danno Pistola per la squadra. Potenzia Regulators e Dex Pixia.',
    descriptionEn: '+27% Squad Pistol Damage. Scales Exalted Regulators and Dex Pixia output.',
  },
  'aerodynamic': {
    name: 'Aerodynamic',
    drain: -14,
    polarity: 'vazarin',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/WarframeAuraVerticalityMod.jpg`,
    rank: 5,
    maxRank: 5,
    isAura: true,
    compatibility: 'AURA',
    description: '+24% Riduzione Danni in Aria e +6s Durata Planata Mirata.',
    descriptionEn: '+24% Airborne Damage Reduction and +6s Aim Glide/Wall Latch Duration.',
  },
  'growing power': {
    name: 'Growing Power',
    drain: -14,
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/FairyQuestCritToAbilityAura.jpg`,
    rank: 5,
    maxRank: 5,
    isAura: true,
    compatibility: 'AURA',
    description: '+25% Potenza Abilità per 6s applicando effetti di stato con le armi.',
    descriptionEn: '+25% Ability Strength for 6s whenever Weapon Status Effects are applied.',
  },

  // === EXILUS & UTILITY ===
  'preparation': {
    name: 'Preparation',
    drain: 10,
    polarity: 'zenurik',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/AvatarSpawnEnergyMod.jpg`,
    rank: 8,
    maxRank: 8,
    isExilus: true,
    compatibility: 'WARFRAME',
    description: '+100% Energia Massima riempita istantaneamente allo spawn della missione.',
    descriptionEn: '+100% Maximum Energy filled immediately on mission spawn.',
  },
  'cunning drift': {
    name: 'Cunning Drift',
    drain: 9,
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/OrokinChallengeModCunning.jpg`,
    rank: 5,
    maxRank: 5,
    isExilus: true,
    compatibility: 'WARFRAME',
    description: '+15% Portata Abilità, +12% Scivolata, -30% Attrito.',
    descriptionEn: '+15% Ability Range, +12% Slide, -30% Friction.',
  },
  'power drift': {
    name: 'Power Drift',
    drain: 9,
    polarity: 'zenurik',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/OrokinChallengeModPower.jpg`,
    rank: 5,
    maxRank: 5,
    isExilus: true,
    compatibility: 'WARFRAME',
    description: '+15% Potenza Abilità, +30% Resistenza all’Atterramento.',
    descriptionEn: '+15% Ability Strength, +30% Chance to Resist Knockdown.',
  },
  'speed drift': {
    name: 'Speed Drift',
    drain: 9,
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/OrokinChallengeModSpeed.jpg`,
    rank: 5,
    maxRank: 5,
    isExilus: true,
    compatibility: 'WARFRAME',
    description: '+12% Velocità di Scatto e +15% Velocità di Lancio Abilità.',
    descriptionEn: '+12% Sprint Speed and +15% Casting Speed.',
  },
  'rush': {
    name: 'Rush',
    drain: 11,
    polarity: 'naramon',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/SprintSpeedMod.jpg`,
    rank: 5,
    maxRank: 5,
    isExilus: true,
    compatibility: 'WARFRAME',
    description: '+30% Velocità di Scatto per accelerare spostamenti e estrazione.',
    descriptionEn: '+30% Sprint Speed to accelerate traversal and extraction sprints.',
  },
  "mesa's waltz": {
    name: "Mesa's Waltz",
    drain: 9,
    polarity: 'zenurik',
    rarity: 'rare',
    isAugment: true,
    isExilus: true,
    imageUrl: `${CDN_BASE}/MesaPeacemakerAugment.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: 'Augment Exilus: permette di camminare e schivare al 50% velocità durante Peacemaker.',
    descriptionEn: 'Exilus Augment: walk and roll at 50% speed while channeling Peacemaker.',
  },
  'handspring': {
    name: 'Handspring',
    drain: 9,
    polarity: 'naramon',
    rarity: 'rare',
    isExilus: true,
    imageUrl: `${CDN_BASE}/NinjaRecoveryMod.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: '+160% Velocità di Recupero dopo atterramento.',
    descriptionEn: '+160% Faster Knockdown Recovery speed.',
  },
  "amar's anguish": {
    name: "Amar's Anguish",
    drain: 9,
    polarity: 'vazarin',
    rarity: 'common',
    isExilus: true,
    imageUrl: `${CDN_BASE}/AmarExilusMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    description: '+15% Velocità Parkour e Sprint. Sinergia Set Amar (+teletrasporto Attacco Pesante).',
    descriptionEn: '+15% Parkour Velocity & Sprint Speed. Amar Set Synergy (extends Heavy Attack teleport).',
  },

  // === CORE / AUGMENT / CORRUPTED / PRIMED MODS ===
  'pilfering strangledome': {
    name: 'Pilfering Strangledome',
    drain: 9,
    polarity: 'zenurik',
    rarity: 'rare',
    isAugment: true,
    imageUrl: `${CDN_BASE}/KhoraStrangledomeAugment.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: 'Augment Khora: i nemici catturati dalla cupola hanno +65% probabilità di drop extra.',
    descriptionEn: 'Khora Augment: enemies held in Strangledome have a +65% chance to drop additional loot.',
  },
  'accumulating whipclaw': {
    name: 'Accumulating Whipclaw',
    drain: 9,
    polarity: 'zenurik',
    rarity: 'rare',
    isAugment: true,
    imageUrl: `${CDN_BASE}/KhoraWhipclawAugment.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: 'Augment Whipclaw: colpire 3 nemici aumenta il danno di +35% cumulabile fino al +350%.',
    descriptionEn: 'Whipclaw Augment: hitting 3 enemies grants +35% stacking Damage Bonus up to +350%.',
  },
  'overextended': {
    name: 'Overextended',
    drain: 11,
    polarity: 'vazarin',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/CorruptedRangeForPowerMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    description: '+90% Portata Abilità, -60% Potenza Abilità. Estende al massimo coperture ad area.',
    descriptionEn: '+90% Ability Range, -60% Ability Strength. Maximizes AoE coverage across entire rooms.',
  },
  'streamline': {
    name: 'Streamline',
    drain: 9,
    polarity: 'naramon',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/AbilityEfficiencyMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    description: '+30% Efficienza Abilità per ridurre drasticamente il consumo di energia.',
    descriptionEn: '+30% Ability Efficiency to drastically lower energy casting and drain costs.',
  },
  'stretch': {
    name: 'Stretch',
    drain: 9,
    polarity: 'naramon',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/AbilityRangeMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    description: '+45% Portata Abilità per ampliare aure, spore o cupole.',
    descriptionEn: '+45% Ability Range to expand domes, spores, and area-of-effect abilities.',
  },
  'primed continuity': {
    name: 'Primed Continuity',
    drain: 14,
    polarity: 'madurai',
    rarity: 'primed',
    imageUrl: `${CDN_BASE}/AbilityDurationMod.jpg`,
    rank: 10,
    maxRank: 10,
    compatibility: 'WARFRAME',
    description: '+55% Durata Abilità. Estende buff e abilità canalizzate bilanciando Fleeting.',
    descriptionEn: '+55% Ability Duration. Extends buffs and channeled abilities while balancing Fleeting Expertise.',
  },
  'continuity': {
    name: 'Continuity',
    drain: 9,
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/AbilityDurationMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    description: '+30% Durata Abilità senza costi elevati in Crediti o Capacità.',
    descriptionEn: '+30% Ability Duration with low Endo, Credit, and Mod Capacity investment.',
  },
  'equilibrium': {
    name: 'Equilibrium',
    drain: 14,
    polarity: 'naramon',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/AvatarPickupBonusMod.jpg`,
    rank: 10,
    maxRank: 10,
    compatibility: 'WARFRAME',
    description: 'Le sfere Salute danno +110% Energia e viceversa. Motore di sustain infinito.',
    descriptionEn: 'Health Orbs convert to +110% Energy and vice versa. Infinite ability energy engine.',
  },
  'venom dose': {
    name: 'Venom Dose',
    drain: 9,
    polarity: 'zenurik',
    rarity: 'rare',
    isAugment: true,
    imageUrl: `${CDN_BASE}/SarynVenomAugment2.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: 'Augment Spore: tenendo premuto 1 aggiunge +100% Danno Corrosivo (scala con Potenza).',
    descriptionEn: 'Spores Augment: holding [1] grants allies +100% Corrosive Weapon Damage (scales with Strength).',
  },
  'revealing spores': {
    name: 'Revealing Spores',
    drain: 9,
    polarity: 'zenurik',
    rarity: 'rare',
    isAugment: true,
    imageUrl: `${CDN_BASE}/SarynSporeAugment.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: 'Augment Spore: mostra sulla minimappa tutti i nemici infetti entro 40m per mantenere la catena.',
    descriptionEn: 'Spores Augment: reveals all spore-infected enemies within 40m on the minimap.',
  },
  'regenerative molt': {
    name: 'Regenerative Molt',
    drain: 9,
    polarity: 'zenurik',
    rarity: 'rare',
    isAugment: true,
    imageUrl: `${CDN_BASE}/SarynMoultAugment.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: 'Augment Molt: rigenera 50 Salute/sec per 10s all’attivazione di Muta e rimuove status.',
    descriptionEn: 'Molt Augment: regenerates 50 Health/sec for 10s on cast while cleansing status effects.',
  },
  'augur reach': {
    name: 'Augur Reach',
    drain: 7,
    polarity: 'naramon',
    rarity: 'uncommon',
    imageUrl: `${CDN_BASE}/AugurReach.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    description: '+30% Portata Abilità. Converte il 40% dell’energia spesa in Scudi (Set Augur).',
    descriptionEn: '+30% Ability Range. Converts 40% of Energy spent on abilities into Shields (Augur Set).',
  },
  'augur message': {
    name: 'Augur Message',
    drain: 7,
    polarity: 'naramon',
    rarity: 'common',
    imageUrl: `${CDN_BASE}/AugurMessage.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    description: '+24% Durata Abilità e conversione energia in Sovrasscudi (Set Augur).',
    descriptionEn: '+24% Ability Duration and Energy-to-Shield conversion (Augur Set).',
  },
  'adaptation': {
    name: 'Adaptation',
    drain: 12,
    polarity: 'vazarin',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/AvatarResistanceOnDamageMod.jpg`,
    rank: 10,
    maxRank: 10,
    compatibility: 'WARFRAME',
    description: 'Conferisce fino al 90% di Resistenza progressiva al tipo di danno subito per 20s.',
    descriptionEn: 'Builds up to 90% Damage Resistance to the incoming damage type for 20s.',
  },
  'primal rage': {
    name: 'Primal Rage',
    drain: 9,
    polarity: 'zenurik',
    rarity: 'rare',
    isAugment: true,
    imageUrl: `${CDN_BASE}/MonkeyStaffAugment.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: 'Augment Primal Fury: ogni uccisione aumenta +15% Probabilità Critica fino a +150%.',
    descriptionEn: 'Primal Fury Augment: kills grant +15% Critical Chance stacking up to +150%.',
  },
  'narrow minded': {
    name: 'Narrow Minded',
    drain: 16,
    polarity: 'vazarin',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/CorruptedEfficiencyForDurationMod.jpg`,
    rank: 10,
    maxRank: 10,
    compatibility: 'WARFRAME',
    description: '+99% Durata Abilità, -66% Portata Abilità. Ideale per Cloud Walker, Razorwing o Peacemaker.',
    descriptionEn: '+99% Ability Duration, -66% Ability Range. Ideal for Cloud Walker, Razorwing, or Peacemaker.',
  },
  'constitution': {
    name: 'Constitution',
    drain: 13,
    polarity: 'naramon',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/WarframeConstitutionMod.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: '+28% Durata Abilità e +40% Recupero Atterramento.',
    descriptionEn: '+28% Ability Duration and +40% Knockdown Recovery.',
  },
  'flow': {
    name: 'Flow',
    drain: 9,
    polarity: 'naramon',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/PowerMaxMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    description: '+100% Energia Massima per sostenere sequenze di lancio ravvicinate.',
    descriptionEn: '+100% Maximum Energy to sustain rapid ability rotations.',
  },
  'primed flow': {
    name: 'Primed Flow',
    drain: 14,
    polarity: 'naramon',
    rarity: 'primed',
    imageUrl: `${CDN_BASE}/PowerMaxMod.jpg`,
    rank: 10,
    maxRank: 10,
    compatibility: 'WARFRAME',
    description: '+185% Energia Massima. Massimizza la riserva energetica disponibile.',
    descriptionEn: '+185% Maximum Energy. Maximizes your total energy pool.',
  },
  'shock trooper': {
    name: 'Shock Trooper',
    drain: 9,
    polarity: 'zenurik',
    rarity: 'rare',
    isAugment: true,
    imageUrl: `${CDN_BASE}/VoltShockAugment3.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: 'Augment Shock: tenendo premuto 1 conferisce +100% Danno Elettrico alle armi (scala con Forza).',
    descriptionEn: 'Shock Augment: holding [1] adds +100% Electricity Damage to weapons (scales with Strength).',
  },
  'capacitance': {
    name: 'Capacitance',
    drain: 9,
    polarity: 'zenurik',
    rarity: 'rare',
    isAugment: true,
    imageUrl: `${CDN_BASE}/VoltOverloadAugment.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: 'Augment Discharge: converte il 3% del danno inflitto da Scarica in Sovrasscudi per la squadra.',
    descriptionEn: 'Discharge Augment: converts 3% of Discharge damage dealt into Overshields for allies.',
  },
  'transient fortitude': {
    name: 'Transient Fortitude',
    drain: 16,
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/CorruptedPowerStrengthPowerDurationWarframeMod.jpg`,
    rank: 10,
    maxRank: 10,
    compatibility: 'WARFRAME',
    description: '+55% Potenza Abilità, -27.5% Durata Abilità. Spinge al massimo i moltiplicatori Eidolon.',
    descriptionEn: '+55% Ability Strength, -27.5% Ability Duration. Pushes Eidolon damage multipliers to cap.',
  },
  'blind rage': {
    name: 'Blind Rage',
    drain: 16,
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/CorruptedPowerForEfficiencyMod.jpg`,
    rank: 10,
    maxRank: 10,
    compatibility: 'WARFRAME',
    description: '+99% Potenza Abilità, -55% Efficienza Abilità. Massimizza buff abilità e danno puro.',
    descriptionEn: '+99% Ability Strength, -55% Ability Efficiency. Maximizes weapon buffs and raw ability damage.',
  },
  'fleeting expertise': {
    name: 'Fleeting Expertise',
    drain: 11,
    polarity: 'naramon',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/CorruptedDurationForRangeMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    description: '+60% Efficienza Abilità, -60% Durata Abilità. Raggiunge il cap di consumo minimo.',
    descriptionEn: '+60% Ability Efficiency, -60% Ability Duration. Reaches minimum channeled drain cap.',
  },
  'precision intensify': {
    name: 'Precision Intensify',
    drain: 11,
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/AvatarAbilityFourStrengthMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    description: '+90% Potenza Abilità applicata alla 4ª Abilità (Peacemaker / Razorwing).',
    descriptionEn: '+90% Ability Strength exclusively for your 4th Ability (Peacemaker / Razorwing).',
  },
  'intensify': {
    name: 'Intensify',
    drain: 11,
    polarity: 'madurai',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/AbilityStrengthMod.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    description: '+30% Potenza Abilità.',
    descriptionEn: '+30% Ability Strength.',
  },
  'razorwing blitz': {
    name: 'Razorwing Blitz',
    drain: 9,
    polarity: 'zenurik',
    rarity: 'rare',
    isAugment: true,
    imageUrl: `${CDN_BASE}/TitaniaFlightAugment.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: 'Augment Titania: ogni abilità usata in volo dona +25% Velocità di Volo e Cadenza (x4 stack).',
    descriptionEn: 'Titania Augment: abilities cast in flight grant +25% Flight Speed and Fire Rate (stacks 4x).',
  },
  'natural talent': {
    name: 'Natural Talent',
    drain: 9,
    polarity: 'naramon',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/AvatarCastSpeedMod.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: '+50% Velocità di Lancio Abilità.',
    descriptionEn: '+50% Casting Speed.',
  },
  'staggering shield': {
    name: 'Staggering Shield',
    drain: 9,
    polarity: 'zenurik',
    rarity: 'rare',
    isAugment: true,
    imageUrl: `${CDN_BASE}/MesaRicochetArmourAugment.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: 'Augment Shatter Shield: i proiettili deflessi hanno il 50% di probabilità di barcollare i nemici.',
    descriptionEn: 'Shatter Shield Augment: reflected bullets have a 50% chance to stagger attackers.',
  },
  'shatter shield': {
    name: 'Staggering Shield',
    drain: 9,
    polarity: 'zenurik',
    rarity: 'rare',
    isAugment: true,
    imageUrl: `${CDN_BASE}/MesaRicochetArmourAugment.jpg`,
    rank: 3,
    maxRank: 3,
    compatibility: 'WARFRAME',
    description: 'Potenziamento Shatter Shield (95% riduzione danni proiettili + riflessione barcollante).',
    descriptionEn: 'Shatter Shield Augment (95% projectile damage reduction + staggering bullet reflection).',
  },
  'vitality': {
    name: 'Vitality',
    drain: 12,
    polarity: 'vazarin',
    rarity: 'common',
    imageUrl: `${CDN_BASE}/HealthMaxMod.jpg`,
    rank: 10,
    maxRank: 10,
    compatibility: 'WARFRAME',
    description: '+100% Salute Massima.',
    descriptionEn: '+100% Maximum Health.',
  },
  'armored agility': {
    name: 'Armored Agility',
    drain: 11,
    polarity: 'vazarin',
    rarity: 'rare',
    imageUrl: `${CDN_BASE}/ArmoredAgility.jpg`,
    rank: 5,
    maxRank: 5,
    compatibility: 'WARFRAME',
    description: '+15% Velocità di Scatto e +45% Armatura.',
    descriptionEn: '+15% Sprint Speed and +45% Armor.',
  },
};

/**
 * Estrae il nome pulito della mod rimuovendo suffissi descrittivi
 * tra parentesi o separatori alternativa (es. "Preparation (Max)" -> "preparation").
 */
export function normalizeModLookupKey(rawName: string): string {
  const beforeSlash = rawName.split('/')[0].trim();
  const withoutParens = beforeSlash.replace(/\([^)]*\)/g, '').trim();
  return withoutParens.toLowerCase();
}

/**
 * Risolve il nome di una mod (anche testuale dal catalogo o dall'AI)
 * in un oggetto ModItem completo pronto per PrintModCard e WarframeModCard.
 */
export function resolveModItem(
  rawName: string,
  options?: { isAura?: boolean; isExilus?: boolean; slotIndex?: number; lang?: AppLang }
): ModItem {
  const key = normalizeModLookupKey(rawName);
  const found = MOD_CATALOG_DB[key];
  const suffix = options?.slotIndex !== undefined ? `-${options.slotIndex}` : '';
  const lang: AppLang = options?.lang ?? 'it';

  if (found) {
    const { descriptionEn, ...rest } = found;
    const isAura = options?.isExilus ? false : options?.isAura ?? Boolean(found.isAura);
    const isExilus = options?.isAura ? false : options?.isExilus ?? Boolean(found.isExilus);
    const drain = isAura
      ? found.drain > 0
        ? -14
        : found.drain
      : found.drain < 0
      ? 9
      : found.drain;

    return {
      ...rest,
      id: `resolved-${key.replace(/[^a-z0-9]+/g, '-')}${suffix}`,
      isAura,
      isExilus,
      drain,
      compatibility: isAura ? 'AURA' : 'WARFRAME',
      description: lang === 'en' ? descriptionEn : found.description,
    };
  }

  // Fallback pulito e resiliente per mod future non ancora mappate nel dizionario
  const isAura = Boolean(options?.isAura) && !options?.isExilus;
  const isExilus = Boolean(options?.isExilus) && !options?.isAura;
  const fallbackPolarity: ModPolarity = isAura
    ? 'madurai'
    : isExilus
    ? 'zenurik'
    : 'naramon';
  const fallbackRarity: ModRarity = isAura ? 'uncommon' : 'rare';

  return {
    id: `fallback-${key.replace(/[^a-z0-9]+/g, '-')}${suffix}`,
    name: rawName.replace(/\([^)]*\)/g, '').trim() || rawName,
    drain: isAura ? -14 : 9,
    polarity: fallbackPolarity,
    rarity: fallbackRarity,
    imageUrl: WFCD_FALLBACK_IMG,
    rank: 5,
    maxRank: 5,
    isAura,
    isExilus,
    compatibility: isAura ? 'AURA' : 'WARFRAME',
    description:
      lang === 'en'
        ? `Mod equipped in Arsenal configuration (${rawName}).`
        : `Mod equipaggiata nella configurazione Arsenal (${rawName}).`,
  };
}

export interface ResolvedBuildPrintData {
  build: BuildSummary;
  auraMod: ModItem;
  exilusMod: ModItem;
  mainMods: ModItem[];
}

/**
 * Trasforma qualsiasi BuildSummary (presente o futura in ARCHIVE_BUILDS / Importer)
 * nei dati completi pronti per il Carosello PDF A4 a 2 pagine.
 */
export function buildSummaryToPrintData(
  build: BuildSummary,
  lang: AppLang = 'it'
): ResolvedBuildPrintData {
  const auraMod = resolveModItem(build.auraMod, { isAura: true, slotIndex: 0, lang });
  const exilusMod = resolveModItem(build.exilusMod, { isExilus: true, slotIndex: 1, lang });
  const mainMods = build.keyMods
    .slice(0, 8)
    .map((name, idx) => resolveModItem(name, { slotIndex: idx + 2, lang }));

  return {
    build,
    auraMod,
    exilusMod,
    mainMods,
  };
}
