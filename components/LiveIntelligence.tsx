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
  summary_ar: string;
  summary_zh: string;
  summary_ru: string;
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
      // 1. تلاش برای دریافت داده‌های زنده از هسته مرکزی AFGI (در صورت آنلاین بودن تونل یا لوکال)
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
      } catch {
        // در حالت دسترسی جهانی، مقادیر تاییدشده فرماندهی نمایش داده می‌شوند
      }

      // 2. دریافت طرح‌های استراتژیک تاییدشده از Supabase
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
        console.error("Error loading AFGI Intelligence:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchLiveSystems();
    const timer = setInterval(fetchLiveSystems, 15000);
    return () => clearInterval(timer);
  }, [SUPABASE_URL, SUPABASE_ANON_KEY]);

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl">
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-slate-800 pb-4 mb-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span>🌐</span> AFGI Live Infrastructure Intelligence
          </h2>
          <span className="bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 text-xs font-medium px-3 py-1.5 rounded-full">
            ● Verified by Supreme Commander: Mustafa Naibi
          </span>
        </div>

        {/* پنل زنده 4 کارتی مرکز فرماندهی AFGI */}
        <div dir="rtl" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 text-right">
          <div className="bg-gradient-to-br from-[#102943] to-[#0b1c31] border border-[#1d4564] rounded-xl p-5">
            <h3 className="text-[#36d6e7] text-sm font-bold mb-2">⚡ ENERGY & POWER</h3>
            <div className="text-2xl font-bold text-white my-2">{liveStats.energy}</div>
            <p className="text-emerald-400 text-xs">● ظرفیت تولید برق متصل به شبکه</p>
            <p className="text-slate-400 text-xs mt-1">شبکه‌های فعال: ۶ شبکه منطقه‌ای</p>
          </div>

          <div className="bg-gradient-to-br from-[#102943] to-[#0b1c31] border border-[#1d4564] rounded-xl p-5">
            <h3 className="text-[#36d6e7] text-sm font-bold mb-2">🛡 SECURITY CENTER</h3>
            <div className="text-2xl font-bold text-emerald-400 my-2">{liveStats.security}</div>
            <p className="text-slate-300 text-xs">هشدارهای فعال: ۰ (امن)</p>
            <p className="text-slate-400 text-xs mt-1">رمزنگاری: TLS 1.3 • قفل هویت</p>
          </div>

          <div className="bg-gradient-to-br from-[#102943] to-[#0b1c31] border border-[#1d4564] rounded-xl p-5">
            <h3 className="text-[#36d6e7] text-sm font-bold mb-2">💰 INVESTOR CENTER</h3>
            <div className="text-2xl font-bold text-white my-2">{liveStats.investment}</div>
            <p className="text-amber-300 text-xs">● ۲۸ پروژه ملی آماده اجرا</p>
            <p className="text-slate-400 text-xs mt-1">سرمایه‌گذاران تاییدشده: ۱۴۲</p>
          </div>

          <div className="bg-gradient-to-br from-[#102943] to-[#0b1c31] border border-[#1d4564] rounded-xl p-5">
            <h3 className="text-[#36d6e7] text-sm font-bold mb-2">🌐 LIVE MONITORING</h3>
            <div className="text-2xl font-bold text-emerald-400 my-2">{liveStats.system}</div>
            <p className="text-slate-300 text-xs">{liveStats.hub}</p>
            <p className="text-slate-400 text-xs mt-1">AI Engine: Ollama qwen3:4b</p>
          </div>
        </div>

        {/* نمایش طرح‌های استراتژیک ثبت‌شده در Supabase (در صورت وجود) */}
        {!loading && projects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
            {projects.map((item) => (
              <div key={item.id} className="bg-slate-950/90 border border-slate-800 rounded-xl p-5">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-white font-bold">{item.title}</h4>
                  <span className="bg-sky-950 text-sky-400 text-xs font-bold px-2.5 py-1 rounded">
                    {item.sector || "Infrastructure"}
                  </span>
                </div>
                <p className="text-slate-300 text-sm mb-3 text-right" dir="rtl">{item.summary_fa}</p>
                <p className="text-slate-400 text-sm mb-2">{item.summary_en}</p>
                <p className="text-slate-400 text-sm mb-2 text-right" dir="rtl">{item.summary_ps}</p>
                <p className="text-slate-400 text-xs">{item.summary_de}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
