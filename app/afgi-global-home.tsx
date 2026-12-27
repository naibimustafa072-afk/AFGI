"use client";

import React, { useState, useEffect } from "react";

type LayerKey = "transit" | "energy" | "ai_cloud";

interface HubNode {
  id: string;
  name: string;
  region: string;
  x: string;
  y: string;
  status: string;
  capacity: string;
}

const layers: Record<LayerKey, {
  title: string;
  badge: string;
  color: string;
  metric: string;
  summary: string;
  nodes: HubNode[];
}> = {
  transit: {
    title: "Global Trans-Continental Railway & Trade Corridors",
    badge: "EURASIA · MIDDLE EAST · GLOBAL TRANSIT",
    color: "#00d2ff",
    metric: "14,800+ km Intercontinental Rail & Freight Links",
    summary: "Seamless high-speed freight and maritime-rail corridors bridging Europe (Munich), Central Asia (Kabul & Mazar), East Asia, and the Middle East.",
    nodes: [
      { id: "munich", name: "Munich HQ Hub", region: "Central Europe", x: "49%", y: "31%", status: "Active", capacity: "420 GW / 100 Gbps" },
      { id: "kabul", name: "Kabul Central Nexus", region: "Heart of Asia", x: "66%", y: "41%", status: "Operational", capacity: "5 Regional Corridors" },
      { id: "istanbul", name: "Eurasia Gateway", region: "Mediterranean", x: "55%", y: "36%", status: "Active", capacity: "2.4M TEU/yr" },
      { id: "shanghai", name: "East Asia Terminal", region: "Pacific Rim", x: "81%", y: "42%", status: "Active", capacity: "8.9M TEU/yr" },
      { id: "dubai", name: "Gulf Maritime Hub", region: "Middle East", x: "62%", y: "47%", status: "Active", capacity: "4.1M TEU/yr" },
      { id: "newyork", name: "Atlantic Bridge", region: "North America", x: "26%", y: "36%", status: "Synced", capacity: "Global Finance Node" }
    ]
  },
  energy: {
    title: "Global Clean Energy Grid & HVDC Transmission",
    badge: "SOLAR · HYDRO · CROSS-BORDER GRIDS",
    color: "#10b981",
    metric: "48.5 GW Global Renewable & HVDC Pipeline",
    summary: "Interconnected solar, hydro, and green hydrogen transmission networks powering sustainable industrial zones across continents.",
    nodes: [
      { id: "munich", name: "European Grid Sync", region: "Germany / EU", x: "49%", y: "31%", status: "Optimal", capacity: "18.2 GW" },
      { id: "kabul", name: "Central Asian Hydro-Solar", region: "Afghanistan", x: "66%", y: "41%", status: "Active", capacity: "4.8 GW" },
      { id: "riyadh", name: "MENA Solar Supergrid", region: "Middle East", x: "59%", y: "46%", status: "Active", capacity: "14.5 GW" },
      { id: "tokyo", name: "Pacific Smart Grid", region: "East Asia", x: "86%", y: "39%", status: "Synced", capacity: "11.0 GW" }
    ]
  },
  ai_cloud: {
    title: "Sovereign Multi-AI & Global Fiber Backbone",
    badge: "NEURAL TELEMETRY · DIGITAL TWIN",
    color: "#a855f7",
    metric: "128 Global Edge Nodes • 99.998% Uptime",
    summary: "Distributed AI compute clusters, satellite-terrestrial fiber rings, and real-time infrastructure digital twins operating globally.",
    nodes: [
      { id: "munich", name: "Munich AI Core", region: "Europe", x: "49%", y: "31%", status: "11ms Latency", capacity: "64 PetaFLOPS" },
      { id: "kabul", name: "Kabul Sovereign Cloud", region: "Asia", x: "66%", y: "41%", status: "14ms Latency", capacity: "24 PetaFLOPS" },
      { id: "ashburn", name: "Americas Cloud Hub", region: "USA", x: "24%", y: "38%", status: "19ms Latency", capacity: "96 PetaFLOPS" },
      { id: "singapore", name: "ASEAN Neural Node", region: "SE Asia", x: "77%", y: "56%", status: "16ms Latency", capacity: "48 PetaFLOPS" }
    ]
  }
};

export default function AFGIGlobalHome() {
  const [activeLayer, setActiveLayer] = useState<LayerKey>("transit");
  const [selectedNode, setSelectedNode] = useState<HubNode>(layers.transit.nodes[1]);
  const [telemetryRate, setTelemetryRate] = useState(142.8);
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetryRate((prev) => +(prev + (Math.random() * 1.4 - 0.7)).toFixed(1));
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const current = layers[activeLayer];

  async function askAI() {
    if (!prompt.trim() || busy) return;
    setBusy(true);
    setAnswer("");
    try {
      const response = await fetch("/api/multi-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ province: selectedNode.name, prompt })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "API Connection Error");
      setAnswer(data.analysis);
    } catch (err) {
      setAnswer(err instanceof Error ? err.message : "Unable to reach AI backend.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#040711", color: "#f8fafc", fontFamily: "Inter, system-ui, sans-serif", overflowX: "hidden" }}>
      {/* Top Global Command Header */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 5%", borderBottom: "1px solid rgba(56,189,248,0.2)", background: "rgba(6,11,25,0.92)", backdropFilter: "blur(14px)", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ width: "38px", height: "38px", borderRadius: "10px", background: "linear-gradient(135deg, #00d2ff, #2563eb)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#040711", fontSize: "16px" }}>AF</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: "19px", letterSpacing: "1px" }}>AFGI <span style={{ color: "#38bdf8" }}>GLOBAL</span></div>
            <div style={{ fontSize: "10px", color: "#94a3b8", letterSpacing: "1.5px" }}>GLOBAL INFRASTRUCTURE & INTELLIGENCE NETWORK</div>
          </div>
        </div>

        <nav style={{ display: "flex", gap: "24px", fontSize: "13px", color: "#cbd5e1" }}>
          <a href="#global-map" style={{ textDecoration: "none", color: "inherit" }}>Global Map</a>
          <a href="#nexus-dashboard" style={{ textDecoration: "none", color: "inherit" }}>NEXUS Telemetry</a>
          <a href="#ai-core" style={{ textDecoration: "none", color: "inherit" }}>Multi-AI Core</a>
          <a href="#sectors" style={{ textDecoration: "none", color: "inherit" }}>Global Sectors</a>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "12px", padding: "6px 12px", borderRadius: "20px", background: "rgba(16,185,129,0.12)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" }}>
            ● GLOBAL STREAM: {telemetryRate} PB/s
          </span>
        </div>
      </header>

      {/* Hero + Interactive World Infrastructure Map (Delta Cloud & Global Infrastructure Style) */}
      <section id="global-map" style={{ maxWidth: "1440px", margin: "0 auto", padding: "36px 5%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.55fr", gap: "24px", alignItems: "stretch" }}>
          
          {/* Left Control Panel */}
          <div style={{ background: "linear-gradient(160deg, rgba(15,23,42,0.85), rgba(8,13,26,0.95))", border: "1px solid rgba(56,189,248,0.25)", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: "11px", fontWeight: 700, color: "#38bdf8", letterSpacing: "1.5px" }}>GLOBAL ENGINEERING INTELLIGENCE</div>
              <h1 style={{ fontSize: "38px", fontWeight: 800, lineHeight: 1.15, margin: "12px 0 16px", background: "linear-gradient(90deg, #ffffff, #38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Global Infrastructure. All in One Platform.
              </h1>
              <p style={{ color: "#94a3b8", fontSize: "14px", lineHeight: 1.7, marginBottom: "22px" }}>
                Unifying global geospatial telemetry, trans-continental transit corridors, clean energy grids, and sovereign AI intelligence across continents.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  { key: "transit" as LayerKey, title: "01. Global Transit & Rail Corridors", desc: "Intercontinental freight & Eurasia-Middle East links" },
                  { key: "energy" as LayerKey, title: "02. Clean Energy & HVDC Supergrids", desc: "48.5 GW cross-border renewable transmission" },
                  { key: "ai_cloud" as LayerKey, title: "03. Sovereign AI & Fiber Backbone", desc: "128 global edge nodes & real-time digital twins" }
                ].map((item) => (
                  <div
                    key={item.key}
                    onClick={() => { setActiveLayer(item.key); setSelectedNode(layers[item.key].nodes[0]); }}
                    style={{
                      padding: "14px 16px",
                      borderRadius: "12px",
                      cursor: "pointer",
                      background: activeLayer === item.key ? "rgba(0,210,255,0.14)" : "rgba(15,23,42,0.5)",
                      border: activeLayer === item.key ? "1px solid #00d2ff" : "1px solid rgba(148,163,184,0.15)",
                      transition: "all 0.2s"
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: "14px", color: activeLayer === item.key ? "#00d2ff" : "#f1f5f9" }}>{item.title}</div>
                    <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "3px" }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
<div style={{ marginTop: "24px", paddingTop: "16px", borderTop: "1px solid rgba(148,163,184,0.15)", display: "flex", gap: "12px" }}>
<a href="#nexus-dashboard" style={{ flex: 1, textAlign: "center", padding: "12px", borderRadius: "8px", background: "#00d2ff", color: "#040711", fontWeight: 700, fontSize: "13px", textDecoration: "none" }}>Launch NEXUS View
<a href="#ai-core" style={{ flex: 1, textAlign: "center", padding: "12px", borderRadius: "8px", border: "1px solid rgba(56,189,248,0.4)", color: "#e2e8f0", fontWeight: 600, fontSize: "13px", textDecoration: "none" }}>Query AI Core

{/* Right Interactive World Map Canvas */}
<div style={{ background: "radial-gradient(circle at 50% 45%, #0d1d3a 0%, #050914 100%)", border: "1px solid rgba(56,189,248,0.3)", borderRadius: "16px", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 10 }}>
<div style={{ fontSize: "11px", fontWeight: 700, color: current.color, letterSpacing: "1px" }}>{current.badge}
<div style={{ fontSize: "18px", fontWeight: 700, marginTop: "2px" }}>{current.title}

<span style={{ fontSize: "12px", padding: "5px 12px", borderRadius: "6px", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}>{current.metric}
{/* World Map Schematic + Live Animated Arcs /}
<div style={{ position: "relative", flex: 1, minHeight: "360px", margin: "16px 0", borderRadius: "12px", border: "1px solid rgba(56,189,248,0.18)", backgroundImage: "radial-gradient(rgba(56,189,248,0.16) 1px, transparent 1px)", backgroundSize: "22px 22px", overflow: "hidden" }}>
<svg viewBox="0 0 1000 500" style={{ width: "100%", height: "100%", opacity: 0.85 }}>
{/ Simplified Continents Silhouette */}





{/* Global Telemetry Connection Arcs */}




{/* Interactive Global Hub Pins */}
{current.nodes.map((node) => {
const isSelected = selectedNode.id === node.id;
return (
<div
key={node.id}
onClick={() => setSelectedNode(node)}
style={{
position: "absolute",
left: node.x,
top: node.y,
transform: "translate(-50%, -50%)",
cursor: "pointer",
display: "flex",
alignItems: "center",
gap: "6px",
padding: "5px 11px",
borderRadius: "20px",
background: isSelected ? current.color : "rgba(4,7,17,0.88)",
color: isSelected ? "#040711" : "#f8fafc",
border: "1px solid " + current.color,
boxShadow: "0 0 18px " + current.color + "66",
fontWeight: 700,
fontSize: "11px",
transition: "all 0.2s",
zIndex: isSelected ? 20 : 10
}}
>
<span style={{ width: "7px", height: "7px", borderRadius: "50%", background: isSelected ? "#040711" : current.color }} />
{node.name}
);
})}
{/* Selected Node Live Inspector */}
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(4,7,17,0.75)", border: "1px solid rgba(56,189,248,0.2)", padding: "12px 18px", borderRadius: "10px", fontSize: "13px" }}>

<span style={{ color: "#94a3b8" }}>Selected Hub:
<strong style={{ color: current.color }}>{selectedNode.name}
<span style={{ color: "#64748b" }}> ({selectedNode.region})

<div style={{ display: "flex", gap: "18px" }}>
Status: <strong style={{ color: "#34d399" }}>{selectedNode.status}
Capacity: <strong style={{ color: "#f8fafc" }}>{selectedNode.capacity}



{/* Global KPI Strip (Delta Cloud & Bonclat Style) */}
<div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginTop: "22px" }}>
{[
{ value: "120+ Countries", label: "Global Infrastructure Reach" },
{ value: "48.5 GW", label: "Clean Energy & Grid Capacity" },
{ value: "$24.8B+", label: "Global Capital & Project Pipeline" },
{ value: "99.99%", label: "Sovereign AI & Telemetry Uptime" }
].map((stat, idx) => (
<div key={idx} style={{ background: "rgba(15,23,42,0.65)", border: "1px solid rgba(56,189,248,0.2)", borderRadius: "12px", padding: "20px", textAlign: "center" }}>
<div style={{ fontSize: "26px", fontWeight: 800, color: "#00d2ff" }}>{stat.value}
<div style={{ fontSize: "13px", color: "#94a3b8", marginTop: "4px" }}>{stat.label}

))}
))}
{/* NEXUS Command & Holographic System Overview (Images 1, 4, 5, 9 Style) */}
<div style={{ background: "linear-gradient(180deg, rgba(10,17,34,0.9), rgba(5,9,20,0.95))", border: "1px solid rgba(56,189,248,0.25)", borderRadius: "16px", padding: "28px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "22px" }}>

<div style={{ fontSize: "11px", fontWeight: 700, color: "#00d2ff", letterSpacing: "1.5px" }}>NEXUS GLOBAL CONTROL SYSTEM
<h2 style={{ fontSize: "24px", fontWeight: 800, margin: "4px 0 0" }}>Real-Time Global Telemetry & System Diagnostics

<span style={{ fontSize: "12px", color: "#34d399", background: "rgba(16,185,129,0.12)", padding: "6px 14px", borderRadius: "20px", border: "1px solid rgba(16,185,129,0.3)" }}>SECURITY LEVEL: MAXIMUM
<div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr 1fr", gap: "20px" }}>
{/* System Efficiency Gauge */}
<div style={{ background: "rgba(15,23,42,0.6)", border: "1px solid rgba(56,189,248,0.18)", borderRadius: "12px", padding: "22px", textAlign: "center" }}>
<div style={{ fontSize: "12px", color: "#94a3b8", marginBottom: "14px", fontWeight: 600 }}>GLOBAL NETWORK EFFICIENCY
<div style={{ width: "130px", height: "130px", borderRadius: "50%", border: "6px solid #00d2ff", boxShadow: "0 0 25px rgba(0,210,255,0.3)", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
<span style={{ fontSize: "32px", fontWeight: 800, color: "#ffffff" }}>98.7%
<span style={{ fontSize: "10px", color: "#34d399", letterSpacing: "1px" }}>OPTIMAL

<div style={{ display: "flex", justifyContent: "space-around", marginTop: "18px", fontSize: "12px", color: "#cbd5e1" }}>
EU Hub: 11ms
Asia Hub: 14ms
US Hub: 19ms
{/* Active Global Subsystems */}
<div style={{ background: "rgba(15,23,42,0.6)", border: "1px solid rgba(56,189,248,0.18)", borderRadius: "12px", padding: "22px" }}>
<div style={{ fontSize: "12px", color: "#94a3b8", marginBottom: "14px", fontWeight: 600 }}>ACTIVE GLOBAL SUBSYSTEMS
{[
{ name: "Trans-Continental Rail Telemetry", pct: "96%", color: "#00d2ff" },
{ name: "Cross-Border HVDC Grid Sync", pct: "94%", color: "#10b981" },
{ name: "Sovereign Multi-AI Inference", pct: "99%", color: "#a855f7" },
{ name: "Global Capital Verification Ledger", pct: "92%", color: "#38bdf8" }
].map((bar, idx) => (
<div key={idx} style={{ marginBottom: "12px" }}>
<div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "4px" }}>
{bar.name}
<strong style={{ color: bar.color }}>{bar.pct}

<div style={{ height: "6px", background: "rgba(255,255,255,0.08)", borderRadius: "4px", overflow: "hidden" }}>
<div style={{ width: bar.pct, height: "100%", background: bar.color }} />


))}
{/* Live AI Command Console */}
<div id="ai-core" style={{ background: "rgba(15,23,42,0.6)", border: "1px solid rgba(56,189,248,0.18)", borderRadius: "12px", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>

<div style={{ fontSize: "12px", color: "#38bdf8", fontWeight: 700, marginBottom: "6px" }}>AFGI QUANTUM · AI CONSOLE
<textarea
value={prompt}
onChange={(e) => setPrompt(e.target.value)}
placeholder={"Ask AI about " + selectedNode.name + " or global infrastructure..."}
style={{ width: "100%", height: "85px", background: "#040711", color: "#f8fafc", border: "1px solid rgba(56,189,248,0.3)", borderRadius: "8px", padding: "10px", fontSize: "12px", resize: "none" }}
/>
<button
onClick={askAI}
disabled={busy || !prompt.trim()}
style={{ width: "100%", padding: "10px", marginTop: "10px", borderRadius: "8px", background: "linear-gradient(90deg, #00d2ff, #2563eb)", color: "#040711", fontWeight: 700, border: "none", cursor: "pointer" }}
>
{busy ? "Analyzing Global Data..." : "Execute AI Analysis"}

{answer && <div style={{ marginTop: "10px", fontSize: "12px", color: "#cbd5e1", maxHeight: "90px", overflowY: "auto", background: "rgba(0,0,0,0.4)", padding: "8px", borderRadius: "6px" }}>{answer}}


{/* Global Infrastructure Pillars */}
<h2 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "16px" }}>Global Infrastructure & Development Pillars
<div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
{[
{ num: "01", title: "Intercontinental Rail", desc: "High-capacity freight & transit corridors connecting Asia, Europe, and the Middle East." },
{ num: "02", title: "Global Energy Grids", desc: "Clean solar, hydro, and HVDC cross-border transmission infrastructure." },
{ num: "03", title: "Sovereign AI & Cloud", desc: "Distributed compute clusters and real-time digital twin engineering." },
{ num: "04", title: "Global Capital Hub", desc: "Institutional investment structuring and multilateral project governance." }
].map((pillar) => (
<div key={pillar.num} style={{ background: "rgba(15,23,42,0.65)", border: "1px solid rgba(56,189,248,0.2)", borderRadius: "12px", padding: "22px" }}>
<div style={{ color: "#00d2ff", fontWeight: 800, fontSize: "13px" }}>PILLAR {pillar.num}
<h3 style={{ fontSize: "18px", fontWeight: 700, margin: "8px 0" }}>{pillar.title}
{pillar.desc}
))}
<footer style={{ borderTop: "1px solid rgba(56,189,248,0.15)", padding: "24px 5%", display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#64748b" }}>
AFGI GLOBAL · Global Infrastructure & Intelligence Platform
Coordination Center: Munich, Germany · info@afgiglobal.org
© 2026 AFGI Global


);
}

