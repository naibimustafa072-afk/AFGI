"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";

const LeafletDigitalTwin = dynamic(
  () => import("@/components/leaflet-digital-twin").then((m) => m.LeafletDigitalTwin || m.default),
  { ssr: false }
);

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
  "Kabul", "Herat", "Balkh (Mazar-i-Sharif)", "Kandahar",
  "Bamyan", "Nangarhar", "Kunduz", "Badakhshan", "Nimroz",
];

function CopilotContent() {
  const searchParams = useSearchParams();
  const initialModule = searchParams.get("module") || modules[0];
  const autoRun = searchParams.get("auto") === "1";

  const [selectedModule, setSelectedModule] = useState(initialModule);
  const [selectedProvince, setSelectedProvince] = useState(provinces[0]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [autoDone, setAutoDone] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: `Live Command Center Active: ${initialModule}` },
  ]);

  const handleSend = async (customPrompt?: string, modOverride?: string) => {
    const textToSend = customPrompt || input;
    const activeMod = modOverride || selectedModule;
    if (!textToSend.trim() || loading) return;

    setMessages((p) => [...p, { role: "user", content: textToSend }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend, moduleContext: activeMod, province: selectedProvince }),
      });
      const data = await res.json();
      setMessages((p) => [...p, { role: "assistant", content: data.reply || "No response." }]);
    } catch {
      setMessages((p) => [...p, { role: "assistant", content: "Error connecting to AFGI AI Server." }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (autoRun && !autoDone) {
      setAutoDone(true);
      handleSend(
        `Generate a world-class engineering blueprint for "${initialModule}" in Afghanistan: 1) Modern Construction Methodology, 2) Step-by-Step Phases, 3) Engineering Standards, 4) Bankable PPP Financial Model & ROI, 5) Regional Impact.`,
        initialModule
      );
    }
  }, [autoRun, autoDone, initialModule]);

  const h = React.createElement;

  return h(
    "div",
    { style: { minHeight: "100vh", backgroundColor: "#071a14", color: "#f3efe6", padding: "32px 20px", fontFamily: "system-ui, sans-serif" } },
    h(
      "div",
      { style: { maxWidth: 1250, margin: "0 auto" } },
      h(
        "div",
        { style: { borderBottom: "1px solid rgba(197,160,89,0.35)", paddingBottom: 20, marginBottom: 24, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 } },
        h(
          "div",
          null,
          h("span", { style: { display: "inline-block", backgroundColor: "rgba(197,160,89,0.18)", border: "1px solid rgba(197,160,89,0.45)", color: "#e2c275", padding: "5px 14px", borderRadius: 999, fontSize: 12, fontWeight: 700, marginBottom: 10 } }, "AFGI Live Digital Twin + Gemini 3 Autonomous Architect"),
          h("h1", { style: { fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 800, color: "#fff", margin: 0 } }, selectedModule)
        ),
        h("a", { href: "/", style: { padding: "10px 18px", borderRadius: 10, backgroundColor: "rgba(255,255,255,0.08)", color: "#e2c275", border: "1px solid rgba(197,160,89,0.3)", textDecoration: "none", fontSize: 13, fontWeight: 600 } }, "Back to All 10 Modules")
      ),
      h(
        "div",
        { style: { marginBottom: 28, borderRadius: 18, overflow: "hidden", border: "1px solid rgba(197,160,89,0.4)", backgroundColor: "#0c2920" } },
        h(
          "div",
          { style: { padding: "12px 20px", backgroundColor: "#092119", borderBottom: "1px solid rgba(197,160,89,0.25)", display: "flex", justifyContent: "space-between", alignItems: "center" } },
          h("span", { style: { fontSize: 13, fontWeight: 700, color: "#e2c275" } }, "LIVE GEOSPATIAL CORRIDOR & INFRASTRUCTURE MAP"),
          h("span", { style: { fontSize: 12, color: "#9ee6c5" } }, "Real-Time Telemetry Active")
        ),
        h("div", { style: { height: 360, width: "100%" } }, h(LeafletDigitalTwin))
      ),
      h(
        "div",
        { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24, alignItems: "start" } },
        h(
          "div",
          { style: { backgroundColor: "#0c2920", border: "1px solid rgba(197,160,89,0.3)", borderRadius: 16, padding: 22 } },
          h(
            "div",
            { style: { marginBottom: 18 } },
            h("label", { style: { display: "block", fontSize: 12, fontWeight: 700, color: "#e2c275", textTransform: "uppercase", marginBottom: 8 } }, "Switch Active Module"),
            h(
              "select",
              {
                value: selectedModule,
                onChange: (e: React.ChangeEvent<HTMLSelectElement>) => {
                  const m = e.target.value;
                  setSelectedModule(m);
                  handleSend(`Generate complete construction methodology, engineering standards, and investment blueprint for ${m} in ${selectedProvince}.`, m);
                },
                style: { width: "100%", padding: 12, borderRadius: 10, backgroundColor: "#071a14", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", fontSize: 14 },
              },
              !modules.includes(selectedModule) ? h("option", { value: selectedModule }, selectedModule) : null,
              modules.map((m) => h("option", { key: m, value: m }, m))
            )
          ),
          h(
            "div",
            { style: { marginBottom: 22 } },
            h("label", { style: { display: "block", fontSize: 12, fontWeight: 700, color: "#e2c275", textTransform: "uppercase", marginBottom: 8 } }, "Target Province / Corridor"),
            h(
              "select",
              {
                value: selectedProvince,
                onChange: (e: React.ChangeEvent<HTMLSelectElement>) => setSelectedProvince(e.target.value),
                style: { width: "100%", padding: 12, borderRadius: 10, backgroundColor: "#071a14", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", fontSize: 14 },
              },
              provinces.map((p) => h("option", { key: p, value: p }, p))
            )
          ),
          h(
            "div",
            { style: { borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 16 } },
            h("p", { style: { fontSize: 13, color: "#d6d1c4", marginBottom: 10, fontWeight: 600 } }, "Instant Deep-Dive Commands:"),
            h("button", { onClick: () => handleSend(`Show exact step-by-step modern construction methodology, machinery required, and timeline for ${selectedModule} in ${selectedProvince}.`), style: { width: "100%", textAlign: "left", padding: 12, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.06)", color: "#fff", border: "1px solid rgba(197,160,89,0.3)", fontSize: 13, cursor: "pointer", marginBottom: 10 } }, "Modern Construction Methodology & Tech"),
            h("button", { onClick: () => handleSend(`Calculate full Capex, PPP investment structure, ROI/IRR, and international financing options for ${selectedModule} in ${selectedProvince}.`), style: { width: "100%", textAlign: "left", padding: 12, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.06)", color: "#fff", border: "1px solid rgba(197,160,89,0.3)", fontSize: 13, cursor: "pointer", marginBottom: 10 } }, "Financial Model, Capex & PPP Structure"),
            h("button", { onClick: () => handleSend(`I want to register as an Engineer / Partner for ${selectedModule}. Register me and issue my AFGI-ID.`), style: { width: "100%", textAlign: "left", padding: 12, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.06)", color: "#fff", border: "1px solid rgba(197,160,89,0.3)", fontSize: 13, cursor: "pointer" } }, "Instant Engineer / Partner Registration")
          )
        ),
        h(
          "div",
          { style: { backgroundColor: "#0c2920", border: "1px solid rgba(197,160,89,0.3)", borderRadius: 16, overflow: "hidden", display: "flex", flexDirection: "column", height: 620 } },
          h(
            "div",
            { style: { flex: 1, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 16 } },
            messages.map((msg, i) =>
              h(
                "div",
                { key: i, style: { display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" } },
                h("div", { style: { maxWidth: "88%", padding: "16px 20px", borderRadius: 14, fontSize: 14, lineHeight: 1.65, whiteSpace: "pre-wrap", backgroundColor: msg.role === "user" ? "#c5a059" : "#071a14", color: msg.role === "user" ? "#071a14" : "#f3efe6", fontWeight: msg.role === "user" ? 600 : 400, border: msg.role === "user" ? "none" : "1px solid rgba(197,160,89,0.25)" } }, msg.content)
              )
            ),
            loading ? h("p", { style: { color: "#e2c275", fontSize: 14, fontWeight: 600 } }, "Gemini 3 is engineering the complete construction blueprint...") : null
          ),
          h(
            "div",
h(
            "div",
            { style: { borderTop: "1px solid rgba(255,255,255,0.1)", backgroundColor: "#071a14", padding: 16, display: "flex", gap: 10 } },
            h("input", {
              type: "text",
              value: input,
              onChange: (e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value),
              onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => e.key === "Enter" && handleSend(),
              placeholder: "Ask or command in English, فارسی, پشتو...",
              style: { flex: 1, padding: "12px 16px", borderRadius: 10, backgroundColor: "#0c2920", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", fontSize: 14, outline: "none" },
            }),
            h("button", { onClick: () => handleSend(), disabled: loading, style: { padding: "12px 24px", borderRadius: 10, backgroundColor: "#c5a059", color: "#071a14", fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer" } }, "Send")
          )
        )
      )
    )
  );
}

export default function AICopilotPage() {
  return React.createElement(
    Suspense,
    { fallback: React.createElement("p", { style: { minHeight: "100vh", backgroundColor: "#071a14", color: "#e2c275", textAlign: "center", paddingTop: 100 } }, "Loading...") },
    React.createElement(CopilotContent)
  );
}
