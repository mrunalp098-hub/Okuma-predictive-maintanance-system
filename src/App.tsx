import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Wrench, 
  Cpu, 
  Layers, 
  Activity, 
  TrendingUp, 
  Clock, 
  Sparkles, 
  Sliders, 
  Settings, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle, 
  Power, 
  XCircle, 
  Compass,
  ArrowRight,
  TrendingDown,
  LayoutDashboard,
  Bell,
  BellOff,
  BellRing,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TelemetryState, CalculatedHealth, AlertItem, ChatMessage } from './types';
import MachineSchematic from './components/MachineSchematic';
import MetricsPanel from './components/MetricsPanel';
import StrategyHub from './components/StrategyHub';
import CopilotPanel from './components/CopilotPanel';
import { SYSTEM_NAME } from './data/machineData';

export default function App() {
  // Navigation tabs
  const [activeView, setActiveView] = useState<'executive' | 'reliability' | 'operator'>('reliability');

  // CNC Simulation Controls (Telemetry State Inputs)
  const [telemetry, setTelemetry] = useState<TelemetryState>({
    spindleSpeed: 3000,
    feedRate: 800,
    operatingHours: 1450,
    ambientTemp: 24,
    lubricationQuality: 92,
    coolantLevel: 85,
    hydraulicPressure: 18,
    toolUsageCount: 150,
    workpieceHardness: 'medium',
  });

  // Selected Component inside interactive schematic
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);

  // Simulation running tick state (slight random walk)
  const [isSimulating, setIsSimulating] = useState(true);
  const [tickCounter, setTickCounter] = useState(0);

  // State History (stores up to 20 cycles for scrolling sparklines)
  const [history, setHistory] = useState<(TelemetryState & CalculatedHealth)[]>([]);

  // AI Copilot Chat State
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Notification States
  const [notificationPermission, setNotificationPermission] = useState<string>('default');
  const [isBrowserNotificationEnabled, setIsBrowserNotificationEnabled] = useState(false);
  const [toasts, setToasts] = useState<(AlertItem & { dismissId: string })[]>([]);
  const notifiedAlertsRef = useRef<Set<string>>(new Set());

  // Reset telemetry to nominal specs
  const resetTelemetry = () => {
    setTelemetry({
      spindleSpeed: 3000,
      feedRate: 800,
      operatingHours: 1450,
      ambientTemp: 24,
      lubricationQuality: 92,
      coolantLevel: 85,
      hydraulicPressure: 18,
      toolUsageCount: 150,
      workpieceHardness: 'medium',
    });
    setChatHistory([
      {
        sender: 'assistant',
        text: "⚙️ System initialized. I am your Okuma DS223MSR diagnostics assistant. Current parameters look stable. What can I analyze for you today?",
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
  };

  // Initialize with greeting
  useEffect(() => {
    resetTelemetry();
  }, []);

  // PHYSICS ENGINE & INTELLIGENCE CALCULATOR
  // Computes sub-component health indexes and actual physical values dynamically from sliders
  const computedHealth = useMemo<CalculatedHealth>(() => {
    // 1. Calculate Component Healths (0 - 100%)
    
    // Spindle health degrades with high speed, temperature, and poor grease
    const speedFactor = Math.max(0, (telemetry.spindleSpeed - 4000) / 2000) * 15;
    const greaseFactor = Math.max(0, (90 - telemetry.lubricationQuality) / 80) * 35;
    const tempFactor = Math.max(0, (telemetry.ambientTemp - 25) / 20) * 10;
    const spindleHealth = Math.max(5, 100 - (speedFactor + greaseFactor + tempFactor));

    // Bearing health decays severely on speed combined with low lub quality
    const bearingDegradation = (telemetry.spindleSpeed / 1000) * Math.max(0, (85 - telemetry.lubricationQuality) * 0.4) + (telemetry.ambientTemp * 0.2);
    const bearingHealth = Math.max(5, 100 - bearingDegradation);

    // Servo health decays with heavy axes friction & excessive feedrate overrides
    const frictionForce = Math.max(0, (90 - telemetry.lubricationQuality) * 0.4);
    const servoDegradation = (telemetry.feedRate / 400) * (1 + frictionForce * 0.2);
    const servoHealth = Math.max(8, 100 - Math.min(90, servoDegradation));

    // Carbide Tool wear increases with usage count, speed, feed, and material hardness
    const hardnessMultiplier = telemetry.workpieceHardness === 'hard' ? 2.5 : telemetry.workpieceHardness === 'medium' ? 1.2 : 0.6;
    const toolDegradation = (telemetry.toolUsageCount / 8.5) * hardnessMultiplier + (telemetry.feedRate * 0.015);
    const toolWearHealth = Math.max(2, 100 - toolDegradation);

    // Hydraulic health is optimal around 16-22 bar pressure, drops on deviances
    const pressureDelta = Math.abs(telemetry.hydraulicPressure - 18);
    const hydraulicHealth = Math.max(10, 100 - (pressureDelta * 4));

    // Lubrication Health mirrors direct slider inputs
    const lubricationHealth = telemetry.lubricationQuality;

    // Coolant Health tracks level and operational heat
    const coolantHealth = Math.max(0, telemetry.coolantLevel - Math.max(0, (telemetry.ambientTemp - 25) * 0.5));

    // Overall Combined Health
    const overallHealth = Math.round((spindleHealth + bearingHealth + servoHealth + toolWearHealth + hydraulicHealth) / 5);
    
    // Risk Score (0-100) & Failure Probability (0-100)
    const riskScore = Math.min(100, Math.round((100 - overallHealth) * 1.3));
    const failureProbability = Math.round(100 - overallHealth);

    // Remaining Useful Life (RUL in Hours)
    // Assume nominal lifespan is 1200 hours, decreases faster as health drops
    const baseRUL = 1200;
    const remainingUsefulLife = Math.round(baseRUL * Math.pow(overallHealth / 100, 1.8));

    // 2. Generate Simulated Live Sensor Outputs (adding a small random float for realism)
    const noise = () => (Math.random() - 0.5) * 0.08;
    
    const vibrationRMS = Math.max(0.1, (100 - bearingHealth) * 0.06 + (telemetry.spindleSpeed / 1200) * 0.3 + noise());
    const spindleTemp = Math.max(22, telemetry.ambientTemp + (telemetry.spindleSpeed / 150) + (100 - bearingHealth) * 0.4 + noise() * 3);
    const acousticEmissions = Math.max(35, 40 + (telemetry.spindleSpeed / 200) + (100 - toolWearHealth) * 0.3 + (telemetry.workpieceHardness === 'hard' ? 12 : 3) + noise() * 5);
    const motorCurrent = Math.max(1.5, (telemetry.feedRate / 180) + (100 - servoHealth) * 0.15 + noise() * 0.5);
    const motorVoltage = Math.max(12, 120 + (telemetry.spindleSpeed / 50) + noise() * 2);
    const lubricationPressure = Math.max(0, (telemetry.lubricationQuality / 10) * 1.8 + noise() * 0.4);
    const coolantTemp = Math.max(18, telemetry.ambientTemp + (telemetry.spindleSpeed / 400) - (telemetry.coolantLevel * 0.05));

    return {
      overallHealth,
      riskScore,
      failureProbability,
      remainingUsefulLife,
      spindleHealth,
      bearingHealth,
      servoHealth,
      toolWearHealth,
      hydraulicHealth,
      lubricationHealth,
      coolantHealth,
      vibrationRMS,
      spindleTemp,
      acousticEmissions,
      motorCurrent,
      motorVoltage,
      lubricationPressure,
      coolantTemp
    };
  }, [telemetry]);

  // Telemetry History Logger
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      // Periodic slight state random fluctuations to make dashboards look alive
      setTelemetry(prev => {
        const drift = (Math.random() - 0.5) * 4;
        const newSpeed = prev.spindleSpeed > 0 ? Math.min(6000, Math.max(100, prev.spindleSpeed + drift * 15)) : 0;
        const newFeed = prev.feedRate > 0 ? Math.min(2000, Math.max(0, prev.feedRate + drift * 5)) : 0;
        
        return {
          ...prev,
          spindleSpeed: Math.round(newSpeed),
          feedRate: Math.round(newFeed),
          toolUsageCount: prev.spindleSpeed > 0 ? prev.toolUsageCount + 1 : prev.toolUsageCount
        };
      });

      setTickCounter(t => t + 1);
    }, 2500);

    return () => clearInterval(interval);
  }, [isSimulating]);

  // Log history points whenever tick counter increments
  useEffect(() => {
    setHistory(prev => {
      const updated = [...prev, { ...telemetry, ...computedHealth }];
      if (updated.length > 20) {
        updated.shift();
      }
      return updated;
    });
  }, [tickCounter]);

  // ALERTS & ALARMS GENERATOR ENGINE
  const activeAlerts = useMemo<AlertItem[]>(() => {
    const alerts: AlertItem[] = [];
    const timestamp = new Date().toLocaleTimeString();

    if (computedHealth.vibrationRMS > 4.2) {
      alerts.push({
        id: "AL1",
        timestamp,
        subsystem: "Main Spindle",
        severity: "high",
        title: "ALARM 2038: Spindle Vibration Overlimit",
        message: `Triaxial vibration RMS reached ${computedHealth.vibrationRMS.toFixed(2)} mm/s. Exceeds ISO 10816 severe bounds. Stop operation immediately.`,
        resolved: false,
        code: "OKUMA-2038"
      });
    } else if (computedHealth.vibrationRMS > 2.8) {
      alerts.push({
        id: "AL2",
        timestamp,
        subsystem: "Main Spindle",
        severity: "medium",
        title: "WARN 1084: Bearing Imbalance Detected",
        message: `High frequency peak detected inside spindle. Shaft alignment drift likely.`,
        resolved: false,
        code: "OKUMA-1084"
      });
    }

    if (computedHealth.spindleTemp > 70) {
      alerts.push({
        id: "AL3",
        timestamp,
        subsystem: "Spindle Bearings",
        severity: "high",
        title: "ALARM 3212: Thermal Runaway Critical",
        message: `Rear outer bearing housing temperature is ${computedHealth.spindleTemp.toFixed(1)}°C. High risk of immediate bearing seizure.`,
        resolved: false,
        code: "OKUMA-3212"
      });
    } else if (computedHealth.spindleTemp > 56) {
      alerts.push({
        id: "AL4",
        timestamp,
        subsystem: "Spindle Bearings",
        severity: "medium",
        title: "WARN 1248: Elevated Bearing Temperature",
        message: `Bearing temperature exceeds 55°C. Oil viscosity decay occurring.`,
        resolved: false,
        code: "OKUMA-1248"
      });
    }

    if (telemetry.lubricationQuality < 60) {
      alerts.push({
        id: "AL5",
        timestamp,
        subsystem: "Slideway Lubrication",
        severity: "medium",
        title: "WARN 4108: Lubrication Oil Starvation",
        message: `Slideway lubrication flow rate is low (${telemetry.lubricationQuality}% thickness). Friction load rises.`,
        resolved: false,
        code: "OKUMA-4108"
      });
    }

    if (computedHealth.toolWearHealth < 20) {
      alerts.push({
        id: "AL6",
        timestamp,
        subsystem: "Tool Turret",
        severity: "high",
        title: "ALARM 5510: Active Carbide Tool Fracture",
        message: `Carbide indexing insert wear is critical (${Math.round(computedHealth.toolWearHealth)}% life remaining). Surface roughness defects expected.`,
        resolved: false,
        code: "OKUMA-5510"
      });
    }

    return alerts;
  }, [computedHealth, telemetry]);

  // Initialize permission state
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setNotificationPermission(Notification.permission);
      // Auto-enable if permission is already granted
      if (Notification.permission === 'granted') {
        setIsBrowserNotificationEnabled(true);
      }
    }
  }, []);

  const requestNotificationPermission = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setToasts(prev => [
        ...prev,
        {
          id: "SYS_ERR_NOTSUPP",
          dismissId: `sys-err-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          subsystem: "Security Core",
          severity: "medium",
          title: "Browser Unsupported",
          message: "Standard browser notifications are not supported by your current browser. Falling back to active in-app alerts.",
          resolved: false,
          code: "SEC-NOTSUPP"
        }
      ]);
      return;
    }
    try {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      if (permission === 'granted') {
        setIsBrowserNotificationEnabled(true);
        try {
          new Notification("Okuma Diagnostics Linked", {
            body: "System notifications are now configured for critical machinery alarm states.",
          });
        } catch (e) {
          console.warn("Notification trigger restricted:", e);
        }
      } else {
        setIsBrowserNotificationEnabled(false);
      }
    } catch (error) {
      console.warn("Failed to request notification permission (likely iframe sandbox restrictions):", error);
      setToasts(prev => [
        ...prev,
        {
          id: "SYS_ERR_IFRAME",
          dismissId: `sys-err-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          subsystem: "Security Core",
          severity: "medium",
          title: "Iframe Sandbox Restriction",
          message: "Standard browser notifications are blocked inside this frame. Try opening in a new tab to enable desktop alerts! Falling back to fully functional in-app notifications.",
          resolved: false,
          code: "SEC-IFRAME"
        }
      ]);
    }
  };

  const toggleBrowserNotifications = () => {
    if (isBrowserNotificationEnabled) {
      setIsBrowserNotificationEnabled(false);
    } else {
      if (notificationPermission === 'granted') {
        setIsBrowserNotificationEnabled(true);
      } else {
        requestNotificationPermission();
      }
    }
  };

  // Browser & Toast Notification Dispatcher
  useEffect(() => {
    const currentAlertIds = new Set(activeAlerts.map(a => a.id));
    
    // Clean up notified alerts that are no longer active, so they can be re-triggered
    for (const notifiedId of Array.from(notifiedAlertsRef.current)) {
      if (!currentAlertIds.has(notifiedId)) {
        notifiedAlertsRef.current.delete(notifiedId);
      }
    }

    // Trigger notifications for newly added alerts
    activeAlerts.forEach(alert => {
      if (!notifiedAlertsRef.current.has(alert.id)) {
        notifiedAlertsRef.current.add(alert.id);

        // 1. Browser Native Notification
        if (isBrowserNotificationEnabled && 'Notification' in window && Notification.permission === 'granted') {
          try {
            new Notification(alert.title, {
              body: alert.message,
              tag: alert.id, // Group similar notifications
            });
          } catch (err) {
            console.warn("Standard browser notification failed (iframe security restriction):", err);
          }
        }

        // 2. Beautiful In-App Interactive Toast
        const dismissId = `${alert.id}-${Date.now()}`;
        setToasts(prev => [...prev, { ...alert, dismissId }]);

        // Auto dismiss toast after 6 seconds
        setTimeout(() => {
          setToasts(prev => prev.filter(t => t.dismissId !== dismissId));
        }, 6000);
      }
    });
  }, [activeAlerts, isBrowserNotificationEnabled]);

  // AI COPILOT ENDPOINT MESSAGE SUBMIT
  const handleSendMessage = async (text: string) => {
    // 1. Add user message
    const userMsg: ChatMessage = {
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString()
    };
    setChatHistory(prev => [...prev, userMsg]);
    setIsGenerating(true);

    try {
      // Send live simulation context so Gemini is fully grounded!
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...chatHistory, userMsg],
          telemetryState: telemetry,
          calculatedHealth: computedHealth,
          activeAlerts: activeAlerts
        }),
      });

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        sender: 'assistant',
        text: data.text || "I was unable to retrieve a response from the diagnostics database. Please check connection.",
        timestamp: new Date().toLocaleTimeString()
      };
      setChatHistory(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        sender: 'assistant',
        text: "🚨 [NETWORK ERROR] Unable to bridge communication with the server. Please verify your internet connection or backend server runtime.",
        timestamp: new Date().toLocaleTimeString()
      };
      setChatHistory(prev => [...prev, errorMsg]);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans leading-normal selection:bg-indigo-600 selection:text-white" id="predictive-maintenance-app-root">
      {/* HEADER SECTION */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur sticky top-0 z-50 px-4 py-3" id="app-header">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo Brand / Hardware Spec */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-600/10 border border-indigo-500/30 flex items-center justify-center">
              <Wrench className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-indigo-400 bg-indigo-950/50 px-2 py-0.5 rounded border border-indigo-900/50">OKUMA DIGITAL TWIN</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <h1 className="text-sm font-bold text-slate-100 tracking-tight mt-0.5">{SYSTEM_NAME}</h1>
            </div>
          </div>

          {/* MAIN WORKSPACE NAVIGATION TABS */}
          <div className="flex items-center gap-3">
            {/* Live Browser Notification Hook */}
            <button
              onClick={toggleBrowserNotifications}
              className={`px-3 py-1.5 rounded-lg border transition-all flex items-center gap-2 text-xs font-bold uppercase cursor-pointer ${
                isBrowserNotificationEnabled
                  ? 'bg-indigo-950/50 border-indigo-500/40 text-indigo-400 shadow-lg shadow-indigo-950/50'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-850'
              }`}
              id="notification-toggle-btn"
              title={
                notificationPermission === 'denied'
                  ? "Standard browser notifications are blocked. Check browser address bar permissions."
                  : isBrowserNotificationEnabled
                  ? "Browser notifications active. Click to mute."
                  : "Request & enable browser desktop notifications"
              }
            >
              {isBrowserNotificationEnabled ? (
                <BellRing className="w-4 h-4 text-indigo-400 animate-pulse" />
              ) : (
                <BellOff className="w-4 h-4 text-slate-500" />
              )}
              <span className="font-mono tracking-wider text-[10px] hidden sm:inline">
                {isBrowserNotificationEnabled ? "SYSTEM ALERTS ON" : "ALERTS OFF"}
              </span>
            </button>

            <nav className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800" id="main-navigation-tabs">
            <button
              onClick={() => setActiveView('executive')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeView === 'executive' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" />
                Executive View
              </span>
            </button>
            <button
              onClick={() => setActiveView('reliability')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeView === 'reliability' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                Reliability & HMI
              </span>
            </button>
            <button
              onClick={() => setActiveView('operator')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeView === 'operator' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                Operator Overrides
              </span>
            </button>
          </nav>
        </div>
        </div>
      </header>

      {/* WORKSPACE VIEW CONTENT CONTAINER */}
      <main className="max-w-7xl mx-auto p-4 md:p-6 space-y-6" id="app-viewport">
        
        {/* VIEW 1: EXECUTIVE PLANT HEALTH BOARD */}
        {activeView === 'executive' && (
          <div className="space-y-6">
            {/* Global metrics grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Fleet Availability Index</span>
                  <h3 className="text-2xl font-mono font-bold text-emerald-400">98.4%</h3>
                </div>
                <div className="text-[10px] text-slate-400 mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span>Target: 95.0%</span>
                  <span className="text-emerald-400 font-bold">+3.4% delta</span>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Active Machine Health</span>
                  <h3 className={`text-2xl font-mono font-bold ${computedHealth.overallHealth > 75 ? 'text-emerald-400' : computedHealth.overallHealth > 45 ? 'text-amber-400' : 'text-rose-400'}`}>
                    {computedHealth.overallHealth}%
                  </h3>
                </div>
                <div className="text-[10px] text-slate-400 mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span>Current State</span>
                  <span className={`font-bold ${computedHealth.overallHealth > 75 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {computedHealth.overallHealth > 75 ? 'Optimal' : computedHealth.overallHealth > 45 ? 'Degraded' : 'Hazardous'}
                  </span>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Estimated RUL Window</span>
                  <h3 className="text-2xl font-mono font-bold text-slate-100">{computedHealth.remainingUsefulLife} Hours</h3>
                </div>
                <div className="text-[10px] text-slate-400 mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span>Unplanned Risk</span>
                  <span className={`font-bold ${computedHealth.riskScore < 30 ? 'text-emerald-400' : computedHealth.riskScore < 65 ? 'text-amber-400' : 'text-rose-400'}`}>
                    {computedHealth.riskScore}% Probability
                  </span>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Annualized ROI Yield</span>
                  <h3 className="text-2xl font-mono font-bold text-indigo-400">$86,000 Saved</h3>
                </div>
                <div className="text-[10px] text-slate-400 mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span>Initial Payback</span>
                  <span className="text-emerald-400 font-bold">14.8 Months</span>
                </div>
              </div>
            </div>

            {/* Strategic bento box cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Plant uptime card */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 lg:col-span-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-300 tracking-wider mb-2">Plant-wide Manufacturing KPIs</h4>
                  <p className="text-[11px] text-slate-500 mb-4">Current fleet statistics compared to predictive analytics target goals.</p>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-semibold">Unplanned Downtime</span>
                        <span className="text-emerald-400 font-mono">-91.8%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '91.8%' }} />
                      </div>
                      <span className="text-[9px] text-slate-500 font-mono mt-1 block">185 hrs/yr → 15 hrs/yr target</span>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-semibold">Quality scrap rate reduction</span>
                        <span className="text-emerald-400 font-mono">-90.4%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '90.4%' }} />
                      </div>
                      <span className="text-[9px] text-slate-500 font-mono mt-1 block">4.2% brix decay alignment → 0.4% target</span>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-semibold">Overnight Repair costs</span>
                        <span className="text-emerald-400 font-mono">-69.3%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '69.3%' }} />
                      </div>
                      <span className="text-[9px] text-slate-500 font-mono mt-1 block">Rushed delivery & safety margins optimized</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-3 bg-indigo-950/20 rounded-lg border border-indigo-900/40 text-[11px] text-slate-400 leading-relaxed">
                  <strong className="text-indigo-300 block mb-0.5">Reliability Advisory Note:</strong>
                  Continuous monitoring of vibrations (triaxial RMS) and current harmonics allows components to reach their true fatigue limits without risk of tooling crashes.
                </div>
              </div>

              {/* Complete Interactive Strategy Suite component (including ROI Calc) */}
              <div className="lg:col-span-2">
                <StrategyHub />
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: RELIABILITY & MAINTENANCE WORKSPACE */}
        {activeView === 'reliability' && (
          <div className="space-y-6">
            
            {/* Split Panel Layout: Interactive Blueprint and Live Physics Controllers */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Physics Simulator Controls (sliders to simulate stress) */}
              <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between" id="telemetry-simulation-controls">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5 uppercase tracking-wider">
                        <Sliders className="w-4 h-4 text-indigo-400" />
                        Physics Stress Simulator
                      </h3>
                      <p className="text-[10px] text-slate-400">Manipulate machine operations to stress physical elements</p>
                    </div>

                    <button
                      onClick={resetTelemetry}
                      className="p-1.5 text-slate-400 hover:text-slate-200 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-lg transition-colors cursor-pointer"
                      title="Reset parameters to nominal specs"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-4 text-xs">
                    {/* Slider 1 */}
                    <div className="space-y-1">
                      <div className="flex justify-between font-mono text-[11px]">
                        <span className="text-slate-300">Spindle Speed:</span>
                        <span className={`font-bold ${telemetry.spindleSpeed > 4500 ? 'text-rose-400' : 'text-slate-200'}`}>
                          {telemetry.spindleSpeed.toLocaleString()} RPM
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="6000"
                        step="100"
                        value={telemetry.spindleSpeed}
                        onChange={(e) => setTelemetry(prev => ({ ...prev, spindleSpeed: Number(e.target.value) }))}
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                      />
                    </div>

                    {/* Slider 2 */}
                    <div className="space-y-1">
                      <div className="flex justify-between font-mono text-[11px]">
                        <span className="text-slate-300">Axes Feed Rate:</span>
                        <span className="text-slate-200">{telemetry.feedRate.toLocaleString()} mm/min</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="2000"
                        step="50"
                        value={telemetry.feedRate}
                        onChange={(e) => setTelemetry(prev => ({ ...prev, feedRate: Number(e.target.value) }))}
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                      />
                    </div>

                    {/* Slider 3 */}
                    <div className="space-y-1">
                      <div className="flex justify-between font-mono text-[11px]">
                        <span className="text-slate-300">Cabinet Temperature:</span>
                        <span className="text-slate-200">{telemetry.ambientTemp}°C</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="45"
                        value={telemetry.ambientTemp}
                        onChange={(e) => setTelemetry(prev => ({ ...prev, ambientTemp: Number(e.target.value) }))}
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                      />
                    </div>

                    {/* Slider 4 */}
                    <div className="space-y-1">
                      <div className="flex justify-between font-mono text-[11px]">
                        <span className="text-slate-300">Lubrication Thickness:</span>
                        <span className={`font-bold ${telemetry.lubricationQuality < 60 ? 'text-rose-400' : 'text-slate-200'}`}>
                          {telemetry.lubricationQuality}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={telemetry.lubricationQuality}
                        onChange={(e) => setTelemetry(prev => ({ ...prev, lubricationQuality: Number(e.target.value) }))}
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                      />
                    </div>

                    {/* Slider 5 */}
                    <div className="space-y-1">
                      <div className="flex justify-between font-mono text-[11px]">
                        <span className="text-slate-300">Active Tool Usage Count:</span>
                        <span className="text-slate-200">{telemetry.toolUsageCount} Cuts</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="1000"
                        value={telemetry.toolUsageCount}
                        onChange={(e) => setTelemetry(prev => ({ ...prev, toolUsageCount: Number(e.target.value) }))}
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                      />
                    </div>

                    {/* Workpiece Hardness Selection Buttons */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-slate-400 block text-[11px] font-mono">Workpiece Composition:</span>
                      <div className="grid grid-cols-3 gap-2">
                        {(['soft', 'medium', 'hard'] as const).map((hardness) => (
                          <button
                            key={hardness}
                            onClick={() => setTelemetry(prev => ({ ...prev, workpieceHardness: hardness }))}
                            className={`px-2 py-1.5 rounded text-[10px] font-bold uppercase border transition-all cursor-pointer ${
                              telemetry.workpieceHardness === hardness
                                ? 'bg-indigo-600 border-indigo-500 text-white shadow'
                                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {hardness}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* State simulation active banner */}
                <div className="mt-6 p-4 bg-slate-950 rounded-lg border border-slate-850 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono uppercase">Sensor Walk Engine</span>
                  </div>

                  <button
                    onClick={() => setIsSimulating(!isSimulating)}
                    className={`px-3 py-1 rounded text-[10px] font-bold uppercase transition-all cursor-pointer ${
                      isSimulating 
                        ? 'bg-rose-950/40 text-rose-400 border border-rose-900/50 hover:bg-rose-900/30' 
                        : 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/50 hover:bg-emerald-900/30'
                    }`}
                  >
                    {isSimulating ? 'Pause Engine' : 'Resume Engine'}
                  </button>
                </div>
              </div>

              {/* Right Column: Interactive schematic model */}
              <div className="lg:col-span-8 h-full">
                <MachineSchematic
                  telemetry={telemetry}
                  health={computedHealth}
                  selectedComponent={selectedComponent}
                  onSelectComponent={setSelectedComponent}
                />
              </div>

            </div>

            {/* LIVE TELEMETRY INSTRUMENTS AREA */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Live IoT Sensor Network Streams</h3>
                  <p className="text-[11px] text-slate-500">Continuous telemetry readings and dynamic alarm limit indicators</p>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">
                  Active History Cycles: {history.length} / 20
                </span>
              </div>

              <MetricsPanel 
                telemetry={telemetry} 
                health={computedHealth} 
                history={history} 
              />
            </div>

            {/* MAIN AI COPILOT & REAL-TIME ALERTS SPLIT */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Alarms list & alert triggers queue */}
              <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between" id="active-alarms-queue">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5 uppercase tracking-wider">
                        <AlertTriangle className="text-amber-400 w-4.5 h-4.5" />
                        Live CNC Alarms Console
                      </h3>
                      <p className="text-[10px] text-slate-400">Triggered thresholds and critical diagnostic fault notices</p>
                    </div>

                    <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-850">
                      {activeAlerts.length} Warnings
                    </span>
                  </div>

                  {activeAlerts.length === 0 ? (
                    <div className="p-8 bg-slate-950/50 border border-slate-850 border-dashed rounded-lg text-center flex flex-col items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-emerald-500 mb-2.5 animate-pulse" />
                      <h5 className="text-slate-300 font-bold text-xs uppercase tracking-wider mb-0.5">All Subsystems Operational</h5>
                      <p className="text-[11px] text-slate-500 max-w-[240px]">No alert limits exceeded. System telemetry resides within nominal ISO 10816 operating envelopes.</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                      {activeAlerts.map((alert) => (
                        <div 
                          key={alert.id}
                          className={`p-3.5 rounded-lg border flex gap-3 ${
                            alert.severity === 'high' 
                              ? 'bg-rose-950/25 border-rose-900/60 text-rose-300' 
                              : 'bg-amber-950/25 border-amber-900/60 text-amber-300'
                          }`}
                        >
                          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                          <div>
                            <div className="flex items-center justify-between gap-4">
                              <span className="font-bold text-xs leading-none uppercase tracking-wide">{alert.title}</span>
                              <span className="text-[8px] font-mono opacity-60 leading-none">{alert.timestamp}</span>
                            </div>
                            <p className="text-[11px] leading-relaxed mt-1 text-slate-300">{alert.message}</p>
                            <span className="text-[9px] font-mono mt-2 inline-block px-1.5 py-0.2 rounded bg-slate-950 text-slate-400 border border-slate-850">
                              Fault Code: {alert.code}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-5 p-3.5 bg-slate-950 rounded-lg border border-slate-850 text-xs">
                  <span className="text-[10px] font-mono uppercase font-bold text-slate-500 block mb-0.5">Operator Advisory Note</span>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Under high speeds ({telemetry.spindleSpeed} RPM), vibration frequencies above 3.5mm/s RMS require reducing physical speeds or indexing carbide replacement inserts.
                  </p>
                </div>
              </div>

              {/* Right Column: AI Copilot Assistant Widget */}
              <div className="lg:col-span-7">
                <CopilotPanel
                  telemetry={telemetry}
                  health={computedHealth}
                  alerts={activeAlerts}
                  chatHistory={chatHistory}
                  onSendMessage={handleSendMessage}
                  isGenerating={isGenerating}
                />
              </div>

            </div>

          </div>
        )}

        {/* VIEW 3: OPERATOR HMI VIEW */}
        {activeView === 'operator' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <div className="border-b border-slate-800 pb-3 mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5 uppercase tracking-wider">
                    <Settings className="w-4.5 h-4.5 text-indigo-400 animate-spin" style={{ animationDuration: '6s' }} />
                    Okuma Operator HMI Control Terminal
                  </h3>
                  <p className="text-[10px] text-slate-400">Direct equipment locks, speed overrides, and emergency safety limits</p>
                </div>

                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-950 text-emerald-400 border border-emerald-900">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Terminal Online
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Physical Overrides Panel */}
                <div className="p-4 bg-slate-950 rounded-lg border border-slate-850 space-y-4">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider border-b border-slate-800 pb-1.5">Manual Feed Override</h4>
                  
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <button 
                      onClick={() => setTelemetry(p => ({ ...p, spindleSpeed: 0, feedRate: 0 }))}
                      className="p-3 bg-rose-950/40 hover:bg-rose-900/40 border border-rose-900 text-rose-400 font-bold uppercase rounded-lg transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Power className="w-5 h-5 text-rose-400" />
                      <span className="text-[10px]">Emergency Stop</span>
                    </button>

                    <button 
                      onClick={() => setTelemetry(p => ({ ...p, spindleSpeed: 3000, feedRate: 800, lubricationQuality: 100 }))}
                      className="p-3 bg-emerald-950/40 hover:bg-emerald-900/40 border border-emerald-900 text-emerald-400 font-bold uppercase rounded-lg transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-5 h-5 text-emerald-400" />
                      <span className="text-[10px]">System Reset</span>
                    </button>
                  </div>

                  <div className="space-y-2 pt-2 text-xs">
                    <span className="text-slate-400 font-mono text-[10px] block">Safe Coordinate Index:</span>
                    <div className="p-2.5 bg-slate-900 border border-slate-800 rounded font-mono text-slate-300 grid grid-cols-2 gap-2 text-[11px]">
                      <div>X-Axis: <span className="text-slate-100 font-bold">428.140 mm</span></div>
                      <div>Z-Axis: <span className="text-slate-100 font-bold">-185.002 mm</span></div>
                      <div>C-Axis: <span className="text-slate-100 font-bold">12.551 deg</span></div>
                      <div>Rapid Limit: <span className="text-emerald-400 font-bold">100% G0</span></div>
                    </div>
                  </div>
                </div>

                {/* Subsystem Health Status blocks */}
                <div className="p-4 bg-slate-950 rounded-lg border border-slate-850 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider border-b border-slate-800 pb-1.5 mb-3">Subsystem Integrity Indices</h4>
                    
                    <div className="space-y-2.5">
                      {/* Sub 1 */}
                      <div>
                        <div className="flex justify-between text-[11px] mb-0.5">
                          <span className="text-slate-400">Spindle Balance:</span>
                          <span className={`font-mono font-bold ${computedHealth.spindleHealth > 75 ? 'text-emerald-400' : 'text-rose-400'}`}>{Math.round(computedHealth.spindleHealth)}%</span>
                        </div>
                        <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${computedHealth.spindleHealth > 75 ? 'bg-emerald-500' : 'bg-rose-500'}`} style={{ width: `${computedHealth.spindleHealth}%` }} />
                        </div>
                      </div>

                      {/* Sub 2 */}
                      <div>
                        <div className="flex justify-between text-[11px] mb-0.5">
                          <span className="text-slate-400">Bearing Lubricant Film:</span>
                          <span className={`font-mono font-bold ${computedHealth.bearingHealth > 75 ? 'text-emerald-400' : 'text-rose-400'}`}>{Math.round(computedHealth.bearingHealth)}%</span>
                        </div>
                        <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${computedHealth.bearingHealth > 75 ? 'bg-emerald-500' : 'bg-rose-500'}`} style={{ width: `${computedHealth.bearingHealth}%` }} />
                        </div>
                      </div>

                      {/* Sub 3 */}
                      <div>
                        <div className="flex justify-between text-[11px] mb-0.5">
                          <span className="text-slate-400">Servo Current Draw:</span>
                          <span className={`font-mono font-bold ${computedHealth.servoHealth > 75 ? 'text-emerald-400' : 'text-rose-400'}`}>{Math.round(computedHealth.servoHealth)}%</span>
                        </div>
                        <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${computedHealth.servoHealth > 75 ? 'bg-emerald-500' : 'bg-rose-500'}`} style={{ width: `${computedHealth.servoHealth}%` }} />
                        </div>
                      </div>

                      {/* Sub 4 */}
                      <div>
                        <div className="flex justify-between text-[11px] mb-0.5">
                          <span className="text-slate-400">Hydraulic Pressure Circuit:</span>
                          <span className={`font-mono font-bold ${computedHealth.hydraulicHealth > 75 ? 'text-emerald-400' : 'text-rose-400'}`}>{Math.round(computedHealth.hydraulicHealth)}%</span>
                        </div>
                        <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${computedHealth.hydraulicHealth > 75 ? 'bg-emerald-500' : 'bg-rose-500'}`} style={{ width: `${computedHealth.hydraulicHealth}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <span className="text-[9px] text-slate-500 font-mono block mt-4 border-t border-slate-900 pt-2 text-right">Last Calibration: Today 06:00 AM</span>
                </div>

                {/* Safety overrides checklist */}
                <div className="p-4 bg-slate-950 rounded-lg border border-slate-850 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider border-b border-slate-800 pb-1.5 mb-3">Safety & Isolation Checklist</h4>
                    
                    <ul className="space-y-2 text-xs text-slate-300">
                      <li className="flex items-center gap-2">
                        <span className="text-emerald-400 font-bold">✔</span>
                        <span>Cabinet Air Filters Cleared</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-emerald-400 font-bold">✔</span>
                        <span>Spindle Air Purge Activated</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-emerald-400 font-bold">✔</span>
                        <span>Coolant Concentration verified (8% brix)</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-emerald-400 font-bold">✔</span>
                        <span>Chuck clamping pressure verified (22 bar)</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-4 p-2.5 bg-indigo-950/20 text-indigo-400 border border-indigo-900/30 rounded text-[11px] leading-snug">
                    <strong>HMI System note:</strong>
                    If active warnings are present on the screen, G-code execution is automatically limited to 80% dry feed coordinates to protect mechanical gears.
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

      </main>

      {/* FOOTER SECTION */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 px-4 mt-12" id="app-footer-bar">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            <p className="font-semibold text-slate-400">Okuma DS223MSR Predictive Analytics Hub</p>
            <p className="text-[11px] text-slate-600 mt-0.5">Start-up pitch prototype optimized for Industry 4.0 factory deployments.</p>
          </div>
          <div className="flex gap-4 font-mono text-[11px]">
            <span>Version: 4.1.2-PRO</span>
            <span>Local Node Time: 2026-06-25 08:25 UTC</span>
          </div>
        </div>
      </footer>

      {/* FLOATING TOAST NOTIFICATION PORTAL */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none" id="toasts-portal">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <motion.div
              key={toast.dismissId}
              layout
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
              className={`pointer-events-auto bg-slate-900/95 backdrop-blur border border-slate-800 rounded-xl p-4 shadow-2xl flex gap-3 relative overflow-hidden ${
                toast.severity === 'high' 
                  ? 'border-l-4 border-l-rose-500' 
                  : 'border-l-4 border-l-amber-500'
              }`}
            >
              <div className="shrink-0 mt-0.5">
                <AlertTriangle className={`w-5 h-5 ${toast.severity === 'high' ? 'text-rose-400' : 'text-amber-400'}`} />
              </div>
              <div className="flex-1 min-w-0 pr-6">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] uppercase font-mono font-bold tracking-wider px-1.5 py-0.5 rounded ${
                    toast.severity === 'high' 
                      ? 'bg-rose-950/50 text-rose-300 border border-rose-900/40' 
                      : 'bg-amber-950/50 text-amber-300 border border-amber-900/40'
                  }`}>
                    {toast.severity} alarm
                  </span>
                  <span className="text-[9px] text-slate-500 font-mono">{toast.timestamp}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-100 mt-1">{toast.title}</h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{toast.message}</p>
                <div className="text-[9px] font-mono mt-2 text-indigo-400 font-bold flex items-center gap-1">
                  <span>Diagnostic Code:</span>
                  <span className="bg-slate-950/80 px-1.5 py-0.5 rounded border border-slate-800/60">{toast.code}</span>
                </div>
              </div>
              <button
                onClick={() => setToasts(prev => prev.filter(t => t.dismissId !== toast.dismissId))}
                className="absolute top-3 right-3 p-1 text-slate-500 hover:text-slate-300 hover:bg-slate-800/50 rounded transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
