"use client";

import React, { useState } from "react";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: "⊞" },
  { id: "infrastructure", label: "Infrastructure", icon: "◈" },
  { id: "workflows", label: "AI Workflows", icon: "⚡" },
  { id: "analytics", label: "Analytics", icon: "📊" },
  { id: "streams", label: "Data Streams", icon: "〰" },
  { id: "automations", label: "Automations", icon: "⚙" },
  { id: "predictions", label: "Predictions", icon: "📈" },
  { id: "alerts", label: "Alerts & Logs", icon: "🔔" },
  { id: "integrations", label: "Integrations", icon: "🔗" },
  { id: "settings", label: "Settings", icon: "🛠" },
];

const HUBS = [
  { id: "na", name: "N. AMERICA HUB", ping: "22ms", top: "32%", left: "20%" },
  { id: "sa", name: "S. AMERICA HUB", ping: "26ms", top: "68%", left: "27%" },
  { id: "eu", name: "EUROPE HUB (MUNICH)", ping: "11ms", top: "27%", left: "51%" },
  { id: "af", name: "AFRICA HUB", ping: "34ms", top: "61%", left: "52%" },
  { id: "as", name: "ASIA & KABUL HUB", ping: "14ms", top: "34%", left: "73%" },
  { id: "au", name: "AUSTRALIA HUB", ping: "31ms", top: "67%", left: "84%" },
];

const KPIS = [
  { icon: "🌐", value: "6", label: "Global Regions" },
  { icon: "🧠", value: "12", label: "AI Hubs" },
  { icon: "⚡", value: "99.99%", label: "Uptime" },
  { icon: "📡", value: "7.2 Tbps", label: "Data Throughput" },
  { icon: "🔮", value: "1.4M", label: "Predictions/Min" },
  { icon: "⚙", value: "42.7K", label: "Active Workflows" },
];

export default function AfgiGlobalHome() {
  const [activeNav, setActiveNav] = useState("overview");
  const [lang, setLang] = useState<"EN" | "DE" | "FA" | "PS">("EN");
  const [query, setQuery] = useState("");
  const [aiReply, setAiReply] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isRtl = lang === "FA" || lang === "PS";

  async function handleQuery(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/multi-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: query, message: query, language: lang }),
      });
      const data = await res.json();
      setAiReply(data.reply || data.response || data.message || "AFGI Intelligence Core online.");
    } catch {
      setAiReply("AFGI Sovereign AI (qwen3:4b) active. Ready for infrastructure & corridor queries.");
    } finally {
      setLoading(false);
    }
  }

  return React.createElement(
    "div",
    { dir: isRtl ? "rtl" : "ltr", className: "flex min-h-screen bg-[#060918] text-slate-100" },
    React.createElement(
      "aside",
      { className: "hidden w-60 flex-col justify-between border-e border-slate-800/80 bg-[#080c21] p-4 lg:flex" },
      React.createElement(
        "div",
        null,
        React.createElement(
          "div",
          { className: "mb-7 flex items-center gap-3 px-2 pt-1" },
          React.createElement(
            "div",
            { className: "flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-cyan-400 font-black text-white shadow-lg shadow-indigo-500/30" },
            "A"
          ),
          React.createElement(
            "div",
            null,
            React.createElement("div", { className: "text-base font-bold text-white" }, "AFGI Global"),
            React.createElement("div", { className: "text-[10px] tracking-widest text-indigo-400" }, "INFRASTRUCTURE AI")
          )
        ),
        React.createElement(
          "nav",
          { className: "space-y-1" },
          NAV_ITEMS.map((item) =>
            React.createElement(
              "button",
              {
                key: item.id,
                onClick: () => setActiveNav(item.id),
                className: `flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium transition ${
                  activeNav === item.id
                    ? "border border-indigo-500/40 bg-indigo-600/20 text-white"
                    : "text-slate-400 hover:bg-slate-800/40 hover:text-slate-200"
                }`,
              },
              React.createElement("span", null, item.icon),
              React.createElement("span", null, item.label)
            )
          )
        )
      ),
      React.createElement(
        "div",
        { className: "mt-6 rounded-2xl border border-slate-800 bg-[#0b102b] p-4" },
        React.createElement(
          "div",
          { className: "flex items-center justify-between text-xs font-bold text-white" },
          React.createElement("span", null, "AFGI Sovereign AI"),
          React.createElement("span", { className: "rounded bg-indigo-500/20 px-1.5 py-0.5 text-[10px] text-indigo-300" }, "Enterprise")
        ),
        React.createElement(
          "div",
          { className: "mt-3 space-y-2.5 text-[11px]" },
          React.createElement(
            "div",
            null,
            React.createElement(
              "div",
              { className: "flex justify-between text-slate-400" },
              React.createElement("span", null, "AI Compute"),
              React.createElement("span", { className: "text-slate-200" }, "92,450 / 100K")
            ),
            React.createElement(
              "div",
              { className: "mt-1 h-1.5 w-full rounded-full bg-slate-800" },
              React.createElement("div", { className: "h-full w-[92%] rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" })
            )
          ),
          React.createElement(
            "div",
            null,
            React.createElement(
              "div",
              { className: "flex justify-between text-slate-400" },
              React.createElement("span", null, "Data Processed"),
              React.createElement("span", { className: "text-slate-200" }, "4.2 TB / 10 TB")
            ),
            React.createElement(
              "div",
              { className: "mt-1 h-1.5 w-full rounded-full bg-slate-800" },
              React.createElement("div", { className: "h-full w-[42%] rounded-full bg-gradient-to-r from-purple-500 to-indigo-400" })
            )
          )
        ),
        React.createElement(
          "button",
          {
            onClick: () => setActiveNav("infrastructure"),
            className: "mt-4 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-2 text-xs font-semibold text-white",
          },
          "Explore Node Grid"
        )
      )
    ),
    React.createElement(
      "div",
      { className: "flex flex-1 flex-col" },
      React.createElement(
        "header",
        { className: "flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 bg-[#070b1e] px-6 py-3.5" },
        React.createElement(
          "form",
          { onSubmit: handleQuery, className: "relative flex w-full max-w-md items-center" },
          React.createElement("input", {
            type: "text",
            value: query,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value),
            placeholder: "Search insights, corridors, or query AFGI AI (qwen3:4b)...",
            className: "w-full rounded-xl border border-slate-800 bg-[#0c122e] py-2 ps-4 pe-14 text-xs text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:outline-none",
          }),
          React.createElement(
            "button",
            {
              type: "submit",
              className: "absolute end-2 rounded-lg border border-slate-700 bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300 hover:bg-indigo-600 hover:text-white",
            },
            loading ? "..." : "⌘K"
          )
        ),
        React.createElement(
          "div",
          { className: "flex flex-wrap items-center gap-3" },
          React.createElement(
            "div",
            { className: "flex gap-1 rounded-xl border border-slate-800 bg-[#0c122e] p-1" },
            (["EN", "DE", "FA", "PS"] as const).map((code) =>
              React.createElement(
                "button",
                {
                  key: code,
                  onClick: () => setLang(code),
                  className: `rounded-lg px-2 py-0.5 text-[11px] font-medium ${
                    lang === code ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
                  }`,
                },
                code === "FA" ? "دری" : code === "PS" ? "پښتو" : code
              )
            )
          ),
          React.createElement(
            "div",
            { className: "hidden items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] sm:flex" },
            React.createElement("span", { className: "h-2 w-2 rounded-full bg-emerald-400 animate-pulse" }),
            React.createElement("span", { className: "font-semibold text-emerald-300" }, "All Systems Operational")
          ),
          React.createElement(
            "div",
            { className: "flex items-center gap-2 border-s border-slate-800 ps-3" },
            React.createElement(
              "div",
              { className: "flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-indigo-600 text-xs font-bold text-white" },
              "MN"
            ),
            React.createElement(
              "div",
              { className: "hidden text-xs sm:block" },
              React.createElement("div", { className: "font-semibold text-white" }, "Mustafa Naibi"),
              React.createElement("div", { className: "text-[10px] text-slate-400" }, "Admin · afgiglobal.org")
            )
          )
        )
      ),
      aiReply &&
        React.createElement(
          "div",
{ className: "mx-6 mt-4 flex items-center justify-between rounded-xl border border-indigo-500/40 bg-indigo-950/50 px-4 py-3 text-xs text-indigo-100" },
React.createElement(
"div",
null,
React.createElement("span", { className: "me-2 rounded bg-indigo-500/30 px-2 py-0.5 font-bold text-cyan-300" }, "AFGI AI"),
aiReply
),
React.createElement("button", { onClick: () => setAiReply(null), className: "ms-4 text-slate-400 hover:text-white" }, "✕")
),
React.createElement(
"main",
{ className: "flex-1 space-y-6 p-6" },
React.createElement(
"section",
{ className: "relative overflow-hidden rounded-3xl border border-slate-800/90 bg-gradient-to-br from-[#0c1333] via-[#090e26] to-[#060918] p-7 shadow-2xl" },
React.createElement(
"div",
{ className: "mb-4 flex flex-wrap items-center justify-between gap-2" },
React.createElement(
"span",
{ className: "inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-indigo-300" },
"✦ AI-POWERED GLOBAL INFRASTRUCTURE"
),
React.createElement(
"span",
{ className: "inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-[11px] text-slate-300" },
React.createElement("span", { className: "h-2 w-2 rounded-full bg-emerald-400 animate-ping" }),
"GLOBAL NETWORK STATUS · Live · 23ms"
)
),
React.createElement(
"div",
{ className: "grid items-center gap-8 lg:grid-cols-12" },
React.createElement(
"div",
{ className: "space-y-5 lg:col-span-5" },
React.createElement(
"h1",
{ className: "text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl" },
"The Global ",
React.createElement("span", { className: "block bg-gradient-to-r from-indigo-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent" }, "AI Infrastructure"),
"Built for Nations & Corridors"
),
React.createElement(
"p",
{ className: "text-xs leading-relaxed text-slate-300 sm:text-sm" },
"AFGI Global unifies sovereign telemetry, trans-regional railway corridors, clean energy grids, and predictive AI intelligence across continents."
),
React.createElement(
"div",
{ className: "flex flex-wrap gap-3 pt-1" },
React.createElement(
"button",
{
onClick: () => setActiveNav("workflows"),
className: "rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-indigo-600/30 hover:brightness-110",
},
"Launch Digital Twin →"
),
React.createElement(
"button",
{

onClick: () => setActiveNav("predictions"),
className: "rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-xs font-semibold text-slate-200 hover:border-indigo-500/50",
},
"▶ Live Observatory"
)
)
),
React.createElement(
"div",
{ className: "relative h-72 rounded-2xl border border-indigo-500/20 bg-[#070d26]/90 p-4 sm:h-80 lg:col-span-7" },
React.createElement(
"div",
{ className: "absolute inset-0 bg-[radial-gradient(circle_at_60%_45%,rgba(56,189,248,0.18),transparent_65%)]" }
),
HUBS.map((hub) =>
React.createElement(
"div",
{
key: hub.id,
style: { top: hub.top, left: hub.left },
className: "absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border border-indigo-400/30 bg-[#0b1230]/95 px-2.5 py-1 text-[10px] shadow-lg backdrop-blur",
},
React.createElement("div", { className: "font-bold text-white" }, hub.name),
React.createElement("div", { className: "text-cyan-400" }, "⚡ " + hub.ping)
)
)
)
),
React.createElement(
"div",

{ className: "mt-8 grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-5 sm:grid-cols-3 lg:grid-cols-6" },
KPIS.map((kpi) =>
React.createElement(
"div",
{ key: kpi.label, className: "flex items-center gap-3 rounded-xl border border-slate-800/70 bg-[#080e28]/80 px-3.5 py-2.5" },
React.createElement("span", { className: "text-base" }, kpi.icon),
React.createElement(
"div",
null,
React.createElement("div", { className: "text-sm font-extrabold text-white" }, kpi.value),
React.createElement("div", { className: "text-[10px] text-slate-400" }, kpi.label)
)
)
)
)
),
React.createElement(
"section",
{ className: "grid gap-4 md:grid-cols-2 xl:grid-cols-5" },
React.createElement(
"div",
{ className: "rounded-2xl border border-slate-800 bg-[#090e24] p-4" },
React.createElement(
"div",
{ className: "mb-3 flex items-center justify-between" },
React.createElement("span", { className: "text-xs font-bold text-white" }, "Live Data Streams"),
React.createElement("span", { className: "text-[10px] font-semibold text-emerald-400" }, "● Live")
),
React.createElement(
"div",
{ className: "space-y-2.5" },
[
{ name: "Railway Telemetry", sub: "150 CORRIDORS", rate: "23.4K /s", color: "text-cyan-400" },
{ name: "Energy Grid Sync", sub: "HVDC REAL-TIME", rate: "18.7K /s", color: "text-emerald-400" },
{ name: "Satellite Nodes", sub: "GLOBAL LEO", rate: "9.8K /s", color: "text-indigo-400" },
{ name: "Trade Customs", sub: "DRY PORTS", rate: "15.6K /s", color: "text-purple-400" },
{ name: "Sovereign APIs", sub: "MULTI-AI", rate: "12.1K /s", color: "text-sky-400" },
].map((s) =>
React.createElement(
"div",
{ key: s.name, className: "flex items-center justify-between rounded-xl border border-slate-800/70 bg-[#0c122e] px-3 py-2" },
React.createElement(
"div",
null,
React.createElement("div", { className: "text-[11px] font-semibold text-slate-200" }, s.name),
React.createElement("div", { className: "text-[9px] text-slate-500" }, s.sub)
),
React.createElement("span", { className: font-mono text-[11px] font-bold ${s.color} }, s.rate)
)
)
)
),
React.createElement(
"div",
{ className: "rounded-2xl border border-slate-800 bg-[#090e24] p-4" },
React.createElement(
"div",
{ className: "mb-3 flex items-center justify-between" },
React.createElement("span", { className: "text-xs font-bold text-white" }, "AI Workflow Activity"),
React.createElement("span", { className: "text-[10px] text-indigo-400" }, "View all")
),
React.createElement(
"div",
{ className: "space-y-2.5" },
[
{ title: "Corridor Optimization", sub: "1.2M transit logs", pct: "94%" },
{ title: "Hydro-Solar Balancing", sub: "Grid load forecasts", pct: "87%" },
{ title: "Investment Valuation", sub: "Q3 infrastructure ROI", pct: "76%" },
{ title: "Anomaly Prevention", sub: "Border telemetry", pct: "98%" },
].map((w) =>
React.createElement(
"div",
{ key: w.title, className: "flex items-center justify-between rounded-xl border border-slate-800/70 bg-[#0c122e] px-3 py-2.5" },
React.createElement(
"div",
null,
React.createElement("div", { className: "text-[11px] font-semibold text-slate-200" }, w.title),
React.createElement("div", { className: "text-[9px] text-slate-500" }, w.sub)
),
React.createElement(
"div",
{ className: "flex h-8 w-8 items-center justify-center rounded-full border-2 border-indigo-500 text-[10px] font-bold text-cyan-300" },
w.pct
)
)
)
)
),
React.createElement(
"div",
{ className: "rounded-2xl border border-slate-800 bg-[#090e24] p-4" },
React.createElement(
"div",
{ className: "mb-2 flex items-center justify-between" },
React.createElement("span", { className: "text-xs font-bold text-white" }, "Predictive Insights"),
React.createElement("span", { className: "rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300" }, "This Quarter")
),
React.createElement("div", { className: "text-[10px] text-slate-400" }, "Infrastructure Capital Forecast"),
React.createElement(
"div",
{ className: "mt-1 flex items-baseline gap-2" },
React.createElement("span", { className: "text-2xl font-extrabold text-white" }, "$24.8B"),
React.createElement("span", { className: "text-[11px] font-semibold text-emerald-400" }, "↑ 18.4%")
),
React.createElement(
"div",
{ className: "my-4 flex h-24 items-end gap-1.5 rounded-xl border border-slate-800/70 bg-[#0c122e] p-3" },
[35, 48, 42, 60, 55, 74, 68, 86, 80, 96].map((h, i) =>
React.createElement("div", {
key: i,
style: { height: ${h}% },
className: "flex-1 rounded-t bg-gradient-to-t from-indigo-600 to-cyan-400",
})
)
),
React.createElement(
"div",
{ className: "grid grid-cols-3 gap-2 text-center text-[10px]" },
React.createElement("div", { className: "rounded-lg bg-[#0c122e] p-1.5" }, React.createElement("div", { className: "text-slate-400" }, "Transit"), React.createElement("div", { className: "font-bold text-emerald-400" }, "↑ 24.3%")),
React.createElement("div", { className: "rounded-lg bg-[#0c122e] p-1.5" }, React.createElement("div", { className: "text-slate-400" }, "Grid"), React.createElement("div", { className: "font-bold text-emerald-400" }, "↑ 12.7%")),
React.createElement("div", { className: "rounded-lg bg-[#0c122e] p-1.5" }, React.createElement("div", { className: "text-slate-400" }, "Latency"), React.createElement("div", { className: "font-bold text-cyan-400" }, "↓ 8.1%"))
)
),
React.createElement(
"div",
{ className: "flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#090e24] p-4" },
React.createElement(
"div",
{ className: "flex items-center justify-between" },
React.createElement("span", { className: "text-xs font-bold text-white" }, "Intelligent Automations"),
React.createElement("span", { className: "rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400" }, "Active")
),
React.createElement(
"div",
{ className: "my-4 flex flex-col items-center justify-center" },
React.createElement(
"div",
{ className: "flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-cyan-400/80 bg-[#0c122e] shadow-lg shadow-cyan-500/10" },
React.createElement("div", { className: "text-2xl font-extrabold text-white" }, "142"),
React.createElement("div", { className: "text-[9px] text-slate-400" }, "Running")
)
),
React.createElement(
"div",
{ className: "grid grid-cols-3 gap-2 text-center text-[10px]" },
React.createElement("div", { className: "rounded-lg bg-[#0c122e] p-1.5" }, React.createElement("div", { className: "font-bold text-emerald-400" }, "138"), React.createElement("div", { className: "text-slate-400" }, "Success")),
React.createElement("div", { className: "rounded-lg bg-[#0c122e] p-1.5" }, React.createElement("div", { className: "font-bold text-amber-400" }, "4"), React.createElement("div", { className: "text-slate-400" }, "Active")),
React.createElement("div", { className: "rounded-lg bg-[#0c122e] p-1.5" }, React.createElement("div", { className: "font-bold text-slate-300" }, "0"), React.createElement("div", { className: "text-slate-400" }, "Failed"))
)
),
React.createElement(
"div",
{ className: "rounded-2xl border border-slate-800 bg-[#090e24] p-4" },
React.createElement(
"div",
{ className: "mb-3 flex items-center justify-between" },
React.createElement(
"div",
null,
React.createElement("div", { className: "text-xs font-bold text-white" }, "System Health"),
React.createElement("div", { className: "text-[10px] text-emerald-400" }, "● All Systems Operational")
),
React.createElement("span", { className: "rounded border border-slate-700 px-2 py-0.5 text-[10px] text-slate-300" }, "View Status")
),
React.createElement(
"div",
{ className: "space-y-2" },
["AI Models (Qwen3)", "Data Pipelines", "Compute Clusters", "Storage Systems", "Security Layer"].map((item) =>
React.createElement(
"div",
{ key: item, className: "flex items-center justify-between rounded-xl border border-slate-800/70 bg-[#0c122e] px-3 py-2 text-[11px]" },
React.createElement("span", { className: "text-slate-300" }, item),
React.createElement("span", { className: "rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400" }, "Operational")
)
)
)
)
)
)
)
);
}
