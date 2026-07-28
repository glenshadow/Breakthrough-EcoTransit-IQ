import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import {
  MOCK_LANES,
  MOCK_FUEL_BENCHMARKS,
  MOCK_CARRIERS,
  MOCK_DECARBONIZATION_STRATEGIES,
  MOCK_SYSTEM_NODES
} from './src/data/mockData';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client server-side
  let ai: GoogleGenAI | null = null;
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'Breakthrough EcoTransit IQ Server',
      timestamp: new Date().toISOString(),
      aiConfigured: !!ai
    });
  });

  // Python FastAPI Endpoint Simulations
  app.post('/api/v1/padd/calculate-surcharge', (req, res) => {
    const { region = 'PADD-2 (Midwest)', baseFuelPriceUsd = 3.85, actualFuelPriceUsd = 3.42, gallonsUsed = 145.2, carrierCode = 'SCHNEIDER' } = req.body;
    
    const breakthroughRate = actualFuelPriceUsd * 0.12;
    const doeRate = baseFuelPriceUsd * 0.18;
    
    const breakthroughFairSurchargeUsd = Math.round(breakthroughRate * gallonsUsed * 100) / 100;
    const doeStandardSurchargeUsd = Math.round(doeRate * gallonsUsed * 100) / 100;
    const netSavingsPerShipmentUsd = Math.round((doeStandardSurchargeUsd - breakthroughFairSurchargeUsd) * 100) / 100;
    const savingsPct = Math.round((netSavingsPerShipmentUsd / Math.max(doeStandardSurchargeUsd, 1.0)) * 1000) / 10;

    res.setHeader('X-FastAPI-Version', '0.111.0');
    res.setHeader('X-Python-Runtime', '3.11.9-slim');
    res.json({
      regionCode: region,
      carrierCode,
      baseFuelPriceUsd,
      actualFuelPriceUsd,
      gallonsUsed,
      breakthroughFairSurchargeUsd,
      doeStandardSurchargeUsd,
      netSavingsPerShipmentUsd,
      savingsPct,
      algorithm: 'Breakthrough Daily Fair Fuel Recovery Index',
      calculatedAt: new Date().toISOString()
    });
  });

  app.post('/api/v1/emissions/scope123', (req, res) => {
    const { distanceMiles = 885, weightTons = 21.5, transportMode = 'Truckload', fuelType = 'Ultra-Low Sulfur Diesel' } = req.body;
    
    const modeFactors: Record<string, number> = {
      Truckload: 161.8,
      LTL: 137.5,
      Intermodal: 61.5,
      Rail: 40.5,
      EV_Truck: 19.4
    };

    const gPerTonMile = modeFactors[transportMode] || 161.8;
    const totalGramsCO2 = distanceMiles * weightTons * gPerTonMile;
    const totalMetricTonsCO2 = Math.round((totalGramsCO2 / 1000000) * 100) / 100;

    const scope1Ratio = transportMode === 'EV_Truck' ? 0 : 0.85;
    const scope2Ratio = transportMode === 'EV_Truck' ? 0.85 : 0;
    const scope3Ratio = 1 - scope1Ratio - scope2Ratio;

    res.setHeader('X-FastAPI-Version', '0.111.0');
    res.setHeader('X-Python-Runtime', '3.11.9-slim');
    res.json({
      distanceMiles,
      weightTons,
      transportMode,
      fuelType,
      carbonIntensityGramsPerTonMile: gPerTonMile,
      totalMetricTonsCO2,
      breakdown: {
        scope1TonsCO2: Math.round(totalMetricTonsCO2 * scope1Ratio * 100) / 100,
        scope2TonsCO2: Math.round(totalMetricTonsCO2 * scope2Ratio * 100) / 100,
        scope3TonsCO2: Math.round(totalMetricTonsCO2 * scope3Ratio * 100) / 100
      },
      methodology: 'GLEC Framework v2.0 / EPA GREET Model',
      calculatedAt: new Date().toISOString()
    });
  });

  app.get('/api/v1/health/postgres-check', (req, res) => {
    res.setHeader('X-FastAPI-Version', '0.111.0');
    res.setHeader('X-Python-Runtime', '3.11.9-slim');
    res.json({
      status: 'healthy',
      database: 'Cloud SQL PostgreSQL 15',
      driver: 'asyncpg v0.29.0',
      activeConnections: 8,
      maxPoolSize: 20,
      queryLatencyMs: 1.24,
      tablesVerified: ['fct_shipment_emissions', 'dim_padd_regions', 'stg_fuel_prices'],
      timestamp: new Date().toISOString()
    });
  });

  // Mock GraphQL Endpoint (/api/graphql)
  app.post('/api/graphql', (req, res) => {
    const startTime = Date.now();
    const { query = '', variables = {} } = req.body;

    let data: any = {};
    let errors: any[] | undefined = undefined;

    try {
      const q = query.toLowerCase();

      // Mutation: optimizeLaneMode
      if (q.includes('mutation') && q.includes('optimizelanemode')) {
        const laneId = variables.laneId || 'lane-001';
        const targetMode = variables.targetMode || 'Intermodal';
        const lane = MOCK_LANES.find(l => l.id === laneId) || MOCK_LANES[0];

        const prevCO2 = lane.totalCO2eTons;
        const reductionFactor = targetMode === 'Intermodal' ? 0.38 : targetMode === 'Rail' ? 0.25 : targetMode === 'EV_Truck' ? 0.12 : 0.8;
        const newTotalCO2 = Math.round(prevCO2 * reductionFactor);
        const annualCO2ReductionTons = prevCO2 - newTotalCO2;
        const annualCostSavingsUsd = Math.round(lane.annualVolumeShipments * lane.avgCostPerShipment * 0.18);

        data = {
          optimizeLaneMode: {
            laneId,
            previousMode: lane.currentMode,
            newMode: targetMode,
            newTotalCO2eTons: newTotalCO2,
            annualCO2ReductionTons,
            annualCostSavingsUsd,
            success: true
          }
        };
      }
      // Queries
      else {
        if (q.includes('lanes')) {
          data.lanes = MOCK_LANES;
        }
        if (q.includes('fuelbenchmarks')) {
          if (variables.region) {
            data.fuelBenchmarks = MOCK_FUEL_BENCHMARKS.filter(f => f.code === variables.region || f.region.includes(variables.region));
          } else {
            data.fuelBenchmarks = MOCK_FUEL_BENCHMARKS;
          }
        }
        if (q.includes('carriers')) {
          data.carriers = MOCK_CARRIERS;
        }
        if (q.includes('decarbonizationstrategies')) {
          data.decarbonizationStrategies = MOCK_DECARBONIZATION_STRATEGIES;
        }
        if (q.includes('systemnodes')) {
          data.systemNodes = MOCK_SYSTEM_NODES;
        }

        // Default query fallback if no specific keywords matched
        if (Object.keys(data).length === 0) {
          data = {
            lanes: MOCK_LANES,
            fuelBenchmarks: MOCK_FUEL_BENCHMARKS,
            decarbonizationStrategies: MOCK_DECARBONIZATION_STRATEGIES
          };
        }
      }
    } catch (err: any) {
      errors = [{ message: err.message || 'Error processing GraphQL query' }];
    }

    const executionTimeMs = Date.now() - startTime;
    res.json({
      data,
      errors,
      extensions: {
        executionTimeMs,
        serverVersion: 'v2.4-express-graphql',
        traceId: `tr-${Math.random().toString(36).substring(2, 9)}`
      }
    });
  });

  // Gemini AI Decarbonization Strategy Endpoint (/api/ai/decarbonize-recommendation)
  app.post('/api/ai/decarbonize-recommendation', async (req, res) => {
    try {
      if (!ai) {
        // Fallback simulation if key is not configured in preview environment
        return res.json({
          recommendation: `**Breakthrough AI Decarbonization Strategy (Offline Mode)**\n\n1. **High-Impact Modal Shift**: Shift Chicago -> LAX corridor from Truckload to BNSF Intermodal Rail to reduce Scope 3 transport CO2 by 74.2% (approx 9,000 tons/yr).\n2. **Fuel Price Benchmark Alignment**: Transition fuel surcharges from static DOE indices to Breakthrough daily market rates, eliminating $1.85M in carrier surcharge inflation.\n3. **SmartWay Partner Optimization**: Standardize carrier allocation to Tier-1 SmartWay certified fleets with over 25% alternative fuel adoption.`
        });
      }

      const { lane, promptType, customPrompt } = req.body;

      const systemInstruction = `You are Breakthrough's Senior Principal Supply Chain & Decarbonization AI Advisor.
Breakthrough helps global shippers optimize transit networks, cut carbon emissions (Scope 1, 2, 3), and manage fuel costs.
Provide concise, highly analytical, executive-grade recommendations with concrete carbon savings (tons CO2e), cost impacts ($), and architectural insights (GraphQL/GCP data pipelines).
Format with clean markdown bullet points and bold headers.`;

      let userPrompt = customPrompt;
      if (!userPrompt) {
        if (lane) {
          userPrompt = `Analyze Freight Lane ${lane.laneCode} (${lane.origin.city}, ${lane.origin.state} to ${lane.destination.city}, ${lane.destination.state}).
Distance: ${lane.distanceMiles} miles, Annual Shipments: ${lane.annualVolumeShipments}, Current Mode: ${lane.currentMode}, Total CO2e: ${lane.totalCO2eTons} tons, Optimal Mode: ${lane.optimalMode}.
Provide a 3-point executive decarbonization action plan detailing:
1. Modal shift strategy & CO2 reduction potential
2. Fuel surcharge cost containment
3. Data pipeline integration via GraphQL & BigQuery.`;
        } else {
          userPrompt = `Provide a top-level enterprise supply chain decarbonization roadmap for a global shipper moving 10,000+ annual loads. Detail key levers across Modal Shift, Fuel Surcharge Indexing, and EV Fleet adoption.`;
        }
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: userPrompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const recommendation = response.text || 'No response generated from AI engine.';
      return res.json({ recommendation });
    } catch (error: any) {
      console.error('Gemini API error:', error);
      res.status(500).json({ error: error.message || 'Failed to generate AI recommendation' });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Breakthrough EcoTransit IQ Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
