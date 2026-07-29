import {
  ShipmentLane,
  FuelBenchmark,
  CarrierPerformance,
  DecarbonizationStrategy,
  SystemArchitectureNode
} from '../types';

export const MOCK_LANES: ShipmentLane[] = [
  {
    id: 'lane-001',
    laneCode: 'GRB-ATL-01',
    origin: { city: 'Green Bay', state: 'WI', lat: 44.5192, lng: -88.0198 },
    destination: { city: 'Atlanta', state: 'GA', lat: 33.749, lng: -84.388 },
    distanceMiles: 885,
    annualVolumeShipments: 1420,
    avgCostPerShipment: 2450,
    currentMode: 'Truckload',
    carbonIntensityGramsPerTonMile: 161.8,
    scope1TonsCO2: 0,
    scope2TonsCO2: 0,
    scope3TonsCO2: 2480,
    totalCO2eTons: 2480,
    primaryCarrier: 'Schneider Sustainable Freight',
    smartWayCertified: true,
    fuelSurchargeVariancePct: +4.2,
    optimalMode: 'Intermodal',
    potentialCO2SavingsPct: 62.4,
    potentialCostSavingsPct: 18.5,
    lastOptimizedDate: '2026-07-20'
  },
  {
    id: 'lane-002',
    laneCode: 'CHI-LAX-02',
    origin: { city: 'Chicago', state: 'IL', lat: 41.8781, lng: -87.6298 },
    destination: { city: 'Los Angeles', state: 'CA', lat: 34.0522, lng: -118.2437 },
    distanceMiles: 2015,
    annualVolumeShipments: 3100,
    avgCostPerShipment: 4890,
    currentMode: 'Truckload',
    carbonIntensityGramsPerTonMile: 158.4,
    scope1TonsCO2: 0,
    scope2TonsCO2: 0,
    scope3TonsCO2: 12150,
    totalCO2eTons: 12150,
    primaryCarrier: 'JB Hunt EcoDrive',
    smartWayCertified: true,
    fuelSurchargeVariancePct: +8.1,
    optimalMode: 'Rail',
    potentialCO2SavingsPct: 74.2,
    potentialCostSavingsPct: 24.0,
    lastOptimizedDate: '2026-07-25'
  },
  {
    id: 'lane-003',
    laneCode: 'DAL-EWR-03',
    origin: { city: 'Dallas', state: 'TX', lat: 32.7767, lng: -96.797 },
    destination: { city: 'Newark', state: 'NJ', lat: 40.7357, lng: -74.1724 },
    distanceMiles: 1560,
    annualVolumeShipments: 2250,
    avgCostPerShipment: 3950,
    currentMode: 'Truckload',
    carbonIntensityGramsPerTonMile: 164.2,
    scope1TonsCO2: 0,
    scope2TonsCO2: 0,
    scope3TonsCO2: 7320,
    totalCO2eTons: 7320,
    primaryCarrier: 'Knight-Swift Green Fleet',
    smartWayCertified: true,
    fuelSurchargeVariancePct: -1.8,
    optimalMode: 'Intermodal',
    potentialCO2SavingsPct: 58.0,
    potentialCostSavingsPct: 16.2,
    lastOptimizedDate: '2026-07-18'
  },
  {
    id: 'lane-004',
    laneCode: 'MSP-SEA-04',
    origin: { city: 'Minneapolis', state: 'MN', lat: 44.9778, lng: -93.265 },
    destination: { city: 'Seattle', state: 'WA', lat: 47.6062, lng: -122.3321 },
    distanceMiles: 1680,
    annualVolumeShipments: 980,
    avgCostPerShipment: 4120,
    currentMode: 'Intermodal',
    carbonIntensityGramsPerTonMile: 52.1,
    scope1TonsCO2: 0,
    scope2TonsCO2: 0,
    scope3TonsCO2: 1010,
    totalCO2eTons: 1010,
    primaryCarrier: 'BNSF Railway Direct',
    smartWayCertified: true,
    fuelSurchargeVariancePct: -3.5,
    optimalMode: 'Intermodal',
    potentialCO2SavingsPct: 0.0, // Already optimized!
    potentialCostSavingsPct: 0.0,
    lastOptimizedDate: '2026-07-27'
  },
  {
    id: 'lane-005',
    laneCode: 'SAV-MEM-05',
    origin: { city: 'Savannah', state: 'GA', lat: 32.0809, lng: -81.0912 },
    destination: { city: 'Memphis', state: 'TN', lat: 35.1495, lng: -90.049 },
    distanceMiles: 610,
    annualVolumeShipments: 1850,
    avgCostPerShipment: 1720,
    currentMode: 'Truckload',
    carbonIntensityGramsPerTonMile: 159.0,
    scope1TonsCO2: 0,
    scope2TonsCO2: 0,
    scope3TonsCO2: 2230,
    totalCO2eTons: 2230,
    primaryCarrier: 'FedEx Freight Logistics',
    smartWayCertified: false,
    fuelSurchargeVariancePct: +6.4,
    optimalMode: 'EV_Truck',
    potentialCO2SavingsPct: 88.5,
    potentialCostSavingsPct: 12.8,
    lastOptimizedDate: '2026-07-10'
  }
];

export const MOCK_FUEL_BENCHMARKS: FuelBenchmark[] = [
  {
    region: 'Midwest PADD 2 (HQ Core)',
    code: 'PADD-2',
    retailDieselAvg: 3.84,
    breakthroughFairPrice: 3.58,
    marketSpreadPerGal: -0.26,
    surchargeBenchmarkPct: 17.8,
    monthlyTrends: [
      { month: 'Feb', retailPrice: 4.12, breakthroughPrice: 3.85, savingsPerMile: 0.045 },
      { month: 'Mar', retailPrice: 4.05, breakthroughPrice: 3.79, savingsPerMile: 0.043 },
      { month: 'Apr', retailPrice: 3.98, breakthroughPrice: 3.72, savingsPerMile: 0.043 },
      { month: 'May', retailPrice: 3.91, breakthroughPrice: 3.65, savingsPerMile: 0.043 },
      { month: 'Jun', retailPrice: 3.88, breakthroughPrice: 3.61, savingsPerMile: 0.045 },
      { month: 'Jul', retailPrice: 3.84, breakthroughPrice: 3.58, savingsPerMile: 0.043 }
    ]
  },
  {
    region: 'Gulf Coast PADD 3',
    code: 'PADD-3',
    retailDieselAvg: 3.62,
    breakthroughFairPrice: 3.41,
    marketSpreadPerGal: -0.21,
    surchargeBenchmarkPct: 15.6,
    monthlyTrends: [
      { month: 'Feb', retailPrice: 3.90, breakthroughPrice: 3.68, savingsPerMile: 0.037 },
      { month: 'Mar', retailPrice: 3.85, breakthroughPrice: 3.62, savingsPerMile: 0.038 },
      { month: 'Apr', retailPrice: 3.78, breakthroughPrice: 3.55, savingsPerMile: 0.038 },
      { month: 'May', retailPrice: 3.71, breakthroughPrice: 3.49, savingsPerMile: 0.037 },
      { month: 'Jun', retailPrice: 3.65, breakthroughPrice: 3.44, savingsPerMile: 0.035 },
      { month: 'Jul', retailPrice: 3.62, breakthroughPrice: 3.41, savingsPerMile: 0.035 }
    ]
  },
  {
    region: 'West Coast PADD 5',
    code: 'PADD-5',
    retailDieselAvg: 4.65,
    breakthroughFairPrice: 4.28,
    marketSpreadPerGal: -0.37,
    surchargeBenchmarkPct: 24.2,
    monthlyTrends: [
      { month: 'Feb', retailPrice: 4.95, breakthroughPrice: 4.55, savingsPerMile: 0.067 },
      { month: 'Mar', retailPrice: 4.88, breakthroughPrice: 4.49, savingsPerMile: 0.065 },
      { month: 'Apr', retailPrice: 4.80, breakthroughPrice: 4.42, savingsPerMile: 0.063 },
      { month: 'May', retailPrice: 4.75, breakthroughPrice: 4.38, savingsPerMile: 0.062 },
      { month: 'Jun', retailPrice: 4.70, breakthroughPrice: 4.32, savingsPerMile: 0.063 },
      { month: 'Jul', retailPrice: 4.65, breakthroughPrice: 4.28, savingsPerMile: 0.062 }
    ]
  }
];

export const MOCK_CARRIERS: CarrierPerformance[] = [
  {
    id: 'c-101',
    name: 'Schneider Sustainable Freight',
    smartWayCategory: 'High Performer',
    activeFleetSize: 9400,
    alternativeFuelRatioPct: 28.5,
    onTimeDeliveryRatePct: 98.4,
    avgScope3IntensityGrams: 142.0,
    contractedLanesCount: 42
  },
  {
    id: 'c-102',
    name: 'JB Hunt EcoDrive',
    smartWayCategory: 'High Performer',
    activeFleetSize: 12500,
    alternativeFuelRatioPct: 34.0,
    onTimeDeliveryRatePct: 99.1,
    avgScope3IntensityGrams: 128.5,
    contractedLanesCount: 68
  },
  {
    id: 'c-103',
    name: 'BNSF Railway Direct',
    smartWayCategory: 'High Performer',
    activeFleetSize: 8200, // Locomotives
    alternativeFuelRatioPct: 15.0, // Biodiesel blends
    onTimeDeliveryRatePct: 96.8,
    avgScope3IntensityGrams: 48.2, // Ultra low rail emission
    contractedLanesCount: 29
  },
  {
    id: 'c-104',
    name: 'Knight-Swift Green Fleet',
    smartWayCategory: 'Medium Performer',
    activeFleetSize: 18000,
    alternativeFuelRatioPct: 12.0,
    onTimeDeliveryRatePct: 97.2,
    avgScope3IntensityGrams: 162.4,
    contractedLanesCount: 85
  }
];

export const MOCK_DECARBONIZATION_STRATEGIES: DecarbonizationStrategy[] = [
  {
    id: 'strat-01',
    title: 'High-Volume Intermodal Modal Shift (CHI -> LAX & GRB -> ATL)',
    impactCategory: 'Modal Shift',
    co2ReductionTonsYearly: 10580,
    estimatedCostSavingsUsdYearly: 3240000,
    implementationComplexity: 'Medium',
    executiveSummary: 'Transition 70% of long-haul solo truckload capacity on key corridors over 1,000 miles to Class 1 Railroad intermodal service.',
    actionableSteps: [
      'Lock in priority intermodal ramp contracts with BNSF and Union Pacific',
      'Update GraphQL route engine default recommendations for lanes > 800 miles',
      'Align carrier scorecard metrics to reward intermodal booking compliance'
    ],
    gcpPipelineComponent: 'BigQuery Freight Analytics + GraphQL Resolver'
  },
  {
    id: 'strat-02',
    title: 'Fair-Market Fuel Surcharge Recalibration',
    impactCategory: 'Fuel Optimization',
    co2ReductionTonsYearly: 1200,
    estimatedCostSavingsUsdYearly: 1850000,
    implementationComplexity: 'Low',
    executiveSummary: 'Replace static DOE national average fuel surcharges with Breakthrough daily market-based pricing, removing artificial carrier margin inflation.',
    actionableSteps: [
      'Ingest daily PADD fuel rack pricing streams into Postgres via Node worker',
      'Execute automated dbt transformations to recalculate exact lane fuel burn',
      'Publish real-time fuel surcharge index via GraphQL query'
    ],
    gcpPipelineComponent: 'dbt Pipeline + Cloud SQL Postgres'
  },
  {
    id: 'strat-03',
    title: 'Short-Haul Corridor Fleet Electrification (SAV -> MEM)',
    impactCategory: 'Fleet Electrification',
    co2ReductionTonsYearly: 1970,
    estimatedCostSavingsUsdYearly: 480000,
    implementationComplexity: 'High',
    executiveSummary: 'Deploy Class 8 Heavy-Duty Electric Trucks on regional dedicated shuttles under 300 miles, leveraging port charging infrastructure.',
    actionableSteps: [
      'Partner with SmartWay certified EV carriers for Savannah port drayage',
      'Map charging dwell time into transit duration algorithms',
      'Track Scope 2 grid carbon intensity offset vs Scope 1 diesel burn'
    ],
    gcpPipelineComponent: 'GCP Monitoring + Node Microservices'
  }
];

export const MOCK_SYSTEM_NODES: SystemArchitectureNode[] = [
  {
    id: 'sys-fastapi',
    name: 'Python FastAPI Microservice',
    type: 'Backend Service',
    technology: 'Python 3.11 / FastAPI / asyncpg',
    healthStatus: 'healthy',
    implementationStatus: 'simulated',
    runtimeContext: 'Simulated / TypeScript Ported',
    statusExplanation: 'In enterprise production, PADD fuel recovery calculations & GLEC carbon algorithms run in a dedicated Python 3.11 / FastAPI microservice. In this web container environment, the mathematical logic is executed directly in Node/TypeScript to ensure zero-latency response times without requiring an external Python process.',
    p99LatencyMs: 14,
    throughputPerMin: 18500,
    description: 'High-performance Python backend calculation engine executing real-time PADD Fuel Recovery™ index algorithms, GLEC emissions factors, and Cloud SQL queries.',
    upstreamIds: ['sys-frontend', 'sys-graphql'],
    downstreamIds: ['sys-postgres']
  },
  {
    id: 'sys-graphql',
    name: 'GraphQL API Gateway',
    type: 'Backend Service',
    technology: 'Node.js / Express / GraphQL Schema',
    healthStatus: 'healthy',
    implementationStatus: 'real',
    runtimeContext: 'Live Express & Client Resolver',
    statusExplanation: 'Fully functional GraphQL execution environment! Supports live query parsing, variables, and mutations via both client-side resolvers and the Express API server at /api/graphql.',
    p99LatencyMs: 18,
    throughputPerMin: 14200,
    description: 'Central unified API layer orchestrating real-time lane queries, fuel price estimations, and carbon ledger mutations.',
    upstreamIds: ['sys-frontend', 'sys-copilot'],
    downstreamIds: ['sys-postgres', 'sys-bigquery', 'sys-fastapi']
  },
  {
    id: 'sys-postgres',
    name: 'Transactional Freight DB',
    type: 'Analytics Storage',
    technology: 'Cloud SQL Postgres 15',
    healthStatus: 'healthy',
    implementationStatus: 'simulated',
    runtimeContext: 'In-Memory Data Store',
    statusExplanation: 'Simulates a Cloud SQL Postgres 15 relational database. Carrier contracts, shipment manifests, and lane benchmarks are served from structured in-memory state and local state rather than a live provisioned GCP Cloud SQL instance.',
    p99LatencyMs: 6,
    throughputPerMin: 32000,
    description: 'High-availability relational store maintaining carrier contracts, shipment manifests, lane definitions, and user settings.',
    upstreamIds: ['sys-graphql', 'sys-fastapi'],
    downstreamIds: ['sys-dbt']
  },
  {
    id: 'sys-bigquery',
    name: 'Global Supply Chain Warehouse',
    type: 'Analytics Storage',
    technology: 'Google BigQuery',
    healthStatus: 'healthy',
    implementationStatus: 'simulated',
    runtimeContext: 'Simulated Data Lake',
    statusExplanation: 'Demonstrates a petabyte-scale BigQuery analytical data warehouse for EPA SmartWay factors and telemetric GPS route logs. Aggregations and analytical queries are calculated in JS rather than executing live GCP BigQuery API queries.',
    p99LatencyMs: 85,
    throughputPerMin: 4800,
    description: 'Columnar analytical warehouse processing petabytes of telemetric GPS routes, EPA SmartWay factors, and historical diesel indices.',
    upstreamIds: ['sys-dbt', 'sys-graphql'],
    downstreamIds: ['sys-copilot']
  },
  {
    id: 'sys-dbt',
    name: 'dbt Data Transformation Pipeline',
    type: 'Data Pipeline',
    technology: 'dbt Cloud / Python / SQL',
    healthStatus: 'healthy',
    implementationStatus: 'simulated',
    runtimeContext: 'Simulated Pipeline',
    statusExplanation: 'Represents the automated dbt Cloud transformation pipeline that models raw GPS data into standardized Scope 1-3 carbon accounting models. Data transformation steps are demonstrated via client/server JS algorithms.',
    p99LatencyMs: 240,
    throughputPerMin: 60,
    description: 'Automated data modeling pipeline converting raw GPS telemetry and fuel market receipts into standardized Scope 1-3 carbon accounting models.',
    upstreamIds: ['sys-postgres'],
    downstreamIds: ['sys-bigquery']
  },
  {
    id: 'sys-copilot',
    name: 'Gemini Decarbonization AI Advisor',
    type: 'Backend Service',
    technology: '@google/genai (Gemini 2.5 Flash)',
    healthStatus: 'healthy',
    implementationStatus: 'real',
    runtimeContext: 'Live Server-Side Gemini API',
    statusExplanation: 'Fully integrated live Google Gemini API using @google/genai running through the Node/Express backend server (/api/copilot). It processes live prompt inputs, queries data context, and streams real AI responses.',
    p99LatencyMs: 340,
    throughputPerMin: 1200,
    description: 'Server-side AI engine providing executive decarbonization strategies, lane anomaly diagnostics, and fuel hedging recommendations.',
    upstreamIds: ['sys-frontend'],
    downstreamIds: ['sys-bigquery']
  },
  {
    id: 'sys-infra',
    name: 'Infrastructure & Provisioning',
    type: 'Cloud Infrastructure',
    technology: 'GCP / Cloud Run / Docker / Terraform',
    healthStatus: 'healthy',
    implementationStatus: 'real',
    runtimeContext: 'Live GCP Cloud Run Container',
    statusExplanation: 'The application is actively executing inside a live GCP Cloud Run container. The accompanying Terraform HCL scripts, Docker multi-stage builds, and VPC network definitions provide full multi-region production deployment blueprints.',
    p99LatencyMs: 2,
    throughputPerMin: 100000,
    description: 'Declarative Terraform codebases managing Cloud Run v2 container instances, multi-stage Docker builds, VPC security guardrails, and IAM service accounts.',
    upstreamIds: [],
    downstreamIds: ['sys-graphql', 'sys-fastapi', 'sys-postgres', 'sys-bigquery']
  },
  {
    id: 'sys-monitoring',
    name: 'GCP Observability & Monitoring',
    type: 'Cloud Infrastructure',
    technology: 'GCP Cloud Operations Suite',
    healthStatus: 'healthy',
    implementationStatus: 'simulated',
    runtimeContext: 'Simulated Telemetry',
    statusExplanation: 'System metrics (p99 latency, throughput per minute, SLA uptime, error rate counters) are simulated telemetry designed to demonstrate production observability dashboards without streaming live Cloud Operations API metrics.',
    p99LatencyMs: 4,
    throughputPerMin: 65000,
    description: 'Centralized observability suite collecting structured JSON log streams, Cloud Run vCPU/RAM profiling metrics, and SLO alerting rules.',
    upstreamIds: ['sys-infra', 'sys-fastapi', 'sys-graphql'],
    downstreamIds: []
  }
];

export const PRESET_GRAPHQL_QUERIES = [
  {
    name: 'Get All Freight Lanes & Carbon Footprint',
    query: `query GetFreightLanes {
  lanes {
    id
    laneCode
    origin { city state }
    destination { city state }
    distanceMiles
    annualVolumeShipments
    currentMode
    totalCO2eTons
    optimalMode
    potentialCO2SavingsPct
    potentialCostSavingsPct
  }
}`,
    variables: `{}`
  },
  {
    name: 'Get Fuel Market Benchmarks & Spreads',
    query: `query GetFuelBenchmarks($region: String) {
  fuelBenchmarks(region: $region) {
    region
    code
    retailDieselAvg
    breakthroughFairPrice
    marketSpreadPerGal
    surchargeBenchmarkPct
  }
}`,
    variables: `{\n  "region": "PADD-2"\n}`
  },
  {
    name: 'Get Decarbonization Strategies',
    query: `query GetDecarbonizationStrategies {
  decarbonizationStrategies {
    id
    title
    impactCategory
    co2ReductionTonsYearly
    estimatedCostSavingsUsdYearly
    implementationComplexity
    actionableSteps
  }
}`,
    variables: `{}`
  },
  {
    name: 'Mutation: Optimize Lane Mode & Calculate Savings',
    query: `mutation OptimizeLaneMode($laneId: String!, $targetMode: String!) {
  optimizeLaneMode(laneId: $laneId, targetMode: $targetMode) {
    laneId
    previousMode
    newMode
    newTotalCO2eTons
    annualCO2ReductionTons
    annualCostSavingsUsd
    success
  }
}`,
    variables: `{\n  "laneId": "lane-001",\n  "targetMode": "Intermodal"\n}`
  }
];
