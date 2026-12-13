"use client";
import React, { useState, useEffect, useRef } from "react";

const PROVINCES = ["Kabul", "Herat", "Balkh", "Kandahar", "Nangarhar", "Bamyan", "Kunduz", "Badakhshan"];

const PILLARS = [
  { id: "01", code: "SYS-01", title: "AI Command Center & Digital Twin", desc: "Unified spatial intelligence connecting roads, water, and power grids with real-time predictive maintenance.", metric: "1.4 ms Latency", log: "Neural Twin calibrated 14,820 urban sensor nodes." },
  { id: "02", code: "ENG-02", title: "Clean Energy & Precision Water", desc: "AI-balanced solar and hydro microgrids integrated with smart leak-detection water networks.", metric: "98.7% Load Balance", log: "Dynamic load-shifting prevented peak grid voltage drop." },
  { id: "03", code: "TRN-03", title: "Intelligent Transit & Mobility", desc: "Adaptive AI traffic routing, autonomous logistics corridors, and smart electric bus grids.", metric: "+41.2% Flow Speed", log: "Autonomous signal wave reduced arterial congestion by 28%." },
  { id: "04", code: "GOV-04", title: "Zero-Paper Digital Governance", desc: "Cryptographic citizen digital identity, transparent public ledger budgeting, and instant e-permits.", metric: "99.99% Uptime", log: "4,310 citizen digital credentials verified automatically." },
  { id: "05", code: "EDU-05", title: "Connected Health & Education Hubs", desc: "High-speed fiber and satellite mesh linking research labs, telemedicine clinics, and digital academies.", metric: "100 Gbps Uplink", log: "Tele-diagnostic AI node linked 18 regional clinics." },
];

const PHASES = [
  { phase: "PHASE 01", name: "Foundation & Neural Mesh", time: "Years 1–2", score: 94, desc: "Sovereign cloud infrastructure, fiber-optic backbones, IoT sensor protocols, and GIS mapping.", kpis: ["100% Core Fiber", "Digital ID Core", "Open Data API"] },
  { phase: "PHASE 02", name: "Connected Grid & Utilities", time: "Years 3–5", score: 78, desc: "Interconnected smart electricity, water, and mobility grids with predictive AI diagnostics.", kpis: ["Smart Metering", "AI Leak Prevention", "EV Transit Hubs"] },
  { phase: "PHASE 03", name: "Autonomous AI Ecosystem", time: "Years 6–10", score: 62, desc: "Self-healing urban infrastructure driven by multi-agent AI, digital twin simulation, and net-zero carbon.", kpis: ["Self-Healing Grids", "Autonomous Freight", "Net-Zero Carbon"] },
];

export default function MasterPlanPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [prov, setProv] = useState("Kabul");
  const [pillar, setPillar] = useState(PILLARS[0]);
  const [phaseIdx, setPhaseIdx] = useState(1);
  const [boost, setBoost] = useState(75);
  const [stats, setStats] = useState({ mw: 1420.6, nodes: 84920, ops: 12940, co2: 412.8 });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setStats((s) => ({
        mw: +(s.mw + (Math.random() * 4 - 1.8)).toFixed(1),
        nodes: s.nodes + Math.floor(Math.random() * 5),
        ops: s.ops + Math.floor(Math.random() * 12 + 3),
        co2: +(s.co2 + 0.3).toFixed(1),
      }));
      setTick((x) => (x + 1) % 4);
    }, 2500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let id: number;
    let w = (c.width = window.innerWidth);
    let h = (c.height = window.innerHeight);
    const onResize = () => { if (c) { w = c.width = window.innerWidth; h = c.height = window.innerHeight; } };
    window.addEventListener("resize", onResize);
    const mouse = { x: w / 2, y: h / 2 };
    const onMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener("mousemove", onMove);

    const pts = Array.from({ length: 80 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 2 + 1, p: Math.random() * 6.28,
    }));

    const draw = () => {
      ctx.fillStyle = "rgba(4, 9, 20, 0.28)";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        a.x += a.vx * (0.6 + boost / 100);
        a.y += a.vy * (0.6 + boost / 100);
        a.p += 0.04;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        const dx = mouse.x - a.x, dy = mouse.y - a.y, dm = Math.hypot(dx, dy);
        if (dm < 200) { a.x += dx * 0.004; a.y += dy * 0.004; }
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 140) {
            ctx.strokeStyle = "rgba(16, 185, 129, " + ((1 - d / 140) * 0.35) + ")";
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(a.x, a.y, Math.max(0.8, a.r + Math.sin(a.p)), 0, 6.28);
        ctx.fillStyle = i % 3 === 0 ? "#38bdf8" : "#10b981";
        ctx.fill();
      }
      id = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(id); window.removeEventListener("resize", onResize); window.removeEventListener("mousemove", onMove); };
  }, [boost]);

  const logs = [
    "[" + prov.toUpperCase() + "] AI Microgrid rerouted 18.4 MW solar surplus.",
    "[" + prov.toUpperCase() + "] Digital Twin scan: 0 structural anomalies.",
    "[" + prov.toUpperCase() + "] Autonomous transit speed optimized (+19.4 km/h).",
    "[" + prov.toUpperCase() + "] Quantum governance ledger synced across 34 nodes.",
  ];
  const curPhase = PHASES[phaseIdx];
  const readyPct = Math.min(100, Math.round((curPhase.score * boost) / 75));
  const aiPct = Math.min(100, Math.round(boost * 0.98));

  return (
    <div style={{ position: "relative", minHeight: "100vh", background: "#040914", color: "#f1f5f9", fontFamily: "system-ui, sans-serif", overflowX: "hidden" }}>
      <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }} />
      <main style={{ position: "relative", zIndex: 10, maxWidth: 1200, margin: "0 auto", padding: "28px 18px", display: "flex", flexDirection: "column", gap: 24 }}>
        <section style={{ borderRadius: 16, border: "1px solid rgba(6,182,212,0.35)", background: "rgba(2,6,23,0.82)", backdropFilter: "blur(14px)", padding: 18, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16 }}>
          <div>
            <div style={{ fontSize: 11, fontFamily: "monospace", color: "#22d3ee" }}>● AFGI NEURAL URBAN OS // LIVE TELEMETRY</div>
            <div style={{ fontSize: 13, fontFamily: "monospace", color: "#6ee7b7", marginTop: 4 }}>{logs[tick]}</div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
            <div><div style={{ fontSize: 10, color: "#94a3b8" }}>GRID LOAD</div><div style={{ fontSize: 16, fontWeight: 700, color: "#38bdf8", fontFamily: "monospace" }}>{stats.mw} MW</div></div>
            <div><div style={{ fontSize: 10, color: "#94a3b8" }}>IOT NODES</div><div style={{ fontSize: 16, fontWeight: 700, color: "#38bdf8", fontFamily: "monospace" }}>{stats.nodes.toLocaleString()}</div></div>
            <div><div style={{ fontSize: 10, color: "#94a3b8" }}>AI OPS/HR</div><div style={{ fontSize: 16, fontWeight: 700, color: "#38bdf8", fontFamily: "monospace" }}>{stats.ops.toLocaleString()}</div></div>
            <div><div style={{ fontSize: 10, color: "#94a3b8" }}>CO2 OFFSET</div><div style={{ fontSize: 16, fontWeight: 700, color: "#38bdf8", fontFamily: "monospace" }}>+{stats.co2}t</div></div>
          </div>
        </section>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 20, borderRadius: 20, border: "1px solid rgba(148,163,184,0.18)", background: "rgba(15,23,42,0.72)", backdropFilter: "blur(14px)", padding: 24 }}>
          <div>
            <div style={{ fontSize: 11, fontFamily: "monospace", color: "#10b981", marginBottom: 6 }}>NEXT-GEN SOVEREIGN INFRASTRUCTURE</div>
            <h1 style={{ fontSize: 30, fontWeight: 800, margin: "0 0 10px" }}>Smart City Readiness & Transformation Master Plan</h1>
            <p style={{ fontSize: 14, color: "#cbd5e1", lineHeight: 1.6, margin: 0 }}>Multi-province digital twin command architecture uniting AI governance, self-healing microgrids, and autonomous transit.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: 18, borderRadius: 14, background: "rgba(2,6,23,0.75)", border: "1px solid rgba(56,189,248,0.25)" }}>
            <label style={{ fontSize: 11, fontFamily: "monospace", color: "#94a3b8" }}>PROVINCIAL DIGITAL TWIN</label>
            <select value={prov} onChange={(e) => setProv(e.target.value)} style={{ padding: 10, borderRadius: 8, background: "#0f172a", color: "#fff", border: "1px solid #334155" }}>
              {PROVINCES.map((p) => <option key={p} value={p}>{p} — Live Node</option>)}
            </select>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontFamily: "monospace" }}>
              <span style={{ color: "#94a3b8" }}>AI SIMULATION INTENSITY</span>
              <span style={{ color: "#22d3ee", fontWeight: 700 }}>{boost}%</span>
            </div>
            <input type="range" min={20} max={100} value={boost} onChange={(e) => setBoost(Number(e.target.value))} style={{ width: "100%", cursor: "pointer" }} />
          </div>
        </section>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {PILLARS.map((item) => (
      <button key={item.id} type="button" onClick={() => setPillar(item)} style={{ textAlign: "left", padding: 20, borderRadius: 16, border: pillar.id === item.id ? "1px solid #22d3ee" : "1px solid rgba(148,163,184,0.2)", background: pillar.id === item.id ? "rgba(15,23,42,0.92)" : "rgba(2,6,23,0.72)", color: "#f1f5f9", cursor: "pointer", display: "flex", flexDirection: "column", gap: 10 }}>
<div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontFamily: "monospace" }}>
<span style={{ color: "#38bdf8" }}>{item.id} // {item.code}
<span style={{ color: "#10b981" }}>● LIVE

<div style={{ fontSize: 16, fontWeight: 700 }}>{item.title}
<div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.5 }}>{item.desc}
<div style={{ paddingTop: 10, borderTop: "1px solid rgba(148,163,184,0.15)", fontSize: 13, fontFamily: "monospace", color: "#22d3ee", fontWeight: 700 }}>{item.metric}

))}
<div style={{ fontSize: 11, fontFamily: "monospace", color: "#10b981" }}>LIVE DIAGNOSTICS // {prov.toUpperCase()}
<div style={{ fontSize: 18, fontWeight: 700, margin: "6px 0" }}>{pillar.title}
<div style={{ fontSize: 13, fontFamily: "monospace", color: "#67e8f9", marginBottom: 12 }}>> {pillar.log}
<div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6 }}>
<span style={{ color: "#94a3b8" }}>Neural Readiness Index
<span style={{ color: "#10b981", fontWeight: 700 }}>{aiPct}%

<div style={{ height: 8, background: "#1e293b", borderRadius: 99, overflow: "hidden" }}>
<div style={{ height: "100%", width: aiPct + "%", background: "linear-gradient(90deg, #06b6d4, #10b981)" }} />
<h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 14px" }}>Execution Roadmap — {prov}
<div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
{PHASES.map((ph, idx) => (
<button key={ph.phase} type="button" onClick={() => setPhaseIdx(idx)} style={{ padding: "8px 14px", borderRadius: 8, fontSize: 12, fontFamily: "monospace", fontWeight: 700, cursor: "pointer", border: "none", background: phaseIdx === idx ? "#06b6d4" : "#0f172a", color: phaseIdx === idx ? "#020617" : "#e2e8f0" }}>
{ph.phase}: {ph.name}

))}

<div style={{ padding: 18, borderRadius: 12, background: "rgba(2,6,23,0.75)", border: "1px solid rgba(148,163,184,0.15)" }}>
<div style={{ fontSize: 11, fontFamily: "monospace", color: "#22d3ee" }}>{curPhase.time}
<h3 style={{ fontSize: 18, fontWeight: 700, margin: "4px 0 8px" }}>{curPhase.name}
{curPhase.desc}
<div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 
{curPhase.kpis.map((k) => <span key={k} style={{ padding: "4px 10px", borderRadius: 6, background: "rgba(16,185,129,0.15)", fontSize: 12, color: "#6ee7b7" }}>{k}</span>)}</div>

<div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6 </div>
<span style={{ color: "#94a3b8" }}>Target Architecture Readiness
<span style={{ color: "#38bdf8", fontWeight: 700 }}>{readyPct}%

<div style={{ height: 8, background: "#1e293b", borderRadius: 99, overflow: "hidden" }}>
<div style={{ height: "100%", width: readyPct + "%", background: "linear-gradient(90deg, #06b6d4, #10b981)" }} />
