
export interface CausalNode {
  id: string;
  label: string;
  type: 'event' | 'trend' | 'attractor' | 'leverage-point' | 'risk-factor' | 'singularity' | 'actor';
  val: number;
  coordinates?: { x: number; y: number };
}

export interface CausalEdge {
  source: string;
  target: string;
  strength: number;
  label: string;
}

export interface ResourceAllocation {
  time: number;
  capital: number;
  attention: number;
  energy: number;
}

export interface ShadowScenario {
  title: string;
  trigger: string;
  outcome: string;
  probability: number;
  riskLevel: 'LOW' | 'MED' | 'HIGH' | 'CRITICAL';
}

export interface Attractor {
  id: string;
  label: string;
  pullStrength: number;
  coordinates: { x: number; y: number };
  category: 'SYNTROPIC' | 'ENTROPIC' | 'NEUTRAL';
}

export interface SystemicRipple {
  target: string;
  effect: string;
  velocity: 'LOW' | 'MED' | 'HIGH';
  status: 'STABLE' | 'DISRUPTED' | 'SYNCHRONIZED';
}

export interface BlackBoxProbe {
  gap: string;
  causalLink: string;
  hiddenRisk: string;
  probabilityOfImpact: number;
}

export interface SentimentArbitrage {
  publicNarrative: string;
  causalReality: string;
  divergenceScore: number;
  arbitrageOpportunity: string;
}

export interface TrendMetrics {
  velocity: number; // 0-1 (Rate of change)
  acceleration: number; // 0-1 (Change in rate)
  momentum: number; // 0-1 (Mass * Velocity)
  volatility: number; // 0-1 (Predictability)
  saturationProbability: number; // 0-1
  spilloverPrediction: string;
  adoptionStage: 'INNOVATION' | 'EARLY_ADOPTION' | 'CHASM' | 'EARLY_MAINSTREAM' | 'LATE_MAINSTREAM' | 'LAGGARDS';
  wavePhase: 'EMERGENCE' | 'AMPLIFICATION' | 'PEAK' | 'SATURATION' | 'DECAY';
  estimatedHalfLife: string;
  archetype: 'FAD' | 'CYCLICAL' | 'STRUCTURAL_SHIFT' | 'BLACK_SWAN' | 'PARADIGM_SHIFT';
}

export interface IngestionSignal {
  source: string;
  volume: string;
  sentiment: number; // -1 to 1
  status: 'SYNCED' | 'DELAYED' | 'ANOMALY';
  relevance: number;
}

export interface AlertNotification {
  id: string;
  type: 'PRE-TREND' | 'SURGE' | 'RISK' | 'OPPORTUNITY';
  message: string;
  timestamp: string;
  confidence: number;
}

export interface StrategicSynthesis {
  executiveSummary: string;
  trendAnalysis: TrendMetrics;
  decisionTree: {
    nodes: CausalNode[];
    edges: CausalEdge[];
  };
  riskOptionalityTable: {
    risks: RiskEntry[];
    optionality: OptionalityEntry[];
  };
  actionTimeline: string[];
  warnings: string[];
  metrics: {
    syntropyScore: number;
    fragilityIndex: number;
    optionalityMetric: number;
    lindyForecast: string;
    legacyScore: number;
    sovereigntyRating: number;
    stochasticResonance: number;
    signalToNoiseRatio: number;
    zeroMoveBaseline: string;
  };
  temporalWindow: {
    startTime: string;
    endTime: string;
    impactVelocity: number;
    description: string;
  };
  internalModeling: {
    perspective: string;
    analysis: string;
    confidence: number;
    thoughtTrace?: string;
  }[];
  resourceAllocation: ResourceAllocation;
  keyLevers: string[];
  counterfactualAnalysis: string;
  shadowScenarios: ShadowScenario[];
  systemicRipples: SystemicRipple[];
  intelligenceFeed: string[];
  ingestionSignals: IngestionSignal[];
  alerts: AlertNotification[];
  narrativePivot: string;
  gravityWells: string[];
  phaseSpace: {
    attractors: Attractor[];
    resonanceFrequency: string;
  };
  blackBoxProbes: BlackBoxProbe[];
  sentimentArbitrage: SentimentArbitrage;
  groundingSources?: { title: string; uri: string; }[];
  geospatialHotspots?: { title: string; uri: string; location?: string }[];
  visualEvocationUrl?: string;
  kineticSimulationUrl?: string;
}

export interface RiskEntry {
  threat: string;
  impact: string;
  mitigation: string;
}

export interface OptionalityEntry {
  path: string;
  upside: string;
  trigger: string;
}

export type UserPersona = 'MARKETER' | 'TRADER' | 'RESEARCHER' | 'STRATEGIST';

export type ViewMode = 'DASHBOARD' | 'PREDICTION' | 'INGESTION' | 'SIMULATIONS' | 'PROBER' | 'GEOSPATIAL' | 'AUDIT' | 'LIVE';
