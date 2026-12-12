"use client";

import React, { useState } from "react";
import { Send, Bot, User, Sparkles, Compass, Layers, Loader2 } from "lucide-react";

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
        "Welcome to AFGI AI Engineering & Investment Copilot. Select any of the 10 infrastructure modules and a region, then ask me to design a project blueprint, analyze feasibility, or calculate PPP investment models.",
    },
  ]);

  const handleSend = async (customPrompt?: string) => {
    const textToSend = customPrompt || input;
    if (!textToSend.trim() || loading) return;

    const userMsg = { role: "user", content: textToSend };
    setMessages((prev) => [...prev, userMsg]);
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
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Error connecting to AFGI AI Server." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#071a14] text-[#f3efe6] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between border-b border-[#c5a059]/30 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c5a059]/40 bg-[#c5a059]/10 px-3 py-1 text-xs font-medium text-[#e2c275] mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              AFGI Live Intelligence — Powered by Gemini Pro
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-white">
              AFGI AI Engineering & Investment Copilot
            </h1>
            <p className="mt-1 text-sm text-[#d6d1c4]">
              Design infrastructure blueprints, analyze railway corridors, and generate PPP financial models across all 10 modules.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-[#c5a059]/30 bg-[#0c2920] p-5 space-y-5 h-fit">
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#e2c275] mb-2">
                <Layers className="h-4 w-4" />
                Select AFGI Module (01 - 10)
              </label>
              <select
                value={selectedModule}
                onChange={(e) => setSelectedModule(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#071a14] px-3 py-2.5 text-sm text-white focus:border-[#c5a059] focus:outline-none"
              >
                {modules.map((mod) => (
                  <option key={mod} value={mod}>
                    {mod}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#e2c275] mb-2">
                <Compass className="h-4 w-4" />
                Target Region / Corridor
              </label>
              <select
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#071a14] px-3 py-2.5 text-sm text-white focus:border-[#c5a059] focus:outline-none"
              >
                {provinces.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-2 border-t border-white/10 space-y-2">
              <p className="text-xs font-medium text-[#d6d1c4]">Quick Engineering Prompts:</p>
              <button
                onClick={() =>
                  handleSend(
                    `Design a bankable engineering blueprint and PPP investment model for ${selectedModule} in ${selectedProvince}.`
                  )
                }
                className="w-full text-left rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs hover:bg-[#c5a059]/20 hover:border-[#c5a059]/40 transition"
              >
                ⚡ Generate Project Blueprint & PPP Model
              </button>
              <button
                onClick={() =>
                  handleSend(
                    `Analyze technical standards, geotechnical risks, and regional connectivity impact for ${selectedProvince}.`
                  )
                }
                className="w-full text-left rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs hover:bg-[#c5a059]/20 hover:border-[#c5a059]/40 transition"
              >
                🛠️ Technical & Geotechnical Risk Analysis
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col rounded-2xl border border-[#c5a059]/30 bg-[#0c2920] overflow-hidden h-[600px]">
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#c5a059]/20 border border-[#c5a059]/50 text-[#e2c275]">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === "user"
                        ? "bg-[#c5a059] text-[#071a14] font-medium"
                        : "bg-[#071a14] border border-white/10 text-[#f3efe6]"
                    }`}
                  >
                    {msg.content}
                  </div>
                  {msg.role === "user" && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-2 text-sm text-[#e2c275]">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing engineering data & generating blueprint...
                </div>
              )}
            </div>

            <div className="border-t border-white/10 bg-[#071a14] p-4 flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask about railway corridors, bridges, solar energy, or PPP finance (English, فارسی, پشتو)..."
                className="flex-1 rounded-xl border border-white/15 bg-[#0c2920] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-[#c5a059] focus:outline-none"
              />
              <button
                onClick={() => handleSend()}
                disabled={loading}
                className="flex items-center gap-2 rounded-xl bg-[#c5a059] px-5 py-3 text-sm font-semibold text-[#071a14] hover:bg-[#d8b46c] disabled:opacity-50 transition"
              >
                <Send className="h-4 w-4" />
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
