import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { FreightLanes } from './components/FreightLanes';
import { FuelIntelligence } from './components/FuelIntelligence';
import { AICopilot } from './components/AICopilot';
import { GraphQLExplorer } from './components/GraphQLExplorer';
import { ArchitectureView } from './components/ArchitectureView';
import { CostCarbonCalculator } from './components/CostCarbonCalculator';
import { PythonBackendExplorer } from './components/PythonBackendExplorer';
import { DbtBigQueryHub } from './components/DbtBigQueryHub';
import { GcpMonitoringDashboard } from './components/GcpMonitoringDashboard';
import { TerraformDockerHub } from './components/TerraformDockerHub';
import {
  MOCK_LANES,
  MOCK_FUEL_BENCHMARKS,
  MOCK_DECARBONIZATION_STRATEGIES,
  MOCK_SYSTEM_NODES
} from './data/mockData';
import { ShipmentLane, FreightMode } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('lanes');
  const [lanes, setLanes] = useState<ShipmentLane[]>(MOCK_LANES);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [activeTab]);

  // Calculate live global stats across active lanes
  const totalCO2Saved = lanes.reduce((acc, l) => {
    if (l.currentMode !== 'Truckload') {
      const baselineCO2 = l.totalCO2eTons * 2.2; // Estimated baseline
      return acc + Math.round(baselineCO2 - l.totalCO2eTons);
    }
    return acc;
  }, 14820); // Baseline saved tons

  const totalShipmentsCount = lanes.reduce((acc, l) => acc + l.annualVolumeShipments, 0);

  const getModeFactors = (mode: FreightMode) => {
    switch (mode) {
      case 'Truckload':
        return { factor: 1.0, scope1Ratio: 0, scope2Ratio: 0, scope3Ratio: 1.0 };
      case 'LTL':
        return { factor: 0.85, scope1Ratio: 0, scope2Ratio: 0, scope3Ratio: 1.0 };
      case 'Intermodal':
        return { factor: 0.38, scope1Ratio: 0, scope2Ratio: 0, scope3Ratio: 1.0 };
      case 'Rail':
        return { factor: 0.25, scope1Ratio: 0, scope2Ratio: 0, scope3Ratio: 1.0 };
      case 'EV_Truck':
        return { factor: 0.12, scope1Ratio: 0, scope2Ratio: 0.85, scope3Ratio: 0.15 };
      default:
        return { factor: 1.0, scope1Ratio: 0, scope2Ratio: 0, scope3Ratio: 1.0 };
    }
  };

  const handleOptimizeLane = (laneId: string, newMode: FreightMode) => {
    setLanes(prevLanes =>
      prevLanes.map(lane => {
        if (lane.id === laneId) {
          const prevFactors = getModeFactors(lane.currentMode);
          const newFactors = getModeFactors(newMode);

          // Derive standard baseline truckload CO2 for this lane
          const baselineCO2 = lane.totalCO2eTons / prevFactors.factor;
          const newTotalCO2 = Math.round(baselineCO2 * newFactors.factor);

          const newScope1 = Math.round(newTotalCO2 * newFactors.scope1Ratio);
          const newScope2 = Math.round(newTotalCO2 * newFactors.scope2Ratio);
          const newScope3 = newTotalCO2 - newScope1 - newScope2;

          return {
            ...lane,
            currentMode: newMode,
            totalCO2eTons: newTotalCO2,
            scope1TonsCO2: newScope1,
            scope2TonsCO2: newScope2,
            scope3TonsCO2: newScope3,
            lastOptimizedDate: new Date().toISOString().slice(0, 10)
          };
        }
        return lane;
      })
    );

    const lane = lanes.find(l => l.id === laneId);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white overflow-x-clip">
      {/* Primary Header & Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalCO2Saved={totalCO2Saved}
        costSavingsPct={18.4}
        totalShipmentsCount={totalShipmentsCount}
      />

      {/* Main View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {activeTab === 'lanes' && (
          <FreightLanes lanes={lanes} onOptimizeLane={handleOptimizeLane} />
        )}

        {activeTab === 'calculator' && (
          <CostCarbonCalculator />
        )}

        {activeTab === 'fuel' && (
          <FuelIntelligence benchmarks={MOCK_FUEL_BENCHMARKS} />
        )}

        {activeTab === 'python_service' && (
          <PythonBackendExplorer />
        )}

        {activeTab === 'dbt_hub' && (
          <DbtBigQueryHub />
        )}

        {activeTab === 'gcp_ops' && (
          <GcpMonitoringDashboard />
        )}

        {activeTab === 'terraform_iac' && (
          <TerraformDockerHub />
        )}

        {activeTab === 'copilot' && (
          <AICopilot lanes={lanes} />
        )}

        {activeTab === 'graphql' && (
          <GraphQLExplorer />
        )}

        {activeTab === 'architecture' && (
          <ArchitectureView nodes={MOCK_SYSTEM_NODES} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12 text-xs text-slate-600 shadow-inner overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center space-x-3 shrink-0">
            <img
              src="/breakthrough-logo.svg"
              alt="Breakthrough"
              className="h-6 w-auto object-contain shrink-0"
            />
            <span className="text-slate-300">|</span>
            <span className="font-bold text-slate-900 text-xs">EcoTransit™ IQ</span>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-end gap-2 sm:gap-4 text-slate-500 text-[11px] max-w-2xl text-center md:text-right">
            <div>
              <span className="text-slate-500">Tech Stack:</span>{' '}
              <span className="text-slate-800 font-medium">Python 3.11, FastAPI, Postgres, Node, React, TypeScript, GraphQL</span>
            </div>
            <span className="hidden sm:inline text-slate-300">•</span>
            <div>
              <span className="text-slate-500">Cloud & Analytics:</span>{' '}
              <span className="text-slate-800 font-medium">GCP Cloud Run, BigQuery, dbt, Terraform, Docker, Cloud Monitoring</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Button to Scroll Back to Top */}
      <ScrollToTopButton activeTab={activeTab} />
    </div>
  );
}
