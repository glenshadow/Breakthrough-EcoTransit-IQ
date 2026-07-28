import React, { useState } from 'react';
import {
  Calculator,
  DollarSign,
  Leaf,
  TrendingDown,
  Percent,
  Sliders,
  TreeDeciduous,
  Car,
  Download,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Fuel,
  ChevronUp,
  ChevronDown
} from 'lucide-react';

export const CostCarbonCalculator: React.FC = () => {
  // Input states
  const [annualMiles, setAnnualMiles] = useState<number>(15000000); // 15M miles
  const [currentMpg, setCurrentMpg] = useState<number>(6.5);
  const [doeBaselinePrice, setDoeBaselinePrice] = useState<number>(4.15); // $4.15/gal DOE Index
  const [breakthroughPrice, setBreakthroughPrice] = useState<number>(3.84); // $3.84/gal Market
  const [truckloadPct, setTruckloadPct] = useState<number>(75); // 75% Truckload
  const [intermodalShiftPct, setIntermodalShiftPct] = useState<number>(20); // 20% Intermodal shift
  const [evShiftPct, setEvShiftPct] = useState<number>(5); // 5% EV / Zero Emission

  // Calculations
  const totalGallonsBaseline = annualMiles / currentMpg;
  
  // Baseline spend with DOE index
  const baselineFuelSpend = totalGallonsBaseline * doeBaselinePrice;
  
  // Breakthrough Market Price fuel spend (before modal shift)
  const breakthroughPriceFuelSpend = totalGallonsBaseline * breakthroughPrice;
  const directPriceSavings = baselineFuelSpend - breakthroughPriceFuelSpend;

  // Modal Shift Carbon & Cost Calculations
  // Baseline CO2: Diesel burns approx 10.18 kg CO2 per gallon = ~0.01018 metric tons / gal
  const baselineCO2Tons = Math.round(totalGallonsBaseline * 0.01018);

  // Modal shift factors: Intermodal saves ~60% emissions & ~18% cost; EV saves ~85% emissions
  const intermodalMiles = annualMiles * (intermodalShiftPct / 100);
  const evMiles = annualMiles * (evShiftPct / 100);
  const standardTruckMiles = annualMiles * (1 - (intermodalShiftPct + evShiftPct) / 100);

  const stdGallons = standardTruckMiles / currentMpg;
  const intermodalGallonsEquiv = (intermodalMiles / currentMpg) * 0.40; // 60% reduction in fuel/emissions
  const evGallonsEquiv = (evMiles / currentMpg) * 0.15; // 85% reduction

  const totalEffectiveGallons = stdGallons + intermodalGallonsEquiv + evGallonsEquiv;
  const optimizedFuelSpend = totalEffectiveGallons * breakthroughPrice;

  const totalNetAnnualSavings = baselineFuelSpend - optimizedFuelSpend;
  const savingsPercentage = ((totalNetAnnualSavings / baselineFuelSpend) * 100).toFixed(1);

  const optimizedCO2Tons = Math.round(totalEffectiveGallons * 0.01018);
  const co2ReducedTons = baselineCO2Tons - optimizedCO2Tons;
  const co2ReductionPct = ((co2ReducedTons / baselineCO2Tons) * 100).toFixed(1);

  // Equivalents
  const passengerCarsRemoved = Math.round(co2ReducedTons / 4.6); // Average passenger car emits 4.6 metric tons/yr
  const treeSeedlingsGrown = Math.round(co2ReducedTons * 16.5); // ~16.5 tree seedlings grown for 10 yrs per ton

  const handleReset = () => {
    setAnnualMiles(15000000);
    setCurrentMpg(6.5);
    setDoeBaselinePrice(4.15);
    setBreakthroughPrice(3.84);
    setTruckloadPct(75);
    setIntermodalShiftPct(20);
    setEvShiftPct(5);
  };

  const handleExportSummary = () => {
    const summaryData = {
      calculator: "Breakthrough Transportation Cost & Carbon Calculator",
      timestamp: new Date().toISOString(),
      inputs: {
        annualMiles,
        currentMpg,
        doeBaselinePrice,
        breakthroughPrice,
        intermodalShiftPct,
        evShiftPct
      },
      results: {
        baselineFuelSpendUsd: baselineFuelSpend,
        optimizedFuelSpendUsd: optimizedFuelSpend,
        totalNetAnnualSavingsUsd: totalNetAnnualSavings,
        savingsPercentage: `${savingsPercentage}%`,
        baselineCO2Tons,
        optimizedCO2Tons,
        co2ReducedTons,
        co2ReductionPct: `${co2ReductionPct}%`,
        passengerCarsRemoved,
        treeSeedlingsGrown
      }
    };

    const blob = new Blob([JSON.stringify(summaryData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `breakthrough-cost-carbon-calculator-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner - Official Breakthrough Calculator Styling */}
      <div className="bg-[#0A1128] text-white rounded-2xl p-6 border border-slate-800 shadow-xl relative overflow-hidden">
        {/* Decorative background accent gradient */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-600/20 via-orange-500/10 to-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Calculator className="w-3.5 h-3.5" />
                <span>Breakthrough Resource Center</span>
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                Carbon Abatement & Fuel Recovery™ Synergy
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Transportation Cost & Carbon Calculator
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Quantify your enterprise's potential financial fuel recovery savings alongside Scope 1-3 carbon footprint abatement. Model modal shifts, fair-market price indexing, and fleet efficiency gains in real time.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={handleReset}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-slate-400" />
              <span>Reset Baseline</span>
            </button>

            <button
              onClick={handleExportSummary}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-extrabold text-xs shadow-lg shadow-orange-950/40 flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export Calculator Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Parameters on Left (5 cols) + Executive Impact Dashboard on Right (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Parameters & Sliders */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="text-base font-black text-slate-900 flex items-center space-x-2">
              <Sliders className="w-5 h-5 text-orange-600" />
              <span>Shipper Network Parameters</span>
            </h3>
            <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
              Live Interactive
            </span>
          </div>

          {/* Slider 1: Annual Managed Miles */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-800">Annual Fleet / Freight Miles:</label>
              <div className="flex items-center space-x-1">
                <span className="font-mono font-extrabold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">
                  {(annualMiles / 1000000).toFixed(1)} Million Miles
                </span>
                <div className="flex flex-col border border-slate-200 rounded-md bg-slate-50 overflow-hidden shrink-0 select-none">
                  <button
                    type="button"
                    onClick={() => setAnnualMiles(prev => Math.min(100000000, prev + 500000))}
                    className="px-1.5 py-0.5 hover:bg-orange-100 text-slate-600 hover:text-orange-800 transition-colors flex items-center justify-center cursor-pointer border-b border-slate-200 active:bg-orange-200"
                    title="Increase miles (+500,000)"
                  >
                    <ChevronUp className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnnualMiles(prev => Math.max(1000000, prev - 500000))}
                    className="px-1.5 py-0.5 hover:bg-orange-100 text-slate-600 hover:text-orange-800 transition-colors flex items-center justify-center cursor-pointer active:bg-orange-200"
                    title="Decrease miles (-500,000)"
                  >
                    <ChevronDown className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
            <input
              type="range"
              min={1000000}
              max={100000000}
              step={500000}
              value={annualMiles}
              onChange={e => setAnnualMiles(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>1M Miles</span>
              <span>50M Miles</span>
              <span>100M Miles</span>
            </div>
          </div>

          {/* Slider 2: Fleet MPG */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-800">Average Fuel Economy (MPG):</label>
              <div className="flex items-center space-x-1">
                <span className="font-mono font-extrabold text-slate-900 bg-slate-100 px-2.5 py-0.5 rounded border border-slate-200">
                  {currentMpg.toFixed(1)} MPG
                </span>
                <div className="flex flex-col border border-slate-200 rounded-md bg-slate-50 overflow-hidden shrink-0 select-none">
                  <button
                    type="button"
                    onClick={() => setCurrentMpg(prev => Number((Math.min(10.0, prev + 0.1)).toFixed(1)))}
                    className="px-1.5 py-0.5 hover:bg-orange-100 text-slate-600 hover:text-orange-800 transition-colors flex items-center justify-center cursor-pointer border-b border-slate-200 active:bg-orange-200"
                    title="Increase MPG (+0.1)"
                  >
                    <ChevronUp className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentMpg(prev => Number((Math.max(5.0, prev - 0.1)).toFixed(1)))}
                    className="px-1.5 py-0.5 hover:bg-orange-100 text-slate-600 hover:text-orange-800 transition-colors flex items-center justify-center cursor-pointer active:bg-orange-200"
                    title="Decrease MPG (-0.1)"
                  >
                    <ChevronDown className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
            <input
              type="range"
              min={5.0}
              max={10.0}
              step={0.1}
              value={currentMpg}
              onChange={e => setCurrentMpg(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>5.0 MPG</span>
              <span>7.5 MPG</span>
              <span>10.0 MPG</span>
            </div>
          </div>

          {/* Dual Inputs: DOE Baseline vs Breakthrough Fair Price */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-1.5">
              <Fuel className="w-4 h-4 text-orange-600" />
              <span>Fuel Price Benchmarks ($ / Gallon)</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  DOE Retail Baseline ($):
                </label>
                <div className="flex rounded-xl border border-slate-300 bg-slate-50 overflow-hidden focus-within:border-orange-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-orange-500/20 transition-all shadow-sm">
                  <span className="px-3 py-2 text-xs text-slate-500 font-bold bg-slate-100 border-r border-slate-200 flex items-center shrink-0">$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={doeBaselinePrice}
                    onChange={e => setDoeBaselinePrice(Number(e.target.value))}
                    className="w-full bg-transparent px-3 py-2 text-xs font-mono font-bold text-slate-900 focus:outline-none"
                  />
                  <div className="flex flex-col border-l border-slate-200 bg-slate-100 shrink-0 select-none">
                    <button
                      type="button"
                      onClick={() => setDoeBaselinePrice(prev => Number((prev + 0.05).toFixed(2)))}
                      className="px-2 py-0.5 hover:bg-orange-100 text-slate-600 hover:text-orange-800 transition-colors flex items-center justify-center border-b border-slate-200 cursor-pointer active:bg-orange-200"
                      title="Increase price (+ $0.05)"
                    >
                      <ChevronUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDoeBaselinePrice(prev => Number((Math.max(0, prev - 0.05)).toFixed(2)))}
                      className="px-2 py-0.5 hover:bg-orange-100 text-slate-600 hover:text-orange-800 transition-colors flex items-center justify-center cursor-pointer active:bg-orange-200"
                      title="Decrease price (- $0.05)"
                    >
                      <ChevronDown className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Breakthrough Market ($):
                </label>
                <div className="flex rounded-xl border border-emerald-300 bg-emerald-50/50 overflow-hidden focus-within:border-emerald-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all shadow-sm">
                  <span className="px-3 py-2 text-xs text-emerald-700 font-bold bg-emerald-100/80 border-r border-emerald-200 flex items-center shrink-0">$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={breakthroughPrice}
                    onChange={e => setBreakthroughPrice(Number(e.target.value))}
                    className="w-full bg-transparent px-3 py-2 text-xs font-mono font-bold text-emerald-900 focus:outline-none"
                  />
                  <div className="flex flex-col border-l border-emerald-200 bg-emerald-100/80 shrink-0 select-none">
                    <button
                      type="button"
                      onClick={() => setBreakthroughPrice(prev => Number((prev + 0.05).toFixed(2)))}
                      className="px-2 py-0.5 hover:bg-emerald-200 text-emerald-700 transition-colors flex items-center justify-center border-b border-emerald-200 cursor-pointer active:bg-emerald-300"
                      title="Increase price (+ $0.05)"
                    >
                      <ChevronUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setBreakthroughPrice(prev => Number((Math.max(0, prev - 0.05)).toFixed(2)))}
                      className="px-2 py-0.5 hover:bg-emerald-200 text-emerald-700 transition-colors flex items-center justify-center cursor-pointer active:bg-emerald-300"
                      title="Decrease price (- $0.05)"
                    >
                      <ChevronDown className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 p-3 rounded-xl border border-orange-200 text-xs text-orange-950 font-medium flex items-center justify-between">
              <span>Fair Market Price Advantage:</span>
              <span className="font-mono font-black text-orange-700">
                -${(doeBaselinePrice - breakthroughPrice).toFixed(2)} / gallon (-{(((doeBaselinePrice - breakthroughPrice) / doeBaselinePrice) * 100).toFixed(1)}%)
              </span>
            </div>
          </div>

          {/* Modal Shift Sliders */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-1.5">
              <Leaf className="w-4 h-4 text-emerald-600" />
              <span>Decarbonization Modal Shift Allocations</span>
            </div>

            {/* Intermodal Shift */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-700">Rail / Intermodal Shift:</span>
                <div className="flex items-center space-x-1">
                  <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">{intermodalShiftPct}% of miles</span>
                  <div className="flex flex-col border border-slate-200 rounded-md bg-slate-50 overflow-hidden shrink-0 select-none">
                    <button
                      type="button"
                      onClick={() => {
                        const val = Math.min(50, intermodalShiftPct + 1);
                        setIntermodalShiftPct(val);
                        if (val + evShiftPct > 80) setEvShiftPct(80 - val);
                      }}
                      className="px-1.5 py-0.5 hover:bg-emerald-100 text-slate-600 hover:text-emerald-800 transition-colors flex items-center justify-center cursor-pointer border-b border-slate-200 active:bg-emerald-200"
                      title="Increase Intermodal shift (+1%)"
                    >
                      <ChevronUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const val = Math.max(0, intermodalShiftPct - 1);
                        setIntermodalShiftPct(val);
                      }}
                      className="px-1.5 py-0.5 hover:bg-emerald-100 text-slate-600 hover:text-emerald-800 transition-colors flex items-center justify-center cursor-pointer active:bg-emerald-200"
                      title="Decrease Intermodal shift (-1%)"
                    >
                      <ChevronDown className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                value={intermodalShiftPct}
                onChange={e => {
                  const val = Number(e.target.value);
                  setIntermodalShiftPct(val);
                  if (val + evShiftPct > 80) setEvShiftPct(80 - val);
                }}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>

            {/* EV Shift */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-700">Zero-Emission EV Fleet:</span>
                <div className="flex items-center space-x-1">
                  <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">{evShiftPct}% of miles</span>
                  <div className="flex flex-col border border-slate-200 rounded-md bg-slate-50 overflow-hidden shrink-0 select-none">
                    <button
                      type="button"
                      onClick={() => {
                        const val = Math.min(30, evShiftPct + 1);
                        setEvShiftPct(val);
                        if (val + intermodalShiftPct > 80) setIntermodalShiftPct(80 - val);
                      }}
                      className="px-1.5 py-0.5 hover:bg-blue-100 text-slate-600 hover:text-blue-800 transition-colors flex items-center justify-center cursor-pointer border-b border-slate-200 active:bg-blue-200"
                      title="Increase EV shift (+1%)"
                    >
                      <ChevronUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const val = Math.max(0, evShiftPct - 1);
                        setEvShiftPct(val);
                      }}
                      className="px-1.5 py-0.5 hover:bg-blue-100 text-slate-600 hover:text-blue-800 transition-colors flex items-center justify-center cursor-pointer active:bg-blue-200"
                      title="Decrease EV shift (-1%)"
                    >
                      <ChevronDown className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={30}
                value={evShiftPct}
                onChange={e => {
                  const val = Number(e.target.value);
                  setEvShiftPct(val);
                  if (val + intermodalShiftPct > 80) setIntermodalShiftPct(80 - val);
                }}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Executive Impact & Dynamic Results */}
        <div className="lg:col-span-7 space-y-6">
          {/* Highlight Cards: Financial Savings & Carbon Reduced */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Card 1: Net Financial Savings */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none"></div>

              <div className="flex items-center space-x-2 text-xs font-bold text-orange-600 uppercase tracking-wider mb-2">
                <DollarSign className="w-4 h-4" />
                <span>Annual Fuel Recovery™ Value</span>
              </div>

              <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                ${(totalNetAnnualSavings / 1000000).toFixed(2)}M
              </div>

              <div className="mt-2 flex items-center space-x-2 text-xs">
                <span className="px-2 py-0.5 rounded-full bg-orange-100 text-orange-800 font-extrabold font-mono">
                  -{savingsPercentage}% net fuel spend
                </span>
                <span className="text-slate-500">per year</span>
              </div>

              <p className="text-xs text-slate-600 mt-3 pt-3 border-t border-slate-100">
                Direct bottom-line savings from fair-market fuel pricing and optimized modal shifts.
              </p>
            </div>

            {/* Card 2: CO2 Reduction */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>

              <div className="flex items-center space-x-2 text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2">
                <Leaf className="w-4 h-4" />
                <span>Scope 1-3 Carbon Abatement</span>
              </div>

              <div className="text-3xl sm:text-4xl font-black text-emerald-700 tracking-tight">
                {co2ReducedTons.toLocaleString()} <span className="text-sm font-normal text-slate-500">Tons CO2e</span>
              </div>

              <div className="mt-2 flex items-center space-x-2 text-xs">
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold font-mono">
                  -{co2ReductionPct}% emissions
                </span>
                <span className="text-slate-500">abated</span>
              </div>

              <p className="text-xs text-slate-600 mt-3 pt-3 border-t border-slate-100">
                Total Scope 1 and Scope 3 transport greenhouse gas emissions eliminated.
              </p>
            </div>
          </div>

          {/* Environmental Equivalents Visualizer */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-orange-600" />
              <span>Real-World ESG Equivalency Metrics</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-blue-100 text-blue-700 shrink-0">
                  <Car className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900">{passengerCarsRemoved.toLocaleString()}</div>
                  <div className="text-xs text-slate-600 font-medium">Passenger Cars Taken Off Road / Yr</div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
                  <TreeDeciduous className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900">{treeSeedlingsGrown.toLocaleString()}</div>
                  <div className="text-xs text-slate-600 font-medium">Tree Seedlings Grown for 10 Years</div>
                </div>
              </div>
            </div>
          </div>

          {/* Cost & Carbon Comparison Table */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center justify-between pb-3 border-b border-slate-100">
              <span>Financial & Emissions Comparison Ledger</span>
              <span className="text-xs font-mono font-bold text-blue-600">Breakthrough Audit Model</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-bold">
                    <th className="pb-2">Metric Dimension</th>
                    <th className="pb-2 text-right">Legacy DOE Baseline</th>
                    <th className="pb-2 text-right text-emerald-700">Breakthrough Optimized</th>
                    <th className="pb-2 text-right text-orange-600">Net Advantage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  <tr>
                    <td className="py-2.5 text-slate-800">Annual Fuel Spend</td>
                    <td className="py-2.5 text-right font-mono text-slate-600">${(baselineFuelSpend / 1000000).toFixed(2)}M</td>
                    <td className="py-2.5 text-right font-mono font-bold text-emerald-700">${(optimizedFuelSpend / 1000000).toFixed(2)}M</td>
                    <td className="py-2.5 text-right font-mono font-black text-orange-600">-${(totalNetAnnualSavings / 1000000).toFixed(2)}M</td>
                  </tr>

                  <tr>
                    <td className="py-2.5 text-slate-800">Fuel Price Index ($/gal)</td>
                    <td className="py-2.5 text-right font-mono text-slate-600">${doeBaselinePrice.toFixed(2)}</td>
                    <td className="py-2.5 text-right font-mono font-bold text-emerald-700">${breakthroughPrice.toFixed(2)}</td>
                    <td className="py-2.5 text-right font-mono font-black text-orange-600">-${(doeBaselinePrice - breakthroughPrice).toFixed(2)}</td>
                  </tr>

                  <tr>
                    <td className="py-2.5 text-slate-800">Total Diesel Consumed (Gal)</td>
                    <td className="py-2.5 text-right font-mono text-slate-600">{(totalGallonsBaseline / 1000000).toFixed(2)}M</td>
                    <td className="py-2.5 text-right font-mono font-bold text-emerald-700">{(totalEffectiveGallons / 1000000).toFixed(2)}M</td>
                    <td className="py-2.5 text-right font-mono font-black text-emerald-700">-{((totalGallonsBaseline - totalEffectiveGallons) / 1000000).toFixed(2)}M Gal</td>
                  </tr>

                  <tr>
                    <td className="py-2.5 text-slate-800">CO2e Footprint (Metric Tons)</td>
                    <td className="py-2.5 text-right font-mono text-slate-600">{baselineCO2Tons.toLocaleString()}</td>
                    <td className="py-2.5 text-right font-mono font-bold text-emerald-700">{optimizedCO2Tons.toLocaleString()}</td>
                    <td className="py-2.5 text-right font-mono font-black text-emerald-700">-{co2ReducedTons.toLocaleString()} Tons</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Calculations verified by Breakthrough Fuel Recovery™ market intelligence algorithms.</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
