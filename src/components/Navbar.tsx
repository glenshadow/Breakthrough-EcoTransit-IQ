import React from 'react';
import { BreakthroughLogo } from './BreakthroughLogo';
import {
  Truck,
  Fuel,
  Leaf,
  Bot,
  Code2,
  Cpu,
  Calculator,
  Terminal,
  Database,
  Activity,
  Box
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  totalCO2Saved: number;
  costSavingsPct: number;
  totalShipmentsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  totalCO2Saved,
  costSavingsPct,
  totalShipmentsCount
}) => {
  const tabs = [
    { id: 'lanes', label: 'Capaciti™ Lanes', fullLabel: 'Capaciti™ Freight Lanes & Network Intelligence', icon: Truck },
    { id: 'calculator', label: 'Cost & Carbon Calculator', fullLabel: 'Transportation Cost & Carbon Calculator', icon: Calculator, badge: 'Resource' },
    { id: 'fuel', label: 'Fuel Recovery™', fullLabel: 'Fuel Recovery™ Market Energy Intelligence', icon: Fuel },
    { id: 'python_service', label: 'Python FastAPI', fullLabel: 'Python 3.11 & FastAPI Microservice Sandbox', icon: Terminal, badge: 'Python 3.11' },
    { id: 'dbt_hub', label: 'dbt & BigQuery', fullLabel: 'BigQuery Data Analytics & dbt Pipeline Hub', icon: Database, badge: 'Data Pipeline' },
    { id: 'gcp_ops', label: 'GCP Observability', fullLabel: 'GCP Cloud Operations & Monitoring Center', icon: Activity, badge: 'Cloud Ops' },
    { id: 'terraform_iac', label: 'Terraform & Docker', fullLabel: 'Terraform IaC & Docker Container Blueprint', icon: Box, badge: 'IaC' },
    { id: 'copilot', label: 'FELIX™ AI', fullLabel: 'FELIX™ AI Strategy Copilot', icon: Bot, badge: 'Gemini AI' },
    { id: 'graphql', label: 'GraphQL API', fullLabel: 'GraphQL API Explorer', icon: Code2, badge: 'Endpoint' },
    { id: 'architecture', label: 'System Architecture', fullLabel: 'Staff Architecture & Data Lineage', icon: Cpu }
  ];

  const handleNavigate = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 relative sm:sticky sm:top-0 z-50 shadow-sm">
      {/* Main Header Container with consistent padding and keylines */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Header Branding */}
        <div className="py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <BreakthroughLogo
            size="md"
            showSubtitle={true}
            onClick={() => handleNavigate('lanes')}
          />

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 gap-2 bg-slate-50 p-1.5 sm:p-2 rounded-xl border border-slate-200 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('calculator')}
              title="Go to Transportation Cost & Carbon Calculator"
              className="px-2.5 py-1 text-center sm:text-left hover:bg-emerald-100/70 rounded-lg transition-colors cursor-pointer group focus:outline-none active:bg-emerald-200/80"
            >
              <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-500 font-bold flex items-center gap-1 group-hover:text-emerald-800">
                <Leaf className="w-3 h-3 text-emerald-600 hidden sm:inline group-hover:scale-110 transition-transform" /> CO2 Abatement
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-emerald-700 flex items-center justify-center sm:justify-start gap-1">
                <span>{totalCO2Saved.toLocaleString()}</span>
                <span className="text-[9px] text-slate-500 font-normal">Tons</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleNavigate('fuel')}
              title="Go to Fuel Recovery™ Intelligence"
              className="px-2.5 py-1 border-l border-slate-200 text-center sm:text-left hover:bg-amber-100/70 rounded-lg transition-colors cursor-pointer group focus:outline-none active:bg-amber-200/80"
            >
              <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-500 font-bold flex items-center gap-1 group-hover:text-amber-800">
                <Fuel className="w-3 h-3 text-amber-600 hidden sm:inline group-hover:scale-110 transition-transform" /> Fuel Recovery™
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-amber-700 flex items-center justify-center sm:justify-start gap-1">
                <span>-{costSavingsPct}%</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleNavigate('graphql')}
              title="Go to GraphQL API Explorer"
              className="px-2.5 py-1 border-l border-slate-200 text-center sm:text-left hover:bg-blue-100/70 rounded-lg transition-colors cursor-pointer group focus:outline-none active:bg-blue-200/80"
            >
              <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-500 font-bold flex items-center gap-1 group-hover:text-blue-800">
                <Code2 className="w-3 h-3 text-blue-600 hidden sm:inline group-hover:scale-110 transition-transform" /> GraphQL Engine
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-blue-700 flex items-center justify-center sm:justify-start gap-1">
                <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
                <span className="text-[11px] text-slate-800 font-mono">18ms</span>
              </div>
            </button>
          </div>
        </div>

        {/* Horizontal Keyline Divider - perfectly aligned with content bounds */}
        <div className="border-t border-slate-200 w-full" />

        {/* Navigation Tabs */}
        <div className="py-2.5">
          <nav className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-1.5 w-full" aria-label="Tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                  document.documentElement.scrollTop = 0;
                  document.body.scrollTop = 0;
                }}
                title={tab.fullLabel}
                className={`w-full sm:w-auto flex items-center justify-start space-x-1.5 px-2.5 sm:px-3 py-1.5 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white font-bold shadow-sm shadow-blue-500/20'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100 bg-slate-50/80 border border-slate-200'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span className="truncate">{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`ml-auto sm:ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold shrink-0 ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-blue-50 text-blue-700 border border-blue-200'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
      </div>
    </header>
  );
};
