export type FreightMode = 'Truckload' | 'LTL' | 'Intermodal' | 'Rail' | 'EV_Truck';

export interface ShipmentLane {
  id: string;
  laneCode: string;
  origin: {
    city: string;
    state: string;
    lat: number;
    lng: number;
  };
  destination: {
    city: string;
    state: string;
    lat: number;
    lng: number;
  };
  distanceMiles: number;
  annualVolumeShipments: number;
  avgCostPerShipment: number;
  currentMode: FreightMode;
  carbonIntensityGramsPerTonMile: number;
  scope1TonsCO2: number;
  scope2TonsCO2: number;
  scope3TonsCO2: number;
  totalCO2eTons: number;
  primaryCarrier: string;
  smartWayCertified: boolean;
  fuelSurchargeVariancePct: number;
  optimalMode: FreightMode;
  potentialCO2SavingsPct: number;
  potentialCostSavingsPct: number;
  lastOptimizedDate: string;
}

export interface FuelBenchmark {
  region: string;
  code: string;
  retailDieselAvg: number; // e.g. $3.89/gal
  breakthroughFairPrice: number; // e.g. $3.62/gal
  marketSpreadPerGal: number; // e.g. -$0.27/gal
  surchargeBenchmarkPct: number; // e.g. 18.4%
  monthlyTrends: {
    month: string;
    retailPrice: number;
    breakthroughPrice: number;
    savingsPerMile: number;
  }[];
}

export interface CarrierPerformance {
  id: string;
  name: string;
  smartWayCategory: 'High Performer' | 'Medium Performer' | 'Standard';
  activeFleetSize: number;
  alternativeFuelRatioPct: number; // % CNG / Electric / Biofuel
  onTimeDeliveryRatePct: number;
  avgScope3IntensityGrams: number;
  contractedLanesCount: number;
}

export interface DecarbonizationStrategy {
  id: string;
  title: string;
  impactCategory: 'Modal Shift' | 'Fuel Optimization' | 'Fleet Electrification' | 'Network Consolidation';
  co2ReductionTonsYearly: number;
  estimatedCostSavingsUsdYearly: number;
  implementationComplexity: 'Low' | 'Medium' | 'High';
  executiveSummary: string;
  actionableSteps: string[];
  gcpPipelineComponent: string;
}

export interface SystemArchitectureNode {
  id: string;
  name: string;
  type: 'Backend Service' | 'Data Pipeline' | 'Cloud Infrastructure' | 'Frontend Interface' | 'Analytics Storage';
  technology: string; // e.g., 'Node.js / Express', 'GraphQL', 'Google BigQuery', 'dbt', 'Terraform', 'Postgres'
  healthStatus: 'healthy' | 'degraded' | 'syncing';
  implementationStatus: 'real' | 'simulated';
  runtimeContext: string;
  statusExplanation: string;
  p99LatencyMs: number;
  throughputPerMin: number;
  description: string;
  upstreamIds: string[];
  downstreamIds: string[];
}

export interface GraphQLQueryState {
  queryString: string;
  variablesJson: string;
  responseResult: any;
  isLoading: boolean;
  executionTimeMs?: number;
  error?: string;
}
