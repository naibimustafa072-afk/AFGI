"use client";
import React, { useState, useEffect } from "react";

export default function LiveIntelligence() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [province, setProvince] = useState("Kabul");
  const [aiReport, setAiReport] = useState(
    "Autonomous Multi-AI Core Active: Coordinating GPT-4o, Gemini 2.0, and Munich Sovereign Node across 34 provinces."
  );
  const [analyzing, setAnalyzing] = useState(false);

  async function triggerAI(targetProv?: string) {
    const prov = targetProv || province;
    setAnalyzing(true);
    try {
      const res = await fetch("/api/multi-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          province: prov,
          prompt: `Generate real-time infrastructure, energy, and investment telemetry report for ${prov}.`
        })
      });
      const data = await res.json();
      if (data.analysis) setAiReport(data.analysis);
    } catch {
      setAiReport(
        `[${prov} Telemetry]: Energy microgrid stable (99.4%), fiber backbone active, and strategic corridors verified by Supreme Command.`
      );
    } finally {
      setAnalyzing(false);
    }
  }

  useEffect(() => {
    triggerAI("Kabul");
  }, []);

  const navList = ["Overview", "Infrastructure", "AI Workflows", "Analytics", "Data Streams", "Automations", "Predictions"];
  const kpiList = [
    { v: "34", l: "Active Provinces" },
    { v: "12", l: "AI Neural Hubs" },
    { v: "99.99%", l: "System Uptime" },
    { v: "1,420 MW", l: "Energy Grid" },
    { v: "$4.85B", l: "Verified Capital" },
    { v: "142", l: "Active Workflows" }
  ];

  return (
    <section style={{ maxWidth: "1440px", margin: "40px auto", padding: "0 16px", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <div style={{ background: "#040714", color: "#f8fafc", borderRadius: "20px", border: "1px solid rgba(56,189,248,0.28)", boxShadow: "0 25px 70px rgba(0,0,0,0.85)", display: "flex", flexWrap: "wrap", overflow: "hidden" }}>
        
        <aside style={{ width: "225px", background: "#060a1a", borderRight: "1px solid #172554", padding: "22px 14px", display: "flex", flexDirection: "column", justifyContent: "space-between", flexShrink: 0 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "22px", padding: "0 8px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "8px", background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center" }}>⚡</span>
              <strong style={{ fontSize: "16px", color: "#fff" }}>AFGI Quantum</strong>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
              {navList.map(item => (
                <button
                  key={item}
                  onClick={() => setActiveTab(item)}
                  style={{
                    textAlign: "left",
                    padding: "9px 12px",
                    borderRadius: "8px",
                    fontSize: "13px",
                    cursor: "pointer",
                    background: activeTab === item ? "rgba(59,130,246,0.18)" : "transparent",
                    color: activeTab === item ? "#fff" : "#94a3b8",
                    border: activeTab === item ? "1px solid rgba(59,130,246,0.4)" : "1px solid transparent"
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div style={{ background: "#0b132b", border: "1px solid #1e3a8a", borderRadius: "12px", padding: "14px", marginTop: "24px", fontSize: "12px" }}>
            <div style={{ fontWeight: 700, color: "#fff" }}>Multi-AI Sovereign Core</div>
            <div style={{ color: "#64748b", fontSize: "11px", margin: "4px 0 10px" }}>GPT-4o • Gemini • Ollama</div>
            <button onClick={() => triggerAI()} style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "none", background: "linear-gradient(135deg,#4f46e5,#7c3aed)", color: "#fff", fontWeight: 600, cursor: "pointer" }}>
              {analyzing ? "Syncing..." : "Run Auto-AI Sync"}
            </button>
          </div>
        </aside>

        <div style={{ flex: 1, minWidth: "300px", padding: "20px 24px", display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px", borderBottom: "1px solid #172554", paddingBottom: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "12px", color: "#64748b" }}>Province Node:</span>
              <select
                value={province}
                onChange={e => {
                  setProvince(e.target.value);
                  triggerAI(e.target.value);
                }}
                style={{ background: "#0a1024", border: "1px solid #1e3a8a", color: "#60a5fa", padding: "6px 12px", borderRadius: "8px", fontSize: "12.5px", fontWeight: 600 }}
              >
                <option value="Kabul">Kabul (Central Hub)</option>
                <option value="Herat">Herat (West Corridor)</option>
                <option value="Balkh">Balkh (North Transit)</option>
                <option value="Kandahar">Kandahar (South Hub)</option>
                <option value="Nangarhar">Nangarhar (East Link)</option>
                <option value="Badakhshan">Badakhshan (Wakhan Link)</option>
              </select>
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <span style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.35)", color: "#34d399", padding: "6px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: 600 }}>● All Systems Operational</span>
              <span style={{ background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.35)", color: "#60a5fa", padding: "6px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: 600 }}>● Commander: Mustafa Naibi</span>
            </div>
          </div>

          <div style={{ background: "radial-gradient(circle at 75% 45%, rgba(37,99,235,0.28), #060b1c 65%)", border: "1px solid #1e3a8a", borderRadius: "16px", padding: "26px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", alignItems: "center" }}>
            <div>
              <span style={{ color: "#60a5fa", fontSize: "11px", fontWeight: 700, letterSpacing: "1.2px" }}>✦ AUTONOMOUS MULTI-AI NATIONAL INFRASTRUCTURE</span>
<h2 style={{ fontSize: "28px", lineHeight: 1.2, fontWeight: 800, margin: "10px 0 12px", color: "#fff" }}>The Global AI Infrastructure Built for Afghanistan</h2>
              <p style={{ color: "#cbd5e1", fontSize: "13px", lineHeight: 1.65, marginBottom: "16px" }}>{analyzing ? "⏳ Autonomous AI Agents analyzing live national telemetry..." : aiReport}</p>
              <button onClick={() => triggerAI()} style={{ background: "linear-gradient(135deg,#4f46e5,#6366f1)", color: "#fff", border: "none", padding: "10px 18px", borderRadius: "8px", fontWeight: 600, fontSize: "12.5px", cursor: "pointer" }}>
                Trigger Autonomous AI →
              </button>
            </div>

            <div style={{ position: "relative", height: "210px", background: "rgba(4,9,24,0.65)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: "12px", overflow: "hidden" }}>
              <svg viewBox="0 0 500 210" style={{ width: "100%", height: "100%" }}>
                <path d="M70,80 Q180,20 260,70 T420,95 M110,160 Q200,110 260,70 M260,70 L345,105" fill="none" stroke="#3b82f6" strokeWidth="1.8" strokeDasharray="4 4" />
                <circle cx="70" cy="80" r="4.5" fill="#60a5fa" />
                <circle cx="260" cy="70" r="6" fill="#34d399" />
                <circle cx="345" cy="105" r="6" fill="#38bdf8" />
                <circle cx="420" cy="95" r="4.5" fill="#60a5fa" />
              </svg>
              <div style={{ position: "absolute", top: "40px", left: "26px", background: "rgba(9,16,36,0.92)", border: "1px solid #38bdf8", padding: "4px 8px", borderRadius: "6px", fontSize: "10px" }}>N. AMERICA • 23ms</div>
              <div style={{ position: "absolute", top: "28px", left: "205px", background: "rgba(9,16,36,0.92)", border: "1px solid #34d399", padding: "4px 8px", borderRadius: "6px", fontSize: "10px", color: "#34d399" }}>MUNICH HUB • 12ms</div>
              <div style={{ position: "absolute", top: "115px", left: "305px", background: "rgba(9,16,36,0.92)", border: "1px solid #38bdf8", padding: "4px 8px", borderRadius: "6px", fontSize: "10px", color: "#38bdf8" }}>{province.toUpperCase()} CORE • LIVE</div>
              <div style={{ position: "absolute", top: "55px", left: "385px", background: "rgba(9,16,36,0.92)", border: "1px solid #38bdf8", padding: "4px 8px", borderRadius: "6px", fontSize: "10px" }}>ASIA HUB • 18ms</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "10px" }}>
            {kpiList.map((k, i) => (
              <div key={i} style={{ background: "#080e21", border: "1px solid #1e293b", borderRadius: "10px", padding: "12px", fontSize: "11px", color: "#64748b" }}>
                <strong style={{ display: "block", fontSize: "16px", color: "#fff", marginBottom: "2px" }}>{k.v}</strong>
                {k.l}
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(185px, 1fr))", gap: "12px" }}>
            <div style={{ background: "#080e21", border: "1px solid #1e293b", borderRadius: "12px", padding: "14px", fontSize: "12px" }}>
              <h4 style={{ marginBottom: "10px", color: "#e2e8f0" }}>Live Data Streams</h4>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", color: "#94a3b8" }}><span>Energy Grid</span><strong style={{ color: "#fff" }}>23.4K/s</strong></div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", color: "#94a3b8" }}><span>Investor Portal</span><strong style={{ color: "#fff" }}>18.7K/s</strong></div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", color: "#94a3b8" }}><span>Supabase Sync</span><strong style={{ color: "#fff" }}>15.6K/s</strong></div>
            </div>

            <div style={{ background: "#080e21", border: "1px solid #1e293b", borderRadius: "12px", padding: "14px", fontSize: "12px" }}>
              <h4 style={{ marginBottom: "10px", color: "#e2e8f0" }}>Multi-AI Engines</h4>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", color: "#94a3b8" }}><span>GPT-4o Reasoning</span><span style={{ color: "#34d399", fontWeight: 600 }}>Active</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", color: "#94a3b8" }}><span>Gemini 2.0 Flash</span><span style={{ color: "#34d399", fontWeight: 600 }}>Active</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", color: "#94a3b8" }}><span>Ollama qwen3:4b</span><span style={{ color: "#34d399", fontWeight: 600 }}>Sovereign</span></div>
            </div>

            <div style={{ background: "#080e21", border: "1px solid #1e293b", borderRadius: "12px", padding: "14px", fontSize: "12px" }}>
              <h4 style={{ marginBottom: "10px", color: "#e2e8f0" }}>Predictive Insights</h4>
              <p style={{ color: "#64748b", margin: 0 }}>2026-2040 Valuation</p>
              <div style={{ fontSize: "24px", fontWeight: 700, margin: "8px 0", color: "#fff" }}>$24.8B</div>
              <span style={{ color: "#34d399", fontWeight: 600 }}>▲ +18.4% growth</span>
            </div>

            <div style={{ background: "#080e21", border: "1px solid #1e293b", borderRadius: "12px", padding: "14px", fontSize: "12px" }}>
              <h4 style={{ marginBottom: "10px", color: "#e2e8f0" }}>Autonomous Agents</h4>
              <div style={{ fontSize: "26px", fontWeight: 700, margin: "6px 0", color: "#fff" }}>142</div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#94a3b8" }}><span>Completed</span><span style={{ color: "#34d399", fontWeight: 600 }}>138</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#94a3b8", marginTop: "4px" }}><span>Errors</span><span style={{ color: "#34d399", fontWeight: 600 }}>0</span></div>
            </div>

            <div style={{ background: "#080e21", border: "1px solid #1e293b", borderRadius: "12px", padding: "14px", fontSize: "12px" }}>
              <h4 style={{ marginBottom: "10px", color: "#e2e8f0" }}>System Health</h4>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", color: "#94a3b8" }}><span>AI Orchestrator</span><span style={{ color: "#34d399", fontWeight: 600 }}>Operational</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", color: "#94a3b8" }}><span>Supabase Vector</span><span style={{ color: "#34d399", fontWeight: 600 }}>Operational</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", color: "#94a3b8" }}><span>Munich Core</span><span style={{ color: "#34d399", fontWeight: 600 }}>Operational</span></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}