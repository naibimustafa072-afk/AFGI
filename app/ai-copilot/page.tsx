"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";

const LeafletDigitalTwin = dynamic(
  () => import("@/components/leaflet-digital-twin").then((m) => m.LeafletDigitalTwin),
  { ssr: false }
);

function CopilotBox() {
  const params = useSearchParams();
  const mod = params.get("module") || "01. Global Projects";
  const auto = params.get("auto") === "1";

  const [selectedMod, setSelectedMod] = useState(mod);
  const [province, setProvince] = useState("All Afghanistan");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [ran, setRan] = useState(false);
  const [msgs, setMsgs] = useState([{ role: "ai", text: `Live Command Center: ${mod}` }]);

  const send = async (promptText?: string, mOverride?: string) => {
    const q = promptText || input;
    const active = mOverride || selectedMod;
    if (!q.trim() || loading) return;

    setMsgs((p) => [...p, { role: "user", text: q }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q, moduleContext: active, province }),
      });
      const data = await res.json();
      setMsgs((p) => [...p, { role: "ai", text: data.reply || "No response." }]);
    } catch {
      setMsgs((p) => [...p, { role: "ai", text: "Server connection error." }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (auto && !ran) {
      setRan(true);
      send(`Provide complete modern construction methodology, engineering standards, step-by-step phases, and PPP financial model for "${mod}" in Afghanistan.`, mod);
    }
  }, [auto, ran, mod]);

  return (
    <div style={{ minHeight: "100vh", background: "#071a14", color: "#f3efe6", padding: "24px", fontFamily: "sans-serif" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #c5a05944", paddingBottom: 16, marginBottom: 20 }}>
          <h1 style={{ fontSize: 26, color: "#fff", margin: 0 }}>🛰️ {selectedMod}</h1>
          <a href="/" style={{ color: "#e2c275", textDecoration: "none", border: "1px solid #c5a05966", padding: "8px 16px", borderRadius: 8 }}>← Back</a>
        </div>

        <div style={{ height: 340, borderRadius: 14, overflow: "hidden", border: "1px solid #c5a05966", marginBottom: 20 }}>
          <LeafletDigitalTwin />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          <div style={{ background: "#0c2920", padding: 20, borderRadius: 14, border: "1px solid #c5a05944" }}>
            <label style={{ display: "block", color: "#e2c275", fontSize: 12, marginBottom: 6 }}>MODULE</label>
            <select value={selectedMod} onChange={(e) => { setSelectedMod(e.target.value); send(`Full engineering & construction plan for ${e.target.value} in ${province}`, e.target.value); }} style={{ width: "100%", padding: 10, background: "#071a14", color: "#fff", borderRadius: 8, marginBottom: 16 }}>
              <option value={selectedMod}>{selectedMod}</option>
              <option value="01. Global Projects">01. Global Projects</option>
              <option value="02. Master Plan">02. Master Plan</option>
              <option value="03. Engineering Center">03. Engineering Center</option>
              <option value="04. Expert Network">04. Expert Network</option>
              <option value="05. Investor Center">05. Investor Center</option>
              <option value="06. Organization Hub">06. Organization Hub</option>
              <option value="07. Partnership Center">07. Partnership Center</option>
              <option value="08. Document Library">08. Document Library</option>
              <option value="09. Project Tracking">09. Project Tracking</option>
              <option value="10. Strategic Sectors">10. Strategic Sectors</option>
            </select>

            <label style={{ display: "block", color: "#e2c275", fontSize: 12, marginBottom: 6 }}>REGION</label>
            <select value={province} onChange={(e) => setProvince(e.target.value)} style={{ width: "100%", padding: 10, background: "#071a14", color: "#fff", borderRadius: 8, marginBottom: 16 }}>
              <option value="All Afghanistan">All Afghanistan</option>
              <option value="Kabul">Kabul</option>
              <option value="Herat">Herat</option>
              <option value="Balkh">Balkh</option>
              <option value="Kandahar">Kandahar</option>
              <option value="Bamyan">Bamyan</option>
            </select>

            <button onClick={() => send(`Step-by-step modern construction method & machinery for ${selectedMod} in ${province}`)} style={{ width: "100%", padding: 10, background: "#ffffff11", color: "#fff", border: "1px solid #c5a05955", borderRadius: 8, marginBottom: 8, cursor: "pointer", textAlign: "left" }}>🏗️ Construction Methodology</button>
            <button onClick={() => send(`Register me as an Engineer / Partner in AFGI and issue my AFGI-ID`)} style={{ width: "100%", padding: 10, background: "#ffffff11", color: "#fff", border: "1px solid #c5a05955", borderRadius: 8, cursor: "pointer", textAlign: "left" }}>🪪 Register Engineer / Partner</button>
          </div>

          <div style={{ background: "#0c2920", borderRadius: 14, border: "1px solid #c5a05944", display: "flex", flexDirection: "column", height: 500 }}>
            <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
              {msgs.map((m, i) => (
                <div key={i} style={{ alignSelf: m.role === "user" ? "flex-end" : "flex-start", background: m.role === "user" ? "#c5a059" : "#071a14", color: m.role === "user" ? "#071a14" : "#fff", padding: "12px 16px", borderRadius: 12, maxWidth: "85%", whiteSpace: "pre-wrap", fontSize: 14 }}>
                  {m.text}
                </div>
              ))}
              {loading && <div style={{ color: "#e2c275" }}>⚡ Gemini 3 analyzing...</div>}
            </div>
            <div style={{ display: "flex", gap: 8, padding: 12, background: "#071a14" }}>
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Ask or command in English, فارسی, پشتو..." style={{ flex: 1, padding: 10, background: "#0c2920", color: "#fff", border: "1px solid #ffffff33", borderRadius: 8 }} />
              <button onClick={() => send()} style={{ padding: "10px 20px", background: "#c5a059", color: "#071a14", fontWeight: "bold", border: "none", borderRadius: 8, cursor: "pointer" }}>Send</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AICopilotPage() {
  return (
    <Suspense fallback={<div style={{ color: "#e2c275", padding: 40 }}>Loading...</div>}>
      <CopilotBox />
    </Suspense>
  );
}
