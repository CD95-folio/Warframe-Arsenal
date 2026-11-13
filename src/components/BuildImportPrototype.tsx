import React, { useState } from 'react';
import {
  Sparkles,
  Link2,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Database,
  Layers,
  Zap,
  Shield,
  Search,
  ExternalLink,
  RotateCcw,
  Sliders,
  Share2,
  Copy,
  Check,
  AlertTriangle,
  PlayCircle,
  Printer
} from 'lucide-react';
import { WarframeModCard } from './WarframeModCard';
import { ModItem, CDN_ITEM_ICONS } from '../data/warframeData';

// Mock preset builds to simulate parsing different URLs and formats
interface MockParsedBuild {
  id: string;
  sourceUrl: string;
  sourceType: 'youtube' | 'overframe' | 'text';
  warframeName: string;
  subtitle: string;
  forma: number;
  capacityUsed: number;
  capacityMax: number;
  reactorInstalled: boolean;
  author: string;
  date: string;
  stats: {
    duration: number;
    efficiency: number;
    range: number;
    strength: number;
    health: number;
    shield: number;
    armor: number;
    energy: number;
  };
  synergyNote: string;
  marketCostEstimate: string;
  aura: ModItem;
  exilus: ModItem;
  mainMods: ModItem[];
}

const PRESET_BUILDS: Record<string, MockParsedBuild> = {
  khora: {
    id: 'khora-sp-loot',
    sourceUrl: 'https://youtube.com/watch?v=example-khora-sp-0forma',
    sourceType: 'youtube',
    warframeName: 'Khora Prime',
    subtitle: 'Pilfering Strangledome • Farm Risorse Steel Path (Zero Forma)',
    forma: 0,
    capacityUsed: 68,
    capacityMax: 74,
    reactorInstalled: true,
    author: 'TennoCreator_99',
    date: 'Novembre 2026',
    stats: {
      duration: 128,
      efficiency: 160,
      range: 175,
      strength: 100,
      health: 450,
      shield: 375,
      armor: 325,
      energy: 425
    },
    synergyNote:
      'Massimizza il raggio della cupola (Strangledome) mantenendo alta l\'efficienza per spam continuo. Il potenziamento Pilfering garantisce +65% di drop risorse aggiuntive dai nemici intrappolati senza richiedere alcun Forma.',
    marketCostEstimate: '~35-45 Platini totali (tutte mod base scambiabili)',
    aura: {
      id: 'mock-khora-aura',
      name: 'Brief Respite',
      drain: -14,
      polarity: 'vazarin',
      rarity: 'rare',
      imageUrl: 'https://static.wikia.nocookie.net/warframe/images/6/69/BriefRespiteMod.png',
      rank: 5,
      maxRank: 5,
      description: 'Converte il 150% dell\'energia spesa per le abilità in Scudi mentre i sovrasscudi sono inattivi.',
      isAura: true,
      compatibility: 'WARFRAME'
    },
    exilus: {
      id: 'mock-khora-exilus',
      name: 'Cunning Drift',
      drain: 9,
      polarity: 'madurai',
      rarity: 'rare',
      imageUrl: 'https://static.wikia.nocookie.net/warframe/images/c/c8/CunningDriftMod.png',
      rank: 5,
      maxRank: 5,
      description: '+12% Portata Abilità, +12% Efficacia Scivolata, -30% Attrito.',
      isExilus: true,
      compatibility: 'WARFRAME'
    },
    mainMods: [
      {
        id: 'mock-khora-1',
        name: 'Pilfering Strangledome',
        drain: 9,
        polarity: 'zenurik',
        rarity: 'augment',
        isAugment: true,
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/b/b8/PilferingStrangledomeMod.png',
        rank: 3,
        maxRank: 3,
        description: 'Augment Strangledome: I nemici intrappolati hanno il 65% di probabilità di rilasciare bottino aggiuntivo.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-khora-2',
        name: 'Overextended',
        drain: 11,
        polarity: 'vazarin',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/7/75/OverextendedMod.png',
        rank: 5,
        maxRank: 5,
        description: '+90% Portata Abilità, -60% Potenza Abilità.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-khora-3',
        name: 'Stretch',
        drain: 9,
        polarity: 'naramon',
        rarity: 'uncommon',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/a/a2/StretchMod.png',
        rank: 5,
        maxRank: 5,
        description: '+45% Portata Abilità.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-khora-4',
        name: 'Streamline',
        drain: 9,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/b/ba/StreamlineMod.png',
        rank: 5,
        maxRank: 5,
        description: '+30% Efficienza Abilità.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-khora-5',
        name: 'Fleeting Expertise',
        drain: 11,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/1/14/FleetingExpertiseMod.png',
        rank: 5,
        maxRank: 5,
        description: '+60% Efficienza Abilità, -60% Durata Abilità.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-khora-6',
        name: 'Continuity',
        drain: 9,
        polarity: 'madurai',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/2/23/ContinuityMod.png',
        rank: 5,
        maxRank: 5,
        description: '+30% Durata Abilità.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-khora-7',
        name: 'Flow',
        drain: 9,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/7/79/FlowMod.png',
        rank: 5,
        maxRank: 5,
        description: '+150% Energia Massima.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-khora-8',
        name: 'Augur Reach',
        drain: 7,
        polarity: 'naramon',
        rarity: 'common',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/f/f9/AugurReachMod.png',
        rank: 5,
        maxRank: 5,
        description: '+30% Portata Abilità. 40% di energia spesa per abilità convertita in scudi.',
        compatibility: 'WARFRAME'
      }
    ]
  },
  saryn: {
    id: 'saryn-eso-focus',
    sourceUrl: 'https://overframe.gg/build/example-saryn-eso-1forma',
    sourceType: 'overframe',
    warframeName: 'Saryn Prime',
    subtitle: 'Spore Nuke • Elite Sanctuary Onslaught & Focus Farm (1 Forma)',
    forma: 1,
    capacityUsed: 72,
    capacityMax: 74,
    reactorInstalled: true,
    author: 'VoidRunner',
    date: 'Novembre 2026',
    stats: {
      duration: 100,
      efficiency: 130,
      range: 235,
      strength: 140,
      health: 375,
      shield: 300,
      armor: 300,
      energy: 450
    },
    synergyNote:
      'Configurazione ad altissima portata per diffondere le spore attraverso intere mappe di ESO in pochi secondi. 1 solo Forma Vazarin sull\'Aura basta per montare l\'intero assetto.',
    marketCostEstimate: '~40 Platini',
    aura: {
      id: 'mock-saryn-aura',
      name: 'Corrosive Projection',
      drain: -14,
      polarity: 'naramon',
      rarity: 'rare',
      imageUrl: 'https://static.wikia.nocookie.net/warframe/images/e/e5/CorrosiveProjectionMod.png',
      rank: 5,
      maxRank: 5,
      description: '-18% Armatura Nemica per tutti i membri della squadra.',
      isAura: true,
      compatibility: 'WARFRAME'
    },
    exilus: {
      id: 'mock-saryn-exilus',
      name: 'Handspring',
      drain: 9,
      polarity: 'naramon',
      rarity: 'rare',
      imageUrl: 'https://static.wikia.nocookie.net/warframe/images/3/30/HandspringMod.png',
      rank: 5,
      maxRank: 5,
      description: '+160% Velocità di Recupero dagli atterramenti.',
      isExilus: true,
      compatibility: 'WARFRAME'
    },
    mainMods: [
      {
        id: 'mock-saryn-1',
        name: 'Overextended',
        drain: 11,
        polarity: 'vazarin',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/7/75/OverextendedMod.png',
        rank: 5,
        maxRank: 5,
        description: '+90% Portata Abilità, -60% Potenza Abilità.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-saryn-2',
        name: 'Stretch',
        drain: 9,
        polarity: 'naramon',
        rarity: 'uncommon',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/a/a2/StretchMod.png',
        rank: 5,
        maxRank: 5,
        description: '+45% Portata Abilità.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-saryn-3',
        name: 'Intensify',
        drain: 11,
        polarity: 'madurai',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/6/64/IntensifyMod.png',
        rank: 5,
        maxRank: 5,
        description: '+30% Potenza Abilità.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-saryn-4',
        name: 'Streamline',
        drain: 9,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/b/ba/StreamlineMod.png',
        rank: 5,
        maxRank: 5,
        description: '+30% Efficienza Abilità.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-saryn-5',
        name: 'Augur Reach',
        drain: 7,
        polarity: 'naramon',
        rarity: 'common',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/f/f9/AugurReachMod.png',
        rank: 5,
        maxRank: 5,
        description: '+30% Portata Abilità.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-saryn-6',
        name: 'Vitality',
        drain: 12,
        polarity: 'vazarin',
        rarity: 'common',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/8/87/VitalityMod.png',
        rank: 10,
        maxRank: 10,
        description: '+440% Salute Massima.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-saryn-7',
        name: 'Flow',
        drain: 9,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/7/79/FlowMod.png',
        rank: 5,
        maxRank: 5,
        description: '+150% Energia Massima.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-saryn-8',
        name: 'Continuity',
        drain: 9,
        polarity: 'madurai',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/2/23/ContinuityMod.png',
        rank: 5,
        maxRank: 5,
        description: '+30% Durata Abilità.',
        compatibility: 'WARFRAME'
      }
    ]
  },
  wukong: {
    id: 'wukong-cloud-spy',
    sourceUrl: 'https://youtube.com/watch?v=wukong-speedrun-fast-laser-skip',
    sourceType: 'youtube',
    warframeName: 'Wukong Prime',
    subtitle: 'Cloud Walker Speedrun • Passaggio Inviolabile Laser (Zero Forma)',
    forma: 0,
    capacityUsed: 66,
    capacityMax: 74,
    reactorInstalled: true,
    author: 'SwiftCloud',
    date: 'Novembre 2026',
    stats: {
      duration: 175,
      efficiency: 160,
      range: 100,
      strength: 100,
      health: 560,
      shield: 300,
      armor: 350,
      energy: 300
    },
    synergyNote:
      'Cloud Walker attraversa le barriere laser di spionaggio senza far scattare allarmi e ricarica tutta la salute. Questa configurazione a 0 Forma massimizza durata e velocità per run sotto i 90 secondi.',
    marketCostEstimate: '~25-30 Platini',
    aura: {
      id: 'mock-wukong-aura',
      name: 'Sprint Boost',
      drain: -14,
      polarity: 'naramon',
      rarity: 'rare',
      imageUrl: 'https://static.wikia.nocookie.net/warframe/images/4/4e/SprintBoostMod.png',
      rank: 5,
      maxRank: 5,
      description: '+15% Velocità di Scatto per l\'intera squadra.',
      isAura: true,
      compatibility: 'WARFRAME'
    },
    exilus: {
      id: 'mock-wukong-exilus',
      name: 'Rush',
      drain: 9,
      polarity: 'naramon',
      rarity: 'uncommon',
      imageUrl: 'https://static.wikia.nocookie.net/warframe/images/7/75/RushMod.png',
      rank: 5,
      maxRank: 5,
      description: '+30% Velocità di Scatto.',
      isExilus: true,
      compatibility: 'WARFRAME'
    },
    mainMods: [
      {
        id: 'mock-wukong-1',
        name: 'Primed Continuity',
        drain: 14,
        polarity: 'madurai',
        rarity: 'primed',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/4/4d/PrimedContinuityMod.png',
        rank: 10,
        maxRank: 10,
        description: '+55% Durata Abilità.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-wukong-2',
        name: 'Fleeting Expertise',
        drain: 11,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/1/14/FleetingExpertiseMod.png',
        rank: 5,
        maxRank: 5,
        description: '+60% Efficienza Abilità, -60% Durata Abilità.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-wukong-3',
        name: 'Streamline',
        drain: 9,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/b/ba/StreamlineMod.png',
        rank: 5,
        maxRank: 5,
        description: '+30% Efficienza Abilità.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-wukong-4',
        name: 'Narrow Minded',
        drain: 16,
        polarity: 'vazarin',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/5/53/NarrowMindedMod.png',
        rank: 10,
        maxRank: 10,
        description: '+99% Durata Abilità, -66% Portata Abilità.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-wukong-5',
        name: 'Flow',
        drain: 9,
        polarity: 'naramon',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/7/79/FlowMod.png',
        rank: 5,
        maxRank: 5,
        description: '+150% Energia Massima.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-wukong-6',
        name: 'Vitality',
        drain: 12,
        polarity: 'vazarin',
        rarity: 'common',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/8/87/VitalityMod.png',
        rank: 10,
        maxRank: 10,
        description: '+440% Salute Massima.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-wukong-7',
        name: 'Augur Message',
        drain: 7,
        polarity: 'naramon',
        rarity: 'common',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/9/90/AugurMessageMod.png',
        rank: 5,
        maxRank: 5,
        description: '+24% Durata Abilità. 40% energia spesa convertita in scudi.',
        compatibility: 'WARFRAME'
      },
      {
        id: 'mock-wukong-8',
        name: 'Armored Agility',
        drain: 11,
        polarity: 'vazarin',
        rarity: 'rare',
        imageUrl: 'https://static.wikia.nocookie.net/warframe/images/d/d4/ArmoredAgilityMod.png',
        rank: 5,
        maxRank: 5,
        description: '+15% Velocità di Scatto, +45% Armatura.',
        compatibility: 'WARFRAME'
      }
    ]
  }
};

export const BuildImportPrototype: React.FC<{ onNavigateHome: () => void; isLightTheme?: boolean }> = ({
  onNavigateHome,
  isLightTheme = false,
}) => {
  const [inputUrl, setInputUrl] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [parsingStep, setParsingStep] = useState(0);
  const [parsedBuild, setParsedBuild] = useState<MockParsedBuild | null>(PRESET_BUILDS.khora);
  const [copiedLink, setCopiedLink] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const exactUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}#/import-prototype`
      : 'https://warframe-arsenal.app/#/import-prototype';

  const cyanText = isLightTheme ? 'text-sky-800' : 'text-[#00e5ff]';
  const cyanSubText = isLightTheme ? 'text-sky-900' : 'text-cyan-300';
  const goldText = isLightTheme ? 'text-amber-800' : 'text-[#ffd54f]';
  const goldSubText = isLightTheme ? 'text-amber-800' : 'text-[#e6c175]';
  const emeraldText = isLightTheme ? 'text-emerald-800' : 'text-[#00ff88]';

  const simulationSteps = [
    'Scansione del link esterno & identificazione sorgente video / build...',
    'Riconoscimento automatico delle mod e polarità con motore AI Gemini...',
    'Validazione capacità Orokin, drenaggio slot e calcolo statistiche Warframe...',
    'Rendering grafico 1:1 Arsenal Tenno e sincronizzazione prezzi Warframe.market...'
  ];

  const handleStartParsing = (urlToParse?: string) => {
    const target = urlToParse || inputUrl;
    if (!target.trim()) return;

    setIsParsing(true);
    setParsingStep(0);

    // Determine preset based on keyword or fallback
    let match: MockParsedBuild = PRESET_BUILDS.khora;
    const lower = target.toLowerCase();
    if (lower.includes('saryn') || lower.includes('eso') || lower.includes('spore')) {
      match = PRESET_BUILDS.saryn;
    } else if (lower.includes('wukong') || lower.includes('cloud') || lower.includes('speedrun')) {
      match = PRESET_BUILDS.wukong;
    } else {
      match = PRESET_BUILDS.khora;
    }

    // Step-by-step telemetry simulation
    const interval = setInterval(() => {
      setParsingStep((prev) => {
        if (prev >= simulationSteps.length - 1) {
          clearInterval(interval);
          setIsParsing(false);
          setParsedBuild({ ...match, sourceUrl: target });
          return prev;
        }
        return prev + 1;
      });
    }, 700);
  };

  const handleSelectPreset = (key: 'khora' | 'saryn' | 'wukong') => {
    const selected = PRESET_BUILDS[key];
    setInputUrl(selected.sourceUrl);
    handleStartParsing(selected.sourceUrl);
  };

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(exactUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleMockSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner & Breadcrumb (hidden in PDF print) */}
      <div
        className={`flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b gap-3 no-print ${
          isLightTheme ? 'border-slate-300' : 'border-white/10'
        }`}
      >
        <div className="flex items-center space-x-3">
          <button
            onClick={onNavigateHome}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border transition-all text-xs font-chakra font-bold cursor-pointer ${
              isLightTheme
                ? 'bg-white border-slate-300 text-slate-800 hover:border-sky-700 hover:text-sky-900 shadow-sm'
                : 'bg-black/60 border-white/15 text-slate-300 hover:text-white hover:border-[#00e5ff]'
            }`}
          >
            <span>← Torna al Catalogo Build</span>
          </button>
          <span className={`hidden sm:inline ${isLightTheme ? 'text-slate-400' : 'text-slate-600'}`}>•</span>
          <div className={`flex items-center space-x-2 text-xs font-chakra ${goldText}`}>
            <Database className={`w-4 h-4 ${cyanText}`} />
            <span className="font-bold uppercase tracking-wider">Piattaforma 2.0 • Prototipo Build Importer</span>
          </div>
        </div>

        <span
          className={`font-mono text-[11px] px-2.5 py-1 rounded-full border font-bold self-start sm:self-auto ${
            isLightTheme
              ? 'text-sky-900 bg-sky-100 border-sky-300'
              : 'text-cyan-400 bg-cyan-950/40 border-cyan-500/30'
          }`}
        >
          MOCKUP SIMULATORE AI &amp; DB READY
        </span>
      </div>

      {/* Main Import Card (Interactive Input - excluded from build PDF) */}
      <div
        className={`p-6 md:p-8 rounded-2xl border-2 space-y-6 no-print ${
          isLightTheme
            ? 'bg-white border-sky-700/40 shadow-lg text-slate-900'
            : 'bg-gradient-to-br from-[#0c1322] via-[#090f19] to-[#121c2e] border-[#00e5ff]/40 shadow-[0_0_40px_rgba(0,229,255,0.12)]'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-2">
            <div className={`flex items-center space-x-2 text-xs font-chakra font-bold uppercase tracking-widest ${goldSubText}`}>
              <Sparkles className={`w-4 h-4 ${cyanText}`} />
              <span>AI Build Importer &amp; Link Parser Prototype</span>
            </div>
            <h2 className={`font-chakra text-2xl md:text-3xl font-bold uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
              Importa e Trasforma Qualsiasi Build
            </h2>
            <p className={`text-xs md:text-sm max-w-2xl leading-relaxed font-sans ${isLightTheme ? 'text-slate-700' : 'text-slate-300'}`}>
              Inserisci l&apos;URL di un video YouTube, un link di Overframe o descrivi la build in linguaggio naturale.
              Questo prototipo dimostra come il backend AI elabora l&apos;input, estrae i dati di gioco e li renderizza
              <strong> direttamente nel nostro design system ufficiale Warframe Arsenal</strong>.
            </p>
          </div>

          <div
            className={`flex items-center space-x-2 self-start border p-2.5 rounded-xl text-xs font-mono ${
              isLightTheme ? 'bg-slate-100 border-slate-300' : 'bg-black/60 border-white/10'
            }`}
          >
            <Cpu className={`w-4 h-4 ${emeraldText}`} />
            <span className={isLightTheme ? 'text-slate-700' : 'text-slate-300'}>Parser Status:</span>
            <span className={`font-bold ${emeraldText}`}>ATTIVO (SIMULATO)</span>
          </div>
        </div>

        {/* Input Bar */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Link2 className={`w-4 h-4 ${cyanText}`} />
              </div>
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleStartParsing()}
                placeholder="Incolla link YouTube, Overframe o digita es. 'Khora Steel Path 0 Forma'..."
                className={`w-full pl-10 pr-4 py-3 rounded-xl border text-xs md:text-sm focus:outline-none transition-all font-mono ${
                  isLightTheme
                    ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-500 focus:border-sky-700'
                    : 'bg-black/80 border-white/20 text-white placeholder-slate-500 focus:border-[#00e5ff]'
                }`}
              />
            </div>

            <button
              onClick={() => handleStartParsing()}
              disabled={isParsing || !inputUrl.trim()}
              className={`px-5 py-3 rounded-xl font-chakra font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-lg ${
                isParsing || !inputUrl.trim()
                  ? isLightTheme
                    ? 'bg-slate-200 text-slate-500 cursor-not-allowed border border-slate-300'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5'
                  : isLightTheme
                  ? 'bg-sky-800 hover:bg-sky-900 text-white'
                  : 'bg-gradient-to-r from-[#00e5ff] to-[#0099cc] text-black hover:opacity-90 shadow-[0_0_20px_rgba(0,229,255,0.3)]'
              }`}
            >
              {isParsing ? (
                <>
                  <RotateCcw className="w-4 h-4 animate-spin" />
                  <span>Elaborazione AI...</span>
                </>
              ) : (
                <>
                  <Cpu className="w-4 h-4" />
                  <span>Elabora Link con AI</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Preset Buttons for Instant Testing */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <span className={`font-chakra text-[11px] uppercase mr-1 font-semibold ${isLightTheme ? 'text-slate-700' : 'text-slate-400'}`}>
              Oppure prova un Preset Rapido:
            </span>
            <button
              onClick={() => handleSelectPreset('khora')}
              className={`px-3 py-1 rounded-lg border font-chakra font-semibold text-[11px] transition-colors cursor-pointer ${
                isLightTheme
                  ? 'bg-purple-100 border-purple-300 hover:border-purple-500 text-purple-900'
                  : 'bg-black/50 border-purple-500/40 hover:border-purple-400 text-purple-300'
              }`}
            >
              ★ Khora Prime (Steel Path Loot • 0 Forma)
            </button>
            <button
              onClick={() => handleSelectPreset('saryn')}
              className={`px-3 py-1 rounded-lg border font-chakra font-semibold text-[11px] transition-colors cursor-pointer ${
                isLightTheme
                  ? 'bg-emerald-100 border-emerald-300 hover:border-emerald-500 text-emerald-900'
                  : 'bg-black/50 border-emerald-500/40 hover:border-emerald-400 text-emerald-300'
              }`}
            >
              ★ Saryn Prime (ESO Spore Nuke • 1 Forma)
            </button>
            <button
              onClick={() => handleSelectPreset('wukong')}
              className={`px-3 py-1 rounded-lg border font-chakra font-semibold text-[11px] transition-colors cursor-pointer ${
                isLightTheme
                  ? 'bg-amber-100 border-amber-300 hover:border-amber-500 text-amber-900'
                  : 'bg-black/50 border-amber-500/40 hover:border-amber-400 text-amber-300'
              }`}
            >
              ★ Wukong Prime (Cloud Walker Spy • 0 Forma)
            </button>
          </div>
        </div>

        {/* Live Parsing Simulation Telemetry Box */}
        {isParsing && (
          <div
            className={`p-4 rounded-xl border space-y-3 animate-pulse ${
              isLightTheme ? 'bg-slate-50 border-sky-300' : 'bg-black/80 border-[#00e5ff]/40'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-mono">
              <span className={`font-bold flex items-center space-x-2 ${cyanText}`}>
                <span className={`w-2 h-2 rounded-full animate-ping ${isLightTheme ? 'bg-sky-700' : 'bg-[#00e5ff]'}`} />
                <span>Simulazione Pipeline di Parsing AI in Corso...</span>
              </span>
              <span className={isLightTheme ? 'text-slate-600' : 'text-slate-400'}>
                Step {parsingStep + 1} di {simulationSteps.length}
              </span>
            </div>

            <div className={`w-full rounded-full h-1.5 overflow-hidden ${isLightTheme ? 'bg-slate-200' : 'bg-slate-900'}`}>
              <div
                className="bg-gradient-to-r from-[#0284c7] to-[#059669] h-full transition-all duration-500"
                style={{ width: `${((parsingStep + 1) / simulationSteps.length) * 100}%` }}
              />
            </div>

            <p className={`text-xs font-mono ${isLightTheme ? 'text-slate-800' : 'text-slate-300'}`}>
              &gt; {simulationSteps[parsingStep]}
            </p>
          </div>
        )}
      </div>

      {/* RESULTING PARSED BUILD VIEW IN OFFICIAL WARFRAME MOD UI */}
      {parsedBuild && !isParsing && (
        <div className="space-y-6">
          {/* PRINT-ONLY DOSSIER HEADER WITH SITE NAME, LOGO & EXACT LINK */}
          <div className="print-only pb-2.5 mb-2 border-b-2 border-[#c5a059] items-center justify-between text-xs w-full">
            <div className="flex items-center space-x-3">
              <img
                src="./favicon.ico"
                alt="Warframe Arsenal"
                className="w-9 h-9 rounded border-2 border-[#c5a059] object-cover"
              />
              <div>
                <div className={`font-chakra font-black text-sm uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
                  WARFRAME ARSENAL • SCHEDA BUILD IMPORTATA
                </div>
                <div className={`text-[10px] font-mono ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>
                  Design Ufficiale Tenno Arsenal • {parsedBuild.date}
                </div>
              </div>
            </div>
            <div className="text-right font-mono text-[10px]">
              <div className={`font-bold uppercase ${goldText}`}>
                {parsedBuild.warframeName} ({parsedBuild.forma} FORMA)
              </div>
              <a href={exactUrl} className={`underline font-bold block ${cyanText}`}>
                {exactUrl}
              </a>
            </div>
          </div>

          {/* Output Header Card */}
          <div
            className={`p-5 rounded-2xl border shadow-xl space-y-4 break-inside-avoid ${
              isLightTheme
                ? 'bg-white border-slate-300 text-slate-900'
                : 'bg-gradient-to-r from-[#0e1624] via-[#090e17] to-[#121c2c] border-cyan-500/40'
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className={`flex flex-wrap items-center gap-2 text-xs font-chakra font-bold uppercase tracking-wider mb-1 ${emeraldText}`}>
                  <CheckCircle2 className={`w-4 h-4 ${emeraldText}`} />
                  <span>Build Parsata con Successo nel Design System Ufficiale</span>
                  <span>•</span>
                  <span className={`font-mono ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>
                    Sorgente: {parsedBuild.sourceType.toUpperCase()}
                  </span>
                </div>
                <h3 className={`font-chakra text-2xl md:text-3xl font-extrabold uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
                  {parsedBuild.warframeName}
                </h3>
                <p className={`text-xs md:text-sm font-chakra font-semibold mt-0.5 ${goldSubText}`}>
                  {parsedBuild.subtitle}
                </p>
              </div>

              {/* Action Buttons (including per-build PDF export) */}
              <div className="flex flex-wrap items-center gap-2 no-print">
                <button
                  onClick={() => window.print()}
                  className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg font-chakra font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md ${
                    isLightTheme
                      ? 'bg-gradient-to-r from-[#b48324] to-[#8d6928] text-white'
                      : 'bg-gradient-to-r from-[#c5a059] to-[#99732e] text-black'
                  }`}
                  title="Esporta questa build in PDF mantenendo il tema attivo"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Esporta Build in PDF</span>
                </button>

                <button
                  onClick={handleCopyShareLink}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border text-xs font-chakra font-bold transition-all cursor-pointer ${
                    isLightTheme
                      ? 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'
                      : 'bg-black/60 border-white/20 hover:border-white/40 text-slate-200 hover:text-white'
                  }`}
                >
                  {copiedLink ? <Check className={`w-3.5 h-3.5 ${emeraldText}`} /> : <Share2 className={`w-3.5 h-3.5 ${cyanText}`} />}
                  <span>{copiedLink ? 'Link Copiato!' : 'Condividi Link'}</span>
                </button>

                <button
                  onClick={handleMockSave}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-chakra font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-all cursor-pointer shadow-md ${
                    isLightTheme
                      ? 'bg-sky-800 hover:bg-sky-900 text-white'
                      : 'bg-[#00e5ff]/20 border border-[#00e5ff]/50 text-[#00e5ff]'
                  }`}
                >
                  <Database className="w-3.5 h-3.5" />
                  <span>{savedSuccess ? 'Salvato su DB!' : 'Salva nel Database'}</span>
                </button>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div
              className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-3 border-t text-xs ${
                isLightTheme ? 'border-slate-200' : 'border-white/10'
              }`}
            >
              <div className={`p-2.5 rounded-lg border ${isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/50 border-white/10'}`}>
                <span className={`text-[10px] uppercase font-chakra block ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>Forma Necessari</span>
                <span className={`font-mono font-bold text-sm flex items-center gap-1.5 mt-0.5 ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
                  <img
                    src={CDN_ITEM_ICONS.forma}
                    alt="Forma"
                    className="w-4 h-4 object-contain shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  {parsedBuild.forma} Forma
                </span>
              </div>
              <div className={`p-2.5 rounded-lg border ${isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/50 border-white/10'}`}>
                <span className={`text-[10px] uppercase font-chakra block ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>Capacità Reattore</span>
                <span className={`font-mono font-bold text-sm flex items-center gap-1.5 mt-0.5 ${emeraldText}`}>
                  <img
                    src={CDN_ITEM_ICONS.orokinReactor}
                    alt="Reattore Orokin"
                    className="w-4 h-4 object-contain shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  {parsedBuild.capacityUsed} / {parsedBuild.capacityMax}
                </span>
              </div>
              <div className={`p-2.5 rounded-lg border ${isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/50 border-white/10'}`}>
                <span className={`text-[10px] uppercase font-chakra block ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>Durata Abilità</span>
                <span className={`font-mono font-bold text-sm ${cyanSubText}`}>{parsedBuild.stats.duration}%</span>
              </div>
              <div className={`p-2.5 rounded-lg border ${isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/50 border-white/10'}`}>
                <span className={`text-[10px] uppercase font-chakra block ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>Efficienza</span>
                <span className={`font-mono font-bold text-sm ${cyanSubText}`}>{parsedBuild.stats.efficiency}%</span>
              </div>
              <div className={`p-2.5 rounded-lg border ${isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/50 border-white/10'}`}>
                <span className={`text-[10px] uppercase font-chakra block ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>Portata</span>
                <span className={`font-mono font-bold text-sm ${cyanSubText}`}>{parsedBuild.stats.range}%</span>
              </div>
              <div className={`p-2.5 rounded-lg border ${isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-black/50 border-white/10'}`}>
                <span className={`text-[10px] uppercase font-chakra block ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>Costo Platini Stimato</span>
                <span className={`font-mono font-bold text-xs ${goldText}`}>{parsedBuild.marketCostEstimate}</span>
              </div>
            </div>

            {/* Tactical Synergy Box */}
            <div
              className={`p-3.5 rounded-xl border text-xs font-sans flex items-start space-x-2.5 ${
                isLightTheme
                  ? 'bg-sky-50 border-sky-300 text-slate-800'
                  : 'bg-cyan-950/30 border-cyan-500/30 text-cyan-100'
              }`}
            >
              <Zap className={`w-4 h-4 shrink-0 mt-0.5 ${cyanText}`} />
              <div>
                <strong className={`font-chakra uppercase tracking-wider block mb-0.5 ${cyanSubText}`}>
                  Perché &amp; Come Funziona (Sinergia Estratta):
                </strong>
                <span>{parsedBuild.synergyNote}</span>
              </div>
            </div>
          </div>

          {/* Slots 1: Aura & Exilus */}
          <div className="space-y-3 break-inside-avoid">
            <div className={`flex items-center justify-between text-xs font-chakra font-bold uppercase tracking-wider ${isLightTheme ? 'text-slate-800' : 'text-slate-300'}`}>
              <span>Alloggiamenti Speciali (Aura &amp; Exilus)</span>
              <span className={`text-[11px] ${goldSubText}`}>Visualizzazione 1:1 Warframe UI</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 print-grid-2 gap-4 max-w-xl">
              <div>
                <span className={`text-[10px] font-chakra font-bold uppercase block mb-1 ${goldText}`}>
                  Aura ({parsedBuild.aura.drain} Capacità)
                </span>
                <WarframeModCard mod={parsedBuild.aura} isPolarityMatched={true} />
              </div>
              <div>
                <span className={`text-[10px] font-chakra font-bold uppercase block mb-1 ${cyanText}`}>
                  Exilus ({parsedBuild.exilus.drain} Drenaggio)
                </span>
                <WarframeModCard mod={parsedBuild.exilus} isPolarityMatched={false} />
              </div>
            </div>
          </div>

          {/* Slots 2: The 8 Main Mods */}
          <div className="space-y-3 break-inside-avoid">
            <div className={`flex items-center justify-between text-xs font-chakra font-bold uppercase tracking-wider ${isLightTheme ? 'text-slate-800' : 'text-slate-300'}`}>
              <span>8 Alloggiamenti Principali Parsati</span>
              <span className={`text-[11px] font-mono ${emeraldText}`}>8 / 8 Slot Validi</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print-grid-4 gap-4">
              {parsedBuild.mainMods.map((mod, idx) => (
                <div key={mod.id || idx} className="space-y-1">
                  <span className={`text-[10px] font-chakra font-bold uppercase block pl-1 ${isLightTheme ? 'text-slate-700' : 'text-slate-400'}`}>
                    Slot {idx + 1}
                  </span>
                  <WarframeModCard mod={mod} isPolarityMatched={idx % 2 === 0} />
                </div>
              ))}
            </div>
          </div>

          {/* Educational Prototype Footer Banner (hidden in PDF) */}
          <div
            className={`p-4 rounded-xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print ${
              isLightTheme
                ? 'bg-slate-100 border-slate-300 text-slate-700'
                : 'bg-gradient-to-r from-black/80 via-[#101926] to-black/80 border-white/10 text-slate-400'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Database className={`w-4 h-4 shrink-0 ${goldText}`} />
              <span>
                <strong>Funzionamento Tecnico del Prototipo:</strong> Il parser traduce in tempo reale link YouTube o URL community in un oggetto strutturato conforme allo standard Warframe Arsenal, predisposto per essere memorizzato in PostgreSQL / Firebase.
              </span>
            </div>
            <button
              onClick={onNavigateHome}
              className={`hover:underline font-chakra font-bold uppercase whitespace-nowrap cursor-pointer text-right ${cyanText}`}
            >
              Ritorna al Catalogo Build →
            </button>
          </div>

          {/* PRINT-ONLY FOOTER LINK */}
          <div className="print-only pt-2 border-t border-[#c5a059]/60 items-center justify-between text-[9px] font-mono w-full">
            <div className="flex items-center space-x-2">
              <img src="./favicon.ico" alt="Logo" className="w-4 h-4 rounded" />
              <span className="font-bold">WARFRAME ARSENAL • {parsedBuild.warframeName}</span>
            </div>
            <a href={exactUrl} className={`underline font-bold ${cyanText}`}>
              Fonte Esatta Build: {exactUrl}
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
