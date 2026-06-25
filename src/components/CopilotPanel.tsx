import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChatMessage, TelemetryState, CalculatedHealth, AlertItem } from '../types';
import { Send, Cpu, Sparkles, AlertCircle, PlayCircle } from 'lucide-react';

interface CopilotPanelProps {
  telemetry: TelemetryState;
  health: CalculatedHealth;
  alerts: AlertItem[];
  chatHistory: ChatMessage[];
  onSendMessage: (text: string) => void;
  isGenerating: boolean;
}

export default function CopilotPanel({
  telemetry,
  health,
  alerts,
  chatHistory,
  onSendMessage,
  isGenerating,
}: CopilotPanelProps) {
  const [inputText, setInputText] = useState("");
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat on new messages
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isGenerating]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isGenerating) return;
    onSendMessage(inputText.trim());
    setInputText("");
  };

  const triggerPreset = (preset: string) => {
    if (isGenerating) return;
    onSendMessage(preset);
  };

  const presetQueries = [
    { label: "Vibration Analysis", query: "Analyze our current spindle vibration harmonics. What is causing this RMS signature?" },
    { label: "Bearing Temperature", query: "The Spindle Front Bearing temperature looks high. Can you suggest a diagnostic procedure?" },
    { label: "Lubrication Issue", query: "My hydraulic pressure and lub quality values are showing fluctuations. How does that impact our guide rails?" },
    { label: "Preventive Schedule", query: "Calculate optimal scheduled maintenance interval based on our current operating hours and workpiece hardness." }
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl flex flex-col h-[580px] overflow-hidden" id="ai-copilot-container">
      {/* Header */}
      <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-indigo-600/20 text-indigo-400 rounded-lg">
            <Cpu className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h3 className="text-xs uppercase font-bold text-slate-100 tracking-wider">Okuma Maintenance Copilot</h3>
            <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1 leading-none mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live telemetry linked
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-full border border-slate-800">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span className="text-[9px] font-mono text-slate-300 font-bold">Gemini 3.5 AI</span>
        </div>
      </div>

      {/* Messages Panel */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/40" id="chat-scroller">
        {chatHistory.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6">
            <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mb-3">
              <Cpu className="w-6 h-6 text-slate-500" />
            </div>
            <h4 className="text-slate-300 text-xs font-bold uppercase tracking-wider mb-1">Begin AI Machinery Diagnostics</h4>
            <p className="text-[11px] text-slate-500 max-w-[260px] leading-relaxed">
              I have deep structural knowledge of the Okuma DS223MSR. Ask me about mechanical vibration, cooling dilution, servo currents, or standard troubleshooting codes.
            </p>
          </div>
        ) : (
          chatHistory.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white font-medium rounded-tr-none'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 rounded-tl-none font-normal'
                }`}
              >
                {/* Format markdown line breaks slightly */}
                <p className="whitespace-pre-wrap">{msg.text}</p>
              </div>
              <span className="text-[8px] text-slate-600 mt-1 font-mono">{msg.timestamp}</span>
            </div>
          ))
        )}

        {isGenerating && (
          <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-850 p-3 rounded-lg rounded-tl-none w-max max-w-[85%]">
            <span className="flex gap-1">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </span>
            <span className="text-[10px] text-slate-500 font-mono">Copilot diagnosing physical states...</span>
          </div>
        )}
        <div ref={chatBottomRef} />
      </div>

      {/* Preset Suggestions */}
      <div className="p-3 bg-slate-950 border-t border-slate-850 overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-thin scrollbar-thumb-slate-800">
        {presetQueries.map((preset, idx) => (
          <button
            key={idx}
            onClick={() => triggerPreset(preset.query)}
            disabled={isGenerating}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-900 hover:bg-slate-850 border border-slate-800/80 hover:border-slate-700 rounded-full text-[10px] text-slate-300 transition-all font-medium disabled:opacity-50"
          >
            <PlayCircle className="w-3 h-3 text-indigo-400" />
            {preset.label}
          </button>
        ))}
      </div>

      {/* Input Tray */}
      <form onSubmit={handleSubmit} className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask Copilot for CNC diagnostic steps..."
          disabled={isGenerating}
          className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={!inputText.trim() || isGenerating}
          className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all flex items-center justify-center disabled:opacity-50 disabled:hover:bg-indigo-600 cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
