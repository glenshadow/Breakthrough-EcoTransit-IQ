import React, { useState, useRef, useEffect } from 'react';
import {
  Database,
  GitBranch,
  Play,
  Terminal,
  CheckCircle2,
  FileCode,
  Layers,
  Search,
  RefreshCw,
  Table,
  Workflow,
  Sparkles,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const DbtBigQueryHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dag' | 'sql' | 'dbt_models' | 'schema'>('dag');
  const [isExecutingDbt, setIsExecutingDbt] = useState(false);
  const [dbtLogOutput, setDbtLogOutput] = useState<string[] | null>(null);
  const [selectedModel, setSelectedModel] = useState<'fct_shipment_emissions' | 'dim_padd_regions' | 'stg_fuel_prices'>('fct_shipment_emissions');

  // SQL Runner state
  const [sqlQuery, setSqlQuery] = useState<string>(`-- BigQuery SQL: Scope 1-3 Carbon Emissions by Mode & PADD Region
SELECT 
  lane_code,
  origin_state,
  destination_state,
  current_mode,
  annual_volume_shipments,
  total_co2e_tons,
  ROUND(total_co2e_tons / NULLIF(annual_volume_shipments, 0), 2) AS co2_tons_per_shipment,
  potential_co2_savings_pct
FROM \`breakthrough_analytics.fct_shipment_emissions\`
WHERE current_mode = 'Truckload'
ORDER BY total_co2e_tons DESC
LIMIT 5;`);

  const [isExecutingQuery, setIsExecutingQuery] = useState(false);
  const [queryResult, setQueryResult] = useState<any>(null);

  const sqlQueryTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (sqlQueryTextareaRef.current) {
      sqlQueryTextareaRef.current.style.height = 'auto';
      sqlQueryTextareaRef.current.style.height = `${sqlQueryTextareaRef.current.scrollHeight}px`;
    }
  }, [sqlQuery, activeTab]);

  const handleRunDbtPipeline = () => {
    setIsExecutingDbt(true);
    setDbtLogOutput([]);

    const logs = [
      '09:36:12  Running with dbt=1.7.4',
      '09:36:12  Found 12 models, 24 tests, 4 seeds, 2 sources',
      '09:36:13  Concurrency: 4 threads (target=\'prod_bigquery\')',
      '09:36:13  ',
      '09:36:13  1 of 3 START sql view model breakthrough_staging.stg_fuel_prices ......... [RUN]',
      '09:36:14  1 of 3 OK created sql view model breakthrough_staging.stg_fuel_prices .... [CREATE VIEW in 0.82s]',
      '09:36:14  2 of 3 START sql table model breakthrough_marts.dim_padd_regions ......... [RUN]',
      '09:36:15  2 of 3 OK created sql table model breakthrough_marts.dim_padd_regions .... [CREATE TABLE in 1.14s]',
      '09:36:15  3 of 3 START sql incremental model breakthrough_marts.fct_shipment_emissions .. [RUN]',
      '09:36:16  3 of 3 OK created sql incremental model breakthrough_marts.fct_shipment_emissions [MERGE 1,420 rows in 1.35s]',
      '09:36:16  ',
      '09:36:16  Running 3 data quality tests...',
      '09:36:17  PASS test unique_fct_shipment_emissions_lane_id ............................. [PASS in 0.41s]',
      '09:36:17  PASS test not_null_fct_shipment_emissions_total_co2e_tons ..................... [PASS in 0.38s]',
      '09:36:17  PASS test accepted_values_fct_shipment_emissions_current_mode ................. [PASS in 0.35s]',
      '09:36:17  ',
      '09:36:17  Finished running 3 models, 3 tests in 0 hours 0 minutes and 5.21 seconds.',
      '09:36:17  Completed successfully! BigQuery tables updated.'
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < logs.length) {
        setDbtLogOutput(prev => [...(prev || []), logs[i]]);
        i++;
      } else {
        clearInterval(interval);
        setIsExecutingDbt(false);
      }
    }, 180);
  };

  const handleRunQuery = () => {
    setIsExecutingQuery(true);
    setQueryResult(null);

    setTimeout(() => {
      setQueryResult({
        bytesBilled: '24.5 MB',
        executionTimeMs: 142,
        slotMs: 380,
        columns: ['lane_code', 'origin_state', 'destination_state', 'current_mode', 'annual_volume_shipments', 'total_co2e_tons', 'co2_tons_per_shipment', 'potential_co2_savings_pct'],
        rows: [
          { lane_code: 'CHI-LAX-02', origin_state: 'IL', destination_state: 'CA', current_mode: 'Truckload', annual_volume_shipments: 3100, total_co2e_tons: 12150, co2_tons_per_shipment: 3.92, potential_co2_savings_pct: 74.2 },
          { lane_code: 'DAL-EWR-03', origin_state: 'TX', destination_state: 'NJ', current_mode: 'Truckload', annual_volume_shipments: 2250, total_co2e_tons: 6840, co2_tons_per_shipment: 3.04, potential_co2_savings_pct: 61.8 },
          { lane_code: 'GRB-ATL-01', origin_state: 'WI', destination_state: 'GA', current_mode: 'Truckload', annual_volume_shipments: 1420, total_co2e_tons: 2480, co2_tons_per_shipment: 1.75, potential_co2_savings_pct: 62.4 },
          { lane_code: 'LAX-SEA-04', origin_state: 'CA', destination_state: 'WA', current_mode: 'Truckload', annual_volume_shipments: 1800, total_co2e_tons: 3520, co2_tons_per_shipment: 1.96, potential_co2_savings_pct: 58.0 }
        ]
      });
      setIsExecutingQuery(false);
    }, 600);
  };

  const modelCodeMap = {
    fct_shipment_emissions: `-- models/marts/fct_shipment_emissions.sql
{{ config(
    materialized = 'incremental',
    unique_key = 'lane_id',
    partition_by = {
      'field': 'calculated_at',
      'data_type': 'timestamp',
      'granularity': 'day'
    },
    cluster_by = ['current_mode', 'padd_region']
) }}

WITH stg_shipments AS (
    SELECT * FROM {{ ref('stg_shipment_telemetry') }}
),
padd_benchmarks AS (
    SELECT * FROM {{ ref('dim_padd_regions') }}
)

SELECT
    s.lane_id,
    s.lane_code,
    s.origin_state,
    s.destination_state,
    s.distance_miles,
    s.annual_volume_shipments,
    s.current_mode,
    s.padd_region,
    -- GREET & GLEC GHG Protocol Scope 1-3 Emissions
    s.scope1_tons_co2,
    s.scope2_tons_co2,
    s.scope3_tons_co2,
    (s.scope1_tons_co2 + s.scope2_tons_co2 + s.scope3_tons_co2) AS total_co2e_tons,
    p.breakthrough_fair_fuel_price_usd,
    CURRENT_TIMESTAMP() AS calculated_at
FROM stg_shipments s
LEFT JOIN padd_benchmarks p ON s.padd_region = p.region_code`,

    dim_padd_regions: `-- models/marts/dim_padd_regions.sql
{{ config(
    materialized = 'table'
) }}

SELECT
    region_code,
    region_name,
    retail_diesel_avg_usd,
    breakthrough_fair_price_usd,
    (retail_diesel_avg_usd - breakthrough_fair_price_usd) AS market_spread_usd,
    updated_at
FROM {{ ref('stg_fuel_prices') }}`,

    stg_fuel_prices: `-- models/staging/stg_fuel_prices.sql
WITH raw_eia_data AS (
    SELECT * FROM {{ source('eia_gov', 'raw_padd_daily_diesel') }}
)

SELECT
    UPPER(padd_code) AS region_code,
    padd_description AS region_name,
    CAST(price_usd_per_gal AS NUMERIC) AS retail_diesel_avg_usd,
    CAST(price_usd_per_gal AS NUMERIC) * 0.88 AS breakthrough_fair_price_usd,
    PARSE_TIMESTAMP('%Y-%m-%d', date_str) AS updated_at
FROM raw_eia_data`
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Database className="w-4 h-4 text-blue-600" />
              <span>Google BigQuery & dbt Cloud Analytics Architecture</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">Data & Analytics Hub (dbt + BigQuery)</h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              Automated data transformation pipelines compiling raw shipment GPS telemetry into partitioned BigQuery Scope 1-3 carbon accounting marts.
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-blue-50 p-3 rounded-xl border border-blue-200 shrink-0">
            <GitBranch className="w-5 h-5 text-blue-600" />
            <div className="text-xs">
              <span className="text-slate-500 font-bold block">dbt Pipeline Target</span>
              <span className="font-mono text-slate-900 font-extrabold">breakthrough_prod (BigQuery)</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-6 border-t border-slate-100 pt-4">
          <button
            onClick={() => setActiveTab('dag')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center sm:justify-start space-x-2 w-full sm:w-auto ${
              activeTab === 'dag' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Workflow className="w-3.5 h-3.5" />
            <span>dbt Lineage DAG & Trigger</span>
          </button>

          <button
            onClick={() => setActiveTab('sql')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center sm:justify-start space-x-2 w-full sm:w-auto ${
              activeTab === 'sql' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>BigQuery SQL Studio</span>
          </button>

          <button
            onClick={() => setActiveTab('dbt_models')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center sm:justify-start space-x-2 w-full sm:w-auto ${
              activeTab === 'dbt_models' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>dbt SQL Models Inspector</span>
          </button>
        </div>
      </div>

      {/* DAG Tab */}
      {activeTab === 'dag' && (
        <div className="space-y-6">
          {/* Visual Lineage Graph */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
                <Workflow className="w-4 h-4 text-blue-600" />
                <span>dbt Model Lineage Graph (Directed Acyclic Graph)</span>
              </h3>
              <span className="text-xs font-mono bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-lg font-bold">
                12 Models Verified
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
              {/* Stage 1: Sources */}
              <div className="flex flex-col h-full bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 min-w-0">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/80 gap-1 min-w-0">
                  <span className="text-[10px] sm:text-xs uppercase font-extrabold text-slate-600 tracking-wider truncate">1. External Sources</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-700 font-semibold shrink-0">RAW</span>
                </div>
                <div className="space-y-2 flex-1">
                  <div className="p-3 bg-white rounded-lg border border-slate-300 shadow-xs space-y-1 min-w-0 overflow-hidden">
                    <div className="text-xs font-bold text-slate-900 truncate" title="source.eia_gov">source.eia_gov</div>
                    <div className="text-[10px] font-mono text-slate-500 break-words">raw_padd_daily_diesel</div>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-slate-300 shadow-xs space-y-1 min-w-0 overflow-hidden">
                    <div className="text-xs font-bold text-slate-900 truncate" title="source.telemetry">source.telemetry</div>
                    <div className="text-[10px] font-mono text-slate-500 break-words">raw_shipment_gps_logs</div>
                  </div>
                </div>
              </div>

              {/* Stage 2: Staging */}
              <div className="flex flex-col h-full bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 min-w-0">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/80 gap-1 min-w-0">
                  <span className="text-[10px] sm:text-xs uppercase font-extrabold text-blue-600 tracking-wider truncate">2. Staging Views</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 font-semibold shrink-0">TRANSFORM</span>
                </div>
                <div className="space-y-2 flex-1">
                  <div className="p-3 bg-blue-50/80 rounded-lg border border-blue-200 shadow-xs space-y-1 min-w-0 overflow-hidden">
                    <div className="text-xs font-bold text-blue-900 truncate" title="stg_fuel_prices">stg_fuel_prices</div>
                    <div className="text-[10px] font-mono text-blue-700 break-words">Cleaned EIA PADD rates</div>
                  </div>
                  <div className="p-3 bg-blue-50/80 rounded-lg border border-blue-200 shadow-xs space-y-1 min-w-0 overflow-hidden">
                    <div className="text-xs font-bold text-blue-900 truncate" title="stg_shipment_telemetry">stg_shipment_telemetry</div>
                    <div className="text-[10px] font-mono text-blue-700 break-words">Cleaned GPS &amp; ton-miles</div>
                  </div>
                </div>
              </div>

              {/* Stage 3: Dimensions */}
              <div className="flex flex-col h-full bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 min-w-0">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/80 gap-1 min-w-0">
                  <span className="text-[10px] sm:text-xs uppercase font-extrabold text-amber-600 tracking-wider truncate">3. Dimensions</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold shrink-0">MODEL</span>
                </div>
                <div className="space-y-2 flex-1">
                  <div className="p-3 bg-amber-50/80 rounded-lg border border-amber-200 shadow-xs space-y-1 min-w-0 overflow-hidden">
                    <div className="text-xs font-bold text-amber-900 truncate" title="dim_padd_regions">dim_padd_regions</div>
                    <div className="text-[10px] font-mono text-amber-700 break-words">Regional fuel spreads</div>
                  </div>
                </div>
              </div>

              {/* Stage 4: Marts */}
              <div className="flex flex-col h-full bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 min-w-0">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/80 gap-1 min-w-0">
                  <span className="text-[10px] sm:text-xs uppercase font-extrabold text-emerald-600 tracking-wider truncate">4. Partitioned Marts</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold shrink-0">ANALYTICS</span>
                </div>
                <div className="space-y-2 flex-1">
                  <div className="p-3 bg-emerald-50/80 rounded-lg border border-emerald-300 shadow-xs space-y-1 ring-2 ring-emerald-500/20 min-w-0 overflow-hidden">
                    <div className="text-xs font-bold text-emerald-950 truncate" title="fct_shipment_emissions">fct_shipment_emissions</div>
                    <div className="text-[10px] font-mono text-emerald-800 break-words">Partitioned BigQuery Mart</div>
                  </div>
                </div>
              </div>
            </div>

            {/* dbt Run Controls */}
            <div className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-slate-600">
                Run dbt transformations against Google BigQuery to re-index daily Scope 1-3 carbon accounting models.
              </p>

              <button
                onClick={handleRunDbtPipeline}
                disabled={isExecutingDbt}
                className="w-full sm:w-auto justify-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center space-x-2 text-xs shrink-0"
              >
                {isExecutingDbt ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Executing dbt build...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Trigger 'dbt run' Pipeline</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Terminal Logs Window */}
          {dbtLogOutput && (
            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 text-slate-200 shadow-lg space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-emerald-400 font-bold flex items-center space-x-2">
                  <Terminal className="w-4 h-4" />
                  <span>dbt Execution Console (dbt-core v1.7.4)</span>
                </span>
                <span className="text-[10px] text-slate-400">Target: BigQuery US-East1</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1 text-slate-300 leading-relaxed whitespace-pre-wrap break-all sm:break-words overflow-hidden">
                {dbtLogOutput.map((line, idx) => (
                  <div
                    key={idx}
                    className={`whitespace-pre-wrap break-all sm:break-words ${
                      line?.includes('PASS')
                        ? 'text-emerald-400 font-bold'
                        : line?.includes('OK')
                        ? 'text-blue-300'
                        : 'text-slate-300'
                    }`}
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* BigQuery SQL Studio Tab */}
      {activeTab === 'sql' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
                <Table className="w-4 h-4 text-blue-600" />
                <span>BigQuery SQL Query Workbench</span>
              </span>
              <span className="text-[10px] font-mono text-slate-500">Project: breakthrough-analytics</span>
            </div>

            <textarea
              ref={sqlQueryTextareaRef}
              value={sqlQuery}
              onChange={(e) => setSqlQuery(e.target.value)}
              className="w-full bg-slate-900 text-emerald-300 font-mono text-xs p-4 rounded-xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed resize-none overflow-hidden"
              spellCheck={false}
            />

            <button
              onClick={handleRunQuery}
              disabled={isExecutingQuery}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center space-x-2 text-xs"
            >
              {isExecutingQuery ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Executing BigQuery Job...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Execute Query on BigQuery</span>
                </>
              )}
            </button>
          </div>

          {/* Results Table */}
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Query Results</span>
                {queryResult && (
                  <div className="text-[10px] font-mono text-slate-500 space-x-2">
                    <span>Bytes: <strong>{queryResult.bytesBilled}</strong></span>
                    <span>•</span>
                    <span>Time: <strong>{queryResult.executionTimeMs} ms</strong></span>
                  </div>
                )}
              </div>

              {queryResult ? (
                <div className="mt-4 overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <tr>
                        {queryResult.columns.map((col: string) => (
                          <th key={col} className="p-2.5 font-bold">{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-800">
                      {queryResult.rows.map((row: any, idx: number) => (
                        <tr key={idx} className="hover:bg-slate-50">
                          <td className="p-2.5 font-bold text-blue-700">{row.lane_code}</td>
                          <td className="p-2.5">{row.origin_state}</td>
                          <td className="p-2.5">{row.destination_state}</td>
                          <td className="p-2.5 font-semibold text-slate-900">{row.current_mode}</td>
                          <td className="p-2.5">{row.annual_volume_shipments}</td>
                          <td className="p-2.5 font-bold text-emerald-700">{row.total_co2e_tons}</td>
                          <td className="p-2.5">{row.co2_tons_per_shipment}</td>
                          <td className="p-2.5 font-bold text-amber-700">{row.potential_co2_savings_pct}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-24 text-center text-slate-400 text-xs font-mono space-y-2">
                  <Table className="w-8 h-8 mx-auto text-slate-300" />
                  <p>Run query to inspect BigQuery table dataset.</p>
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 pt-3 text-[11px] text-slate-500 font-mono flex items-center justify-between">
              <span>Engine: BigQuery Standard SQL</span>
              <span>Partitioning: Day-based</span>
            </div>
          </div>
        </div>
      )}

      {/* dbt SQL Models Inspector Tab */}
      {activeTab === 'dbt_models' && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 text-slate-200 shadow-lg space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-3 gap-2">
            <div className="flex items-center space-x-2">
              <FileCode className="w-4 h-4 text-emerald-400" />
              <span className="font-mono text-xs font-bold text-slate-200">dbt Model Code Inspector</span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setSelectedModel('fct_shipment_emissions')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  selectedModel === 'fct_shipment_emissions' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                fct_shipment_emissions.sql
              </button>

              <button
                onClick={() => setSelectedModel('dim_padd_regions')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  selectedModel === 'dim_padd_regions' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                dim_padd_regions.sql
              </button>

              <button
                onClick={() => setSelectedModel('stg_fuel_prices')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  selectedModel === 'stg_fuel_prices' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                stg_fuel_prices.sql
              </button>
            </div>
          </div>

          <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto whitespace-pre-wrap break-words break-all leading-relaxed">
            {modelCodeMap[selectedModel]}
          </pre>
        </div>
      )}
    </div>
  );
};
