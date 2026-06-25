export interface TelemetryState {
  spindleSpeed: number; // RPM
  feedRate: number; // mm/min
  operatingHours: number; // hrs
  ambientTemp: number; // °C
  lubricationQuality: number; // %
  coolantLevel: number; // %
  hydraulicPressure: number; // bar
  toolUsageCount: number; // cycles
  workpieceHardness: 'soft' | 'medium' | 'hard';
}

export interface CalculatedHealth {
  overallHealth: number; // %
  riskScore: number; // 0-100
  failureProbability: number; // %
  remainingUsefulLife: number; // Hours

  // Subsystem healths
  spindleHealth: number;
  bearingHealth: number;
  servoHealth: number;
  toolWearHealth: number;
  hydraulicHealth: number;
  lubricationHealth: number;
  coolantHealth: number;

  // Live Sensor Indicators (Generated from telemetry state + random walk)
  vibrationRMS: number; // mm/s
  spindleTemp: number; // °C
  acousticEmissions: number; // dB
  motorCurrent: number; // Amps
  motorVoltage: number; // Volts
  lubricationPressure: number; // bar
  coolantTemp: number; // °C
}

export interface AlertItem {
  id: string;
  timestamp: string;
  subsystem: string;
  severity: 'low' | 'medium' | 'high';
  title: string;
  message: string;
  resolved: boolean;
  code: string;
}

export interface ComponentSpecification {
  name: string;
  category: 'Mechanical' | 'Electrical' | 'Fluid';
  function: string;
  failureModes: string[];
  failureCauses: string[];
  maintenanceRequirements: string[];
  consequences: string;
  recommendedSensors: string[];
}

export interface SensorRecommendation {
  name: string;
  type: string;
  location: string;
  dataCaptured: string;
  samplingFrequency: string;
  significance: string;
}

export interface ChatMessage {
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
