"use client";

import React, { useState } from "react";

const modules = [
  "01. Global Projects (Corridors & Portfolio)",
  "02. Master Plan (Regional Connectivity)",
  "03. Engineering Center (Bridges, Tunnels, Geotechnics)",
  "04. Expert Network (Peer Review & Standards)",
  "05. Investor Center (PPP, ROI & Finance)",
  "06. Organization Hub (Universities & Multilaterals)",
  "07. Partnership Center (Consortiums & JVs)",
  "08. Document Library (Feasibility & Policy)",
  "09. Project Tracking (Lifecycle Delivery)",
  "10. Strategic Sectors (Rail, Energy, Water, Agri)",
];

const provinces = [
  "All Afghanistan (National / Regional)",
  "Kabul",
  "Herat",
  "Balkh (Mazar-i-Sharif)",
  "Kandahar",
  "Bamyan",
  "Nangarhar",
  "Kunduz",
  "Badakhshan",
  "Nimroz",
];

export default function AICopilotPage() {
  const [selectedModule, setSelectedModule] = useState(modules[0]);
  const [selectedProvince, setSelectedProvince] = useState(provinces[0]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Welcome to AFGI Autonomous AI Architect. Select any of the 10 modules and a region, then ask me to design a blueprint, analyze feasibility, or register as an engineer/partner.",
    },
  ]);

  const handleSend = async (customPrompt?: string) => {
    const textToSend = customPrompt || input;
    if (!textToSend.trim() || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: textToSend }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          moduleContext: selectedModule,
          province: selectedProvince,
        }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply || "No response generated." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Error connecting to AFGI AI Server." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#071a14", color: "#f3efe6", padding: "40px 24px", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ maxWidth: "1150px", margin: "0 auto" }}>
        <div style={{ borderBottom: "1px solid rgba(197, 160, 89, 0.3)", paddingBottom: "24px", marginBottom: "30px" }}>
          <span style={{ display: "inline-block", backgroundColor: "rgba(197, 160, 89, 0.15)", border: "1px solid rgba(197, 160, 89, 0.4)", color: "#e2c275", padding: "6px 14px", borderRadius: "999px", fontSize: "12px", fontWeight: 600, marginBottom: "12px" }}>
            ✨ AFGI Autonomous AI — Powered by Gemini 3
          </span>
          <h1 style={{ fontSize: "32px", fontWeight: 700, color: "#ffffff", margin: "0 0 8px 0" }}>
            AFGI AI Engineering & Investment Copilot
          </h1>
          <p style={{ fontSize: "15px", color: "#d6d1c4", margin: 0 }}>
            Design infrastructure blueprints, analyze railway corridors, and automate registration across all 10 modules.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px", alignItems: "start" }}>
          <div style={{ backgroundColor: "#0c2920", border: "1px solid rgba(197, 160, 89, 0.3)", borderRadius: "16px", padding: "24px" }}>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#e2c275", textTransform: "uppercase", marginBottom: "8px" }}>
                📑 Select AFGI Module (01 - 10)
              </label>
              <select
                value={selectedModule}
                onChange={(e) => setSelectedModule(e.target.value)}
                style={{ width: "100%", padding: "12px", borderRadius: "10px", backgroundColor: "#071a14", color: "#ffffff", border: "1px solid rgba(255,255,255,0.2)", fontSize: "14px" }}
              >
                {modules.map((mod) => (
                  <option key={mod} value={mod}>{mod}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#e2c275", textTransform: "uppercase", marginBottom: "8px" }}>
                🧭 Target Region / Corridor
              </label>
              <select
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                style={{ width: "100%", padding: "12px", borderRadius: "10px", backgroundColor: "#071a14", color: "#ffffff", border: "1px solid rgba(255,255,255,0.2)", fontSize: "14px" }}
              >
                {provinces.map((prov) => (
                  <option key={prov} value={prov}>{prov}</option>
                ))}
              </select>
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "18px" }}>
              <p style={{ fontSize: "13px", color: "#d6d1c4", marginBottom: "10px", fontWeight: 600 }}>Autonomous Actions:</p>
              <button
                onClick={() => handleSend(`Design a bankable engineering blueprint and PPP investment model for ${selectedModule} in ${selectedProvince}.`)}
                style={{ width: "100%", textAlign: "left", padding: "12px", borderRadius: "10px", backgroundColor: "rgba(255,255,255,0.06)", color: "#ffffff", border: "1px solid rgba(197, 160, 89, 0.3)", fontSize: "13px", cursor: "pointer", marginBottom: "10px" }}
              >
                ⚡ Generate Project Blueprint & PPP Model
              </button>
              <button
                onClick={() => handleSend(`I want to register as an Engineer / Partner in AFGI Expert Network. Guide me and issue my AFGI-ID.`)}
                style={{ width: "100%", textAlign: "left", padding: "12px", borderRadius: "10px", backgroundColor: "rgba(255,255,255,0.06)", color: "#ffffff", border: "1px solid rgba(197, 160, 89, 0.3)", fontSize: "13px", cursor: "pointer" }}
              >
                🪪 Register as Engineer / Partner
              </button>
            </div>
          </div>

          <div style={{ backgroundColor: "#0c2920", border: "1px solid rgba(197, 160, 89, 0.3)", borderRadius: "16px", overflow: "hidden", display: "flex", flexDirection: "column", height: "580px" }}>
            <div style={{ flex: 1, overflowY: "auto", padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
              {messages.map((msg, idx) => (
                <div key={idx} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
                  <div
                    style={{
                      maxWidth: "85%",
                      padding: "14px 18px",
                      borderRadius: "14px",
                      fontSize: "14px",
                      lineHeight: "1.6",
                      whiteSpace: "pre-wrap",
                      backgroundColor: msg.role === "user" ? "#c5a059" : "#071a14",
                      color: msg.role === "user" ? "#071a14" : "#f3efe6",
                      fontWeight: msg.role === "user" ? 600 : 400,
                      border: msg.role === "user" ? "none" : "1px solid rgba(255,255,255,0.12)",
                    }}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div style={{ color: "#e2c275", fontSize: "14px", fontWeight: 500 }}>
                  ⏳ Analyzing engineering data & executing...
                </div>
              )}
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", backgroundColor: "#071a14", padding: "16px", display: "flex", gap: "10px" }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask or command in English, فارسی, پشتو..."
                style={{ flex: 1, padding: "12px 16px", borderRadius: "10px", backgroundColor: "#0c2920", color: "#ffffff", border: "1px solid rgba(255,255,255,0.2)", fontSize: "14px", outline: "none" }}
              />
              <button
                onClick={() => handleSend()}
                disabled={loading}
                style={{ padding: "12px 24px", borderRadius: "10px", backgroundColor: "#c5a059", color: "#071a14", fontWeight: 700, fontSize: "14px", border: "none", cursor: "pointer" }}
              >
                Send ➤
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
