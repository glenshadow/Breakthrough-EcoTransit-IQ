import React, { useState } from 'react';
import { ShipmentLane, DecarbonizationStrategy, FreightMode } from '../types';
import {
  Leaf,
  BarChart2,
  CheckCircle2,
  ArrowUpRight,
  Download,
  ShieldCheck,
  FileText,
  Sparkles,
  PieChart,
  Layers,
  Award,
  Truck,
  ArrowRight,
  Sliders,
  Zap
} from 'lucide-react';

interface CarbonLedgerProps {
  lanes: ShipmentLane[];
  strategies: DecarbonizationStrategy[];
  onOptimizeLane?: (laneId: string, newMode: FreightMode) => void;
}

export const CarbonLedger: React.FC<CarbonLedgerProps> = ({ lanes, strategies, onOptimizeLane }) => {
  const [downloadingReport, setDownloadingReport] = useState<boolean>(false);

  const totalScope1 = lanes.reduce((acc, l) => acc + l.scope1TonsCO2, 0);
  const totalScope2 = lanes.reduce((acc, l) => acc + l.scope2TonsCO2, 0);
  const totalScope3 = lanes.reduce((acc, l) => acc + l.scope3TonsCO2, 0);
  const totalCO2 = totalScope1 + totalScope2 + totalScope3;

  const scope1Pct = totalCO2 > 0 ? ((totalScope1 / totalCO2) * 100).toFixed(1) : '0';
  const scope2Pct = totalCO2 > 0 ? ((totalScope2 / totalCO2) * 100).toFixed(1) : '0';
  const scope3Pct = totalCO2 > 0 ? ((totalScope3 / totalCO2) * 100).toFixed(1) : '0';

  const totalCO2ReductionPotential = strategies.reduce((acc, s) => acc + s.co2ReductionTonsYearly, 0);
  const totalCostSavingsPotential = strategies.reduce((acc, s) => acc + s.estimatedCostSavingsUsdYearly, 0);

  const handleDownloadReport = () => {
    setDownloadingReport(true);
    setTimeout(() => {
      const jsonContent = JSON.stringify({
        reportTitle: 'Breakthrough Freight Decarbonization Audit Report',
        generatedAt: new Date().toISOString(),
        summary: {
          totalManagedLanes: lanes.length,
          totalCO2eEmissionsTons: totalCO2,
          scope1: totalScope1,
          scope2: totalScope2,
          scope3: totalScope3,
          potentialCO2ReductionTons: totalCO2ReductionPotential,
          potentialAnnualCostSavingsUsd: totalCostSavingsPotential
        },
        lanesAllocation: lanes.map(l => ({
          laneCode: l.laneCode,
          mode: l.currentMode,
          totalCO2: l.totalCO2eTons,
          scope1: l.scope1TonsCO2,
          scope2: l.scope2TonsCO2,
          scope3: l.scope3TonsCO2
        })),
        strategies
      }, null, 2);

      const blob = new Blob([jsonContent], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Breakthrough_Decarbonization_Audit_${new Date().toISOString().slice(0,10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setDownloadingReport(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-1">
              <Leaf className="w-4 h-4" />
              <span>GHG Protocol Transport Scope 1, 2 & 3 Accounting</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">Scope 1-3 Carbon Ledger & Audit</h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              Immutable transport carbon accounting powered by BigQuery and dbt transformation pipelines. Track Scope 3 outsourced carrier emissions alongside actionable reduction playbooks.
            </p>
          </div>

          <button
            onClick={handleDownloadReport}
            disabled={downloadingReport}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all cursor-pointer shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>{downloadingReport ? 'Exporting ESG Audit...' : 'Export ESG Carbon Audit (JSON)'}</span>
          </button>
        </div>
      </div>

      {/* Scope 1, 2, 3 Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm relative overflow-hidden transition-all">
          <div className="absolute top-0 right-0 p-4 text-slate-100">
            <Layers className="w-16 h-16 opacity-30" />
          </div>
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Scope 1 (Direct Fleet)</div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">{scope1Pct}%</span>
          </div>
          <div className="text-2xl font-black text-slate-900 mt-2">{totalScope1.toLocaleString()} <span className="text-xs text-slate-500 font-normal">Tons CO2e</span></div>
          <p className="text-[11px] text-slate-600 mt-2">
            Direct combustion from shipper-owned or leased private fleet tractors.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm relative overflow-hidden transition-all">
          <div className="absolute top-0 right-0 p-4 text-slate-100">
            <Zap className="w-16 h-16 opacity-20 text-cyan-600" />
          </div>
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-700">Scope 2 (Grid & Facility)</div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-50 text-cyan-800 border border-cyan-200">{scope2Pct}%</span>
          </div>
          <div className="text-2xl font-black text-cyan-800 mt-2">{totalScope2.toLocaleString()} <span className="text-xs text-slate-500 font-normal">Tons CO2e</span></div>
          <p className="text-[11px] text-slate-600 mt-2">
            Electricity consumption from warehouse EV charging depots and cross-docks.
          </p>
        </div>

        <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-200 shadow-sm relative overflow-hidden transition-all">
          <div className="absolute top-0 right-0 p-4 text-emerald-200">
            <Leaf className="w-16 h-16 opacity-40" />
          </div>
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">Scope 3 (Contracted Freight)</div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">{scope3Pct}%</span>
          </div>
          <div className="text-2xl font-black text-emerald-700 mt-2">{totalScope3.toLocaleString()} <span className="text-xs text-slate-600 font-normal">Tons CO2e</span></div>
          <p className="text-[11px] text-slate-700 mt-2">
            Third-party contracted motor carriers, rail, intermodal & ocean drayage.
          </p>
        </div>
      </div>

      {/* Dynamic Scope Share Visualizer Bar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-slate-800 flex items-center space-x-1.5">
            <PieChart className="w-4 h-4 text-emerald-600" />
            <span>Network GHG Scope Distribution ({totalCO2.toLocaleString()} Tons CO2e Total)</span>
          </span>
          <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Live Sync from Capaciti™ Mode Shifts
          </span>
        </div>

        <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden flex">
          {totalScope1 > 0 && (
            <div
              className="bg-blue-600 h-full transition-all duration-500"
              style={{ width: `${scope1Pct}%` }}
              title={`Scope 1: ${totalScope1.toLocaleString()} tons (${scope1Pct}%)`}
            />
          )}
          {totalScope2 > 0 && (
            <div
              className="bg-cyan-500 h-full transition-all duration-500"
              style={{ width: `${scope2Pct}%` }}
              title={`Scope 2: ${totalScope2.toLocaleString()} tons (${scope2Pct}%)`}
            />
          )}
          {totalScope3 > 0 && (
            <div
              className="bg-emerald-600 h-full transition-all duration-500"
              style={{ width: `${scope3Pct}%` }}
              title={`Scope 3: ${totalScope3.toLocaleString()} tons (${scope3Pct}%)`}
            />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between text-xs pt-1 text-slate-600 gap-2">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded bg-blue-600 inline-block" />
            <span>Scope 1 (Direct): <strong>{totalScope1.toLocaleString()} t</strong> ({scope1Pct}%)</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded bg-cyan-500 inline-block" />
            <span>Scope 2 (EV Grid): <strong>{totalScope2.toLocaleString()} t</strong> ({scope2Pct}%)</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded bg-emerald-600 inline-block" />
            <span>Scope 3 (Contracted): <strong>{totalScope3.toLocaleString()} t</strong> ({scope3Pct}%)</span>
          </div>
        </div>
      </div>

      {/* Live Lane Mode Shifts & Scope Re-Allocation Controller */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-black text-slate-900 flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-blue-600" />
              <span>Corridor Mode Optimization & Scope 1-3 Allocation Controller</span>
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Optimizing modes shifts emissions dynamically between Scope 3 diesel carriers, Scope 2 electric charging, and overall CO2 abatement.
            </p>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Managed Corridors</span>
            <span className="text-xs font-mono font-bold text-slate-800">{lanes.length} Active Lanes</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] border-b border-slate-200">
                <th className="py-2.5 px-3">Corridor</th>
                <th className="py-2.5 px-3">Active Mode</th>
                <th className="py-2.5 px-3 text-right">Total CO2e</th>
                <th className="py-2.5 px-3 text-right">Scope 1</th>
                <th className="py-2.5 px-3 text-right">Scope 2 (EV)</th>
                <th className="py-2.5 px-3 text-right">Scope 3</th>
                <th className="py-2.5 px-3 text-center">Recalculate Mode Shift</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {lanes.map(lane => (
                <tr key={lane.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-3">
                    <div className="font-mono font-bold text-slate-900 text-[11px]">{lane.laneCode}</div>
                    <div className="text-slate-500 text-[11px] flex items-center gap-1">
                      <span>{lane.origin.city}, {lane.origin.state}</span>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                      <span>{lane.destination.city}, {lane.destination.state}</span>
                    </div>
                  </td>

                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                      lane.currentMode === 'Intermodal' || lane.currentMode === 'Rail'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : lane.currentMode === 'EV_Truck'
                        ? 'bg-cyan-50 text-cyan-800 border-cyan-200'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}>
                      {lane.currentMode}
                    </span>
                  </td>

                  <td className="py-3 px-3 text-right font-bold text-slate-900">
                    {lane.totalCO2eTons.toLocaleString()} t
                  </td>

                  <td className="py-3 px-3 text-right font-mono text-slate-600">
                    {lane.scope1TonsCO2.toLocaleString()} t
                  </td>

                  <td className="py-3 px-3 text-right font-mono text-cyan-700 font-semibold">
                    {lane.scope2TonsCO2.toLocaleString()} t
                  </td>

                  <td className="py-3 px-3 text-right font-mono text-emerald-700 font-semibold">
                    {lane.scope3TonsCO2.toLocaleString()} t
                  </td>

                  <td className="py-3 px-3 text-center">
                    {onOptimizeLane && (
                      <div className="flex items-center justify-center gap-1 flex-wrap">
                        {(['Truckload', 'Intermodal', 'Rail', 'EV_Truck'] as FreightMode[]).map(mode => (
                          <button
                            key={mode}
                            onClick={() => onOptimizeLane(lane.id, mode)}
                            className={`px-2 py-1 rounded text-[10px] font-medium transition-all cursor-pointer ${
                              lane.currentMode === mode
                                ? 'bg-blue-600 text-white font-bold shadow-xs'
                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                            }`}
                          >
                            {mode === 'EV_Truck' ? 'EV' : mode}
                          </button>
                        ))}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Decarbonization Action Strategies */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-black text-slate-900 flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <span>Prioritized Decarbonization Playbooks</span>
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Data-backed operational initiatives ranked by carbon abatement ROI ($ / ton CO2 avoided).
            </p>
          </div>

          <div className="hidden sm:flex items-center space-x-4 text-right">
            <div>
              <div className="text-[10px] text-slate-500 font-bold">Total Abatement Potential</div>
              <div className="text-sm font-extrabold text-emerald-700">{totalCO2ReductionPotential.toLocaleString()} Tons/yr</div>
            </div>
            <div className="border-l border-slate-200 pl-4">
              <div className="text-[10px] text-slate-500 font-bold">Total Financial Savings</div>
              <div className="text-sm font-extrabold text-amber-700">${(totalCostSavingsPotential / 1000000).toFixed(2)}M /yr</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {strategies.map((strat, idx) => (
            <div key={strat.id} className="bg-slate-50 p-5 rounded-xl border border-slate-200 hover:border-slate-300 transition-all space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center space-x-3">
                  <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 font-mono text-xs font-bold flex items-center justify-center border border-emerald-200">
                    0{idx + 1}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900">{strat.title}</h4>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-800">
                    {strat.impactCategory}
                  </span>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                    Complexity: {strat.implementationComplexity}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed">
                {strat.executiveSummary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs">
                  <div className="text-[10px] text-slate-500 font-bold">CO2 Abatement & Savings</div>
                  <div className="font-bold text-emerald-700 mt-1 flex items-center space-x-3">
                    <span>-{strat.co2ReductionTonsYearly.toLocaleString()} Tons/yr</span>
                    <span className="text-slate-300">|</span>
                    <span className="text-amber-700">+${strat.estimatedCostSavingsUsdYearly.toLocaleString()}/yr</span>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs">
                  <div className="text-[10px] text-slate-500 font-bold">GCP & BigQuery Pipeline Anchor</div>
                  <div className="font-mono text-slate-800 font-semibold mt-1 text-[11px] truncate">
                    {strat.gcpPipelineComponent}
                  </div>
                </div>
              </div>

              {/* Actionable Steps */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] font-bold text-slate-700">Implementation Steps:</span>
                <ul className="space-y-1">
                  {strat.actionableSteps.map((step, sIdx) => (
                    <li key={sIdx} className="text-xs text-slate-700 flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

