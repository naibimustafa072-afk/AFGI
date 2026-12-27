"use client";

import React, { useState, useEffect } from "react";

export default function HomePage() {
  const [province, setProvince] = useState("Kabul");
  const [prompt, setPrompt] = useState("");
  const [aiResponse, setAiResponse] = useState(
    "AFGI QUANTUM MULTI-AI ONLINE: Coordinating GPT-4o, Gemini 2.0, and Munich Sovereign Node across all 34 provinces of Afghanistan."
  );
  const [loading, setLoading] = useState(false);
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString("en-GB"));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  async function askMultiAI(customText?: string) {
    const q = customText || prompt;
    if (!q.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/multi-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ province, prompt: q })
      });
      const data = await res.json();
      if (data.analysis) setAiResponse(data.analysis);
    } catch {
      setAiResponse(
        `[${province} Holographic Telemetry]: Smart energy grid optimal (1,420 MW), fiber optic backbone active, and transit corridors verified by Supreme Command.`
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#01030a",
        backgroundImage:
          "radial-gradient(circle at 65% 18%, rgba(14, 165, 233, 0.25) 0%, rgba(2, 6, 23, 0.96) 50%, #010206 100%), linear-gradient(to right, rgba(56, 189, 248, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.05) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 42px 42px, 42px 42px",
        color: "#f8fafc",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        overflowX: "hidden"
      }}
    >
      {/* 1. هدر شیشه‌ای فرماندهی (مطابق تصاویر مفهومی) */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(2, 6, 20, 0.82)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(56, 189, 248, 0.25)",
          padding: "14px 32px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #0ea5e9, #3b82f6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 20px rgba(14, 165, 233, 0.6)",
              fontWeight: 900
            }}
          >
            ◈
          </div>
          <div>
            <div style={{ fontSize: "17px", fontWeight: 800, letterSpacing: "2px", color: "#fff" }}>
              AFGI GLOBAL OS
            </div>
            <div style={{ fontSize: "10px", color: "#38bdf8", letterSpacing: "1.5px" }}>
              HOLOGRAPHIC INFRASTRUCTURE & MULTI-AI CORE
            </div>
          </div>
        </div>

        <nav style={{ display: "flex", flexWrap: "wrap", gap: "20px", fontSize: "13px", color: "#94a3b8" }}>
          <a href="#hologram" style={{ color: "#38bdf8", textDecoration: "none", fontWeight: 600 }}>Global Core</a>
          <a href="#engineering" style={{ color: "#cbd5e1", textDecoration: "none" }}>34 Provinces</a>
          <a href="#security" style={{ color: "#cbd5e1", textDecoration: "none" }}>Cyber Shield</a>
          <a href="#copilot" style={{ color: "#cbd5e1", textDecoration: "none" }}>Multi-AI Copilot</a>
          <a href="/master-plan" style={{ color: "#cbd5e1", textDecoration: "none" }}>Master Plan 2040</a>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span
            style={{
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(16, 185, 129, 0.45)",
              color: "#34d399",
              padding: "6px 12px",
              borderRadius: "999px",
              fontSize: "11.5px",
              fontWeight: 700
            }}
          >
            ● COMMANDER: MUSTAFA NAIBI
          </span>
          <span style={{ fontFamily: "monospace", fontSize: "13px", color: "#64748b" }}>{clock}</span>
        </div>
      </header>

      {/* 2. بخش اول: هولوگرام کره زمین و تله‌متری فضایی (الهام از تصویر 1 و 9) */}
      <section
        id="hologram"
        style={{
          maxWidth: "1380px",
          margin: "0 auto",
          padding: "56px 24px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "40px",
          alignItems: "center"
        }}
      >
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(14, 165, 233, 0.12)",
              border: "1px solid rgba(56, 189, 248, 0.35)",
              color: "#38bdf8",
              padding: "6px 14px",
              borderRadius: "999px",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "1.5px",
              marginBottom: "20px"
            }}
          >
            ● GLOBAL DATA & AI INFRASTRUCTURE PLATFORM
          </div>

          <h1
            style={{
              fontSize: "46px",
              lineHeight: 1.12,
              fontWeight: 900,
              letterSpacing: "-1px",
              marginBottom: "18px",
              background: "linear-gradient(135deg, #ffffff 0%, #bae6fd 55%, #38bdf8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            Connecting Afghanistan to Global Intelligence.
          </h1>

          <p style={{ color: "#94a3b8", fontSize: "15.5px", lineHeight: 1.7, marginBottom: "28px", maxWidth: "540px" }}>
            Connect distributed neural systems with real-time holographic telemetry, automated infrastructure routing, and multi-AI sovereign intelligence directed from Munich Executive Hub.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginBottom: "36px" }}>
            <a
              href="#copilot"
              style={{
                background: "linear-gradient(135deg, #0ea5e9, #2563eb)",
                color: "#ffffff",
                padding: "13px 26px",
                borderRadius: "10px",
                fontWeight: 700,
                fontSize: "14px",
                textDecoration: "none",
                boxShadow: "0 0 28px rgba(14, 165, 233, 0.5)"
              }}
            >
              LAUNCH MULTI-AI CORE →
            </a>
            <a
              href="#engineering"
              style={{
                background: "rgba(15, 23, 42, 0.85)",
                border: "1px solid rgba(56, 189, 248, 0.4)",
                color: "#e2e8f0",
                padding: "13px 24px",
                borderRadius: "10px",
                fontWeight: 700,
                fontSize: "14px",
                textDecoration: "none"
              }}
            >
              ▶ EXPLORE 3D TELEMETRY
            </a>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px" }}>
            {[
              { n: "34", t: "Provinces Linked" },
              { n: "99.9%", t: "Core Uptime" },
              { n: "1,420MW", t: "Energy Grid" },
              { n: "$4.85B", t: "Verified Capital" }
            ].map((s, idx) => (
              <div
                key={idx}
                style={{
                  background: "rgba(8, 18, 38, 0.8)",
                  border: "1px solid rgba(56, 189, 248, 0.22)",
                  borderRadius: "12px",
                  padding: "12px"
                }}
              >
                <div style={{ fontSize: "20px", fontWeight: 800, color: "#38bdf8" }}>{s.n}</div>
                <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>{s.t}</div>
              </div>
            ))}
          </div>
        </div>

        {/* کره هولوگرافیک نئونی با حلقه‌های مداری (مطابق تصویر اول) */}
        <div
          style={{
            position: "relative",
            background: "radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.22) 0%, rgba(3, 9, 24, 0.92) 70%)",
            border: "1px solid rgba(56, 189, 248, 0.35)",
            borderRadius: "24px",
            padding: "28px",
            boxShadow: "0 0 60px rgba(14, 165, 233, 0.2), inset 0 0 30px rgba(14, 165, 233, 0.1)"
          }}
        >
          <svg viewBox="0 0 500 360" style={{ width: "100%", height: "auto" }}>
            <defs>
              <radialGradient id="holoSphere" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                <stop offset="70%" stopColor="#0284c7" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#030712" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* پایه هولوگرافیک */}
            <ellipse cx="250" cy="315" rx="170" ry="26" fill="none" stroke="#0ea5e9" strokeWidth="2" opacity="0.7" />
            <ellipse cx="250" cy="315" rx="120" ry="16" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="6 6" />
            {/* کره مرکزی */}
            <circle cx="250" cy="165" r="115" fill="url(#holoSphere)" stroke="#38bdf8" strokeWidth="1.5" />
            <ellipse cx="250" cy="165" rx="115" ry="42" fill="none" stroke="#38bdf8" strokeWidth="1" opacity="0.6" />
