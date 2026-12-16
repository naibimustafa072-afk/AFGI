"use client";

import { useState, useEffect, useRef } from "react";

const PROVINCES = [
  "Kabul",
  "Herat",
  "Balkh (Mazar-i-Sharif)",
  "Kandahar",
  "Nangarhar (Jalalabad)",
  "Bamyan",
  "Kunduz",
  "Badakhshan",
];

const PILLARS = [
  {
    id: "01",
    code: "SYS-CORE-01",
    title: "AI Command Center & Location Digital Twin",
    desc: "Unified spatial intelligence connecting roads, bridges, water pipes, and power grids with real-time predictive maintenance and zero-latency telemetry.",
    metricLabel: "Spatial Sync Latency",
    metricValue: "1.4 ms",
    status: "ACTIVE // AUTONOMOUS",
    aiLog: "Neural Twin calibrated 14,820 urban sensor nodes across metropolitan sectors.",
  },
  {
    id: "02",
    code: "ENG-GRID-02",
    title: "Clean Energy Microgrids & Precision Water",
    desc: "AI-balanced solar, hydro, and wind microgrids integrated with smart leak-detection water networks and automated reservoir distribution.",
    metricLabel: "Renewable Load Balance",
    metricValue: "98.7%",
    status: "OPTIMIZING // LIVE",
    aiLog: "Dynamic load-shifting prevented peak grid voltage drop in Sector 4.",
  },
  {
    id: "03",
    code: "TRN-FLOW-03",
    title: "Intelligent Transit & Multimodal Mobility",
    desc: "Adaptive AI traffic routing, autonomous logistics corridors, smart electric bus grids, and unified digital transit infrastructure.",
    metricLabel: "Corridor Flow Efficiency",
    metricValue: "+41.2%",
    status: "STREAMING // LIVE",
    aiLog: "Autonomous signal wave reduced arterial transit congestion by 28%.",
  },
  {
    id: "04",
    code: "GOV-ZERO-04",
    title: "Zero-Paper Digital Public Governance",
    desc: "Cryptographic citizen digital identity, transparent public ledger budgeting, instant e-permits, and automated service delivery.",
    metricLabel: "Instant Service Execution",
    metricValue: "99.99%",
    status: "VERIFIED // QUANTUM-SAFE",
    aiLog: "4,310 citizen digital credentials verified with zero manual bottleneck.",
  },
  {
    id: "05",
    code: "EDU-SYNC-05",
    title: "Connected Innovation, Health & Education Hubs",
    desc: "High-speed fiber and satellite mesh linking research labs, telemedicine clinics, and AI-assisted digital academies across urban and rural zones.",
    metricLabel: "Mesh Uplink Bandwidth",
    metricValue: "100 Gbps",
    status: "ONLINE // GLOBAL SYNC",
    aiLog: "Tele-diagnostic AI node linked 18 regional clinics to central specialists.",
  },
];

const PHASES = [
  {
    phase: "PHASE 01",
    name: "Foundation & Neural Mesh",
    timeline: "Years 1–2",
    readiness: 94,
    summary:
      "Deployment of sovereign cloud infrastructure, fiber-optic backbones, standardized IoT sensor protocols, and foundational GIS digital mapping.",
    kpis: ["100% Core Fiber Ring", "Digital ID Architecture", "Open Data API Standard"],
  },
  {
    phase: "PHASE 02",
    name: "Connected Grid & Smart Utilities",
    timeline: "Years 3–5",
    readiness: 78,
    summary:
      "Interconnected smart electricity, water, and mobility grids with automated telemetry monitoring, predictive diagnostics, and renewable microgrid integration.",
    kpis: ["Smart Metering Rollout", "AI Leak & Grid Prevention", "EV & Smart Transit Hubs"],
  },
  {
    phase: "PHASE 03",
    name: "Autonomous AI City Ecosystem",
    timeline: "Years 6–10",
    readiness: 62,
    summary:
      "Self-healing urban infrastructure driven by multi-agent AI, real-time digital twin simulation, autonomous logistics, and zero-carbon circular economy.",
    kpis: ["Self-Healing Microgrids", "Autonomous Freight Corridors", "Net-Zero Urban Carbon"],
  },
];

export default function MasterPlanPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedProvince, setSelectedProvince] = useState("Kabul");
  const [activePillar, setActivePillar] = useState(PILLARS[0]);
  const [activePhaseIndex, setActivePhaseIndex] = useState(1);
  const [simulationBoost, setSimulationBoost] = useState(75);
  const [liveStats, setLiveStats] = useState({
    powerOutput: 1420.6,
    activeSensors: 84920,
    aiDecisions: 12940,
    carbonSaved: 412.8,
  });
  const [liveFeedIndex, setLiveFeedIndex] = useState(0);

  const upperProv = selectedProvince.toUpperCase();
  const liveLogs = [
    "[" + upperProv + "] AI Microgrid rerouted 18.4 MW solar surplus to industrial zone.",
    "[" + upperProv + "] Digital Twin predictive scan: 0 structural anomalies detected.",
    "[" + upperProv + "] Autonomous transit corridor speed optimized (+19.4 km/h avg).",
    "[" + upperProv + "] Quantum-encrypted governance ledger synced across 34 nodes.",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats((prev) => ({
        powerOutput: +(prev.powerOutput + (Math.random() * 4 - 1.8)).toFixed(1),
        activeSensors: prev.activeSensors + Math.floor(Math.random() * 5),
        aiDecisions: prev.aiDecisions + Math.floor(Math.random() * 12 + 3),
        carbonSaved: +(prev.carbonSaved + 0.3).toFixed(1),
      }));
      setLiveFeedIndex((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const mouse = { x: width / 2, y: height / 2 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const nodes = Array.from({ length: 85 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.65,
      vy: (Math.random() - 0.5) * 0.65,
      radius: Math.random() * 2.2 + 1,
      pulse: Math.random() * Math.PI * 2,
    }));

    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.fillStyle = "rgba(4, 9, 20, 0.28)";
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = "rgba(0, 240, 255, 0.06)";
      ctx.lineWidth = 1;
      const gridSpacing = 60;
      const offset = (time * 25) % gridSpacing;
      for (let x = 0; x < width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = offset; y < height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx * (0.6 + simulationBoost / 100);
        n.y += n.vy * (0.6 + simulationBoost / 100);
        n.pulse += 0.04;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const dxMouse = mouse.x - n.x;
        const dyMouse = mouse.y - n.y;
        const distMouse = Math.hypot(dxMouse, dyMouse);
        if (distMouse < 220) {
          n.x += dxMouse * 0.004;
          n.y += dyMouse * 0.004;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dist = Math.hypot(n.x - n2.x, n.y - n2.y);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.35;
            ctx.strokeStyle = "rgba(16, 185, 129, " + alpha + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }

        const glowRadius = n.radius + Math.sin(n.pulse) * 1.2;
        ctx.beginPath();
        ctx.arc(n.x, n.y, Math.max(0.8, glowRadius), 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? "#38bdf8" : "#10b981";
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [simulationBoost]);

  const currentPhase = PHASES[activePhaseIndex];
  const calculatedReadiness = Math.min(100, Math.round((currentPhase.readiness * simulationBoost) / 75));
  const neuralIndex = Math.min(100, Math.round(simulationBoost * 0.98));

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "#040914",
        color: "#f1f5f9",
        fontFamily: "system-ui, -apple-system, sans-serif",
        overflowX: "hidden",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      <main
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "32px 20px",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
        }}
      >
        <section
          id="readiness"
          style={{
            borderRadius: "16px",
            border: "1px solid rgba(6, 182, 212, 0.35)",
            backgroundColor: "rgba(2, 6, 23, 0.8)",
            backdropFilter: "blur(16px)",
            padding: "20px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div>
            <p style={{ margin: 0, fontSize: "12px", letterSpacing: "0.14em", color: "#22d3ee", fontFamily: "monospace" }}>
              AFGI MASTER PLAN // {upperProv}
            </p>
            <h1 style={{ margin: "8px 0 0", fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}>National smart-city operating plan</h1>
          </div>
          <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "12px", color: "#94a3b8" }}>
            Planning province
            <select
              value={selectedProvince}
              onChange={(event) => setSelectedProvince(event.target.value)}
              style={{ minWidth: "240px", padding: "10px 12px", borderRadius: "10px", border: "1px solid rgba(56, 189, 248, 0.45)", background: "#020617", color: "#f8fafc" }}
            >
              {PROVINCES.map((province) => (
                <option key={province} value={province}>{province}</option>
              ))}
            </select>
          </label>
        </section>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px" }}>
          {[
            ["Power output", liveStats.powerOutput.toFixed(1) + " MW"],
            ["Active sensors", liveStats.activeSensors.toLocaleString()],
            ["AI decisions", liveStats.aiDecisions.toLocaleString()],
            ["Carbon avoided", liveStats.carbonSaved.toFixed(1) + " t"],
            ["Neural index", neuralIndex + "%"],
          ].map(([label, value]) => (
            <article key={label} style={{ padding: "16px", borderRadius: "14px", backgroundColor: "rgba(2, 6, 23, 0.75)", border: "1px solid rgba(148, 163, 184, 0.15)" }}>
              <p style={{ margin: 0, fontSize: "12px", color: "#94a3b8" }}>{label}</p>
              <strong style={{ display: "block", marginTop: "8px", fontSize: "22px", color: "#e2e8f0" }}>{value}</strong>
            </article>
          ))}
        </section>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
          {PILLARS.map((pillar) => {
            const selected = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActivePillar(pillar)}
                aria-pressed={selected}
                style={{
                  textAlign: "left",
                  padding: "18px",
                  borderRadius: "14px",
                  cursor: "pointer",
                  color: "#f8fafc",
                  backgroundColor: selected ? "rgba(6, 182, 212, 0.16)" : "rgba(2, 6, 23, 0.75)",
                  border: selected ? "1px solid rgba(34, 211, 238, 0.7)" : "1px solid rgba(148, 163, 184, 0.15)",
                }}
              >
                <span style={{ fontFamily: "monospace", fontSize: "12px", color: "#22d3ee" }}>{pillar.code}</span>
                <h2 style={{ margin: "8px 0", fontSize: "18px" }}>{pillar.title}</h2>
                <p style={{ margin: 0, color: "#cbd5e1", fontSize: "14px", lineHeight: 1.55 }}>{pillar.desc}</p>
              </button>
            );
          })}
        </section>

        <section style={{ padding: "22px", borderRadius: "14px", backgroundColor: "rgba(2, 6, 23, 0.75)", border: "1px solid rgba(148, 163, 184, 0.15)" }}>
          <p style={{ marginTop: 0, fontFamily: "monospace", fontSize: "12px", color: "#22d3ee" }}>{activePillar.status}</p>
          <h2 style={{ margin: "0 0 8px" }}>{activePillar.title}</h2>
          <p style={{ color: "#cbd5e1", lineHeight: 1.6 }}>{activePillar.aiLog}</p>
          <p style={{ marginBottom: 0 }}>
            <span style={{ color: "#94a3b8" }}>{activePillar.metricLabel}: </span>
            <strong style={{ color: "#6ee7b7" }}>{activePillar.metricValue}</strong>
          </p>
        </section>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {PHASES.map((item, index) => (
              <button
                key={item.phase}
                type="button"
                onClick={() => setActivePhaseIndex(index)}
                aria-pressed={index === activePhaseIndex}
                style={{
                  textAlign: "left",
                  padding: "14px 16px",
                  borderRadius: "12px",
                  cursor: "pointer",
                  color: "#f8fafc",
                  backgroundColor: index === activePhaseIndex ? "rgba(16, 185, 129, 0.16)" : "rgba(2, 6, 23, 0.75)",
                  border: index === activePhaseIndex ? "1px solid rgba(16, 185, 129, 0.55)" : "1px solid rgba(148, 163, 184, 0.15)",
                }}
              >
                {item.phase + ": " + item.name}
              </button>
            ))}
            <label style={{ display: "flex", flexDirection: "column", gap: "8px", color: "#94a3b8", fontSize: "13px" }}>
              Simulation intensity {simulationBoost}
              <input
                type="range"
                min={40}
                max={100}
                value={simulationBoost}
                onChange={(event) => setSimulationBoost(Number(event.target.value))}
              />
            </label>
            <p style={{ margin: 0, fontFamily: "monospace", fontSize: "13px", color: "#a5f3fc" }}>{liveLogs[liveFeedIndex]}</p>
          </div>
          <div style={{ padding: "22px", borderRadius: "14px", backgroundColor: "rgba(2, 6, 23, 0.75)", border: "1px solid rgba(148, 163, 184, 0.15)" }}>
            <div style={{ fontSize: "12px", fontFamily: "monospace", color: "#22d3ee", marginBottom: "6px" }}>{currentPhase.timeline}</div>
            <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "10px" }}>{currentPhase.name}</h3>
            <p style={{ fontSize: "14px", color: "#cbd5e1", lineHeight: 1.6, marginBottom: "16px" }}>{currentPhase.summary}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "18px" }}>
              {currentPhase.kpis.map((kpi) => (
                <span key={kpi} style={{ padding: "6px 12px", borderRadius: "8px", backgroundColor: "rgba(16, 185, 129, 0.15)", border: "1px solid rgba(16, 185, 129, 0.35)", fontSize: "12px", color: "#6ee7b7" }}>
                  {"✓ " + kpi}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "6px" }}>
              <span style={{ color: "#94a3b8" }}>Target Architecture Readiness</span>
              <span style={{ color: "#38bdf8", fontWeight: 700 }}>{calculatedReadiness + "%"}</span>
            </div>
            <div style={{ height: "8px", width: "100%", backgroundColor: "#1e293b", borderRadius: "999px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: calculatedReadiness + "%", background: "linear-gradient(90deg, #06b6d4, #10b981)" }} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
