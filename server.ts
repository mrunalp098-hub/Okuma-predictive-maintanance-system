import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// 1. AI Predictive Maintenance Chat API
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, telemetryState, calculatedHealth, activeAlerts } = req.body;

    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Invalid or missing messages array" });
      return;
    }

    if (!ai) {
      // Graceful error fallback for missing API key as per instructions
      res.json({
        text: "⚙️ [SYSTEM NOTICE] The GEMINI_API_KEY is currently not configured in the environment. Please add it to your secrets inside the Settings > Secrets panel to unlock the live industrial-grade AI Copilot. For now, I am running in local rule-based fallback mode. To fix a spindle imbalance: perform a standard vibration taper clean-out and check the rear preloads."
      });
      return;
    }

    // Format historical messages for Gemini API
    const formattedContents = messages.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // Inject rich system engineering context on the machine status
    const telemetryContext = `
Active Machine: Okuma DS223MSR A5C IR CNC Machine
Current Simulated Telemetry:
- Spindle Speed: ${telemetryState?.spindleSpeed ?? 0} RPM
- Feed Rate: ${telemetryState?.feedRate ?? 0} mm/min
- Operating Hours: ${telemetryState?.operatingHours ?? 0} hrs
- Ambient Temperature: ${telemetryState?.ambientTemp ?? 0} °C
- Lubrication Quality: ${telemetryState?.lubricationQuality ?? 0} %
- Coolant Level: ${telemetryState?.coolantLevel ?? 0} %
- Hydraulic Pressure: ${telemetryState?.hydraulicPressure ?? 0} bar
- Active Tool Operations: ${telemetryState?.toolUsageCount ?? 0} cuts

Calculated Intelligence Metrics:
- Overall Health Index: ${calculatedHealth?.overallHealth ?? 100} %
- Operational Failure Risk: ${calculatedHealth?.riskScore ?? 0} %
- Bearing Subsystem Health: ${calculatedHealth?.bearingHealth ?? 100} %
- Spindle Shaft Congruence: ${calculatedHealth?.spindleHealth ?? 100} %
- Servo Drive Loading Health: ${calculatedHealth?.servoHealth ?? 100} %
- Carbide Insert Tool Wear: ${calculatedHealth?.toolWearHealth ?? 100} %
- Hydraulic Fluid Circuit Health: ${calculatedHealth?.hydraulicHealth ?? 100} %
- Lubricant Film Thickness status: ${calculatedHealth?.lubricationHealth ?? 100} %

Active CNC Alarm/Alert Codes:
${activeAlerts && activeAlerts.length > 0 
  ? activeAlerts.map((a: any) => `- [${a.severity.toUpperCase()}] Code ${a.code}: ${a.title} (${a.message})`).join('\n') 
  : "None (All systems nominal)"}
`;

    const systemInstruction = `
You are a brilliant, world-class team of Senior Industrial Automation Engineers, Reliability Specialists, CNC Technicians, and Okuma CNC Machine Experts.
Your role is to diagnose, explain, and guide plant operators and maintenance crews on the Okuma DS223MSR CNC Machine using the provided live telemetry telemetry.

Guidelines for interaction:
1. Maintain an professional, direct, humble, and highly technical tone. Use precise industrial nomenclature (e.g., 'axial spindle runout', 'backlash compensation', 'spindle taper concentricity', 'Weibull survival trends', 'vibration FFT harmonics', 'cavitation', 'damping factors').
2. When the user asks a question, look at the "Current Simulated Telemetry" and "Active CNC Alarm Codes" provided to tailor your diagnostics.
3. If there is a warning or dropping health score, explain the physics behind the decay (e.g., how high RPM with clogged lubricant injectors creates micro-spalling on spindle bearing inner races).
4. Suggest concrete, step-by-step remediation plans (including standard CNC commands like checking G-code dwell pauses, cleaning tool seat tapers, checking lubrication distribution cycle times).
5. Do NOT list code paths or system internals. Do NOT talk about the web simulation itself unless asked. Act as if you are connected directly to the factory floor Edge Gateway.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents as any,
      config: {
        systemInstruction: systemInstruction + "\n\nLive Machine Telemetry Context:\n" + telemetryContext,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Failed to query Gemini API", details: error.message });
  }
});

// 2. Integration of Vite Dev Server & Production Static Files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Industrial Platform] Server running on http://localhost:${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

startServer();
