import { CDN_BASE, ModItem, ModPolarity, ModRarity } from '../data/warframeData';
import type { BuildSummary } from './buildCatalog';

const WFCD_FALLBACK_IMG = `${CDN_BASE}/AbilityStrengthMod.jpg`;

/**
 * Dizionario centralizzato dei Mod con asset verificati su WFCD CDN,
 * polarità, rarità, drain e descrizioni tecniche concise in italiano.
 * Qualsiasi nuova build (da catalogo, file dati o importatore AI) attinge
 * automaticamente a questo catalogo per generare card grafiche + PDF Carosello A4.
 */
export const MOD_CATALOG_DB: Record<string, Omit<ModItem, 'id'>> = {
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
    description: '-18% Armatura ai nemici nemici attivi sulla mappa, moltiplicando i danni ad area.',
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
  options?: { isAura?: boolean; isExilus?: boolean; slotIndex?: number }
): ModItem {
  const key = normalizeModLookupKey(rawName);
  const found = MOD_CATALOG_DB[key];
  const suffix = options?.slotIndex !== undefined ? `-${options.slotIndex}` : '';

  if (found) {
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
      ...found,
      id: `resolved-${key.replace(/[^a-z0-9]+/g, '-')}${suffix}`,
      isAura,
      isExilus,
      drain,
      compatibility: isAura ? 'AURA' : 'WARFRAME',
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
    description: `Mod equipaggiata nella configurazione Arsenal (${rawName}).`,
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
export function buildSummaryToPrintData(build: BuildSummary): ResolvedBuildPrintData {
  const auraMod = resolveModItem(build.auraMod, { isAura: true, slotIndex: 0 });
  const exilusMod = resolveModItem(build.exilusMod, { isExilus: true, slotIndex: 1 });
  const mainMods = build.keyMods
    .slice(0, 8)
    .map((name, idx) => resolveModItem(name, { slotIndex: idx + 2 }));

  return {
    build,
    auraMod,
    exilusMod,
    mainMods,
  };
}
