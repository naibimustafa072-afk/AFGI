"use client";
import React, { useEffect, useState } from "react";

interface ProjectItem {
  id: number;
  created_at: string;
  topic: string;
  sector: string;
  summary_en: string;
  summary_fa: string;
  summary_ps: string;
  summary_de: string;
}

export default function LiveIntelligence() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);

  // کلیدهای عمومی خود را اینجا بگذارید
  const SUPABASE_URL = "آدرس_Project_URL_سوپابیس";
  const SUPABASE_ANON_KEY = "کلید_عمومی_anon_سوپابیس";

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch(
          `${SUPABASE_URL.replace(/\/$/, "")}/rest/v1/afgi_intelligence?select=*&order=created_at.desc`,
          {
            headers: {
              apikey: SUPABASE_ANON_KEY,
              Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            },
          }
        );
        const data = await res.json();
        if (Array.isArray(data)) {
          setProjects(data);
        }
      } catch (err) {
        console.error("Error loading AFGI intelligence:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  return (
    <section className="max-w-6xl mx-auto my-12 px-4">
      <div className="flex flex-wrap justify-between items-center border-b-2 border-slate-800 pb-3 mb-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          🌐 AFGI Live Infrastructure Intelligence
        </h2>
        <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
          ● Verified by Supreme Commander
        </span>
      </div>

      {loading ? (
        <p className="text-slate-500">در حال بارگذاری آخرین طرح‌های استراتژیک...</p>
      ) : projects.length === 0 ? (
        <p className="text-slate-500">هنوز طرح تاییدشده‌ای ثبت نشده است.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-5 shadow-sm"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-1 rounded">
                  {item.sector || "Infrastructure"}
                </span>
                <span className="text-slate-400 text-xs">
                  {new Date(item.created_at).toLocaleDateString()}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                {item.topic}
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                <strong>🇬🇧 EN:</strong> {item.summary_en}
              </p>
              <p
                dir="rtl"
                className="text-sm text-slate-700 dark:text-slate-300 text-right mb-2"
              >
                <strong>🇦🇫 دری:</strong> {item.summary_fa}
              </p>
              <p
                dir="rtl"
                className="text-sm text-slate-700 dark:text-slate-300 text-right mb-2"
              >
                <strong>🇦🇫 پښتو:</strong> {item.summary_ps}
              </p>
              <p className="text-xs text-slate-500 border-t border-slate-200 dark:border-slate-700 pt-2 mt-2">
                <strong>🇩🇪 DE:</strong> {item.summary_de}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
