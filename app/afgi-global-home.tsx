"use client";

import React, { useState } from "react";

interface NodeItem {
  id: string;
  name: string;
  region: string;
  x: string;
  y: string;
  status: string;
  capacity: string;
}

interface DomainSection {
  title: string;
  badge: string;
  color: string;
  metric: string;
  summary: string;
  nodes: NodeItem[];
}

const INFRASTRUCTURE_DATA: Record<string, DomainSection> = {
  energy: {
    title: "Global Clean Energy Grid & HVDC Transmission",
    badge: "SOLAR · HYDRO · CROSS-BORDER GRIDS",
    color: "#10b981",
    metric: "48.5 GW Global Renewable & HVDC Pipeline",
    summary:
      "Interconnected solar, hydro, and green hydrogen transmission networks powering sustainable industrial zones across continents.",
    nodes: [
      { id: "munich", name: "European Grid Sync", region: "Germany / EU", x: "49%", y: "31%", status: "Optimal", capacity: "14.2 GW" },
      { id: "kabul", name: "Central Asian Hydro-Solar", region: "Afghanistan", x: "66%", y: "41%", status: "Active", capacity: "4.8 GW" },
      { id: "riyadh", name: "MENA Solar Supergrid", region: "Middle East", x: "59%", y: "48%", status: "Active", capacity: "18.5 GW" },
      { id: "tokyo", name: "Pacific Smart Grid", region: "East Asia", x: "86%", y: "39%", status: "Synced", capacity: "11.0 GW" },
    ],
  },
  ai_cloud: {
    title: "Sovereign Multi-AI & Global Fiber Backbone",
    badge: "NEURAL TELEMETRY · DIGITAL TWIN",
    color: "#38bdf8",
    metric: "128 Global Edge Nodes · 99.998% Uptime",
    summary:
      "Distributed AI compute clusters, satellite-terrestrial fiber rings, and real-time infrastructure digital twins operating globally.",
    nodes: [
      { id: "munich", name: "Munich AI Core", region: "Europe", x: "49%", y: "31%", status: "11ms Latency", capacity: "64 PetaFLOPS" },
      { id: "kabul", name: "Kabul Sovereign Gateway", region: "Central Asia", x: "66%", y: "41%", status: "Online", capacity: "16 PetaFLOPS" },
    ],
  },
  corridors: {
    title: "Trans-Eurasian Railway & Multimodal Transit Hub",
    badge: "RAILWAY · LOGISTICS · TRADE CORRIDORS",
    color: "#f59e0b",
    metric: "12,400 km Strategic Rail & Dry-Port Network",
    summary:
      "High-capacity freight corridors bridging Central Asia, South Asia, the Middle East, and European industrial markets.",
    nodes: [
      { id: "kabul", name: "Afghan Trans-Regional Rail Hub", region: "Afghanistan", x: "66%", y: "41%", status: "Priority", capacity: "45M Tons/Yr" },
      { id: "munich", name: "Central European Rail Terminal", region: "Germany / EU", x: "49%", y: "31%", status: "Connected", capacity: "82M Tons/Yr" },
    ],
  },
};

const LANGUAGES = [
  { code: "EN", label: "English", dir: "ltr" },
  { code: "DE", label: "Deutsch", dir: "ltr" },
  { code: "FA", label: "دری", dir: "rtl" },
  { code: "PS", label: "پښتو", dir: "rtl" },
  { code: "FR", label: "Français", dir: "ltr" },
  { code: "AR", label: "العربية", dir: "rtl" },
  { code: "ZH", label: "中文", dir: "ltr" },
  { code: "RU", label: "Русский", dir: "ltr" },
];

export default function AfgiGlobalHome() {
  const [activeTab, setActiveTab] = useState<string>("energy");
  const [lang, setLang] = useState(LANGUAGES[0]);
  const [prompt, setPrompt] = useState("");
  const [aiReply, setAiReply] = useState<string>(
    "AFGI Intelligence Core online. Ask about Afghanistan National Infrastructure, Trans-Eurasian Railway Corridors, or Clean Energy Grids."
  );
  const [loading, setLoading] = useState(false);

  const currentSection = INFRASTRUCTURE_DATA[activeTab] || INFRASTRUCTURE_DATA.energy;

  async function handleAskAI(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/multi-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, message: prompt, language: lang.label }),
      });
      const data = await res.json();
      setAiReply(data.reply || data.response || data.message || "Connected to AFGI Intelligence Core.");
    } catch {
      setAiReply("Local AI Engine standby. Ensure Ollama (qwen3:4b) is active on port 11434.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div dir={lang.dir} className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500/30">
      {/* Top Navigation & Language Bar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-500 font-black text-slate-950">
              AFGI
            </div>
            <div>
              <div className="text-sm font-bold tracking-wider text-white">AFGI GLOBAL</div>
              <div className="text-xs text-slate-400">Infrastructure · Railway · Sovereign AI</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                onClick={() => setLang(item)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  lang.code === item.code
                    ? "bg-cyan-500 text-slate-950 font-bold"
                    : "bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-6 py-10 space-y-10">
        {/* Live System Status Banner */}
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Web Interface", status: "Online · Verified" },
            { label: "AFGI AI Core", status: "Active · Qwen3" },
            { label: "Telemetry Grid", status: "Synced · 99.99%" },
            { label: "Global Domain", status: "afgiglobal.org" },
          ].map((sys) => (
            <div key={sys.label} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="flex items-center gap-2 text-xs text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                {sys.status}
              </div>
              <div className="mt-1 text-sm font-semibold text-white">{sys.label}</div>
            </div>
          ))}
        </section>

        {/* Hero & Interactive Domain Switcher */}
        <section className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <span className="inline-block rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-cyan-400">
                {currentSection.badge}
              </span>
              <h1 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                {currentSection.title}
              </h1>
              <p className="mt-2 max-w-3xl text-sm text-slate-300">{currentSection.summary}</p>
            </div>
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-right">
              <div className="text-xs text-emerald-300">Active Capacity</div>
              <div className="text-base font-bold text-emerald-400">{currentSection.metric}</div>
            </div>
          </div>

          {/* Domain Tabs */}
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              { key: "energy", label: "Clean Energy & HVDC" },
              { key: "ai_cloud", label: "Sovereign Multi-AI" },
              { key: "corridors", label: "Railway & Transit Hub" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  activeTab === tab.key
                    ? "bg-cyan-500 text-slate-950"
                    : "border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Strategic Nodes Grid */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {currentSection.nodes.map((node) => (
              <div
                key={node.id}
                className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 transition hover:border-cyan-500/50"
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{node.region}</span>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-emerald-400">
                    {node.status}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold text-white">{node.name}</h3>
                <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-3 text-xs">
                  <span className="text-slate-400">Coordinates: {node.x}, {node.y}</span>
                  <span className="font-semibold text-cyan-400">{node.capacity}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AFGI Intelligence Core (AI Copilot) */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
AFGI INTELLIGENCE CORE
Real-time Infrastructure, Energy & Strategic Corridor AI Advisor
Model: qwen3:4b

{aiReply}
<input
type="text"
value={prompt}
onChange={(e) => setPrompt(e.target.value)}
placeholder="Ask AFGI Intelligence Core about railway corridors, energy grids, or investment..."
className="flex-1 rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
/>

{loading ? "Analyzing..." : "Query AI Core"}


© {new Date().getFullYear()} AFGI Global Infrastructure & Railway Hub · afgiglobal.org · info@afgiglobal.org


);
}
