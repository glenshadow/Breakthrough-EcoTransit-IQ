import React, { useState, useRef, useEffect } from 'react';
import { PRESET_GRAPHQL_QUERIES } from '../data/mockData';
import {
  Code2,
  Play,
  Loader2,
  CheckCircle2,
  Clock,
  Layers,
  Database,
  Terminal,
  Copy,
  Check,
  Zap,
  HelpCircle
} from 'lucide-react';

export const GraphQLExplorer: React.FC = () => {
  const [activePresetIndex, setActivePresetIndex] = useState<number>(0);
  const [queryString, setQueryString] = useState<string>(PRESET_GRAPHQL_QUERIES[0].query);
  const [variablesJson, setVariablesJson] = useState<string>(PRESET_GRAPHQL_QUERIES[0].variables);
  const [responseResult, setResponseResult] = useState<any>(null);
  const [executionTimeMs, setExecutionTimeMs] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [activeSubTab, setActiveSubTab] = useState<'editor' | 'schema'>('editor');

  const queryTextareaRef = useRef<HTMLTextAreaElement>(null);
  const variablesTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (queryTextareaRef.current) {
      queryTextareaRef.current.style.height = 'auto';
      queryTextareaRef.current.style.height = `${queryTextareaRef.current.scrollHeight}px`;
    }
  }, [queryString, activeSubTab]);

  useEffect(() => {
    if (variablesTextareaRef.current) {
      variablesTextareaRef.current.style.height = 'auto';
      variablesTextareaRef.current.style.height = `${variablesTextareaRef.current.scrollHeight}px`;
    }
  }, [variablesJson, activeSubTab]);

  const handleRunQuery = async () => {
    setIsLoading(true);
    const startTime = Date.now();

    try {
      let parsedVars = {};
      try {
        if (variablesJson.trim()) {
          parsedVars = JSON.parse(variablesJson);
        }
      } catch (e) {
        console.warn('Variables JSON parse warning');
      }

      const res = await fetch('/api/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: queryString,
          variables: parsedVars
        })
      });

      const data = await res.json();
      setResponseResult(data);
      if (data.extensions?.executionTimeMs !== undefined) {
        setExecutionTimeMs(data.extensions.executionTimeMs);
      } else {
        setExecutionTimeMs(Date.now() - startTime);
      }
    } catch (err: any) {
      setResponseResult({
        errors: [{ message: err.message || 'GraphQL Query Execution Failed' }]
      });
      setExecutionTimeMs(Date.now() - startTime);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPreset = (index: number) => {
    setActivePresetIndex(index);
    setQueryString(PRESET_GRAPHQL_QUERIES[index].query);
    setVariablesJson(PRESET_GRAPHQL_QUERIES[index].variables);
  };

  const handleCopyResponse = () => {
    if (!responseResult) return;
    navigator.clipboard.writeText(JSON.stringify(responseResult, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Code2 className="w-4 h-4 text-blue-600" />
              <span>Unified Express / GraphQL API Sandbox</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">GraphQL Query Engine & Schema Explorer</h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              Inspect Breakthrough's core GraphQL resolvers powering global supply chain analytics, live freight lane queries, fuel market benchmarks, and automated route decarbonization mutations.
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-blue-50 p-3 rounded-xl border border-blue-200 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
            <div className="text-xs">
              <span className="text-slate-500 font-bold block">GraphQL Endpoint</span>
              <span className="font-mono text-blue-700 font-extrabold">POST /api/graphql</span>
            </div>
          </div>
        </div>

        {/* Sub-Tabs & Presets */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveSubTab('editor')}
              className={`flex-1 sm:flex-initial text-center px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeSubTab === 'editor'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Interactive Query Runner
            </button>
            <button
              onClick={() => setActiveSubTab('schema')}
              className={`flex-1 sm:flex-initial text-center px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeSubTab === 'schema'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              GraphQL Schema Types
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 w-full lg:w-auto">
            <span className="text-xs text-slate-500 font-bold mr-1">Preset Operations:</span>
            {PRESET_GRAPHQL_QUERIES.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectPreset(idx)}
                className={`w-full sm:w-auto text-left sm:text-center px-2.5 py-1.5 sm:py-1 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                  activePresetIndex === idx
                    ? 'bg-blue-50 text-blue-800 border border-blue-200 font-bold'
                    : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeSubTab === 'editor' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Query Editor Column (6 cols) */}
          <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-blue-600" />
                  <span>GraphQL Document</span>
                </span>
                <span className="text-[10px] text-slate-500 font-mono font-bold">syntax: graphql</span>
              </div>

              <textarea
                ref={queryTextareaRef}
                value={queryString}
                onChange={e => setQueryString(e.target.value)}
                className="w-full bg-[#0B132B] border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none leading-relaxed overflow-hidden"
                spellCheck={false}
              />

              <div className="pt-2">
                <span className="text-xs font-bold text-slate-700 block mb-1">Variables (JSON):</span>
                <textarea
                  ref={variablesTextareaRef}
                  value={variablesJson}
                  onChange={e => setVariablesJson(e.target.value)}
                  className="w-full bg-[#0B132B] border border-slate-800 rounded-xl p-2.5 font-mono text-xs text-amber-300 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none overflow-hidden"
                  spellCheck={false}
                />
              </div>
            </div>

            <button
              onClick={handleRunQuery}
              disabled={isLoading}
              className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                isLoading
                  ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Executing Resolvers...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white text-white" />
                  <span>Run GraphQL Query</span>
                </>
              )}
            </button>
          </div>

          {/* Response Inspector Column (6 cols) */}
          <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Database className="w-4 h-4 text-emerald-600" />
                    <span>Response Payload</span>
                  </span>
                  {executionTimeMs !== null && (
                    <span className="text-[11px] text-emerald-800 font-mono font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {executionTimeMs}ms
                    </span>
                  )}
                </div>

                {responseResult && (
                  <button
                    onClick={handleCopyResponse}
                    className="text-xs text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer font-bold"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy JSON'}</span>
                  </button>
                )}
              </div>

              {isLoading && (
                <div className="py-28 flex flex-col items-center justify-center text-center space-y-3">
                  <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                  <p className="text-xs text-slate-600 font-mono font-medium">Executing Node.js Express GraphQL Resolvers...</p>
                </div>
              )}

              {!isLoading && responseResult && (
                <pre className="mt-3 bg-[#0B132B] p-4 rounded-xl border border-slate-800 text-xs font-mono text-emerald-400 whitespace-pre-wrap break-words break-all leading-relaxed">
                  {JSON.stringify(responseResult, null, 2)}
                </pre>
              )}

              {!isLoading && !responseResult && (
                <div className="py-28 flex flex-col items-center justify-center text-center space-y-3 text-slate-500">
                  <Code2 className="w-12 h-12 text-slate-300" />
                  <p className="text-xs max-w-sm">
                    Click "Run GraphQL Query" to execute the selected document against Breakthrough's GraphQL API backend.
                  </p>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>GraphQL Engine: <strong className="text-slate-800 font-mono">Express GraphQL Schema</strong></span>
              <span className="text-emerald-700 font-bold">Sub-millisecond mock resolvers</span>
            </div>
          </div>
        </div>
      ) : (
        /* Schema Inspection View */
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="text-base font-black text-slate-900 flex items-center space-x-2">
              <Layers className="w-5 h-5 text-blue-600" />
              <span>GraphQL Schema Definition Language (SDL)</span>
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Declarative type definitions exposed by Breakthrough's unified API layer.
            </p>
          </div>

          <pre className="bg-[#0B132B] p-5 rounded-xl border border-slate-800 text-xs font-mono text-cyan-300 whitespace-pre-wrap break-words leading-relaxed">
{`type ShipmentLane {
  id: ID!
  laneCode: String!
  origin: CityLocation!
  destination: CityLocation!
  distanceMiles: Int!
  annualVolumeShipments: Int!
  currentMode: FreightMode!
  carbonIntensityGramsPerTonMile: Float!
  scope1TonsCO2: Float!
  scope2TonsCO2: Float!
  scope3TonsCO2: Float!
  totalCO2eTons: Float!
  primaryCarrier: String!
  smartWayCertified: Boolean!
  optimalMode: FreightMode!
  potentialCO2SavingsPct: Float!
  potentialCostSavingsPct: Float!
}

type FuelBenchmark {
  region: String!
  code: String!
  retailDieselAvg: Float!
  breakthroughFairPrice: Float!
  marketSpreadPerGal: Float!
  surchargeBenchmarkPct: Float!
}

enum FreightMode {
  Truckload
  LTL
  Intermodal
  Rail
  EV_Truck
}

type Query {
  lanes: [ShipmentLane!]!
  lane(id: ID!): ShipmentLane
  fuelBenchmarks(region: String): [FuelBenchmark!]!
  decarbonizationStrategies: [DecarbonizationStrategy!]!
}

type Mutation {
  optimizeLaneMode(laneId: ID!, targetMode: FreightMode!): LaneOptimizationPayload!
}`}
          </pre>
        </div>
      )}
    </div>
  );
};
