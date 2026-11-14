import {
  ArcaneItem,
  GearTool,
  GlassMechanicRule,
  GLASS_MECHANICS,
  MOA_BUILD_PARTS,
  MOA_OPTIONAL_UPGRADES,
  MOA_VIDEO_MODS,
  ModItem,
  PARAZON_OPTIONAL_UPGRADES,
  PARAZON_VIDEO_MODS,
  SPY_NODES_DATA,
  SpyNodeData,
  TECHNICAL_EXPLANATIONS,
  TechnicalSummaryConcept,
  TITANIA_BUDGET_ALTERNATIVES,
  TITANIA_CONFIGS,
  TWIN_BASOLK_OPTIONAL_UPGRADES,
  TWIN_BASOLK_STANCE,
  TWIN_BASOLK_VIDEO_MODS,
  USEFUL_GEAR,
  WarframeBuildConfig,
} from '../data/warframeData';
import type { AppLang } from './langUtils';

export const MOD_EN_TEXT: Record<
  string,
  { name?: string; description: string; priceEstimate?: string; compatibility?: string }
> = {
  'pistol-amp': {
    description: '+27% Squad Pistol Damage. Boosts Dex Pixia damage while in Razorwing form.',
  },
  preparation: {
    description:
      'WARFRAME EXILUS MOD: +100% Maximum Energy filled on spawn (starts every mission with full 755 Energy).',
  },
  'natural-talent': {
    description:
      "+50% Casting Speed. Drastically speeds up Razorwing and Master's Summons cast animations.",
  },
  'fleeting-expertise': {
    description:
      '+60% Ability Efficiency, -60% Ability Duration. Balances with Narrow Minded & Primed Continuity for minimal Razorwing drain.',
  },
  'primed-flow': {
    description:
      '+185% Maximum Energy (755 total pool). Guarantees uninterrupted flight endurance for the whole mission.',
  },
  'primed-continuity': {
    description:
      '+55% Ability Duration. Offsets Fleeting Expertise penalty and extends Razorwing Blitz duration past 20s.',
  },
  'razorwing-blitz': {
    description:
      'Titania Augment: Casting abilities in Razorwing grants +25% Flight Speed and Fire Rate for 8s (stacks up to 4x for +100% speed).',
  },
  'narrow-minded': {
    description:
      '+81% Ability Duration, -54% Ability Range. Negative range does not affect Titania since this setup relies purely on flight speed.',
  },
  'precision-intensify': {
    description:
      '+90% Ability Strength for your 4th Ability (Razorwing). Pushes Razorwing Strength to 220%, scaling Razorwing Blitz flight speed.',
  },
  'speed-drift': {
    description:
      '+12% Sprint Speed, +15% Casting Speed. Stacks with Natural Talent for >65% combined cast speed.',
  },
  'sprint-boost': {
    description: '+15% Sprint Speed for the entire squad.',
  },
  'preparation-exilus': {
    description: 'EXILUS MOD: +100% Maximum Energy filled on spawn (full 755 Energy pool).',
  },
  'amars-hatred': {
    description:
      '+30% Armor, +15% Ability Strength. AMAR SET: Heavy Attacks teleport up to 20m onto an enemy through glass.',
  },
  'fleeting-expertise-hybrid': {
    description: '+60% Ability Efficiency, -60% Ability Duration.',
  },
  'primed-flow-hybrid': {
    description: '+185% Maximum Energy (755 total energy).',
  },
  'primed-continuity-hybrid': {
    description: '+55% Ability Duration.',
  },
  'razorwing-blitz-hybrid': {
    description: 'Razorwing Augment: up to +100% stackable Flight Speed.',
  },
  'streamline-hybrid': {
    description: '+30% Ability Efficiency (reaches 175% cap with 6.25 cast cost for Razorwing).',
  },
  'speed-drift-hybrid': {
    description: '+12% Sprint Speed, +15% Casting Speed.',
  },
  'natural-talent-hybrid': {
    description: '+50% Casting Speed.',
  },
  'archon-flow': {
    priceEstimate: '~25-30 Platinum (Pre-R10 from Kahl)',
    description:
      '+185% Max Energy (identical capacity to Primed Flow, at a fifth of the market price or bought with Stock from Chipper).',
  },
  'archon-continuity': {
    priceEstimate: '~20-25 Platinum (Pre-R10 from Kahl)',
    description:
      '+55% Ability Duration (identical to Primed Continuity, dramatically cheaper in Platinum and Credits).',
  },
  'flow-base': {
    priceEstimate: '0 Platinum (Common Drop / Free)',
    description:
      '+100% Max Energy. Zero-Platinum starter alternative: gives ~525 Energy, plenty for Vault A speedruns.',
  },
  'continuity-base': {
    priceEstimate: '0 Platinum (Common Drop / Free)',
    description:
      '+30% Ability Duration. Zero-cost baseline option balancing Fleeting Expertise without Primed or Archon mods.',
  },
  'amars-hatred-alt': {
    priceEstimate: 'Narmer Bounties (Earth / Vallis)',
    description:
      '+30% Armor, +15% Ability Strength. Amar Set Synergy (1/3): extends Heavy Attack teleport range.',
  },
  'swirling-tiger': {
    description:
      'Dual Swords Stance. Grants fluid combos and +10 Mod Capacity (40 total capacity with zero Orokin Catalyst needed!).',
  },
  'amalgam-organ-shatter': {
    description:
      '+85% Critical Damage, +60% Heavy Attack Wind Up Speed. Instantly snaps teleport wind-up.',
  },
  'rift-strike': {
    description:
      'TWIN BASOLK AUGMENT: Heavy Attacks instantly teleport the Warframe to a targeted enemy up to 25m away, passing straight through glass and laser barriers.',
  },
  'melee-elementalist': {
    description:
      '+60% Heavy Attack Wind Up Speed, +90% Status Damage. Combines with Amalgam and Killing Blow to cut charge time to 0.25s.',
  },
  'killing-blow': {
    description:
      '+120% Heavy Attack Damage, +60% Heavy Attack Wind Up Speed. One-shots patrol guards silently.',
  },
  'amars-contempt': {
    priceEstimate: 'Narmer Bounties',
    description: '+90% Slash Damage. Amar Set Synergy: extends Heavy Attack teleport up to 30 meters.',
  },
  'corrupt-charge': {
    priceEstimate: '~10-15 Platinum',
    description: '+30 Initial Combo. Maintains permanent 2x multiplier for instant Heavy Attacks.',
  },
  'gladiator-might': {
    priceEstimate: 'Cetus Bounties',
    description: '+60% Melee Critical Damage.',
  },
  'volcanic-edge': {
    priceEstimate: 'Tier 2/3 Spy Drop',
    description: '+60% Heat Damage, +60% Status Chance.',
  },
  'focus-energy': {
    priceEstimate: 'Nightwave / Alerts',
    description: '+60% Electricity Damage, +40% Heavy Attack Efficiency.',
  },
  'security-override': {
    description:
      'OLORO EXCLUSIVE PRECEPT: Auto-hacks consoles in 2s with 100% success; 30% chance to mind-control robotics and turrets within 30m for 14s.',
  },
  'calculated-redirection': {
    description: '+275% Shield Capacity for the MOA so it survives stray enemy fire.',
  },
  vacuum: {
    description: 'Automatically collects Energy Orbs, ammo, and credits within an 11.5m radius.',
  },
  'enhanced-vitality': {
    description: '+220% Maximum Health for your robotic companion.',
  },
  'primed-animal-instinct': {
    priceEstimate: '~50-70 Platinum',
    description:
      '+55m Enemy Radar, +42m Loot Radar on minimap. Instantly reveals enemies behind vault glass.',
  },
  fetch: {
    priceEstimate: 'Common Drop',
    description: 'Universal Beast resource pickup alternative.',
  },
  'tractor-beam': {
    priceEstimate: 'Included with Oloro Head',
    description: '-50% Gravity while Aim Gliding and +100% Aim Glide Duration.',
  },
  'medi-ray': {
    priceEstimate: 'Kela De Thaym Drop',
    description: 'Restores 12% of your Warframe Max Health over 4s.',
  },
  'repair-kit': {
    priceEstimate: 'Common Drop',
    description: '+6 Health Regeneration/sec for your companion.',
  },
  'synth-fiber': {
    priceEstimate: 'Fortuna Bounties',
    description: '+100% Companion Armor on Health Orb pickup.',
  },
  'auto-breach': {
    description: '+30% chance to auto-complete hacking instantly upon console interaction.',
  },
  untraceable: {
    description: 'Grants 15 seconds of full invisibility right after completing a hack.',
  },
  intruder: {
    description: '+8 Seconds added to manual hacking timer as a safety buffer during alarms.',
  },
  runtime: {
    priceEstimate: 'Spy Mission Reward',
    description: '+75% Sprint Speed for 15s after hacking. Great for dashing toward the next vault.',
  },
};

const ARCANE_EN: Record<string, { triggerCondition: string; description: string }> = {
  'arcane-energize': {
    triggerCondition: 'On Energy Orb Pickup',
    description:
      '60% chance to restore 150 Energy to you and allies within 15m (15s cooldown). Prevents energy starvation.',
  },
  'arcane-pistoleer': {
    triggerCondition: 'On Pistol / Dex Pixia Headshot Kill',
    description:
      '60% chance to grant +100% Ammo Efficiency (infinite ammo without reloading) for 12s on Dex Pixia.',
  },
  'arcane-energize-h': {
    triggerCondition: 'Energy Orb Pickup',
    description: '+150 Instant Energy to you and nearby allies.',
  },
  'arcane-pistoleer-h': {
    triggerCondition: 'Dex Pixia Headshot',
    description: '+100% Ammo Efficiency for 12 seconds.',
  },
};

const CONFIG_EN: Record<string, { subtitle: string; notes: string }> = {
  'meet-the-spy': {
    subtitle: 'Official IllusionBoi Video Build (Pavlov Speedrun & Spy Master)',
    notes:
      'Exact setup shown by IllusionBoi (UPGRADES/TITANIA PRIME [30] "Meet The SPY"). 1.25 energy/sec Razorwing drain, Preparation in Exilus for instant 755 spawn Energy, and Precision Intensify scaling Razorwing Blitz to +100% multiplicative flight speed. Requires ONLY 1 FORMA!',
  },
  'amar-teleport-hybrid': {
    subtitle: 'Amar Set Variant (Extends Heavy Teleport up to 30m)',
    notes:
      "Variant with Amar's Hatred for players who want to combine Amar Set teleport (20m-30m) directly with Twin Basolk / Rift Strike to cross vault glass and laser barriers.",
  },
};

export const MOA_BUILD_PARTS_EN = {
  modelHead: 'Oloro Head',
  modelRole: 'Grants Security Override Precept (100% Auto-Hacking in 2s) and Tractor Beam',
  core: 'Drex Core (or Aegisron for max shields)',
  gyro: 'Athelar Gyro (or Halsen)',
  bracket: 'Tian Brackets (Polarity: Vazarin / Madurai)',
  vendor: 'Legs in Fortuna (Venus) - Solaris United Standing',
};

const GEAR_EN: Record<string, { name: string; type: string; howToGet: string; utilityEffect: string }> = {
  'cipher-x100': {
    name: 'Cipher x100 (Quick Hack)',
    type: 'Instant Consumable',
    howToGet: 'Reusable x100 Blueprint in the Orbiter Market for 250,000 Credits. Fast Foundry craft.',
    utilityEffect:
      'Instantly solves Corpus or Grineer hacking puzzles when pressing [Y] or Space (<0.05s). (Disabled in Sorties/Archon Hunts).',
  },
  'liset-air-support': {
    name: 'Liset Air Support (Override)',
    type: 'Landing Craft Support',
    howToGet: 'Craft Air Support Charges in Foundry with the default Liset Landing Craft equipped.',
    utilityEffect:
      'Triggers Ordis Override: PAUSES and FREEZES the vault data purge countdown if an alarm triggers, disabling cameras and turrets for the duration!',
  },
  'energy-restore-pad': {
    name: 'Squad Energy Restore (Energy Pad)',
    type: 'Squad Consumable',
    howToGet: 'Large x100 Blueprint from the Clan Dojo Energy Lab (or Syndicates).',
    utilityEffect:
      'Deploys a pulse restoring 100 Energy every 3s. Extra safety net against unexpected Nullifier bubbles.',
  },
  'masters-summons': {
    name: "Master's Summons (Helminth)",
    type: 'Helminth Subsumed Ability',
    howToGet: 'Unlocked at Helminth Rank 3 in the Necralisk (Deimos - Son). Replaces Titania Ability 2 (Tribute).',
    utilityEffect:
      'Instantly teleports your MOA companion behind Titania directly onto the vault console and heals it to 100%, forcing immediate Security Override hacking.',
  },
};

const GLASS_EN: Record<
  string,
  { title: string; shortScenario: string; triggerCondition: string; actionRequired: string; outcome: string; whyItWorks: string }
> = {
  'glass-wall-target-front': {
    title: '1. Glass / Wall with Target Just Meters Behind',
    shortScenario: 'Glass pane or partition wall with an enemy visible within 25-30m',
    triggerCondition: 'Patrolling guard or enemy standing a few meters past the transparent glass or visible barrier.',
    actionRequired:
      'Aim your crosshair directly onto the guard through the glass and press Heavy Attack (Default: Middle Mouse / R3 on controller).',
    outcome:
      'Your Warframe performs an instant dimensional blink, appearing directly on top of the enemy past the glass/wall.',
    whyItWorks:
      'Rift Strike and Amar Set proximity checks cast a targeting vector to the enemy; transparent glass geometry does not block lock-on line of sight.',
  },
  'glass-enemy-behind': {
    title: '2. Glass with Enemy Inside Sealed Vault',
    shortScenario: 'Reinforced data room sealed behind bulletproof glass or laser grids',
    triggerCondition: 'Enemy patrolling inside the data chamber or near the main vault console behind glass.',
    actionRequired:
      'Use Primed Animal Instinct radar to spot the red enemy arrow, center your reticle on the silhouette, and execute a Heavy Attack.',
    outcome:
      'Instant vault entry: laser barriers and locked doors are bypassed completely without triggering alarms.',
    whyItWorks:
      'Heavy teleport overrides glass collision checks; the destination resolves behind the patrolling unit inside the sealed room.',
  },
  'glass-downward-enemy-below': {
    title: '3. Glass Floor Below with Enemy Underneath',
    shortScenario: 'Upper catwalk with transparent glass/grate floor and guard below',
    triggerCondition: 'Multi-level vault featuring a glass or grated floor with a patrolling unit beneath.',
    actionRequired:
      'Pitch the camera downward through the glass onto the enemy below and press Heavy Attack.',
    outcome:
      'The Warframe teleports cleanly down to the lower vault floor in under 0.2 seconds.',
    whyItWorks:
      'Heavy Attack raycasting honors vertical pitch angles up to 30m diagonally without colliding with glass floors.',
  },
  'glass-no-enemy-detour': {
    title: '4. Glass Floor with NO Enemy: Take the Detour',
    shortScenario: 'Empty glass/grate surface with no enemy within 30m',
    triggerCondition: 'No enemy present below, or target hidden behind an opaque pillar breaking line of sight.',
    actionRequired:
      'DO NOT attempt a Heavy Attack (it will just strike the glass). Immediately fly through the alternate air vent or upper conduit.',
    outcome:
      'Clean vault navigation via side vents or Razorwing flight in 5-8 seconds with zero time loss.',
    whyItWorks:
      'Rift Strike and Amar Set strictly REQUIRE a lockable enemy target to trigger teleportation; otherwise it performs a normal melee swing.',
  },
};

const SPY_NODES_EN: Record<
  string,
  {
    planet: string;
    faction: SpyNodeData['faction'];
    whyThisRotation: string;
    rotations: Record<
      string,
      {
        triggerCondition: string;
        strategyNote: string;
        items: { item: string; dailyVolume: string; notes?: string }[];
      }
    >;
  }
> = {
  'lua-pavlov': {
    planet: 'Lua (Earth)',
    faction: 'Orokin',
    whyThisRotation:
      'UNIQUE GAME RULE: On Lua Pavlov, each physical vault (A, B, C) is hardcoded to its matching reward pool. Rotation A (Vault A) drops Blood Rush (~11.28%, 20p median) and clears in 35-45s! Completing just Vault A and extracting legally hits ~220 Plat/hr, whereas Vault C adds 3+ minutes of organ puzzles and drops ROI under 90 Plat/hr.',
    rotations: {
      A: {
        triggerCondition: 'Vault A Completed (Fast Time Portal Route)',
        strategyNote:
          'Highest Platinum-per-minute rotation in the game: 35-45s runs equal 70-80 runs/hour.',
        items: [
          {
            item: 'Blood Rush',
            dailyVolume: 'Very High (>180 trades/day)',
            notes: 'Essential melee crit mod. Sells in under 5 minutes on warframe.market.',
          },
          {
            item: 'Astral Twilight',
            dailyVolume: 'High (>60 trades/day)',
            notes: 'In-demand Glaive stance.',
          },
          {
            item: 'Hydraulic Crosshairs',
            dailyVolume: 'Medium',
            notes: 'Acolyte pistol mod.',
          },
          {
            item: 'Active Neo Relic',
            dailyVolume: 'Very High',
            notes: 'Primary source of Ducats or sellable Prime parts.',
          },
        ],
      },
      B: {
        triggerCondition: 'Vault B Completed (Pressure Plates & Rift Route)',
        strategyNote: 'Vault B sped up via Twin Basolk teleporting across time rifts.',
        items: [
          { item: 'High Noon', dailyVolume: 'Medium (>40 trades/day)', notes: 'Rare high-value Gunblade stance.' },
          { item: 'Crushing Ruin', dailyVolume: 'Medium', notes: 'Heavy Hammer stance.' },
          { item: "Hell's Chamber", dailyVolume: 'High' },
          { item: 'Active Neo Relic', dailyVolume: 'Very High' },
        ],
      },
      C: {
        triggerCondition: 'Vault C Completed (Organ Music Puzzle & Moving Lasers)',
        strategyNote: 'Long vault: skip for pure Plat/hr; only run if specifically targeting Ivara Chassis or Rime Rounds.',
        items: [
          { item: 'Rime Rounds', dailyVolume: 'Very High (>120 trades/day)', notes: '60/60 Cold/Status Rifle mod.' },
          { item: 'Scattering Inferno', dailyVolume: 'High (>75 trades/day)', notes: '60/60 Heat Shotgun mod.' },
          { item: 'Ivara Chassis Blueprint', dailyVolume: 'High', notes: 'Key Ivara component.' },
          { item: 'Cleaving Whirlwind', dailyVolume: 'Medium' },
        ],
      },
    },
  },
  'kuva-pago': {
    planet: 'Kuva Fortress',
    faction: 'Grineer',
    whyThisRotation:
      'Rotation C on Pago has an exclusive drop for Harrow Neuroptics Blueprint (11.28%, 35p median) alongside Covert Lethality (12.91%, 12p) and Frostbite (7.04%, 20p). Titania skips Kuva traps and laser grids in ~2 minutes total.',
    rotations: {
      A: {
        triggerCondition: '1st Vault Hacked Successfully',
        strategyNote: 'Quick stepping stone toward Rotation C.',
        items: [
          { item: 'Neo / Meso Relic', dailyVolume: 'High' },
          { item: 'Endo x100', dailyVolume: 'N/A' },
        ],
      },
      B: {
        triggerCondition: '2nd Vault Hacked Successfully',
        strategyNote: 'Doubles Relic accumulation rate.',
        items: [
          { item: 'Active Neo Relic', dailyVolume: 'High' },
          { item: 'Endo x150', dailyVolume: 'N/A' },
          { item: 'Uncommon Grineer Mods', dailyVolume: 'Low' },
        ],
      },
      C: {
        triggerCondition: 'All 3 Vaults Hacked Successfully',
        strategyNote: 'Primary objective on Pago: 11.28% Harrow Neuroptics makes every clear lucrative.',
        items: [
          { item: 'Harrow Neuroptics Blueprint', dailyVolume: 'Very High (>100 trades/day)', notes: 'High demand for Mastery & Helminth (Condemn).' },
          { item: 'Frostbite', dailyVolume: 'High (>80 trades/day)', notes: '60/60 Cold/Status Pistol mod.' },
          { item: 'Covert Lethality', dailyVolume: 'High', notes: '+16 Initial Combo Dagger mod.' },
          { item: 'Active Axi Relic', dailyVolume: 'Very High' },
        ],
      },
    },
  },
  'sedna-kelpie': {
    planet: 'Sedna / Uranus',
    faction: 'Grineer',
    whyThisRotation:
      'All 3 vaults unlock Rotation C yielding Rime Rounds (7.04%, 30p median), Frostbite (7.04%, 20p), Covert Lethality (12.91%), and Ivara Systems/Neuroptics (7.52%, 15p each). Full clear takes ~2 minutes with Titania.',
    rotations: {
      A: {
        triggerCondition: '1st Vault Hacked Successfully',
        strategyNote: 'Fast warmup vault.',
        items: [
          { item: 'Neo Relic', dailyVolume: 'High' },
          { item: 'Endo x100', dailyVolume: 'N/A' },
        ],
      },
      B: {
        triggerCondition: '2nd Vault Hacked Successfully',
        strategyNote: 'Steady Relic income.',
        items: [
          { item: 'Neo / Axi Relic', dailyVolume: 'High' },
          { item: 'Endo x150', dailyVolume: 'N/A' },
        ],
      },
      C: {
        triggerCondition: 'All 3 Vaults Hacked Successfully',
        strategyNote: 'Double 60/60 Cold mods + two Ivara blueprints make Rotation C a goldmine.',
        items: [
          { item: 'Rime Rounds', dailyVolume: 'Very High', notes: '60/60 Rifle Cold: top market value.' },
          { item: 'Frostbite', dailyVolume: 'High', notes: '60/60 Pistol Cold.' },
          { item: 'Covert Lethality', dailyVolume: 'High' },
          { item: 'Ivara Systems Blueprint', dailyVolume: 'High' },
          { item: 'Ivara Neuroptics Blueprint', dailyVolume: 'High' },
        ],
      },
    },
  },
  'pluto-oceanum': {
    planet: 'Pluto',
    faction: 'Corpus',
    whyThisRotation:
      'Corpus vaults are effortless for MOA Oloro with Security Override: glass/laser barriers are skipped via teleport and the MOA hacks instantly with zero alarms. Drops Rime Rounds, Frostbite, Ivara parts, and Axi Relics.',
    rotations: {
      A: {
        triggerCondition: '1st Vault Hacked Successfully',
        strategyNote: '20-second clear with Titania.',
        items: [
          { item: 'Neo Relic', dailyVolume: 'High' },
          { item: 'Endo x100', dailyVolume: 'N/A' },
        ],
      },
      B: {
        triggerCondition: '2nd Vault Hacked Successfully',
        strategyNote: 'Reliable Axi Relic farming.',
        items: [
          { item: 'Axi Relic', dailyVolume: 'High' },
          { item: 'Endo x150', dailyVolume: 'N/A' },
        ],
      },
      C: {
        triggerCondition: 'All 3 Vaults Hacked Successfully',
        strategyNote: '1m50s full clear to extraction.',
        items: [
          { item: 'Rime Rounds', dailyVolume: 'Very High' },
          { item: 'Frostbite', dailyVolume: 'High' },
          { item: 'Ivara Systems Blueprint', dailyVolume: 'High' },
          { item: 'Ivara Neuroptics Blueprint', dailyVolume: 'High' },
        ],
      },
    },
  },
  'tier-2-dione': {
    planet: 'Saturn / Jupiter',
    faction: 'Grineer',
    whyThisRotation:
      'Tier 2 Rotation C drops all 60/60 Heat mods: Thermite Rounds (5.64%, 18p), Scattering Inferno (5.64%, 18p), and Volcanic Edge (5.64%, 15p), plus Ivara Chassis (5.64%, 12p). Crucial for Gas/Blast/Corrosive setups.',
    rotations: {
      A: {
        triggerCondition: '1st Vault Hacked Successfully',
        strategyNote: 'Very fast initial vaults.',
        items: [
          { item: 'Meso Relic', dailyVolume: 'High' },
          { item: 'Endo x80', dailyVolume: 'N/A' },
        ],
      },
      B: {
        triggerCondition: '2nd Vault Hacked Successfully',
        strategyNote: 'Natural Talent adds unexpected bonus value in Rotation B.',
        items: [
          { item: 'Natural Talent', dailyVolume: 'Medium', notes: 'Essential casting speed mod.' },
          { item: 'Meso Relic', dailyVolume: 'High' },
        ],
      },
      C: {
        triggerCondition: 'All 3 Vaults Hacked Successfully',
        strategyNote: 'Ideal whenever 60/60 Heat mod prices spike on the market.',
        items: [
          { item: 'Thermite Rounds', dailyVolume: 'High', notes: '60/60 Heat Primary Rifle.' },
          { item: 'Scattering Inferno', dailyVolume: 'High', notes: '60/60 Heat Shotgun.' },
          { item: 'Volcanic Edge', dailyVolume: 'High', notes: '60/60 Heat Melee.' },
          { item: 'Ivara Chassis Blueprint', dailyVolume: 'High' },
        ],
      },
    },
  },
};

const TECH_EN: Record<string, { title: string; summaryTwoLines: string }> = {
  'spy-rotation-concept': {
    title: '1. Spy Missions & Reward Rotations',
    summaryTwoLines:
      'In standard Spy missions each unpurged vault unlocks Rotations A (1st), B (2nd), and C (3rd) sequentially;\non Lua Pavlov, physical Vaults A, B, and C are permanently bound to their matching rotation regardless of hack order.',
  },
  'warframe-mods-concept': {
    title: '2. Why the Warframe Setup Works',
    summaryTwoLines:
      'Titania pairs compact Razorwing flight speed to bypass vents with Preparation in Exilus for 100% spawn Energy,\nwhile Precision Intensify and Razorwing Blitz scale flight speed multiplicatively beyond any sprint frame.',
  },
  'melee-heavy-attack-concept': {
    title: '3. Why Melee Heavy Attack Teleport Works',
    summaryTwoLines:
      'Twin Basolk with Rift Strike and Amar Set mods cast a target-lock raycast that ignores transparent panes,\ninstantly blinking Titania behind enemies up to 30 meters away right through vault glass and laser grids.',
  },
  'companion-unlock-concept': {
    title: '4. How to Unlock & Use the Auto-Hack MOA',
    summaryTwoLines:
      'Craft an Oloro-head MOA from Legs in Fortuna (Venus) and equip Security Override to auto-hack any console in 2s at 100%,\ncompletely eliminating human error or manual cipher delays.',
  },
};

export function localizeModItem(mod: ModItem, lang: AppLang): ModItem {
  if (lang === 'it') return mod;
  const tr = MOD_EN_TEXT[mod.id];
  if (!tr) return mod;
  return {
    ...mod,
    name: tr.name ?? mod.name,
    description: tr.description,
    priceEstimate: tr.priceEstimate ?? mod.priceEstimate,
    compatibility: tr.compatibility ?? mod.compatibility,
  };
}

export function localizeArcaneItem(arcane: ArcaneItem, lang: AppLang): ArcaneItem {
  if (lang === 'it') return arcane;
  const tr = ARCANE_EN[arcane.id];
  if (!tr) return arcane;
  return {
    ...arcane,
    triggerCondition: tr.triggerCondition,
    description: tr.description,
  };
}

export function getLocalizedTitaniaConfigs(lang: AppLang): WarframeBuildConfig[] {
  if (lang === 'it') return TITANIA_CONFIGS;
  return TITANIA_CONFIGS.map((cfg) => {
    const cTr = CONFIG_EN[cfg.id];
    return {
      ...cfg,
      subtitle: cTr?.subtitle ?? cfg.subtitle,
      notes: cTr?.notes ?? cfg.notes,
      aura: localizeModItem(cfg.aura, lang),
      exilus: localizeModItem(cfg.exilus, lang),
      mainMods: cfg.mainMods.map((m) => localizeModItem(m, lang)),
      arcanes: cfg.arcanes.map((a) => localizeArcaneItem(a, lang)),
    };
  });
}

export function getLocalizedBudgetMods(lang: AppLang): ModItem[] {
  return TITANIA_BUDGET_ALTERNATIVES.map((m) => localizeModItem(m, lang));
}

export function getLocalizedWeaponMods(lang: AppLang) {
  return {
    stance: localizeModItem(TWIN_BASOLK_STANCE, lang),
    videoMods: TWIN_BASOLK_VIDEO_MODS.map((m) => localizeModItem(m, lang)),
    optionalUpgrades: TWIN_BASOLK_OPTIONAL_UPGRADES.map((m) => localizeModItem(m, lang)),
  };
}

export function getLocalizedCompanionData(lang: AppLang) {
  return {
    parts: lang === 'en' ? MOA_BUILD_PARTS_EN : MOA_BUILD_PARTS,
    videoMods: MOA_VIDEO_MODS.map((m) => localizeModItem(m, lang)),
    optionalUpgrades: MOA_OPTIONAL_UPGRADES.map((m) => localizeModItem(m, lang)),
  };
}

export function getLocalizedParazonMods(lang: AppLang) {
  return {
    videoMods: PARAZON_VIDEO_MODS.map((m) => localizeModItem(m, lang)),
    optionalUpgrades: PARAZON_OPTIONAL_UPGRADES.map((m) => localizeModItem(m, lang)),
  };
}

export function getLocalizedGear(lang: AppLang): GearTool[] {
  if (lang === 'it') return USEFUL_GEAR;
  return USEFUL_GEAR.map((g) => {
    const tr = GEAR_EN[g.id];
    if (!tr) return g;
    return { ...g, ...tr };
  });
}

export function getLocalizedGlassMechanics(lang: AppLang): GlassMechanicRule[] {
  if (lang === 'it') return GLASS_MECHANICS;
  return GLASS_MECHANICS.map((rule) => {
    const tr = GLASS_EN[rule.id];
    if (!tr) return rule;
    return { ...rule, ...tr };
  });
}

export function getLocalizedSpyNodes(lang: AppLang): SpyNodeData[] {
  if (lang === 'it') return SPY_NODES_DATA;
  return SPY_NODES_DATA.map((node) => {
    const nTr = SPY_NODES_EN[node.id];
    if (!nTr) return node;
    return {
      ...node,
      planet: nTr.planet,
      faction: node.id === 'tier-2-dione' ? ('Mixed (Grineer / Corpus)' as SpyNodeData['faction']) : nTr.faction,
      bestRotationForProfit: node.bestRotationForProfit,
      whyThisRotation: nTr.whyThisRotation,
      rotations: node.rotations.map((rot) => {
        const rTr = nTr.rotations[rot.rotation];
        if (!rTr) return rot;
        return {
          ...rot,
          triggerCondition: rTr.triggerCondition,
          strategyNote: rTr.strategyNote,
          keyRewards: rot.keyRewards.map((rw, idx) => {
            const iTr = rTr.items[idx];
            if (!iTr) return rw;
            return {
              ...rw,
              item: iTr.item,
              dailyVolume: iTr.dailyVolume,
              notes: iTr.notes ?? rw.notes,
            };
          }),
        };
      }),
    };
  });
}

export function getLocalizedTechnicalExplanations(lang: AppLang): TechnicalSummaryConcept[] {
  if (lang === 'it') return TECHNICAL_EXPLANATIONS;
  return TECHNICAL_EXPLANATIONS.map((item) => {
    const tr = TECH_EN[item.id];
    return tr ? { ...item, ...tr } : item;
  });
}
