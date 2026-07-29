import React, { useState } from 'react';
import {
  Activity,
  Server,
  Cloud,
  Bell,
  Terminal,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Search,
  Filter,
  Cpu,
  Clock,
  Layers
} from 'lucide-react';

export const GcpMonitoringDashboard: React.FC = () => {
  const [logFilter, setLogFilter] = useState<'ALL' | 'INFO' | 'WARN' | 'ERROR'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [alertTriggered, setAlertTriggered] = useState(false);

  const logEntries = [
    { timestamp: '09:36:45.102', level: 'INFO', service: 'fastapi-padd-engine', traceId: 'tr-9f2a81', message: 'Calculated Breakthrough Fair Fuel Surcharge for region PADD-2 ($3.42/gal)' },
    { timestamp: '09:36:44.882', level: 'INFO', service: 'express-graphql-gateway', traceId: 'tr-3b8112', message: 'Executed GraphQL Query GetFreightLanes (1,420 rows, 14ms execution time)' },
    { timestamp: '09:36:42.015', level: 'DEBUG', service: 'asyncpg-connection-pool', traceId: 'tr-882a99', message: 'Acquired pool connection #4 from Cloud SQL Postgres (0.8ms latency)' },
    { timestamp: '09:36:39.412', level: 'WARN', service: 'dbt-runner-cloudrun', traceId: 'tr-551b01', message: 'BigQuery slot utilization reached 82% during incremental merge on fct_shipment_emissions' },
    { timestamp: '09:36:35.910', level: 'INFO', service: 'fastapi-padd-engine', traceId: 'tr-110a34', message: 'POST /api/v1/emissions/scope123 HTTP/1.1 200 OK (18ms)' },
    { timestamp: '09:36:30.220', level: 'ERROR', service: 'eia-api-fetcher', traceId: 'tr-221c90', message: 'EIA API rate limit warning threshold 80% reached - fallback to cached PADD daily rates' }
  ];

  const filteredLogs = logEntries.filter(log => {
    const matchesLevel = logFilter === 'ALL' || log.level === logFilter;
    const term = searchTerm ? searchTerm.toLowerCase() : '';
    const matchesSearch = !term ||
      (log.message || '').toLowerCase().includes(term) ||
      (log.service || '').toLowerCase().includes(term) ||
      (log.traceId || '').toLowerCase().includes(term);
    return matchesLevel && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Cloud className="w-4 h-4 text-blue-600" />
              <span>Google Cloud Operations Suite (Cloud Monitoring & Cloud Logging)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">GCP Observability & Operations Center</h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              Real-time telemetry, container CPU/memory profiling, p99 latency distributions, and structured log streams across Cloud Run and Cloud SQL.
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-emerald-50 p-3 rounded-xl border border-emerald-200 shrink-0">
            <Activity className="w-5 h-5 text-emerald-600 animate-pulse" />
            <div className="text-xs">
              <span className="text-slate-500 font-bold block">Overall System Health</span>
              <span className="font-mono text-emerald-800 font-extrabold">All Services Operational</span>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider">Cloud Run CPU</span>
            <Cpu className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">18.4%</div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full w-[18.4%]"></div>
          </div>
          <span className="text-[10px] text-slate-500 font-medium block">4 Container vCPUs Allocated</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider">Container RAM</span>
            <Server className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">342 MB / 2 GB</div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-emerald-600 h-full w-[17%]"></div>
          </div>
          <span className="text-[10px] text-slate-500 font-medium block">Scale-to-Zero Auto-scaling Active</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider">p99 Latency</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">18 ms</div>
          <span className="text-[10px] text-emerald-700 font-bold block flex items-center space-x-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>Well below 500ms SLO limit</span>
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider">Throughput</span>
            <Activity className="w-4 h-4 text-cyan-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">1,480 req/min</div>
          <span className="text-[10px] text-slate-500 font-medium block">2xx Success Rate: 99.98%</span>
        </div>
      </div>

      {/* Cloud Logging Live Stream */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 text-slate-200 shadow-lg space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-slate-800 pb-3 gap-3">
          <div className="flex items-center space-x-2 shrink-0">
            <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-mono text-xs sm:text-sm font-bold text-slate-200">GCP Cloud Logging Stream (Structured JSON)</span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
            {/* Filter by level */}
            <div className="flex items-center space-x-1 bg-slate-800 p-1 rounded-lg border border-slate-700 text-xs font-mono shrink-0">
              {(['ALL', 'INFO', 'WARN', 'ERROR'] as const).map(lvl => (
                <button
                  key={lvl}
                  onClick={() => setLogFilter(lvl)}
                  className={`flex-1 sm:flex-initial px-2.5 py-1 rounded font-bold transition-all cursor-pointer text-center ${
                    logFilter === lvl ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            {/* Search Box */}
            <div className="relative flex-1 sm:w-60 lg:w-48">
              <input
                type="text"
                placeholder="Search logs or trace_id..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-800 text-xs text-slate-200 font-mono pl-7 pr-3 py-1.5 rounded-lg border border-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2.5" />
            </div>
          </div>
        </div>

        {/* Logs Table */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs space-y-2 overflow-x-auto">
          {filteredLogs.map((log, idx) => (
            <div key={idx} className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-slate-700 space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <div className="flex items-center space-x-2">
                  <span className="text-slate-500">{log.timestamp}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded font-bold text-[10px] ${
                      log.level === 'INFO'
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                        : log.level === 'WARN'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : log.level === 'ERROR'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {log.level}
                  </span>
                  <span className="text-cyan-400 font-bold">{log.service}</span>
                </div>
                <span className="text-slate-500 text-[10px]">trace_id: {log.traceId}</span>
              </div>
              <p className="text-slate-200 text-xs pl-2 border-l-2 border-slate-700 whitespace-pre-wrap break-words break-all">{log.message}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Alerting Policies & SLO Compliance */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-3 gap-2">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
            <Bell className="w-4 h-4 text-amber-500 shrink-0" />
            <span>GCP Alerting Policies & SLO Compliance</span>
          </h3>

          <button
            onClick={() => setAlertTriggered(!alertTriggered)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
              alertTriggered ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{alertTriggered ? 'Simulate Normal State' : 'Simulate Test Alert'}</span>
          </button>
        </div>

        {alertTriggered && (
          <div className="p-4 bg-amber-50 border border-amber-300 rounded-xl text-xs text-amber-900 space-y-1">
            <div className="font-bold flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>TEST ALERT FIRED: Cloud SQL Connection Pool Usage &gt; 80%</span>
            </div>
            <p>Notification sent via PagerDuty / Slack #ops-breakthrough. Recovery strategy: auto-scaling connection pool size.</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
            <span className="text-slate-500 font-bold block">Availability SLO</span>
            <span className="text-base font-bold text-slate-900 font-mono">99.99%</span>
            <span className="text-[10px] text-emerald-700 font-bold block">Error Budget Remaining: 98.4%</span>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
            <span className="text-slate-500 font-bold block">Latency Threshold Alert</span>
            <span className="text-base font-bold text-slate-900 font-mono">&lt; 500 ms (p99)</span>
            <span className="text-[10px] text-emerald-700 font-bold block">Current p99: 18 ms</span>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
            <span className="text-slate-500 font-bold block">dbt Pipeline Failure Alert</span>
            <span className="text-base font-bold text-slate-900 font-mono">Enabled</span>
            <span className="text-[10px] text-emerald-700 font-bold block">Last run: Successful</span>
          </div>
        </div>
      </div>
    </div>
  );
};
