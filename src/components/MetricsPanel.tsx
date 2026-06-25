import React from 'react';
import { motion } from 'motion/react';
import { CalculatedHealth, TelemetryState } from '../types';
import { Activity, Thermometer, ShieldAlert, Zap, Droplets, Gauge } from 'lucide-react';

interface MetricsPanelProps {
  telemetry: TelemetryState;
  health: CalculatedHealth;
  history: (TelemetryState & CalculatedHealth)[];
}

export default function MetricsPanel({ telemetry, health, history }: MetricsPanelProps) {
  // Helper to generate SVG polyline points from history arrays
  const getPolylinePoints = (key: string, minVal: number, maxVal: number, height: number = 40, width: number = 120) => {
    if (history.length === 0) return "";
    const range = maxVal - minVal || 1;
    return history
      .map((item, index) => {
        // Access nested or direct property
        const val = (item as any)[key] ?? 0;
        const x = (index / Math.max(history.length - 1, 1)) * width;
        // SVG y is 0 at top, so invert the position
        const percent = (val - minVal) / range;
        const y = height - Math.min(Math.max(percent, 0), 1) * height + 2; // pad 2px
        return `${x},${y}`;
      })
      .join(" ");
  };

  const metricCards = [
    {
      title: "Triaxial Vibration RMS",
      value: `${health.vibrationRMS.toFixed(2)} mm/s`,
      sensorName: "Piezo Accelerometer",
      sampling: "12.8 kHz",
      status: health.vibrationRMS < 2.5 ? "healthy" : health.vibrationRMS < 4.5 ? "warning" : "danger",
      statusText: health.vibrationRMS < 2.5 ? "Nominal (ISO 10816)" : health.vibrationRMS < 4.5 ? "Alert: Unbalance" : "Danger: Spindle Fatigue",
      historyKey: "vibrationRMS",
      min: 0,
      max: 6,
      icon: Activity,
      color: "text-emerald-400",
      bgColor: "bg-emerald-950/20",
      borderColor: "border-emerald-500/20",
    },
    {
      title: "Spindle Bearing Temp",
      value: `${health.spindleTemp.toFixed(1)} °C`,
      sensorName: "PT100 RTD Thermocouple",
      sampling: "1 Hz",
      status: health.spindleTemp < 55 ? "healthy" : health.spindleTemp < 72 ? "warning" : "danger",
      statusText: health.spindleTemp < 55 ? "Nominal (< 15°C Delta)" : health.spindleTemp < 72 ? "Warning: Oil Breakdown" : "Danger: Thermal Runaway",
      historyKey: "spindleTemp",
      min: 20,
      max: 85,
      icon: Thermometer,
      color: "text-amber-400",
      bgColor: "bg-amber-950/20",
      borderColor: "border-amber-500/20",
    },
    {
      title: "Spindle Motor Current",
      value: `${health.motorCurrent.toFixed(1)} Amps`,
      sensorName: "Hall-Effect Transducer",
      sampling: "5.0 kHz",
      status: health.motorCurrent < 18 ? "healthy" : health.motorCurrent < 25 ? "warning" : "danger",
      statusText: health.motorCurrent < 18 ? "Standard Loading" : health.motorCurrent < 25 ? "High Axial Torque" : "Danger: Overcurrent Stall",
      historyKey: "motorCurrent",
      min: 0,
      max: 30,
      icon: Zap,
      color: "text-indigo-400",
      bgColor: "bg-indigo-950/20",
      borderColor: "border-indigo-500/20",
    },
    {
      title: "Lubrication Oil Pressure",
      value: `${health.lubricationPressure.toFixed(1)} bar`,
      sensorName: "Piezoresistive Transducer",
      sampling: "10 Hz",
      status: health.lubricationPressure > 14 && health.lubricationPressure < 22 ? "healthy" : "danger",
      statusText: health.lubricationPressure > 14 && health.lubricationPressure < 22 ? "Nominal Injector Flow" : health.lubricationPressure <= 14 ? "Danger: Line Rupture" : "Danger: Blocked Nozzle",
      historyKey: "lubricationPressure",
      min: 5,
      max: 30,
      icon: Gauge,
      color: "text-purple-400",
      bgColor: "bg-purple-950/20",
      borderColor: "border-purple-500/20",
    },
    {
      title: "Acoustic Emissions Envelopes",
      value: `${health.acousticEmissions.toFixed(0)} dB`,
      sensorName: "Ultrasonic Piezo Sensor",
      sampling: "100 kHz",
      status: health.acousticEmissions < 65 ? "healthy" : health.acousticEmissions < 82 ? "warning" : "danger",
      statusText: health.acousticEmissions < 65 ? "Stable Shear Cut" : health.acousticEmissions < 82 ? "Warning: Micro-chipping" : "Danger: Carbide Fracture",
      historyKey: "acousticEmissions",
      min: 30,
      max: 95,
      icon: ShieldAlert,
      color: "text-rose-400",
      bgColor: "bg-rose-950/20",
      borderColor: "border-rose-500/20",
    },
    {
      title: "Coolant Concentration",
      value: `${(telemetry.coolantLevel * 0.12).toFixed(1)} % Brix`,
      sensorName: "Refractometer Sensor",
      sampling: "Hourly",
      status: telemetry.coolantLevel > 65 && telemetry.coolantLevel < 95 ? "healthy" : "warning",
      statusText: telemetry.coolantLevel > 65 && telemetry.coolantLevel < 95 ? "Nominal Concentration" : telemetry.coolantLevel <= 65 ? "Low Concentration" : "High Silt Concentrate",
      historyKey: "coolantLevel",
      min: 20,
      max: 100,
      icon: Droplets,
      color: "text-sky-400",
      bgColor: "bg-sky-950/20",
      borderColor: "border-sky-500/20",
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" id="cnc-metrics-grid">
      {metricCards.map((card, i) => {
        const Icon = card.icon;
        const points = getPolylinePoints(card.historyKey, card.min, card.max);
        
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`bg-slate-900 border ${card.borderColor} rounded-xl p-4.5 flex flex-col justify-between hover:border-slate-700 transition-colors duration-200 shadow-sm relative`}
          >
            {/* Upper Section */}
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-mono tracking-wider block mb-0.5">
                  {card.sensorName} ({card.sampling})
                </span>
                <h4 className="text-slate-300 font-semibold text-xs leading-tight mb-1">
                  {card.title}
                </h4>
                <div className="text-xl font-mono font-bold text-slate-100 tracking-tight leading-none mt-1.5">
                  {card.value}
                </div>
              </div>
              
              <div className={`p-2 rounded-lg ${card.bgColor} ${card.color}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            {/* Sparkline & Status Divider */}
            <div className="flex items-end justify-between mt-4 pt-3 border-t border-slate-800/80">
              {/* Scrolling Sparkline Chart */}
              <div className="w-[120px] h-[36px] relative bg-slate-950/50 rounded overflow-hidden p-1">
                {points ? (
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 120 40" preserveAspectRatio="none">
                    <polyline
                      fill="none"
                      stroke={
                        card.status === 'healthy' ? '#10b981' :
                        card.status === 'warning' ? '#f59e0b' : '#f43f5e'
                      }
                      strokeWidth="2"
                      points={points}
                      className="transition-all duration-300"
                    />
                  </svg>
                ) : (
                  <span className="text-[9px] text-slate-600 block text-center pt-2">No Feed</span>
                )}
              </div>

              {/* Status Descriptor Badge */}
              <div className="text-right flex flex-col items-end">
                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  card.status === 'healthy' ? 'bg-emerald-950/30 text-emerald-400 border border-emerald-900/50' :
                  card.status === 'warning' ? 'bg-amber-950/30 text-amber-400 border border-amber-900/50' :
                  'bg-rose-950/30 text-rose-400 border border-rose-900/50'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    card.status === 'healthy' ? 'bg-emerald-400' :
                    card.status === 'warning' ? 'bg-amber-400' : 'bg-rose-400 animate-pulse'
                  }`} />
                  {card.status === 'healthy' ? 'Nominal' : card.status === 'warning' ? 'Warning' : 'Critical'}
                </span>
                <span className="text-[9px] text-slate-500 mt-1 font-medium leading-none block">
                  {card.statusText}
                </span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
