import React, { useState, useRef } from 'react';
import { ShipmentLane, FreightMode } from '../types';
import {
  Truck,
  ArrowRight,
  TrendingDown,
  Sparkles,
  ShieldCheck,
  Zap,
  RotateCcw,
  Sliders,
  CheckCircle2,
  Info,
  MapPin,
  Compass
} from 'lucide-react';

interface FreightLanesProps {
  lanes: ShipmentLane[];
  onOptimizeLane: (laneId: string, newMode: FreightMode) => void;
}

export const FreightLanes: React.FC<FreightLanesProps> = ({ lanes, onOptimizeLane }) => {
  const [selectedLaneId, setSelectedLaneId] = useState<string>(lanes[0]?.id || '');
  const [filterMode, setFilterMode] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [simulatedMode, setSimulatedMode] = useState<FreightMode | null>(null);
  const [isOptimizing, setIsOptimizing] = useState<boolean>(false);
  const detailRef = useRef<HTMLDivElement>(null);

  const selectedLane = lanes.find(l => l.id === selectedLaneId) || lanes[0];

  const filteredLanes = lanes.filter(l => {
    const matchesMode = filterMode === 'ALL' || l.currentMode === filterMode;
    const query = searchQuery ? searchQuery.toLowerCase() : '';
    const matchesSearch = !query ||
      (l.laneCode || '').toLowerCase().includes(query) ||
      (l.origin?.city || '').toLowerCase().includes(query) ||
      (l.destination?.city || '').toLowerCase().includes(query) ||
      (l.primaryCarrier || '').toLowerCase().includes(query);
    return matchesMode && matchesSearch;
  });

  const activeMode = simulatedMode || selectedLane.currentMode;

  // Mode emission factors relative to standard solo truckload (1.0 = 100%)
  const getModeFactor = (mode: FreightMode) => {
    switch (mode) {
      case 'Truckload': return 1.0;
      case 'LTL': return 0.85;
      case 'Intermodal': return 0.38;
      case 'Rail': return 0.25;
      case 'EV_Truck': return 0.12;
      default: return 1.0;
    }
  };

  const getModeCostFactor = (mode: FreightMode) => {
    switch (mode) {
      case 'Truckload': return 1.0;
      case 'LTL': return 1.10;
      case 'Intermodal': return 0.82;
      case 'Rail': return 0.76;
      case 'EV_Truck': return 0.88;
      default: return 1.0;
    }
  };

  const currentCO2 = selectedLane.totalCO2eTons;
  const simulatedCO2 = Math.round(selectedLane.totalCO2eTons * (getModeFactor(activeMode) / getModeFactor(selectedLane.currentMode)));
  const co2SavingsTons = Math.max(0, currentCO2 - simulatedCO2);
  const co2SavingsPct = Math.round((co2SavingsTons / currentCO2) * 100);

  const currentAnnualCost = selectedLane.annualVolumeShipments * selectedLane.avgCostPerShipment;
  const simulatedAnnualCost = Math.round(currentAnnualCost * (getModeCostFactor(activeMode) / getModeCostFactor(selectedLane.currentMode)));
  const costSavingsUsd = Math.max(0, currentAnnualCost - simulatedAnnualCost);

  const handleApplyOptimization = () => {
    if (!simulatedMode || simulatedMode === selectedLane.currentMode) return;
    setIsOptimizing(true);
    setTimeout(() => {
      onOptimizeLane(selectedLane.id, simulatedMode);
      setIsOptimizing(false);
      setSimulatedMode(null);
    }, 600);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Strategy Summary */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Compass className="w-4 h-4" />
              <span>Capaciti™ Modal Shift & Carbon Optimization Engine</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">Capaciti™ Freight Lanes Matrix</h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              Evaluate real-time ton-mile carbon intensity across active corridors. Convert high-emission solo truckload routes into lower-carbon Intermodal, Rail, or Electric Freight corridors using Breakthrough GraphQL resolvers.
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-emerald-50/80 p-3.5 rounded-xl border border-emerald-200/80 shrink-0">
            <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-700">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs text-slate-600 font-medium">Optimized Lane Savings</div>
              <div className="text-lg font-bold text-slate-900 flex items-center space-x-1">
                <span className="text-emerald-700">Up to 74% CO2 Cut</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5 lg:pb-0 scrollbar-none shrink-0">
            <span className="text-xs text-slate-500 font-semibold mr-1 flex items-center gap-1 shrink-0">
              <Sliders className="w-3.5 h-3.5 text-slate-400" /> Filter Mode:
            </span>
            {['ALL', 'Truckload', 'Intermodal', 'Rail', 'EV_Truck'].map(mode => (
              <button
                key={mode}
                onClick={() => setFilterMode(mode)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  filterMode === mode
                    ? 'bg-blue-600 text-white font-bold shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {mode === 'ALL' ? 'All Modes' : mode}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64">
            <input
              type="text"
              placeholder="Search lane, city, carrier..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* Main Content Layout: Lane List + Optimization Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Lanes Table (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
          <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <Truck className="w-4 h-4 text-blue-600" />
              <span>Active Network Corridors ({filteredLanes.length})</span>
            </h3>
            <span className="text-[11px] text-slate-500">Click lane to inspect & optimize</span>
          </div>

          <div className="divide-y divide-slate-100 lg:overflow-y-auto lg:max-h-[560px]">
            {filteredLanes.map(lane => {
              const isSelected = lane.id === selectedLane.id;
              const isOptimal = lane.currentMode === lane.optimalMode;

              return (
                <div
                  key={lane.id}
                  onClick={() => {
                    setSelectedLaneId(lane.id);
                    setSimulatedMode(null);
                    if (window.innerWidth < 1024) {
                      setTimeout(() => {
                        if (detailRef.current) {
                          const navHeader = document.querySelector('header');
                          let stickyNavHeight = 0;
                          if (navHeader) {
                            const style = window.getComputedStyle(navHeader);
                            if (style.position === 'sticky' || style.position === 'fixed') {
                              stickyNavHeight = navHeader.getBoundingClientRect().height;
                            }
                          }
                          const pos = detailRef.current.getBoundingClientRect().top + window.scrollY - stickyNavHeight - 16;
                          window.scrollTo({ top: Math.max(0, pos), behavior: 'smooth' });
                        }
                      }, 50);
                    }
                  }}
                  className={`p-4 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50/70 border-l-4 border-l-blue-600'
                      : 'hover:bg-slate-50/80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200">
                        {lane.laneCode}
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {lane.origin.city}, {lane.origin.state}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-sm font-bold text-slate-900">
                        {lane.destination.city}, {lane.destination.state}
                      </span>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                        lane.currentMode === 'Intermodal' || lane.currentMode === 'Rail'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : lane.currentMode === 'EV_Truck'
                          ? 'bg-cyan-50 text-cyan-800 border-cyan-200'
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {lane.currentMode}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs mt-3 pt-2 border-t border-slate-100">
                    <div>
                      <span className="text-slate-500 block text-[10px] font-medium">Distance</span>
                      <span className="font-semibold text-slate-800">{lane.distanceMiles} miles</span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px] font-medium">Annual CO2e</span>
                      <span className="font-bold text-slate-900">{lane.totalCO2eTons.toLocaleString()} tons</span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px] font-medium">Optimal Mode</span>
                      <span className="font-bold text-emerald-700 flex items-center space-x-1">
                        <span>{lane.optimalMode}</span>
                        {isOptimal && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-slate-500 block text-[10px] font-medium">Shift Savings</span>
                      <span className="font-bold text-emerald-700">
                        {lane.potentialCO2SavingsPct > 0 ? `-${lane.potentialCO2SavingsPct}% CO2` : 'Optimized'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Lane Modal Shift Simulator & Details (5 cols) */}
        <div ref={detailRef} className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            {/* Header for Selected Lane */}
            <div className="pb-4 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  {selectedLane.laneCode}
                </span>
                <span className="text-xs text-slate-600 font-medium flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  SmartWay Certified
                </span>
              </div>

              <h3 className="text-lg font-black text-slate-900 mt-2 flex items-center space-x-2">
                <span>{selectedLane.origin.city}, {selectedLane.origin.state}</span>
                <ArrowRight className="w-4 h-4 text-blue-600" />
                <span>{selectedLane.destination.city}, {selectedLane.destination.state}</span>
              </h3>

              <p className="text-xs text-slate-600 mt-1">
                Primary Carrier: <strong className="text-slate-900">{selectedLane.primaryCarrier}</strong> | Volume: {selectedLane.annualVolumeShipments.toLocaleString()} loads/yr
              </p>
            </div>

            {/* Mode Shift Selector */}
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <label className="font-bold text-slate-800 flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-blue-600" />
                  <span>Simulate Modal Shift Option:</span>
                </label>
                {simulatedMode && (
                  <button
                    onClick={() => setSimulatedMode(null)}
                    className="text-[11px] text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(['Truckload', 'Intermodal', 'Rail', 'EV_Truck'] as FreightMode[]).map(mode => {
                  const isCurrent = selectedLane.currentMode === mode;
                  const isSimulated = activeMode === mode;
                  return (
                    <button
                      key={mode}
                      onClick={() => setSimulatedMode(mode)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isSimulated
                          ? 'bg-blue-50 border-2 border-blue-600 text-slate-900 shadow-sm'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">{mode}</span>
                        {isCurrent && (
                          <span className="text-[10px] bg-slate-200 text-slate-800 px-1.5 py-0.5 rounded font-medium">
                            Current
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-500 block mt-1">
                        {mode === 'Truckload' ? 'Solo Diesel Highway' :
                         mode === 'Intermodal' ? 'Rail Long-haul + Local Truck' :
                         mode === 'Rail' ? 'Class 1 Freight Direct' :
                         'Battery Electric Short-haul'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Impact Calculation Preview */}
            <div className="mt-6 bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span className="flex items-center gap-1.5">
                  <TrendingDown className="w-4 h-4 text-emerald-600" />
                  <span>Annual Carbon Impact Comparison</span>
                </span>
                <span className="text-[11px] text-emerald-700 font-mono font-bold">
                  {co2SavingsPct > 0 ? `-${co2SavingsPct}% CO2e` : 'Baseline'}
                </span>
              </div>

              {/* Progress visualizer */}
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] text-slate-600 mb-1">
                    <span>Baseline ({selectedLane.currentMode}):</span>
                    <span className="font-mono text-slate-800 font-semibold">{currentCO2.toLocaleString()} Tons CO2e</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-slate-400 h-full rounded-full w-full"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-600 mb-1">
                    <span>Simulated ({activeMode}):</span>
                    <span className="font-mono text-emerald-700 font-bold">{simulatedCO2.toLocaleString()} Tons CO2e</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(12, Math.round((simulatedCO2 / currentCO2) * 100))}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Financial & Environmental Delta Cards */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-white rounded-lg border border-slate-200">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">CO2 Emissions Avoided</div>
                  <div className="text-base font-extrabold text-emerald-700 mt-0.5">
                    +{co2SavingsTons.toLocaleString()} <span className="text-xs font-normal text-slate-500">Tons/yr</span>
                  </div>
                </div>

                <div className="p-3 bg-white rounded-lg border border-slate-200">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Estimated Spend Savings</div>
                  <div className="text-base font-extrabold text-amber-700 mt-0.5">
                    +${costSavingsUsd.toLocaleString()} <span className="text-xs font-normal text-slate-500">/yr</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="text-[11px] text-slate-500 flex items-center gap-1">
              <Info className="w-3.5 h-3.5 text-slate-400" />
              <span>Calculated via EPA SmartWay factors</span>
            </div>

            <button
              onClick={handleApplyOptimization}
              disabled={!simulatedMode || simulatedMode === selectedLane.currentMode || isOptimizing}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center space-x-2 transition-all cursor-pointer ${
                !simulatedMode || simulatedMode === selectedLane.currentMode
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/20'
              }`}
            >
              {isOptimizing ? (
                <span>Executing GraphQL Mutation...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Apply Modal Shift via GraphQL</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
