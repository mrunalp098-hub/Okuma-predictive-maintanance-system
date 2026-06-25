import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  INDUSTRY_PROBLEMS, 
  HEALTH_FACTORS, 
  SENSORS, 
  ML_MODELS, 
  COMPARISON_DATA, 
  ROADMAP_STEPS, 
  FUTURE_EXPANSION, 
  BUSINESS_BENEFITS 
} from '../data/machineData';
import { 
  TrendingUp, 
  Network, 
  GitCommit, 
  Sliders, 
  DollarSign, 
  BarChart2, 
  Cpu, 
  Compass, 
  BookOpen, 
  Check, 
  Lock, 
  Lightbulb,
  Boxes,
  Layers,
  Wrench,
  Gauge
} from 'lucide-react';

export default function StrategyHub() {
  const [activeTab, setActiveTab] = useState<'architecture' | 'ai-models' | 'roi' | 'competitive'>('architecture');

  // ROI Calculator States
  const [downtimeHours, setDowntimeHours] = useState<number>(180); // Hours/year
  const [downtimeCost, setDowntimeCost] = useState<number>(3500); // $/hour
  const [scrapedParts, setScrapedParts] = useState<number>(450); // Parts/year
  const [partCost, setPartCost] = useState<number>(380); // $/part
  const [repairTickets, setRepairTickets] = useState<number>(25); // Tickets/year
  const [ticketCost, setTicketCost] = useState<number>(2400); // $/ticket

  // Compute Financials
  const currentDowntimeLoss = downtimeHours * downtimeCost;
  const currentScrapLoss = scrapedParts * partCost;
  const currentRepairLoss = repairTickets * ticketCost;
  const currentTotalLoss = currentDowntimeLoss + currentScrapLoss + currentRepairLoss;

  // Predictive Maintenance assumes:
  // - 90% reduction in unplanned downtime
  // - 90% reduction in scrap rates (tool wear monitored)
  // - 65% reduction in emergency repair cost (planned intervention rather than catastrophic failure)
  const proposedDowntimeLoss = currentDowntimeLoss * 0.10;
  const proposedScrapLoss = currentScrapLoss * 0.10;
  const proposedRepairLoss = currentRepairLoss * 0.35;
  const proposedTotalLoss = proposedDowntimeLoss + proposedScrapLoss + proposedRepairLoss;

  const annualSavings = currentTotalLoss - proposedTotalLoss;
  const implementationInvestment = 125000; // Retrofitting hardware + AI platform setup (standard cost for 1 main system fleet)
  const returnOnInvestmentPercent = (annualSavings / implementationInvestment) * 100;
  const paybackPeriodMonths = (implementationInvestment / (annualSavings / 12));

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5" id="industry-strategy-hub">
      {/* Title section */}
      <div className="border-b border-slate-800 pb-4 mb-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            Industry 4.0 Knowledge & Strategy Suite
          </h3>
          <p className="text-xs text-slate-400">Comprehensive analyses, system architectures, and business viability projections</p>
        </div>

        {/* Strategy Navigation Tabs */}
        <div className="flex flex-wrap bg-slate-950 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'architecture' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Network className="w-3.5 h-3.5" />
              Architecture & Problems
            </span>
          </button>
          <button
            onClick={() => setActiveTab('ai-models')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'ai-models' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              AI Models & Roadmap
            </span>
          </button>
          <button
            onClick={() => setActiveTab('roi')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'roi' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              ROI Calculator
            </span>
          </button>
          <button
            onClick={() => setActiveTab('competitive')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'competitive' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              Competitive Grid
            </span>
          </button>
        </div>
      </div>

      {/* TAB CONTENTS */}
      <div className="min-h-[400px]">
        {/* TAB 1: ARCHITECTURE & PROBLEMS */}
        {activeTab === 'architecture' && (
          <div className="space-y-6">
            {/* Section 1: Problems Cards */}
            <div>
              <h4 className="text-xs uppercase font-bold text-indigo-400 tracking-wider mb-3">Section 1: Critical CNC Downtime Industry Challenges</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {INDUSTRY_PROBLEMS.map((prob, i) => (
                  <div key={i} className="bg-slate-950/80 border border-slate-800 p-4 rounded-lg flex flex-col justify-between">
                    <div>
                      <div className="text-rose-400 font-bold text-xs uppercase tracking-wide mb-1 border-b border-slate-800 pb-1.5 flex items-center justify-between">
                        {prob.title}
                        <span className="text-slate-600 font-mono text-[9px]">0{i+1}</span>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed mt-2">{prob.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 5: Data Architecture Diagram */}
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
              <h4 className="text-xs uppercase font-bold text-emerald-400 tracking-wider mb-2 flex items-center gap-1.5">
                <Network className="w-4 h-4" />
                Section 5: End-to-End System Data Architecture Workflow
              </h4>
              <p className="text-[11px] text-slate-400 mb-4 leading-relaxed">
                Visual tracing of high-frequency physical vibrations, current phase inputs, and chemical refractometer metrics up through edge collection, clean down-sampling, local storage, predictive model scoring, and ERP output integration.
              </p>

              {/* Workflow visual block diagram */}
              <div className="grid grid-cols-2 md:grid-cols-7 gap-3 text-center mt-2 relative">
                {/* Step 1 */}
                <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg relative flex flex-col justify-between min-h-[95px]">
                  <span className="text-[9px] font-bold text-indigo-400 font-mono block uppercase">01 / Sensors</span>
                  <p className="text-[10px] text-slate-300 font-medium leading-tight mt-1">Okuma Physical Sensors</p>
                  <span className="text-[8px] text-slate-500 font-mono">12.8kHz raw waves</span>
                </div>
                {/* Step 2 */}
                <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg relative flex flex-col justify-between min-h-[95px]">
                  <span className="text-[9px] font-bold text-indigo-400 font-mono block uppercase">02 / Edge Gateway</span>
                  <p className="text-[10px] text-slate-300 font-medium leading-tight mt-1">Industrial Edge Core</p>
                  <span className="text-[8px] text-slate-500 font-mono">OPC-UA / Modbus</span>
                </div>
                {/* Step 3 */}
                <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg relative flex flex-col justify-between min-h-[95px]">
                  <span className="text-[9px] font-bold text-indigo-400 font-mono block uppercase">03 / Filter Pipeline</span>
                  <p className="text-[10px] text-slate-300 font-medium leading-tight mt-1">Data Clean & FFT</p>
                  <span className="text-[8px] text-slate-500 font-mono">Noise suppression</span>
                </div>
                {/* Step 4 */}
                <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg relative flex flex-col justify-between min-h-[95px]">
                  <span className="text-[9px] font-bold text-indigo-400 font-mono block uppercase">04 / Storage Hub</span>
                  <p className="text-[10px] text-slate-300 font-medium leading-tight mt-1">TimeSeries Database</p>
                  <span className="text-[8px] text-slate-500 font-mono">InfluxDB Buffer</span>
                </div>
                {/* Step 5 */}
                <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg relative flex flex-col justify-between min-h-[95px]">
                  <span className="text-[9px] font-bold text-indigo-400 font-mono block uppercase">05 / Inference</span>
                  <p className="text-[10px] text-slate-300 font-medium leading-tight mt-1">ML Model scoring</p>
                  <span className="text-[8px] text-slate-500 font-mono">LSTM & Forest</span>
                </div>
                {/* Step 6 */}
                <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg relative flex flex-col justify-between min-h-[95px]">
                  <span className="text-[9px] font-bold text-indigo-400 font-mono block uppercase">06 / AI Engine</span>
                  <p className="text-[10px] text-slate-300 font-medium leading-tight mt-1">Health Score Logic</p>
                  <span className="text-[8px] text-slate-500 font-mono">RUL calculations</span>
                </div>
                {/* Step 7 */}
                <div className="col-span-2 md:col-span-1 bg-indigo-950/40 border border-indigo-800 p-3 rounded-lg relative flex flex-col justify-between min-h-[95px]">
                  <span className="text-[9px] font-bold text-indigo-400 font-mono block uppercase">07 / Output</span>
                  <p className="text-[10px] text-indigo-300 font-medium leading-tight mt-1">SAP/ERP Tickets</p>
                  <span className="text-[8px] text-indigo-500 font-mono">Just-In-Time Parts</span>
                </div>
              </div>
            </div>

            {/* Section 3: Health Factors */}
            <div>
              <h4 className="text-xs uppercase font-bold text-purple-400 tracking-wider mb-3">Section 3: Heavy Physical Influences affecting Machine Lifespan</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Operational */}
                <div className="bg-slate-950/50 border border-slate-800/80 p-4 rounded-lg">
                  <div className="text-slate-200 font-semibold text-xs border-b border-slate-800 pb-2 mb-3 uppercase tracking-wider flex items-center justify-between">
                    Operational Stressors
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                  </div>
                  <ul className="space-y-3">
                    {HEALTH_FACTORS.operational.map((item, idx) => (
                      <li key={idx} className="text-[11px] leading-relaxed">
                        <span className="text-slate-300 font-bold block mb-0.5">{item.name}</span>
                        <span className="text-slate-400">{item.description}</span>
                        <span className="inline-block px-1.5 py-0.2 ml-1 text-[8px] font-bold rounded bg-amber-950 text-amber-400">Impact: {item.impact}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Environmental */}
                <div className="bg-slate-950/50 border border-slate-800/80 p-4 rounded-lg">
                  <div className="text-slate-200 font-semibold text-xs border-b border-slate-800 pb-2 mb-3 uppercase tracking-wider flex items-center justify-between">
                    Ambient Conditions
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                  </div>
                  <ul className="space-y-3">
                    {HEALTH_FACTORS.environmental.map((item, idx) => (
                      <li key={idx} className="text-[11px] leading-relaxed">
                        <span className="text-slate-300 font-bold block mb-0.5">{item.name}</span>
                        <span className="text-slate-400">{item.description}</span>
                        <span className="inline-block px-1.5 py-0.2 ml-1 text-[8px] font-bold rounded bg-amber-950 text-amber-400">Impact: {item.impact}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Maintenance */}
                <div className="bg-slate-950/50 border border-slate-800/80 p-4 rounded-lg">
                  <div className="text-slate-200 font-semibold text-xs border-b border-slate-800 pb-2 mb-3 uppercase tracking-wider flex items-center justify-between">
                    Operational Maintenance
                    <span className="w-1.5 h-1.5 bg-rose-500 rounded-full" />
                  </div>
                  <ul className="space-y-3">
                    {HEALTH_FACTORS.maintenance.map((item, idx) => (
                      <li key={idx} className="text-[11px] leading-relaxed">
                        <span className="text-slate-300 font-bold block mb-0.5">{item.name}</span>
                        <span className="text-slate-400">{item.description}</span>
                        <span className="inline-block px-1.5 py-0.2 ml-1 text-[8px] font-bold rounded bg-rose-950 text-rose-400">Impact: {item.impact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AI MODELS & ROADMAP */}
        {activeTab === 'ai-models' && (
          <div className="space-y-6">
            {/* Section 6: AI Models */}
            <div>
              <h4 className="text-xs uppercase font-bold text-indigo-400 tracking-wider mb-3">Section 6: Analytics & Deep Machine Learning Models</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {ML_MODELS.map((model, idx) => (
                  <div key={idx} className="bg-slate-950 border border-slate-800 rounded-lg p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800">
                        <h5 className="text-slate-200 font-bold text-xs">{model.name}</h5>
                        <span className="bg-indigo-950 text-indigo-400 border border-indigo-900 px-1.5 py-0.5 rounded text-[8px] uppercase tracking-wider font-bold">
                          {model.type}
                        </span>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed mb-3">
                        <strong className="text-slate-300">Methodology:</strong> {model.methodology}
                      </p>
                      <p className="text-slate-400 text-[11px] leading-relaxed mb-3">
                        <strong className="text-slate-300">Inputs:</strong> <code className="text-[10px] text-slate-500 font-mono">{model.inputs}</code>
                      </p>
                    </div>
                    <div className="bg-slate-900/80 p-2 rounded border border-slate-800 text-right mt-2">
                      <span className="text-[9px] text-slate-500 uppercase block leading-none mb-0.5">Verified Accuracy</span>
                      <span className="text-emerald-400 font-mono font-bold text-xs">{model.metric}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 11: Deployment Roadmap */}
            <div>
              <h4 className="text-xs uppercase font-bold text-emerald-400 tracking-wider mb-3">Section 11: Factory Implementation Deployment Roadmap</h4>
              <div className="space-y-3">
                {ROADMAP_STEPS.map((step, idx) => (
                  <div key={idx} className="bg-slate-950 border border-slate-800 rounded-lg p-4 flex flex-col md:flex-row gap-4">
                    <div className="md:w-1/4 shrink-0 border-b md:border-b-0 md:border-r border-slate-800 pb-2.5 md:pb-0 md:pr-4">
                      <span className="text-[9px] font-bold text-indigo-400 font-mono block uppercase">STAGE 0{idx+1}</span>
                      <h5 className="text-slate-200 font-bold text-xs mt-0.5 leading-snug">{step.phase}</h5>
                      <span className="inline-block px-2 py-0.5 bg-slate-900 text-slate-400 rounded text-[9px] font-mono mt-2 font-bold">{step.duration}</span>
                    </div>
                    <div className="flex-1">
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block mb-1.5">Action Milestones</span>
                      <ul className="space-y-1.5">
                        {step.milestones.map((milestone, i) => (
                          <li key={i} className="text-[11px] text-slate-400 flex items-start gap-1.5 leading-relaxed">
                            <span className="text-indigo-500 mt-1">✓</span>
                            <span>{milestone}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 12: Future Expansion */}
            <div>
              <h4 className="text-xs uppercase font-bold text-purple-400 tracking-wider mb-3">Section 12: Industry 5.0 & Future Scalability Expansion</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {FUTURE_EXPANSION.map((f, i) => (
                  <div key={i} className="bg-slate-950 border border-slate-850 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2 border-b border-slate-800 pb-2">
                      {i === 0 ? <Boxes className="w-4 h-4 text-indigo-400" /> : i === 1 ? <Layers className="w-4 h-4 text-emerald-400" /> : <Wrench className="w-4 h-4 text-rose-400" />}
                      <h5 className="text-slate-200 font-bold text-xs">{f.title}</h5>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{f.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ROI & BUSINESS IMPACT CALCULATOR */}
        {activeTab === 'roi' && (
          <div className="space-y-6">
            <div className="bg-slate-950 p-4.5 rounded-lg border border-slate-800">
              <h4 className="text-xs uppercase font-bold text-indigo-400 tracking-wider mb-2 flex items-center gap-1.5">
                <Sliders className="w-4 h-4" />
                Section 9: Live Interactive ROI & Machinery Downtime Cost Calculator
              </h4>
              <p className="text-[11px] text-slate-400 mb-5 leading-relaxed">
                Adjust manufacturing parameters below to calculate your current annual machine failure losses against the projected return-on-investment after implementing our AI Predictive Maintenance system.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Sliders Input Panel */}
                <div className="lg:col-span-1 space-y-4 border-r border-slate-800 pr-0 lg:pr-6">
                  <h5 className="text-slate-300 font-bold text-xs uppercase tracking-wider mb-2 pb-1 border-b border-slate-800">Manufacturing Inputs</h5>
                  
                  {/* Slider 1 */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-slate-300 font-mono">
                      <span>Annual CNC Downtime:</span>
                      <span className="font-bold text-amber-400">{downtimeHours} Hrs</span>
                    </div>
                    <input 
                      type="range" min="10" max="500" value={downtimeHours}
                      onChange={(e) => setDowntimeHours(Number(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                    <span className="text-[8px] text-slate-500 leading-none block">Industry Avg: ~180-220 hours per machine</span>
                  </div>

                  {/* Slider 2 */}
                  <div className="space-y-1 mt-3">
                    <div className="flex justify-between text-[11px] text-slate-300 font-mono">
                      <span>Downtime Cost per Hour:</span>
                      <span className="font-bold text-amber-400">${downtimeCost.toLocaleString()}</span>
                    </div>
                    <input 
                      type="range" min="500" max="10000" step="100" value={downtimeCost}
                      onChange={(e) => setDowntimeCost(Number(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                    <span className="text-[8px] text-slate-500 leading-none block">Includes lost sales + operators salaries</span>
                  </div>

                  {/* Slider 3 */}
                  <div className="space-y-1 mt-3">
                    <div className="flex justify-between text-[11px] text-slate-300 font-mono">
                      <span>Scrapped Parts / Year:</span>
                      <span className="font-bold text-amber-400">{scrapedParts} Parts</span>
                    </div>
                    <input 
                      type="range" min="10" max="1500" value={scrapedParts}
                      onChange={(e) => setScrapedParts(Number(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                    <span className="text-[8px] text-slate-500 leading-none block">Caused by micro-chatter & worn tool heads</span>
                  </div>

                  {/* Slider 4 */}
                  <div className="space-y-1 mt-3">
                    <div className="flex justify-between text-[11px] text-slate-300 font-mono">
                      <span>Average Cost per Part:</span>
                      <span className="font-bold text-amber-400">${partCost}</span>
                    </div>
                    <input 
                      type="range" min="50" max="2500" step="10" value={partCost}
                      onChange={(e) => setPartCost(Number(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>

                  {/* Slider 5 */}
                  <div className="space-y-1 mt-3">
                    <div className="flex justify-between text-[11px] text-slate-300 font-mono">
                      <span>Emergency Work Tickets:</span>
                      <span className="font-bold text-amber-400">{repairTickets} Tickets</span>
                    </div>
                    <input 
                      type="range" min="2" max="100" value={repairTickets}
                      onChange={(e) => setRepairTickets(Number(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>
                </div>

                {/* Financial Summary & Payoffs */}
                <div className="lg:col-span-2 flex flex-col justify-between">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Loss side */}
                    <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
                      <h6 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 block">Current Status Quo Losses</h6>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Unplanned Downtime:</span>
                          <span className="font-mono text-rose-400">${currentDowntimeLoss.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Scrap & Quality Waste:</span>
                          <span className="font-mono text-rose-400">${currentScrapLoss.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Emergency Technicians:</span>
                          <span className="font-mono text-rose-400">${currentRepairLoss.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between border-t border-slate-800 pt-2 text-sm font-bold text-slate-200">
                          <span>Annualized Loss:</span>
                          <span className="font-mono text-rose-500">${currentTotalLoss.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    {/* Savings side */}
                    <div className="p-4 bg-emerald-950/20 rounded-lg border border-emerald-900/40">
                      <h6 className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider mb-2 block">AI Predictive System Projections</h6>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Scheduled Downtime:</span>
                          <span className="font-mono text-emerald-400">${proposedDowntimeLoss.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Minimized Scrap:</span>
                          <span className="font-mono text-emerald-400">${proposedScrapLoss.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Preventive Fixes:</span>
                          <span className="font-mono text-emerald-400">${proposedRepairLoss.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between border-t border-emerald-900/50 pt-2 text-sm font-bold text-emerald-300">
                          <span>Post-AI Annual Loss:</span>
                          <span className="font-mono text-emerald-400">${proposedTotalLoss.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Giant Financial Payoff Metric Banner */}
                  <div className="mt-4 bg-gradient-to-r from-indigo-950 to-slate-950 p-4 rounded-lg border border-indigo-900/40 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider block">Expected Net Annual Cost Savings</span>
                      <div className="text-2xl font-mono font-bold text-indigo-300">${annualSavings.toLocaleString()} / yr</div>
                    </div>
                    
                    <div className="flex items-center gap-4 border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-4.5 w-full sm:w-auto justify-around">
                      <div className="text-center">
                        <span className="text-[9px] text-slate-400 block uppercase font-mono">Estimated ROI</span>
                        <span className="text-emerald-400 font-mono font-bold text-base">{returnOnInvestmentPercent.toFixed(1)}%</span>
                      </div>
                      <div className="text-center">
                        <span className="text-[9px] text-slate-400 block uppercase font-mono">Payback Period</span>
                        <span className="text-emerald-400 font-mono font-bold text-base">
                          {paybackPeriodMonths < 1 ? "Immediate" : `${paybackPeriodMonths.toFixed(1)} Months`}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 9 KPI highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-850">
                <span className="text-[9px] text-slate-400 uppercase font-mono">Unplanned Downtime</span>
                <div className="text-lg font-bold font-mono text-emerald-400 mt-0.5">-{BUSINESS_BENEFITS.unplannedDowntime.improvement}</div>
                <span className="text-[8px] text-slate-500">185 hrs → 15 hrs</span>
              </div>
              <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-850">
                <span className="text-[9px] text-slate-400 uppercase font-mono">Emergency Cost</span>
                <div className="text-lg font-bold font-mono text-emerald-400 mt-0.5">-{BUSINESS_BENEFITS.maintenanceCosts.improvement}</div>
                <span className="text-[8px] text-slate-500">From $124k to $38k</span>
              </div>
              <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-850">
                <span className="text-[9px] text-slate-400 uppercase font-mono">Scrap & Quality</span>
                <div className="text-lg font-bold font-mono text-emerald-400 mt-0.5">-{BUSINESS_BENEFITS.scrapRate.improvement}</div>
                <span className="text-[8px] text-slate-500">4.2% → 0.4% scrap</span>
              </div>
              <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-850">
                <span className="text-[9px] text-slate-400 uppercase font-mono">Asset Lifespan</span>
                <div className="text-lg font-bold font-mono text-emerald-400 mt-0.5">+{BUSINESS_BENEFITS.assetLifespan.improvement}</div>
                <span className="text-[8px] text-slate-500">7 years to 12 years</span>
              </div>
              <div className="col-span-2 sm:col-span-1 bg-slate-950/50 p-3 rounded-lg border border-slate-850">
                <span className="text-[9px] text-slate-400 uppercase font-mono">Energy Saved</span>
                <div className="text-lg font-bold font-mono text-emerald-400 mt-0.5">-{BUSINESS_BENEFITS.energyCost.improvement}</div>
                <span className="text-[8px] text-slate-500">Reduces motor idle drag</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: COMPETITIVE GRID */}
        {activeTab === 'competitive' && (
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-bold text-indigo-400 tracking-wider mb-2">Section 10: Comparative Industrial Maintenance Strategy Matrix</h4>
            <p className="text-[11px] text-slate-400 mb-4 leading-relaxed">
              Comparison highlighting why an AI-Powered continuous predictive system outperforms archaic run-to-failure (reactive) or periodic calendar (preventive) schemes.
            </p>

            <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
              <table className="w-full text-left text-[11px] border-collapse">
                <thead>
                  <tr className="bg-slate-900/80 border-b border-slate-800 text-slate-300 font-mono">
                    <th className="p-3.5 font-bold uppercase tracking-wider">Maintenance Philosophy</th>
                    <th className="p-3.5 font-bold uppercase tracking-wider">Trigger Frequency</th>
                    <th className="p-3.5 font-bold uppercase tracking-wider">Unplanned Cost</th>
                    <th className="p-3.5 font-bold uppercase tracking-wider">System Downtime</th>
                    <th className="p-3.5 font-bold uppercase tracking-wider">Workpiece Scrap Risk</th>
                    <th className="p-3.5 font-bold uppercase tracking-wider">AI Intelligence Required</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-400">
                  {COMPARISON_DATA.map((row, idx) => (
                    <tr 
                      key={idx} 
                      className={`transition-colors hover:bg-slate-900/30 ${
                        idx === 3 ? "bg-indigo-950/15 text-indigo-100 font-medium" : ""
                      }`}
                    >
                      <td className="p-3.5 font-semibold text-slate-200">
                        {idx === 3 && <span className="inline-block w-1.5 h-1.5 bg-indigo-500 rounded-full mr-1.5 animate-ping" />}
                        {row.strategy}
                      </td>
                      <td className="p-3.5">{row.frequency}</td>
                      <td className="p-3.5 font-mono">{row.unplannedCost}</td>
                      <td className="p-3.5">{row.downtime}</td>
                      <td className="p-3.5">{row.workpieceRisk}</td>
                      <td className="p-3.5">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          idx === 3 ? "bg-indigo-950 text-indigo-400 border border-indigo-900" : "bg-slate-900 text-slate-500"
                        }`}>
                          {row.aiRequired}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-indigo-950/20 rounded-lg border border-indigo-900/30 flex items-start gap-3 mt-4">
              <Lightbulb className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div className="text-[11px] leading-relaxed">
                <strong className="text-slate-200 font-bold block mb-1">Eng. Verdict: Total Lifecycle Value</strong>
                Condition-based monitoring detects failure only once physical thresholds are breached. In contrast, AI Predictive Maintenance uses neural-network trend-lines to forecast failure weeks ahead, allowing plant managers to orchestrate maintenance alongside tool availability, zeroing out emergency repair charges.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
