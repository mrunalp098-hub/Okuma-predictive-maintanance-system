import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CalculatedHealth, TelemetryState } from '../types';
import { CNC_COMPONENTS } from '../data/machineData';
import { Cpu, Thermometer, ShieldAlert, Zap, Droplets, Gauge } from 'lucide-react';

interface MachineSchematicProps {
  telemetry: TelemetryState;
  health: CalculatedHealth;
  selectedComponent: string | null;
  onSelectComponent: (name: string | null) => void;
}

export default function MachineSchematic({
  telemetry,
  health,
  selectedComponent,
  onSelectComponent,
}: MachineSchematicProps) {
  const [hoveredComponent, setHoveredComponent] = useState<string | null>(null);

  // Map components to visual layout areas and health values
  const componentsList = [
    {
      name: "Main Spindle",
      id: "spindle",
      x: "15%", y: "42%", width: "22%", height: "16%",
      healthValue: health.spindleHealth,
      icon: Cpu,
      color: health.spindleHealth > 80 ? "stroke-emerald-500" : health.spindleHealth > 50 ? "stroke-amber-500" : "stroke-rose-500",
      fill: health.spindleHealth > 80 ? "fill-emerald-950/20" : health.spindleHealth > 50 ? "fill-amber-950/20" : "fill-rose-950/20",
    },
    {
      name: "High-Precision Bearings",
      id: "bearings",
      x: "12%", y: "40%", width: "6%", height: "20%",
      healthValue: health.bearingHealth,
      icon: Thermometer,
      color: health.bearingHealth > 80 ? "stroke-emerald-500" : health.bearingHealth > 50 ? "stroke-amber-500" : "stroke-rose-500",
      fill: health.bearingHealth > 80 ? "fill-emerald-950/20" : health.bearingHealth > 50 ? "fill-amber-950/20" : "fill-rose-950/20",
    },
    {
      name: "Tool Turret Indexer",
      id: "turret",
      x: "60%", y: "30%", width: "18%", height: "24%",
      healthValue: health.toolWearHealth,
      icon: ShieldAlert,
      color: health.toolWearHealth > 80 ? "stroke-emerald-500" : health.toolWearHealth > 50 ? "stroke-amber-500" : "stroke-rose-500",
      fill: health.toolWearHealth > 80 ? "fill-emerald-950/20" : health.toolWearHealth > 50 ? "fill-amber-950/20" : "fill-rose-950/20",
    },
    {
      name: "Ball Screws (X & Z Axis)",
      id: "ballscrew",
      x: "42%", y: "65%", width: "35%", height: "6%",
      healthValue: health.servoHealth,
      icon: Gauge,
      color: health.servoHealth > 80 ? "stroke-emerald-500" : health.servoHealth > 50 ? "stroke-amber-500" : "stroke-rose-500",
      fill: health.servoHealth > 80 ? "fill-emerald-950/20" : health.servoHealth > 50 ? "fill-amber-950/20" : "fill-rose-950/20",
    },
    {
      name: "Spindle & Axis Servo Motors",
      id: "servos",
      x: "82%", y: "60%", width: "10%", height: "16%",
      healthValue: health.servoHealth,
      icon: Zap,
      color: health.servoHealth > 80 ? "stroke-emerald-500" : health.servoHealth > 50 ? "stroke-amber-500" : "stroke-rose-500",
      fill: health.servoHealth > 80 ? "fill-emerald-950/20" : health.servoHealth > 50 ? "fill-amber-950/20" : "fill-rose-950/20",
    },
    {
      name: "Hydraulic Power Unit (HPU)",
      id: "hydraulic",
      x: "10%", y: "75%", width: "15%", height: "18%",
      healthValue: health.hydraulicHealth,
      icon: Droplets,
      color: health.hydraulicHealth > 80 ? "stroke-emerald-500" : health.hydraulicHealth > 50 ? "stroke-amber-500" : "stroke-rose-500",
      fill: health.hydraulicHealth > 80 ? "fill-emerald-950/20" : health.hydraulicHealth > 50 ? "fill-amber-950/20" : "fill-rose-950/20",
    }
  ];

  const currentSelection = hoveredComponent || selectedComponent;
  const activeComponentData = CNC_COMPONENTS.find(c => c.name === currentSelection);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden flex flex-col h-full select-none" id="cnc-schematic-section">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-100 uppercase tracking-wider">Okuma DS223MSR Interactive Blueprint</h3>
          <p className="text-xs text-slate-400">Click a component hotspot to view engineering diagnostics and failures</p>
        </div>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Live Digital Twin Link
        </span>
      </div>

      {/* Interactive SVG Diagram */}
      <div className="relative flex-1 bg-slate-950 rounded-lg border border-slate-800 p-2 min-h-[300px] flex items-center justify-center">
        {/* Ambient Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

        <svg className="w-full max-w-[650px] aspect-[16/10]" viewBox="0 0 800 500">
          <defs>
            <radialGradient id="vibe-pulse" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="healthy-pulse" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* BACKGROUND MACHINE CASING SHELL */}
          <rect x="50" y="50" width="700" height="400" rx="20" fill="#0f172a" stroke="#334155" strokeWidth="3" className="opacity-90" />
          
          {/* Machine Cabin Sliding Door Outline */}
          <rect x="250" y="80" width="300" height="300" fill="#1e293b" fillOpacity="0.3" stroke="#475569" strokeWidth="2" strokeDasharray="6,4" />
          
          {/* Spindle headstock block housing */}
          <rect x="100" y="160" width="180" height="150" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <path d="M 100 190 H 280 M 100 280 H 280" stroke="#334155" strokeWidth="2" />

          {/* MAIN ROTATING SPINDLE & CHUCK */}
          <g>
            {/* Spindle Shaft */}
            <rect x="250" y="210" width="80" height="50" fill="#475569" stroke="#64748b" strokeWidth="2" />
            
            {/* Front & Rear Bearing slots */}
            <rect x="140" y="200" width="20" height="70" rx="3" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" className="opacity-80" />
            <rect x="230" y="200" width="20" height="70" rx="3" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" className="opacity-80" />
            <line x1="140" y1="235" x2="250" y2="235" stroke="#e2e8f0" strokeWidth="3" strokeDasharray="10,5" />

            {/* Chuck cylinder housing & jaw clamp slides */}
            <rect x="330" y="180" width="50" height="110" rx="4" fill="#334155" stroke="#64748b" strokeWidth="2" />
            {/* Jaw 1 */}
            <rect x="380" y="190" width="20" height="30" rx="2" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="2" />
            {/* Jaw 2 */}
            <rect x="380" y="250" width="20" height="30" rx="2" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="2" />
            
            {/* Workpiece Cylinder clamped */}
            <motion.rect 
              x="400" y="210" width="90" height="50" 
              fill="#64748b" stroke="#94a3b8" strokeWidth="2"
              animate={telemetry.spindleSpeed > 100 ? {
                fill: ["#64748b", "#475569", "#64748b"],
              } : {}}
              transition={{ repeat: Infinity, duration: 0.5 }}
            />
          </g>

          {/* COOLANT SPRAY NOZZLE */}
          <path d="M 450 120 Q 480 150 450 200" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="5,5" className={telemetry.spindleSpeed > 0 ? "animate-pulse" : "opacity-30"} />
          <circle cx="450" cy="120" r="6" fill="#0284c7" />

          {/* X/Z AXIS BALLSCREW SHAFT */}
          <rect x="300" y="340" width="380" height="12" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
          <line x1="300" y1="346" x2="680" y2="346" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,2" className={telemetry.feedRate > 100 ? "animate-[stroke-dashoffset_1s_linear_infinite]" : ""} />

          {/* Axis Guideways */}
          <line x1="300" y1="365" x2="680" y2="365" stroke="#475569" strokeWidth="4" />
          <line x1="300" y1="375" x2="680" y2="375" stroke="#475569" strokeWidth="4" />

          {/* TOOL TURRET ASSEMBLY */}
          <g>
            {/* Slider Carriage Carriage */}
            <rect x="520" y="260" width="160" height="90" rx="4" fill="#334155" stroke="#475569" strokeWidth="2" />
            
            {/* Turret Disc Indexer */}
            <circle cx="600" cy="220" r="55" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
            
            {/* Clamped Tools around Turret indexer (8 position layout) */}
            <rect x="535" y="210" width="15" height="20" fill="#94a3b8" stroke="#475569" />
            <rect x="650" y="210" width="15" height="20" fill="#94a3b8" stroke="#475569" />
            <rect x="590" y="155" width="20" height="15" fill="#94a3b8" stroke="#475569" />
            <rect x="590" y="270" width="20" height="15" fill="#475569" stroke="#ef4444" strokeWidth="2" /> {/* Active cutting tool */}

            {/* Active tool cutting carbide insert touching material */}
            <polygon points="500,245 520,235 520,255" fill="#ef4444" stroke="#fca5a5" strokeWidth="1" />
          </g>

          {/* SERVO AXIS MOTOR ON RIGHT */}
          <rect x="690" y="315" width="55" height="60" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <rect x="745" y="325" width="20" height="40" fill="#334155" stroke="#475569" />
          <circle cx="717" cy="345" r="12" fill="#0284c7" fillOpacity="0.2" stroke="#0ea5e9" strokeWidth="1.5" />

          {/* HYDRAULIC RESERVOIR UNIT AT BASE */}
          <rect x="100" y="390" width="120" height="50" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="2" />
          <rect x="110" y="405" width="100" height="30" fill="#0284c7" fillOpacity="0.3" stroke="#0ea5e9" strokeWidth="1" />
          <line x1="120" y1="410" x2="200" y2="410" stroke="#0284c7" strokeWidth="2" strokeDasharray="10,5" className="animate-pulse" />

          {/* VIBRATION WAVEFORM VISUALIZER ON SPINDLE IN REALTIME */}
          {telemetry.spindleSpeed > 1000 && (
            <g>
              <circle cx="230" cy="235" r={20 + telemetry.spindleSpeed * 0.005} fill="url(#vibe-pulse)" className="pointer-events-none" />
              <path 
                d={`M 180 150 Q 200 ${140 - Math.random() * 12} 220 150 T 260 150 T 300 150`} 
                fill="none" 
                stroke={health.bearingHealth < 60 ? "#ef4444" : "#eab308"} 
                strokeWidth="2.5" 
                className="animate-pulse"
              />
            </g>
          )}

          {/* DYNAMIC INTERACTIVE HOTSPOT COMPONENT SQUARES & CIRCLES */}
          {componentsList.map((comp) => {
            const isSelected = selectedComponent === comp.name;
            const isHovered = hoveredComponent === comp.name;
            const ComponentIcon = comp.icon;

            return (
              <g 
                key={comp.id} 
                className="cursor-pointer" 
                onClick={() => onSelectComponent(isSelected ? null : comp.name)}
                onMouseEnter={() => setHoveredComponent(comp.name)}
                onMouseLeave={() => setHoveredComponent(null)}
              >
                {/* Visual outline highlighting component boundary on hover or selection */}
                <rect
                  x={parseFloat(comp.x) * 8}
                  y={parseFloat(comp.y) * 5}
                  width={parseFloat(comp.width) * 8}
                  height={parseFloat(comp.height) * 5}
                  rx="6"
                  className={`transition-all duration-300 ${comp.color} ${comp.fill}`}
                  strokeWidth={isSelected ? 4 : isHovered ? 2.5 : 1.5}
                  strokeDasharray={isSelected ? "8,4" : "none"}
                />

                {/* Animated Ring Indicator around Component Center */}
                <circle
                  cx={(parseFloat(comp.x) + parseFloat(comp.width) / 2) * 8}
                  cy={(parseFloat(comp.y) + parseFloat(comp.height) / 2) * 5}
                  r={isSelected ? 16 : isHovered ? 14 : 10}
                  className={`fill-slate-900 stroke-2 transition-all duration-300 ${comp.color}`}
                />

                {/* Glowing status pulse dot inside circle */}
                <circle
                  cx={(parseFloat(comp.x) + parseFloat(comp.width) / 2) * 8}
                  cy={(parseFloat(comp.y) + parseFloat(comp.height) / 2) * 5}
                  r="5"
                  className={comp.healthValue > 80 ? "fill-emerald-400" : comp.healthValue > 50 ? "fill-amber-400" : "fill-rose-400 animate-ping"}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected/Hovered Component Metadata Box (Section 2 & 4 Details) */}
      <AnimatePresence mode="wait">
        {activeComponentData ? (
          <motion.div
            key={activeComponentData.name}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="mt-4 p-4 bg-slate-950 rounded-lg border border-slate-800"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-2.5">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  activeComponentData.category === 'Mechanical' ? 'bg-indigo-950 text-indigo-400 border border-indigo-900' :
                  activeComponentData.category === 'Electrical' ? 'bg-amber-950 text-amber-400 border border-amber-900' :
                  'bg-sky-950 text-sky-400 border border-sky-900'
                }`}>
                  {activeComponentData.category}
                </span>
                <h4 className="text-slate-100 font-bold text-sm leading-none">{activeComponentData.name}</h4>
              </div>

              {/* Live Subsystem Health Readout */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Health Index:</span>
                <span className={`text-xs font-mono font-bold ${
                  (componentsList.find(c => c.name === activeComponentData.name)?.healthValue ?? 100) > 80 ? "text-emerald-400" :
                  (componentsList.find(c => c.name === activeComponentData.name)?.healthValue ?? 100) > 50 ? "text-amber-400" :
                  "text-rose-400"
                }`}>
                  {Math.round(componentsList.find(c => c.name === activeComponentData.name)?.healthValue ?? 100)}%
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-slate-400 mb-1 leading-relaxed"><strong className="text-slate-300">Function:</strong> {activeComponentData.function}</p>
                <p className="text-slate-400 mb-1 leading-relaxed"><strong className="text-slate-300">Failure Causes:</strong> {activeComponentData.failureCauses.join(', ')}</p>
                <p className="text-slate-400 mb-1 leading-relaxed"><strong className="text-slate-300">Maintenance Cycles:</strong> {activeComponentData.maintenanceRequirements.join(', ')}</p>
              </div>
              <div className="border-t md:border-t-0 md:border-l border-slate-800 pt-3 md:pt-0 md:pl-4">
                <div className="mb-2">
                  <span className="text-[10px] uppercase font-bold text-rose-400 block tracking-wider mb-0.5">Primary Failure Modes</span>
                  <div className="flex flex-wrap gap-1">
                    {activeComponentData.failureModes.map((fm, i) => (
                      <span key={i} className="bg-slate-900 text-slate-300 border border-slate-800 px-1.5 py-0.5 rounded text-[10px]">{fm}</span>
                    ))}
                  </div>
                </div>
                <div className="mb-2">
                  <span className="text-[10px] uppercase font-bold text-sky-400 block tracking-wider mb-0.5">Consequences of Failure</span>
                  <p className="text-[11px] text-slate-400 leading-tight">{activeComponentData.consequences}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-400 block tracking-wider mb-0.5">Recommended IoT Sensors</span>
                  <div className="flex flex-wrap gap-1">
                    {activeComponentData.recommendedSensors.map((rs, i) => (
                      <span key={i} className="bg-emerald-950/20 text-emerald-400 border border-emerald-900/50 px-1.5 py-0.5 rounded text-[10px] font-mono">{rs}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="mt-4 p-6 bg-slate-950/50 rounded-lg border border-slate-800/80 border-dashed text-center">
            <Cpu className="w-8 h-8 mx-auto mb-2 text-slate-600 animate-pulse" />
            <p className="text-xs text-slate-400 font-medium">No component selected. Click or hover any highlighted zone in the machine outline to inspect technical specifications, failure points, and recommended sensors.</p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
