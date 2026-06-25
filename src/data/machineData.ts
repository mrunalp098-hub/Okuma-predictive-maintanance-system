import { ComponentSpecification, SensorRecommendation } from '../types';

export const SYSTEM_NAME = "Okuma DS223MSR A5C IR CNC";

export const INDUSTRY_PROBLEMS = [
  {
    title: "Unplanned Machine Downtime",
    description: "Every unexpected stop cost $1,500 to $5,000 per hour in idle operators and missed customer ship dates.",
    icon: "Clock"
  },
  {
    title: "Emergency Maintenance Costs",
    description: "Rushed shipping for custom spindle bearings and premium third-party service technician call-out rates.",
    icon: "DollarSign"
  },
  {
    title: "Productivity & Quality Defects",
    description: "As tool holders or ball screws degrade, micro-chatter leads to poor surface finishes, causing scrapped titanium components.",
    icon: "ShieldAlert"
  },
  {
    title: "Overstocking Spare Parts",
    description: "Over $80k in idle capital locked in physical warehouse inventory for safety stocks due to unpredictable lifetimes.",
    icon: "Package"
  }
];

export const CNC_COMPONENTS: ComponentSpecification[] = [
  // Mechanical Components
  {
    name: "Main Spindle",
    category: "Mechanical",
    function: "Provides high-speed rotation to the workpiece or tool (up to 6,000 RPM) with high torque, maintaining sub-micron axial alignment.",
    failureModes: ["Bearing seizure", "Shaft imbalance", "Thermal expansion misalignment", "Drawbar tension failure"],
    failureCauses: ["Lubricant contamination", "Excessive radial cutting loads", "Fatigue", "Debris inside tool taper"],
    maintenanceRequirements: ["Precision grease replenishment every 2,000 hrs", "Vibration sweep assessment monthly", "Taper cleaning daily"],
    consequences: "Total machine shutdown, catastrophic damage to tool and workpiece, high replacement cost ($15,000+).",
    recommendedSensors: ["Triaxial Accelerometer", "Infrared Spindle Nose Temperature Sensor", "Acoustic Emission Sensor"]
  },
  {
    name: "High-Precision Bearings",
    category: "Mechanical",
    function: "Support radial and axial loads of the rotating spindle and ball screws, reducing frictional torque.",
    failureModes: ["Outer race spalling", "Ball pitting", "Cage breakage", "Lubricant starvation burn"],
    failureCauses: ["Inadequate oil film thickness", "Particulate entry", "Over-tightening preloads"],
    maintenanceRequirements: ["Lubrication line flushing", "Vibration analysis", "Acoustic sweep"],
    consequences: "Severe spindle vibration, rapid degradation of concentricity, workpiece dimensional inaccuracy.",
    recommendedSensors: ["High-Frequency Vibration Sensor", "Thermocouple on bearing housing"]
  },
  {
    name: "Tool Turret Indexer",
    category: "Mechanical",
    function: "Indexes and locks the active cutting tool into place, selecting from up to 12 tool positions in under 0.2 seconds.",
    failureModes: ["Indexing misalignment", "Locking pin shear", "Internal gear wear", "Proximity switch failure"],
    failureCauses: ["Collisions during rapid traverse", "Hydraulic fluid pressure drop", "Swarf accumulation"],
    maintenanceRequirements: ["Hydraulic seal inspection quarterly", "Alignment verification weekly", "Debris removal daily"],
    consequences: "Tool offsets drift, indexing collision during rotation, turret stuck mid-index.",
    recommendedSensors: ["Hydraulic Pressure Transducer", "Proximity Sensors", "Encoder Index Feedback"]
  },
  {
    name: "Ball Screws (X & Z Axis)",
    category: "Mechanical",
    function: "Translates rotational motion from servo motors into high-precision linear slide coordinates.",
    failureModes: ["Backlash increase", "Nut pitting", "Screw shaft deflection", "Lubrication port blockage"],
    failureCauses: ["Lack of central lubrication", "Abrasive cast iron dust entry", "High mechanical overload"],
    maintenanceRequirements: ["Backlash measurement quarterly", "Ball nut grease check weekly", "Slide wipers inspection"],
    consequences: "Severe axis drift, dimensional scaling errors on cut features, axis lockup.",
    recommendedSensors: ["Linear Encoders", "Ball Nut Vibration Accelerometer", "Motor Torque feedback"]
  },
  {
    name: "Linear Guideways",
    category: "Mechanical",
    function: "Provide low-friction rigid path for carriage and cross-slide motion.",
    failureModes: ["Rail pitting", "Slide seal tear", "Carrier block clearance increase"],
    failureCauses: ["Corrosive coolant exposure", "Inadequate slider rail lubrication", "Excessive chip build-up"],
    maintenanceRequirements: ["Wiper replacement semi-annually", "Manual grease wash-down monthly"],
    consequences: "Increased friction leading to motor overheating, axis jerkiness, and wavy finish.",
    recommendedSensors: ["Guideway Temperature Thermistors", "Servo Drive Amperage tracking"]
  },
  {
    name: "Hydraulic Chuck System",
    category: "Mechanical",
    function: "Clamps and holds the workpiece securely with programmable clamping forces using high pressure.",
    failureModes: ["Chuck clamping force drop", "Jaw jaw misalignment", "Internal seal blow-out"],
    failureCauses: ["Hydraulic pump failure", "Lack of master slide grease", "Incorrect cylinder stroke limit"],
    maintenanceRequirements: ["Chuck jaw lubrication daily", "Pressure gauge calibration quarterly"],
    consequences: "Workpiece thrown from spindle at high speed, catastrophic operator danger and total machine destruction.",
    recommendedSensors: ["Clamping Pressure Sensor", "Stroke Limit Proximity Switches"]
  },
  
  // Electrical Components
  {
    name: "Spindle & Axis Servo Motors",
    category: "Electrical",
    function: "Provides brushless synchronous high-torque power to rotate the spindle and drive linear axes coordinates.",
    failureModes: ["Winding insulation breakdown", "Stator overheating", "Rotor demagnetization"],
    failureCauses: ["Continuous axis overloading", "Cabinet cooling fan failure", "Coolant ingress into terminal box"],
    maintenanceRequirements: ["Megohmmeter testing annually", "Motor cooling fin cleaning monthly", "Cable connector inspection"],
    consequences: "Axis drive shutdown, control cabinet fault lockout, machine inoperable.",
    recommendedSensors: ["Motor Phase Current CT Sensors", "Winding Thermistors", "Resolver feedback"]
  },
  {
    name: "Servo Drives & Amplifiers",
    category: "Electrical",
    function: "Controls electric power sent to servo motors using PWM switching signals based on command trajectories.",
    failureModes: ["DC bus capacitor drying", "IGBT thermal breakdown", "Gate driver optocoupler decay"],
    failureCauses: ["High ambient cabinet temperature", "Grid voltage spikes", "Lack of cabinet filter maintenance"],
    maintenanceRequirements: ["Cabinet air filter replacement monthly", "DC bus voltage measurement annually"],
    consequences: "Intermittent over-current trips, sudden total axis power loss.",
    recommendedSensors: ["Cabinet Temperature Sensor", "DC Bus Voltage Monitor", "Inverter Heat Sink Thermistors"]
  },
  {
    name: "CNC Controller & Encoders",
    category: "Electrical",
    function: "Processes G-code, computes interpolation algorithms, and reads absolute encoder signals to maintain closed-loop precision.",
    failureModes: ["Encoder signal drop-out", "Processor card overheating", "Backup battery death"],
    failureCauses: ["Electrical noise interference", "Vibration on card rack", "Age-induced battery discharge"],
    maintenanceRequirements: ["Control battery swap bi-annually", "Shielding ground checks annually"],
    consequences: "Loss of machine zero parameters, sudden emergency stop triggers, program errors.",
    recommendedSensors: ["Cabinet Diagnostic Voltmeter", "Encoder Optical Pulse Monitors"]
  },

  // Fluid Systems
  {
    name: "Hydraulic Power Unit (HPU)",
    category: "Fluid",
    function: "Generates fluid power to actuate the chuck cylinder, tool turret indexer, and hydraulic tailstock.",
    failureModes: ["Pump cavitation", "Pressure valve stuck open", "High fluid temperature", "Accumulator bladder rupture"],
    failureCauses: ["Low oil level", "Silt contamination in hydraulic oil", "Water ingress"],
    maintenanceRequirements: ["Oil filter replacement semi-annually", "Hydraulic fluid lab analysis annually"],
    consequences: "Sluggish turret indexing, chuck clamp failure during cutting.",
    recommendedSensors: ["Hydraulic Pressure Transducer", "Reservoir Oil Level Float", "Oil Temperature Sensor"]
  },
  {
    name: "Central Lubrication Pump",
    category: "Fluid",
    function: "Periodically delivers exact metered doses of high-viscosity oil to slideways and ball screw nuts.",
    failureModes: ["Lubricator pump burnout", "Line rupture", "Metered injector blockage"],
    failureCauses: ["Running pump dry", "Paraffin wax buildup", "Mechanical fatigue of flex lines"],
    maintenanceRequirements: ["Lubricant reservoir top-up weekly", "Distribution line inspection monthly"],
    consequences: "Extremely rapid guideway slide wear, screw nut failure, and heavy mechanical friction drag.",
    recommendedSensors: ["Lubricant Line Pressure Transducer", "Reservoir Level Sensor"]
  },
  {
    name: "Coolant Delivery System",
    category: "Fluid",
    function: "Pumps high-flow water-soluble fluid to the cutting zone to cool the tool, flush chips, and lubricate the cut.",
    failureModes: ["Coolant pump impeller clog", "Concentration decay", "Bacterial infestation souring"],
    failureCauses: ["Swarf sludge build-up in tank", "Tramp oil leakage accumulation", "Incorrect water-to-oil mixture"],
    maintenanceRequirements: ["Tank sediment clean-out quarterly", "Concentration refractometer reading daily"],
    consequences: "Rapid tool wear and catastrophic burn, thermal warping of workpiece, toxic cabin smell.",
    recommendedSensors: ["Coolant Flow Switch", "pH and Concentration Optical Sensors", "Fluid Temp Sensor"]
  }
];

export const HEALTH_FACTORS = {
  operational: [
    { name: "Spindle Duty Cycles", description: "Aggressive roughing cycles place 3x the mechanical shear stress on bearings compared to finishing sweeps.", impact: "High" },
    { name: "Feed Force Rates", description: "Running high feed rates on hardened steel increases friction, accelerating ballscrew deflection and guide rail wear.", impact: "High" },
    { name: "Rapid Traverse G-Forces", description: "Abrupt rapid stops (G00) generate high torque loads on motor encoders and drive amplifiers.", impact: "Medium" }
  ],
  environmental: [
    { name: "Shop Floor Ambient Heat", description: "Non-airconditioned plants reach 40°C in summer, overloading electronic cabinet heat exchangers.", impact: "High" },
    { name: "Abrasive Metal Dust", description: "Microscopic cast iron and composite dust settle on slides, penetrating bearing seals like sandpaper.", impact: "Medium" },
    { name: "Sub-harmonic Vibrations", description: "Nearby heavy presses transmit structural ground waves, inducing micro-fretting on the spindle when stationary.", impact: "Medium" }
  ],
  maintenance: [
    { name: "Lubricant Film Thickness", description: "Even a 4-hour delay in grease delivery allows metal-to-metal contact, triggering irreversible micro-pitting.", impact: "Critical" },
    { name: "Coolant pH Maintenance", description: "Low pH turns coolant acidic, stripping anti-corrosion films off internal guide ways.", impact: "High" },
    { name: "Operator Tool Offsets", description: "Improper manual tool-setting offsets lead to minor tool collisions, causing spindle rotor misalignment.", impact: "Medium" }
  ]
};

export const SENSORS: SensorRecommendation[] = [
  {
    name: "Spindle Triaxial Vibration Sensor",
    type: "Piezoelectric Accelerometer",
    location: "Main Spindle Bearing Housing (Rear & Front)",
    dataCaptured: "X, Y, Z axis raw vibration velocity & acceleration (FFT spectrum up to 10kHz)",
    samplingFrequency: "12.8 kHz",
    significance: "Detects outer race bearing defect frequencies, shaft imbalance, and micro-chatter before they display in surface finish."
  },
  {
    name: "Spindle Housing Thermocouple",
    type: "PT100 RTD Sensor",
    location: "Active front bearing outer race mounting cylinder",
    dataCaptured: "Continuous temperature logs (°C)",
    samplingFrequency: "1 Hz",
    significance: "Thermal runaway indicator. Temperature delta above 15°C from ambient signals immediate bearing oil film failure."
  },
  {
    name: "Acoustic Emission (AE) Sensor",
    type: "High-frequency Piezo Sensor",
    location: "Turret face near active tool holder clamping block",
    dataCaptured: "High-frequency ultrasonic emissions (100kHz - 1MHz)",
    samplingFrequency: "100 kHz",
    significance: "Captures structural micro-cracks inside carbide inserts. Signals tool chipping/fracture in under 5 milliseconds."
  },
  {
    name: "Servo Current CT Sensors",
    type: "Hall-Effect Current Transducers",
    location: "Servo Controller cabinet output power lines",
    dataCaptured: "RMS current & instantaneous phase currents (Amperes)",
    samplingFrequency: "5 kHz",
    significance: "Identifies mechanical stiffness, axis collisions, binding guideways, and drive circuit harmonics."
  },
  {
    name: "Lubrication Oil Pressure Sensor",
    type: "Silicon Piezoresistive Transducer",
    location: "Central distributor block manifold of the X-axis",
    dataCaptured: "Line pressure profile (bar)",
    samplingFrequency: "10 Hz",
    significance: "Ensures precise lubrication dosing. Identifies broken hoses (pressure drop to 0) or clogged nozzles (high spikes)."
  },
  {
    name: "Coolant Concentration & pH Sensor",
    type: "Inline Refractometer & ISFET pH Sensor",
    location: "Main coolant supply line manifold",
    dataCaptured: "Refractive index (Brix percentage) & pH level",
    samplingFrequency: "Once per hour",
    significance: "Controls coolant effectiveness. Acidic pH damages guide rails; low Brix leads to rapid cutter edge breakdown."
  }
];

export const ML_MODELS = [
  {
    name: "Unsupervised Isolation Forest",
    type: "Anomaly Detection",
    inputs: "Vibration RMS, Spindle Temperature, Spindle Motor Current, Feed Rate",
    methodology: "Builds isolation trees on clean operation runs to score current state. Identifies unknown combinations or sudden spikes as 'anomalies'.",
    metric: "98.2% Precision / <0.5% False Positive Rate"
  },
  {
    name: "Weibull Survival & LSTM Neural Network",
    type: "Remaining Useful Life (RUL) Estimator",
    inputs: "Cumulative fatigue cycles, vibration FFT peak trends, bearing housing temp delta",
    methodology: "LSTM network processes temporal sliding windows of vibration data to model gradual degradation curves, mapping to a remaining time-to-failure distribution.",
    metric: "±18 Hours RUL Accuracy over 60-day prediction windows"
  },
  {
    name: "LightGBM Gradient Boosting Trees",
    type: "Root Cause Diagnostics",
    inputs: "Multi-axis currents, hydraulic pressure, grease line flow profile, encoder error states",
    methodology: "Multiclass classifier mapping current telemetry anomalies into specific failures (e.g. 'Axis Binding' vs. 'Tool Chipped' vs. 'HPU Valve Failure').",
    metric: "96.5% Classification F1-Score"
  }
];

export const BUSINESS_BENEFITS = {
  unplannedDowntime: { current: "185 hrs/yr", target: "15 hrs/yr", improvement: "91.8%" },
  maintenanceCosts: { current: "$124,000/yr", target: "$38,000/yr", improvement: "69.3%" },
  scrapRate: { current: "4.2% (Scrap)", target: "0.4% (Scrap)", improvement: "90.4%" },
  assetLifespan: { current: "7 Years", target: "12 Years", improvement: "71.4%" },
  energyCost: { current: "$24,500/yr", target: "$21,100/yr", improvement: "13.8%" }
};

export const COMPARISON_DATA = [
  {
    strategy: "Reactive Maintenance (Run-to-Failure)",
    frequency: "Post-Incident",
    unplannedCost: "$$$$$ (Extreme)",
    downtime: "High (Days to Weeks)",
    spareParts: "Huge emergency expediting fees",
    workpieceRisk: "High risk of scrap or tool crashing",
    aiRequired: "None"
  },
  {
    strategy: "Scheduled Preventive Maintenance",
    frequency: "Every 1,000-2,000 spindle hours",
    unplannedCost: "$$$ (Moderate)",
    downtime: "Moderate (Scheduled stops)",
    spareParts: "Overstocks working components early",
    workpieceRisk: "Low, but does not capture mid-cycle wear",
    aiRequired: "None"
  },
  {
    strategy: "Condition-Based Monitoring",
    frequency: "Continuous (Rule-based thresholds)",
    unplannedCost: "$$ (Low)",
    downtime: "Low (Needs manual expert analysis)",
    spareParts: "Optimized but lacks accurate life predictions",
    workpieceRisk: "Low, but risks nuisance alarms",
    aiRequired: "None (Basic thresholds)"
  },
  {
    strategy: "AI-Powered Predictive Maintenance",
    frequency: "Real-time AI continuous inference",
    unplannedCost: "$ (Negligible)",
    downtime: "Minimal (Coordinated with production schedules)",
    spareParts: "Just-In-Time parts procurement automatically",
    workpieceRisk: "Near zero risk, real-time feedback",
    aiRequired: "Gemini / LSTM / XGBoost (Fully Automated)"
  }
];

export const ROADMAP_STEPS = [
  {
    phase: "Phase 1: Sensor Retrofit & Network Deployment",
    duration: "Weeks 1 - 4",
    milestones: [
      "Retrofit triaxial accelerometers onto main spindle rear & front bearing housings.",
      "Install Hall-Effect CT current clamps on CNC control cabinet servo lines.",
      "Integrate inline refractometers on coolant lines & pressure sensors on main lubricant manifold.",
      "Configure the Industrial Edge Gateway (IoT Hub) with absolute physical isolation."
    ]
  },
  {
    phase: "Phase 2: Edge Data Stream & Cleaning Pipelines",
    duration: "Weeks 5 - 8",
    milestones: [
      "Establish Modbus/TCP and MTConnect streams from Okuma controller to Edge gateway.",
      "Build real-time high-speed signal processing (FFT sweeps, RMS conversions on 12kHz streams).",
      "Set up local buffer databases (InfluxDB) on gateway to handle transient network loss.",
      "Implement sensor drift check mechanisms to flag failed telemetry sensors."
    ]
  },
  {
    phase: "Phase 3: Model Training & Diagnostics Development",
    duration: "Weeks 9 - 14",
    milestones: [
      "Collect and label telemetry for common failure modes (tool chipping, bearing grease drying).",
      "Train isolation forest anomaly detectors and LSTM-based Remaining Useful Life (RUL) models.",
      "Formulate predictive rule engines combining physical thresholds and machine learning models.",
      "Integrate server-side Generative AI (Gemini) with deep machinery operation repair logs."
    ]
  },
  {
    phase: "Phase 4: Dashboard Integration & Copilot Rollout",
    duration: "Weeks 15 - 18",
    milestones: [
      "Deploy full client dashboard to factory floor terminals and maintenance crew tablets.",
      "Establish Slack/Teams/Email automated SMS alert pipelines for high-severity predictive events.",
      "Deploy the Generative AI Maintenance Copilot containing complete Okuma manual reference libraries.",
      "Coordinate automated work-order generation inside shop-floor ERP (SAP/Maximo)."
    ]
  },
  {
    phase: "Phase 5: Smart Factory Integration & Fleet Scaling",
    duration: "Weeks 19 - 24",
    milestones: [
      "Connect and scale models across a fleet of 15 CNC mills and lathes.",
      "Implement federated learning to continuously refine LSTM accuracy across machine models.",
      "Enable automated workpiece feedback loops, warning preceding operations if material is too hard."
    ]
  }
];

export const FUTURE_EXPANSION = [
  {
    title: "Digital Twin Integration (ISO 23247)",
    description: "Map live machine telemetry directly into a photorealistic 3D CAD digital twin of the Okuma CNC, detailing axis coordinate thermal swelling, tooling friction nodes, and absolute positional vectors in real time.",
    icon: "Boxes"
  },
  {
    title: "Federated Edge AI Execution",
    description: "Port the trained LSTM and Isolation Forest models to run directly on tiny edge-processing chips (microcontrollers) inside the smart sensors, allowing offline millisecond-latency spindle protection.",
    icon: "Cpu"
  },
  {
    title: "Closed-Loop Self-Healing Control",
    description: "Connect the predictive AI outputs directly back into the Okuma OSP control interface. When high spindle vibration is detected, the machine automatically reduces feed overrides (G01) to protect the bearing.",
    icon: "RefreshCw"
  }
];
