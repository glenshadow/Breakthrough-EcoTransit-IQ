import React, { useState, useRef, useEffect } from 'react';
import { ShipmentLane } from '../types';
import {
  Bot,
  Sparkles,
  Send,
  Loader2,
  RefreshCw,
  Cpu,
  FileText,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
  ChevronDown
} from 'lucide-react';

interface AICopilotProps {
  lanes: ShipmentLane[];
}

export const AICopilot: React.FC<AICopilotProps> = ({ lanes }) => {
  const [selectedLaneId, setSelectedLaneId] = useState<string>(lanes[0]?.id || '');
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [response, setResponse] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.max(80, textareaRef.current.scrollHeight)}px`;
    }
  }, [customPrompt]);

  const selectedLane = lanes.find(l => l.id === selectedLaneId) || lanes[0];

  const presetQueries = [
    {
      title: 'Analyze Selected Lane Decarbonization Strategy',
      prompt: `Analyze Freight Lane ${selectedLane.laneCode} (${selectedLane.origin.city} -> ${selectedLane.destination.city}). Distance: ${selectedLane.distanceMiles} miles, Current Mode: ${selectedLane.currentMode}, Total CO2e: ${selectedLane.totalCO2eTons} tons. Provide a 3-step modal shift action plan to maximize CO2 reductions and fuel cost savings.`
    },
    {
      title: 'Generate Enterprise Network Modal Shift Roadmap',
      prompt: `Act as Breakthrough's Senior Principal Freight Architect. Analyze our total network of ${lanes.length} global freight corridors. Recommend an overarching modal shift strategy moving long-haul solo truckloads to BNSF/Union Pacific Intermodal Rail and short-haul drayage to Electric Heavy Duty Trucks.`
    },
    {
      title: 'Fuel Price Indexing & Surcharge Containment Memo',
      prompt: `Draft an executive memo for a Chief Supply Chain Officer explaining how replacing lagging DOE national diesel averages with Breakthrough daily location-specific fair market pricing eliminates artificial carrier margin inflation.`
    }
  ];

  const handleExecutePrompt = async (promptToRun?: string) => {
    const finalPrompt = promptToRun || customPrompt;
    if (!finalPrompt.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/ai/decarbonize-recommendation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lane: selectedLane,
          customPrompt: finalPrompt
        })
      });

      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }
      setResponse(data.recommendation);
    } catch (err: any) {
      setError(err.message || 'Failed to reach Gemini AI advisor endpoint');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Bot className="w-4 h-4 text-blue-600" />
              <span>FELIX™ Server-Side Gemini Intelligence Copilot</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">FELIX™ Decarbonization AI Copilot</h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              Leverage server-side Gemini intelligence to generate real-time route decarbonization recommendations, lane modal shift strategies, and executive fuel hedging memos.
            </p>
          </div>

          <div className="flex items-center space-x-2 bg-blue-50 px-3.5 py-2 rounded-xl border border-blue-200 text-xs font-mono text-blue-800 font-bold shrink-0">
            <Cpu className="w-4 h-4 text-blue-600" />
            <span>@google/genai (Gemini 2.5)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Preset & Prompt Input (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Lane Selector */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
            <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider">
              Target Freight Lane Context:
            </label>
            <div className="relative">
              <select
                value={selectedLaneId}
                onChange={e => setSelectedLaneId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-3.5 pr-10 py-2.5 text-xs text-slate-900 font-bold focus:outline-none focus:border-blue-600 focus:bg-white appearance-none cursor-pointer shadow-sm transition-all"
              >
                {lanes.map(l => (
                  <option key={l.id} value={l.id}>
                    {l.laneCode}: {l.origin.city} to {l.destination.city} ({l.distanceMiles} mi)
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1">
              <div className="flex justify-between text-slate-600 font-medium">
                <span>Current Mode:</span>
                <span className="font-bold text-slate-900">{selectedLane.currentMode}</span>
              </div>
              <div className="flex justify-between text-slate-600 font-medium">
                <span>Annual Total CO2e:</span>
                <span className="font-bold text-emerald-700">{selectedLane.totalCO2eTons} Tons</span>
              </div>
              <div className="flex justify-between text-slate-600 font-medium">
                <span>Optimal Shift Mode:</span>
                <span className="font-bold text-amber-700">{selectedLane.optimalMode}</span>
              </div>
            </div>
          </div>

          {/* Presets */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-1.5">
              <Lightbulb className="w-4 h-4 text-emerald-600" />
              <span>Recommended Strategic Prompts</span>
            </h3>

            <div className="space-y-2">
              {presetQueries.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCustomPrompt(preset.prompt);
                    handleExecutePrompt(preset.prompt);
                  }}
                  className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-blue-50/60 border border-slate-200 hover:border-blue-200 transition-all text-xs text-slate-800 cursor-pointer group"
                >
                  <div className="font-bold text-blue-700 flex items-center justify-between">
                    <span>{preset.title}</span>
                    <Sparkles className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">{preset.prompt}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Input */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
            <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider">
              Custom Decarbonization Prompt:
            </label>
            <textarea
              ref={textareaRef}
              value={customPrompt}
              onChange={e => {
                setCustomPrompt(e.target.value);
              }}
              placeholder="Ask Gemini to analyze carbon reduction levers, fuel surcharges, or modal shift scenarios..."
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs text-slate-900 font-medium placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white resize-none overflow-hidden transition-[height] duration-100 min-h-[80px]"
            />
            <button
              onClick={() => handleExecutePrompt()}
              disabled={isLoading || !customPrompt.trim()}
              className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                isLoading || !customPrompt.trim()
                  ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Generating AI Strategy...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-white" />
                  <span>Execute AI Strategy Analysis</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: AI Output Viewer (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>FELIX™ Executive Strategy Memo</span>
              </h3>
              {response && (
                <span className="text-[11px] text-emerald-800 font-mono font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Ready
                </span>
              )}
            </div>

            {error && (
              <div className="mt-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {isLoading && (
              <div className="py-20 flex flex-col items-center justify-center text-center space-y-3">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                <p className="text-xs text-slate-600 font-medium">
                  Evaluating Scope 1-3 carbon intensity & fuel market indices via server-side Gemini...
                </p>
              </div>
            )}

            {!isLoading && response && (
              <div className="mt-4 prose prose-slate prose-xs max-w-none text-slate-800 leading-relaxed space-y-3 whitespace-pre-line font-sans bg-slate-50 p-5 rounded-xl border border-slate-200">
                {response}
              </div>
            )}

            {!isLoading && !response && !error && (
              <div className="py-20 flex flex-col items-center justify-center text-center space-y-3 text-slate-500">
                <Bot className="w-12 h-12 text-slate-400" />
                <p className="text-xs max-w-sm">
                  Select a recommended prompt or enter a custom prompt on the left to run Breakthrough's Gemini AI Decarbonization Copilot.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>Server-side endpoint: <strong className="text-slate-800 font-mono">/api/ai/decarbonize-recommendation</strong></span>
            <span className="text-emerald-700 font-bold">Zero API keys exposed to browser</span>
          </div>
        </div>
      </div>
    </div>
  );
};
