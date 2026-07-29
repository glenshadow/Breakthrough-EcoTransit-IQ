import React, { useState, useRef } from 'react';
import { SystemArchitectureNode } from '../types';
import {
  Cpu,
  Database,
  Cloud,
  Server,
  Code2,
  Workflow,
  ShieldCheck,
  Zap,
  Activity,
  Box,
  Layers,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Sparkles,
  Info,
  Github
} from 'lucide-react';

interface ArchitectureViewProps {
  nodes: SystemArchitectureNode[];
}

export const ArchitectureView: React.FC<ArchitectureViewProps> = ({ nodes }) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(nodes[0]?.id || '');
  const inspectorRef = useRef<HTMLDivElement>(null);

  const selectedNode = nodes.find(n => n.id === selectedNodeId) || nodes[0];

  const handleNodeSelect = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    setTimeout(() => {
      if (inspectorRef.current) {
        const element = inspectorRef.current;
        const navHeader = document.querySelector('header');
        
        let stickyNavHeight = 0;
        if (navHeader) {
          const style = window.getComputedStyle(navHeader);
          if (style.position === 'sticky' || style.position === 'fixed') {
            stickyNavHeight = navHeader.getBoundingClientRect().height;
          }
        }
        const extraMargin = 16; // breathing space above card

        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - stickyNavHeight - extraMargin;

        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth'
        });
      }
    }, 50);
  };

  const realNodesCount = nodes.filter(n => n.implementationStatus === 'real').length;
  const simulatedNodesCount = nodes.filter(n => n.implementationStatus === 'simulated').length;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Cpu className="w-4 h-4 text-blue-600" />
              <span>Staff Engineer System Design & Data Lineage</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">System Architecture & Pipeline Lineage</h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              Architectural blueprint showcasing end-to-end telemetry across Breakthrough's tech stack: Python 3.11 & FastAPI Microservices, Node GraphQL Gateway, Cloud SQL Postgres, Google BigQuery, dbt transformations, Terraform IaC, Docker builds, and GCP Observability.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
            <div className="flex items-center space-x-2 bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-200 text-xs w-full sm:w-auto">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
              <div>
                <span className="text-slate-500 font-bold block text-[10px]">Live Production Code</span>
                <span className="font-mono text-emerald-800 font-extrabold">{realNodesCount + 1} Components Real</span>
              </div>
            </div>

            <div className="flex items-center space-x-2 bg-amber-50 px-3 py-2 rounded-xl border border-amber-200 text-xs w-full sm:w-auto">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0"></span>
              <div>
                <span className="text-slate-500 font-bold block text-[10px]">Architectural Specs</span>
                <span className="font-mono text-amber-800 font-extrabold">{simulatedNodesCount} Components Demo</span>
              </div>
            </div>

            <a
              href="https://github.com/glenshadow/Breakthrough-EcoTransit-IQ"
              target="_blank"
              rel="noopener noreferrer"
              id="github-repository-btn"
              className="flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm hover:shadow shrink-0 w-full sm:w-auto"
            >
              <Github className="w-4 h-4 text-slate-100" />
              <span>View GitHub</span>
            </a>
          </div>
        </div>

        {/* Real vs Simulated Architectural Legend Callout */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs text-slate-700 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-2.5">
            <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800 shrink-0 mt-0.5 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            </div>
            <div>
              <span className="font-bold text-slate-900 block text-xs">Real Live Runtime Components:</span>
              <p className="text-slate-600 text-[11px] mt-0.5 leading-normal">
                <strong>React 18 SPA</strong>, <strong>Node.js / Express Server</strong>, <strong>Google Gemini 2.5 API</strong> via <code className="bg-slate-200 px-1 rounded text-slate-800 font-mono text-[10px]">@google/genai</code>, and <strong>GraphQL API Gateway</strong> run live active server and browser code in this Cloud Run environment.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-2.5">
            <div className="p-1.5 rounded-lg bg-amber-100 text-amber-800 shrink-0 mt-0.5 font-bold">
              <Info className="w-4 h-4 text-amber-700" />
            </div>
            <div>
              <span className="font-bold text-slate-900 block text-xs">Simulated / Demonstration Specifications:</span>
              <p className="text-slate-600 text-[11px] mt-0.5 leading-normal">
                <strong>Python FastAPI</strong>, <strong>Cloud SQL Postgres</strong>, <strong>Google BigQuery</strong>, <strong>dbt Pipelines</strong>, <strong>Terraform IaC</strong>, and <strong>GCP Observability</strong> algorithms are executed via TypeScript routines and in-memory stores to eliminate external GCP resource dependencies.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* System Node Diagram Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {nodes.map((node) => {
          const isSelected = node.id === selectedNode.id;
          const isReal = node.implementationStatus === 'real';

          return (
            <div
              key={node.id}
              onClick={() => handleNodeSelect(node.id)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-4 shadow-sm relative overflow-hidden ${
                isSelected
                  ? 'bg-white border-blue-600 ring-2 ring-blue-500/20 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 truncate">
                  {node.type}
                </span>

                {isReal ? (
                  <span className="flex items-center space-x-1 text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-300 font-bold shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    <span>REAL CODE</span>
                  </span>
                ) : (
                  <span className="flex items-center space-x-1 text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-300 font-bold shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    <span>SIMULATED</span>
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900">{node.name}</h3>
                <p className="text-xs text-slate-500 font-mono font-medium mt-0.5">{node.technology}</p>
                <div className="mt-2 text-[11px] font-semibold text-slate-600 flex items-center space-x-1">
                  <span className="text-slate-400 font-normal">Runtime:</span>
                  <span className="bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded font-mono text-[10px] border border-slate-200">
                    {node.runtimeContext}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-slate-500 block text-[10px] font-bold">p99 Latency</span>
                  <span className="font-mono text-slate-900 font-bold">{node.p99LatencyMs} ms</span>
                </div>

                <div>
                  <span className="text-slate-500 block text-[10px] font-bold">Throughput</span>
                  <span className="font-mono text-slate-900 font-bold">{node.throughputPerMin.toLocaleString()} /min</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Deep-Dive Architectural Inspector */}
      <div ref={inspectorRef} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6 scroll-mt-28">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-2">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-blue-700">{selectedNode.type}</span>
              {selectedNode.implementationStatus === 'real' ? (
                <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider">
                  Real Production Code
                </span>
              ) : (
                <span className="bg-amber-100 text-amber-800 border border-amber-300 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider">
                  Simulated Architectural Spec
                </span>
              )}
            </div>
            <h3 className="text-lg font-black text-slate-900 mt-1">{selectedNode.name} Inspector</h3>
          </div>

          <div className="text-xs font-mono bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-800 font-bold">
            {selectedNode.technology}
          </div>
        </div>

        {/* Real vs Simulated Detailed Explanation Callout */}
        <div className={`p-4 rounded-xl border space-y-2 ${
          selectedNode.implementationStatus === 'real'
            ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
            : 'bg-amber-50/70 border-amber-200 text-amber-950'
        }`}>
          <div className="flex items-center space-x-2 font-extrabold text-xs">
            {selectedNode.implementationStatus === 'real' ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-emerald-900 uppercase tracking-wider">Live Runtime Status & Verification: REAL</span>
              </>
            ) : (
              <>
                <Info className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="text-amber-900 uppercase tracking-wider">Live Runtime Status & Verification: SIMULATED</span>
              </>
            )}
          </div>
          <p className="text-xs leading-relaxed font-medium">
            {selectedNode.statusExplanation}
          </p>
        </div>

        <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200 font-medium">
          <strong>Component Description:</strong> {selectedNode.description}
        </p>

        {/* Technical Governance Notes for Staff Interview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Architectural Principles & Trade-offs</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Unified GraphQL Layer:</strong> Decouples client presentation from heterogeneous data sources (Postgres + BigQuery).</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Async dbt Pipeline:</strong> Offloads heavy Scope 1-3 carbon aggregations from hot transactional paths to batch/streaming BigQuery dbt runs.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>IaC via Terraform:</strong> Declarative Cloud Run & Cloud SQL provisioning in GCP ensures reproducible dev/staging/prod environments.</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
              <Workflow className="w-4 h-4 text-blue-600" />
              <span>Data Lineage & Connectivity</span>
            </h4>
            <div className="space-y-2 text-xs">
              <div>
                <span className="text-slate-500 text-[11px] block font-bold">Upstream Connections:</span>
                <span className="font-mono text-blue-800 font-bold">
                  {selectedNode.upstreamIds.length > 0 ? selectedNode.upstreamIds.join(', ') : 'Client Ingress / Edge'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 text-[11px] block font-bold">Downstream Dependents:</span>
                <span className="font-mono text-emerald-800 font-bold">
                  {selectedNode.downstreamIds.length > 0 ? selectedNode.downstreamIds.join(', ') : 'Terminal Storage / Analytics Sink'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Front-End Stack & Client Architecture */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-3 gap-2">
          <div>
            <div className="flex items-center space-x-2 text-cyan-700 text-xs font-bold uppercase tracking-wider">
              <Code2 className="w-4 h-4 text-cyan-600" />
              <span>Client Presentation Layer</span>
            </div>
            <h3 className="text-lg font-black text-slate-900 mt-0.5">Front-End Application Stack</h3>
          </div>
          <span className="text-xs font-mono bg-emerald-100 text-emerald-800 border border-emerald-300 px-3 py-1 rounded-lg font-extrabold self-start sm:self-auto flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>REAL (Live Browser SPA + Express Server)</span>
          </span>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          The EcoTransit™ IQ front-end is engineered as a high-performance single-page application built for real-time freight energy analytics, interactive GraphQL telemetry exploration, and responsive multi-screen decision support.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-xs">
              <Box className="w-4 h-4 text-blue-600" />
              <span>UI Framework & Build</span>
            </div>
            <ul className="text-xs text-slate-600 space-y-1 font-medium">
              <li className="flex items-center justify-between">
                <span>Core Framework:</span>
                <strong className="text-emerald-700 font-mono text-[11px]">React 18 (Real)</strong>
              </li>
              <li className="flex items-center justify-between">
                <span>Language:</span>
                <strong className="text-emerald-700 font-mono text-[11px]">TypeScript 5 (Real)</strong>
              </li>
              <li className="flex items-center justify-between">
                <span>Bundler & HMR:</span>
                <strong className="text-emerald-700 font-mono text-[11px]">Vite 5 (Real)</strong>
              </li>
            </ul>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-xs">
              <Layers className="w-4 h-4 text-cyan-600" />
              <span>Styling & Components</span>
            </div>
            <ul className="text-xs text-slate-600 space-y-1 font-medium">
              <li className="flex items-center justify-between">
                <span>CSS Engine:</span>
                <strong className="text-emerald-700 font-mono text-[11px]">Tailwind CSS (Real)</strong>
              </li>
              <li className="flex items-center justify-between">
                <span>Iconography:</span>
                <strong className="text-emerald-700 font-mono text-[11px]">Lucide React (Real)</strong>
              </li>
              <li className="flex items-center justify-between">
                <span>Typography:</span>
                <strong className="text-emerald-700 font-mono text-[11px]">Plus Jakarta / Inter</strong>
              </li>
            </ul>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-xs">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>State & Data Hydration</span>
            </div>
            <ul className="text-xs text-slate-600 space-y-1 font-medium">
              <li className="flex items-center justify-between">
                <span>API Gateway:</span>
                <strong className="text-emerald-700 font-mono text-[11px]">GraphQL / Express (Real)</strong>
              </li>
              <li className="flex items-center justify-between">
                <span>State Engine:</span>
                <strong className="text-emerald-700 font-mono text-[11px]">React Hooks & Context</strong>
              </li>
              <li className="flex items-center justify-between">
                <span>Recalculation:</span>
                <strong className="text-emerald-700 font-mono text-[11px]">Real-Time Scope 1-3</strong>
              </li>
            </ul>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-xs">
              <Cpu className="w-4 h-4 text-emerald-600" />
              <span>AI & Copilot SDK</span>
            </div>
            <ul className="text-xs text-slate-600 space-y-1 font-medium">
              <li className="flex items-center justify-between">
                <span>AI Engine:</span>
                <strong className="text-emerald-700 font-mono text-[11px]">Gemini 2.5 (Real API)</strong>
              </li>
              <li className="flex items-center justify-between">
                <span>SDK Package:</span>
                <strong className="text-emerald-700 font-mono text-[11px]">@google/genai (Real)</strong>
              </li>
              <li className="flex items-center justify-between">
                <span>Architecture:</span>
                <strong className="text-emerald-700 font-mono text-[11px]">Server Proxy / API</strong>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
