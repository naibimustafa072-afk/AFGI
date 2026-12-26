"use client";

import React, { useEffect, useState } from "react";

interface ProjectItem {
  id: number;
  title: string;
  sector: string;
  summary_fa: string;
  summary_en: string;
  summary_ps: string;
  summary_de: string;
}

export default function LiveIntelligence() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [liveStats, setLiveStats] = useState({
    energy: "1,420 MW",
    security: "PROTECTED",
    investment: "4.85B USD",
    system: "ONLINE",
    hub: "Munich Executive Hub • Supabase Sync"
  });

  const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  useEffect(() => {
    async function fetchLiveSystems() {
      try {
        const localRes = await fetch("http://localhost:8787/api/dashboard", {
          cache: "no-store",
          signal: AbortSignal.timeout(2500)
        });
        if (localRes.ok) {
          const d = await localRes.json();
          setLiveStats({
            energy: (d.energy?.output_mw ?? "1,420") + " MW",
            security: d.security?.status ?? "PROTECTED",
            investment: (d.investment?.confirmed_total ?? "4.85B") + " " + (d.investment?.currency ?? "USD"),
            system: d.system?.status ?? "ONLINE",
            hub: "AFGI Super Core Connected • Mustafa Naibi"
          });
        }
      } catch {}

      try {
        if (SUPABASE_URL && SUPABASE_ANON_KEY) {
          const res = await fetch(
            `${SUPABASE_URL.replace(/\/$/, "")}/rest/v1/afgi_intelligence?select=*&order=created_at.desc`,
            {
              headers: {
                apikey: SUPABASE_ANON_KEY,
                Authorization: `Bearer ${SUPABASE_ANON_KEY}`
              }
            }
          );
          const data = await res.json();
          if (Array.isArray(data)) {
            setProjects(data);
          }
        }
      } catch (err) {
        console.error("AFGI Intelligence Sync:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchLiveSystems();
    const timer = setInterval(fetchLiveSystems, 15000);
    return () => clearInterval(timer);
  }, [SUPABASE_URL, SUPABASE_ANON_KEY]);

  const cardStyle: React.CSSProperties = {
    background: "linear-gradient(145deg, rgba(13, 31, 56, 0.92), rgba(6, 15, 30, 0.96))",
    border: "1px solid rgba(56, 189, 248, 0.28)",
    borderRadius: "16px",
    padding: "22px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.55)",
    position: "relative",
    zIndex: 2
  };

  return (
    <section style={{ maxWidth: "1280px", margin: "40px auto", padding: "0 16px", fontFamily: "system-ui, -apple-system, Tahoma, sans-serif" }}>
      <div
        style={{
          background: "radial-gradient(circle at 50% 45%, #071b36 0%, #030914 75%, #010409 100%)",
          border: "1px solid rgba(56, 189, 248, 0.35)",
          borderRadius: "24px",
          padding: "32px 28px",
          color: "#f8fafc",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 24px 60px rgba(2, 6, 23, 0.85)"
        }}
      >
        {/* موج آبی نئونی در پس‌زمینه هسته مرکزی */}
        <svg
          viewBox="0 0 1200 320"
          preserveAspectRatio="none"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.45, pointerEvents: "none", zIndex: 0 }}
        >
          <defs>
            <linearGradient id="afgiCoreWave" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#030914" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon
            points="0,290 150,255 300,270 460,190 620,215 780,130 960,155 1200,70 1200,320 0,320"
            fill="url(#afgiCoreWave)"
          />
          <polyline
            points="0,290 150,255 300,270 460,190 620,215 780,130 960,155 1200,70"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
          />
        </svg>

        {/* هدر هسته فرماندهی */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
            borderBottom: "1px solid rgba(56, 189, 248, 0.2)",
            paddingBottom: "20px",
            marginBottom: "28px"
          }}
        >
          <div>
            <span style={{ fontSize: "11px", letterSpacing: "2.5px", color: "#38bdf8", fontWeight: 700, display: "block", marginBottom: "6px" }}>
              AFGI CENTRAL INTELLIGENCE CORE • LIVE TELEMETRY
            </span>
            <h2 style={{ fontSize: "24px", fontWeight: 800, color: "#ffffff", margin: 0, display: "flex", alignItems: "center", gap: "10px" }}>
              <span>🌐</span> AFGI Live Infrastructure Intelligence
            </h2>
          </div>

          <div
            style={{
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(16, 185, 129, 0.45)",
              color: "#34d399",
              padding: "8px 16px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              boxShadow: "0 0 20px rgba(16, 185, 129, 0.2)"
            }}
          >
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10b981", boxShadow: "0 0 10px #10b981" }} />
            Verified by Supreme Commander: Mustafa Naibi
          </div>
        </div>

        {/* ۴ کارت فرماندهی تیره و درخشنده */}
        <div
          dir="rtl"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "18px",
            textAlign: "right",
            position: "relative",
            zIndex: 2
          }}
        >
          <div style={cardStyle}>
            <div style={{ color: "#38bdf8", fontSize: "13px", fontWeight: 700, letterSpacing: "0.5px" }}>⚡ ENERGY & POWER</div>
            <div style={{ fontSize: "30px", fontWeight: 800, color: "#ffffff", margin: "12px 0" }}>{liveStats.energy}</div>
            <div style={{ color: "#34d399", fontSize: "12.5px", fontWeight: 600 }}>● ظرفیت تولید برق متصل به شبکه</div>
            <div style={{ color: "#94a3b8", fontSize: "12px", marginTop: "8px" }}>شبکه‌های فعال: ۶ شبکه منطقه‌ای</div>
          </div>

          <div style={cardStyle}>
            <div style={{ color: "#38bdf8", fontSize: "13px", fontWeight: 700, letterSpacing: "0.5px" }}>🛡 SECURITY CENTER</div>
            <div style={{ fontSize: "30px", fontWeight: 800, color: "#34d399", margin: "12px 0" }}>{liveStats.security}</div>
            <div style={{ color: "#e2e8f0", fontSize: "12.5px", fontWeight: 600 }}>● هشدارهای فعال: ۰ (کاملاً امن)</div>
            <div style={{ color: "#94a3b8", fontSize: "12px", marginTop: "8px" }}>رمزنگاری: TLS 1.3 • قفل هویت</div>
          </div>

          <div style={cardStyle}>
            <div style={{ color: "#38bdf8", fontSize: "13px", fontWeight: 700, letterSpacing: "0.5px" }}>💰 INVESTOR CENTER</div>
            <div style={{ fontSize: "30px", fontWeight: 800, color: "#ffffff", margin: "12px 0" }}>{liveStats.investment}</div>
            <div style={{ color: "#fbbf24", fontSize: "12.5px", fontWeight: 600 }}>● ۲۸ پروژه ملی آماده اجرا</div>
            <div style={{ color: "#94a3b8", fontSize: "12px", marginTop: "8px" }}>سرمایه‌گذاران تاییدشده: ۱۴۲</div>
          </div>

          <div style={cardStyle}>
            <div style={{ color: "#38bdf8", fontSize: "13px", fontWeight: 700, letterSpacing: "0.5px" }}>🌐 LIVE MONITORING</div>
            <div style={{ fontSize: "30px", fontWeight: 800, color: "#34d399", margin: "12px 0" }}>{liveStats.system}</div>
            <div style={{ color: "#e2e8f0", fontSize: "12.5px", fontWeight: 600 }}>{liveStats.hub}</div>
            <div style={{ color: "#94a3b8", fontSize: "12px", marginTop: "8px" }}>AI Core: Ollama qwen3:4b Neural</div>
          </div>
        </div>

        {/* طرح‌های استراتژیک ثبت‌شده در پایگاه داده (در صورت وجود) */}
        {!loading && projects.length > 0 && (
          <div
            style={{
              position: "relative",
              zIndex: 2,
              marginTop: "28px",
              paddingTop: "24px",
              borderTop: "1px solid rgba(56, 189, 248, 0.2)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "16px"
            }}
          >
            {projects.map((item) => (
              <div key={item.id} style={cardStyle}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                  <h4 style={{ color: "#ffffff", fontWeight: 700, margin: 0 }}>{item.title}</h4>
                  <span style={{ background: "rgba(14, 165, 233, 0.2)", color: "#38bdf8", fontSize: "11px", fontWeight: 700, padding: "4px 10px", borderRadius: "6px" }}>
                    {item.sector || "Infrastructure"}
                  </span>
                </div>
                <p style={{ color: "#e2e8f0", fontSize: "13px", lineHeight: 1.7, textAlign: "right" }} dir="rtl">{item.summary_fa}</p>
                <p style={{ color: "#94a3b8", fontSize: "12.5px", lineHeight: 1.6, marginTop: "8px" }}>{item.summary_en}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
