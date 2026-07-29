import React, { useState } from 'react';
import { FuelBenchmark } from '../types';
import {
  Fuel,
  DollarSign,
  TrendingDown,
  Percent,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ArrowUpRight,
  ShieldAlert,
  Calculator,
  BarChart3,
  Layers,
  ChevronUp,
  ChevronDown
} from 'lucide-react';

interface FuelIntelligenceProps {
  benchmarks: FuelBenchmark[];
}

export const FuelIntelligence: React.FC<FuelIntelligenceProps> = ({ benchmarks }) => {
  const [selectedPadd, setSelectedPadd] = useState<string>(benchmarks[0]?.code || 'PADD-2');
  const [annualMilesInput, setAnnualMilesInput] = useState<number>(12000000); // 12 million miles default
  const [avgMpg, setAvgMpg] = useState<number>(6.5);

  const activeBenchmark = benchmarks.find(b => b.code === selectedPadd) || benchmarks[0];

  // Surcharge audit calculation
  const totalGallonsUsed = annualMilesInput / avgMpg;
  const retailTotalCost = totalGallonsUsed * activeBenchmark.retailDieselAvg;
  const breakthroughTotalCost = totalGallonsUsed * activeBenchmark.breakthroughFairPrice;
  const totalAnnualSavings = retailTotalCost - breakthroughTotalCost;
  const savingsPerMile = totalAnnualSavings / annualMilesInput;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-amber-700 text-xs font-bold uppercase tracking-wider mb-1">
              <Fuel className="w-4 h-4" />
              <span>Fuel Recovery™ Fair-Market Pricing Engine</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">Fuel Recovery™ Market Energy Intelligence</h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              Eliminate artificial carrier margin inflation. Replace lagging DOE national retail diesel averages with Breakthrough daily, location-specific fair market fuel price benchmarks.
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-amber-50/80 p-3.5 rounded-xl border border-amber-200/80 shrink-0">
            <div className="p-2.5 rounded-lg bg-amber-100 text-amber-800">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs text-slate-600 font-medium">National Average Spread</div>
              <div className="text-lg font-extrabold text-emerald-700">
                -$0.26 / Gallon <span className="text-xs text-slate-500 font-normal">vs DOE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Region Selector */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-2">
          <span className="text-xs text-slate-500 font-bold">PADD Fuel Region:</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full">
            {benchmarks.map(b => (
              <button
                key={b.code}
                onClick={() => setSelectedPadd(b.code)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer text-center w-full truncate ${
                  selectedPadd === b.code
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
                title={`${b.region} (${b.code})`}
              >
                {b.region} ({b.code})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid: Regional Metrics + Audit Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Regional Benchmark Breakdown (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card: Active Region Prices */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <BarChart3 className="w-4 h-4 text-amber-600" />
                <span>{activeBenchmark.region} Market Benchmark</span>
              </h3>
              <span className="text-xs text-amber-800 font-mono font-bold bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                {activeBenchmark.code}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-[11px] text-slate-500 font-bold">Retail DOE Average</div>
                <div className="text-xl font-black text-slate-900 mt-1">${activeBenchmark.retailDieselAvg.toFixed(2)}</div>
                <div className="text-[10px] text-slate-500 mt-1">Standard carrier baseline index</div>
              </div>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                <div className="text-[11px] text-emerald-800 font-bold">Breakthrough Fair Price</div>
                <div className="text-xl font-black text-emerald-700 mt-1">${activeBenchmark.breakthroughFairPrice.toFixed(2)}</div>
                <div className="text-[10px] text-emerald-700 mt-1">Actual fair market cost</div>
              </div>

              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                <div className="text-[11px] text-amber-900 font-bold">Spread / Surcharge Delta</div>
                <div className="text-xl font-black text-amber-700 mt-1">
                  {activeBenchmark.marketSpreadPerGal.toFixed(2)} <span className="text-xs font-normal text-slate-600">/gal</span>
                </div>
                <div className="text-[10px] text-amber-800 mt-1">Direct savings per gallon</div>
              </div>
            </div>

            {/* Monthly Trend Visualizer */}
            <div className="pt-2">
              <h4 className="text-xs font-bold text-slate-800 mb-3 flex items-center justify-between">
                <span>6-Month Price Variance History ($/gal)</span>
                <span className="text-[10px] text-slate-500 font-normal">Green = Breakthrough Fair Price</span>
              </h4>

              <div className="space-y-2">
                {activeBenchmark.monthlyTrends.map((trend, idx) => (
                  <div key={idx} className="flex items-center text-xs space-x-3">
                    <span className="w-10 font-mono text-slate-600 font-semibold text-[11px]">{trend.month}</span>

                    <div className="flex-1 bg-slate-100 h-6 rounded-lg p-1 flex items-center relative border border-slate-200">
                      {/* Retail Price Bar */}
                      <div
                        className="bg-slate-300 h-full rounded text-[10px] text-slate-800 px-2 flex items-center font-mono font-medium"
                        style={{ width: `${(trend.retailPrice / 5.5) * 100}%` }}
                      >
                        ${trend.retailPrice.toFixed(2)}
                      </div>

                      {/* Breakthrough Fair Price Overlay Marker */}
                      <div
                        className="absolute top-0 bottom-0 bg-emerald-600 rounded text-[10px] text-white px-2 flex items-center font-bold z-10 shadow-sm"
                        style={{ width: `${(trend.breakthroughPrice / 5.5) * 100}%` }}
                      >
                        ${trend.breakthroughPrice.toFixed(2)}
                      </div>
                    </div>

                    <span className="text-emerald-700 font-mono text-[11px] font-bold w-16 text-right">
                      -${(trend.retailPrice - trend.breakthroughPrice).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Surcharge Audit Calculator (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <Calculator className="w-4 h-4 text-emerald-600" />
                <span>Enterprise Fuel Surcharge Audit</span>
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Estimate annual cost savings by switching from DOE fuel matrix to Breakthrough Fair-Market pricing.
              </p>
            </div>

            {/* Input Form */}
            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Annual Managed Miles Driven:
                </label>
                <div className="flex rounded-xl border border-slate-300 bg-slate-50 overflow-hidden focus-within:border-amber-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-amber-500/20 transition-all shadow-sm">
                  <input
                    type="number"
                    value={annualMilesInput}
                    onChange={e => setAnnualMilesInput(Number(e.target.value) || 0)}
                    className="w-full bg-transparent px-3.5 py-2 text-sm text-slate-900 font-mono font-bold focus:outline-none"
                  />
                  <div className="flex flex-col border-l border-slate-200 bg-slate-100 shrink-0 select-none">
                    <button
                      type="button"
                      onClick={() => setAnnualMilesInput(prev => Math.max(0, prev + 250000))}
                      className="px-2.5 py-1 hover:bg-amber-100 text-slate-600 hover:text-amber-800 transition-colors flex items-center justify-center border-b border-slate-200 cursor-pointer active:bg-amber-200"
                      title="Increase by 250,000 miles"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnnualMilesInput(prev => Math.max(0, prev - 250000))}
                      className="px-2.5 py-1 hover:bg-amber-100 text-slate-600 hover:text-amber-800 transition-colors flex items-center justify-center cursor-pointer active:bg-amber-200"
                      title="Decrease by 250,000 miles"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="px-3.5 py-2 bg-slate-100 border-l border-slate-200 text-xs text-slate-600 font-mono font-bold flex items-center shrink-0 select-none">
                    Miles / year
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Fleet Average Fuel Economy (MPG):
                </label>
                <div className="flex rounded-xl border border-slate-300 bg-slate-50 overflow-hidden focus-within:border-amber-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-amber-500/20 transition-all shadow-sm">
                  <input
                    type="number"
                    step="0.1"
                    value={avgMpg}
                    onChange={e => setAvgMpg(Number(e.target.value) || 6.5)}
                    className="w-full bg-transparent px-3.5 py-2 text-sm text-slate-900 font-mono font-bold focus:outline-none"
                  />
                  <div className="flex flex-col border-l border-slate-200 bg-slate-100 shrink-0 select-none">
                    <button
                      type="button"
                      onClick={() => setAvgMpg(prev => Number((Math.max(1.0, prev + 0.1)).toFixed(1)))}
                      className="px-2.5 py-1 hover:bg-amber-100 text-slate-600 hover:text-amber-800 transition-colors flex items-center justify-center border-b border-slate-200 cursor-pointer active:bg-amber-200"
                      title="Increase MPG (+0.1)"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setAvgMpg(prev => Number((Math.max(1.0, prev - 0.1)).toFixed(1)))}
                      className="px-2.5 py-1 hover:bg-amber-100 text-slate-600 hover:text-amber-800 transition-colors flex items-center justify-center cursor-pointer active:bg-amber-200"
                      title="Decrease MPG (-0.1)"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="px-3.5 py-2 bg-slate-100 border-l border-slate-200 text-xs text-slate-600 font-mono font-bold flex items-center shrink-0 select-none">
                    MPG
                  </span>
                </div>
              </div>
            </div>

            {/* Results Box */}
            <div className="mt-6 bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <div className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-2">
                Audit Calculation Breakdown
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Total Diesel Volume Required:</span>
                  <span className="font-mono text-slate-900 font-semibold">{Math.round(totalGallonsUsed).toLocaleString()} Gallons</span>
                </div>

                <div className="flex justify-between text-slate-600">
                  <span>Standard DOE Retail Fuel Spend:</span>
                  <span className="font-mono text-slate-700">${Math.round(retailTotalCost).toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-slate-600">
                  <span>Breakthrough Fair-Market Spend:</span>
                  <span className="font-mono text-emerald-700 font-bold">${Math.round(breakthroughTotalCost).toLocaleString()}</span>
                </div>

                <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
                  <span className="font-bold text-slate-900">Net Annual Fuel Savings:</span>
                  <span className="text-lg font-black text-emerald-700 font-mono">
                    ${Math.round(totalAnnualSavings).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center space-x-2 text-[11px] text-slate-500">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Integrated directly into GraphQL query resolvers & dbt transformation pipelines.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
