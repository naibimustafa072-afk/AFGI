"use client";

import React, { useState } from "react";
import { createClient } from "@supabase/supabase-js";

interface QueueItem {
  id: string;
  agent_role: string;
  task_type: string;
  title: string;
  content: { text: string; generated_at?: string };
  status: string;
  created_at: string;
}

export default function CommandCenterPage() {
  const [authorized, setAuthorized] = useState(false);
  const [password, setPassword] = useState("");
  const [items, setItems] = useState<QueueItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const getSupabase = () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
    return createClient(url, key);
  };

  const checkAccess = () => {
    if (password.trim().toUpperCase() === "AFGI2050") {
      setAuthorized(true);
      fetchQueue();
    } else {
      alert("رمز عبور نامعتبر است");
    }
  };

  const fetchQueue = async () => {
    setLoading(true);
    setStatusMsg("");
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from("ai_approval_queue")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      setStatusMsg("خطای دیتابیس: " + error.message);
    } else if (data) {
      setItems(data);
    }
    setLoading(false);
  };

  const triggerAiNow = async () => {
    setGenerating(true);
    setStatusMsg("در حال اتصال به هوش مصنوعی و تولید گزارش جدید...");
    try {
      const res = await fetch("/api/jarvis-worker", {
        method: "POST",
        headers: {
          Authorization: "Bearer afgi-autonomous-key",
          "Content-Type": "application/json",
        },
      });
      const result = await res.json();
      if (!res.ok) {
        setStatusMsg("پیام سرور: " + (result.error || res.statusText));
      } else {
        setStatusMsg("گزارش جدید با موفقیت توسط " + result.agent + " تولید شد!");
        await fetchQueue();
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "خطای ارتباط با سرور";
      setStatusMsg("خطا: " + msg);
    }
    setGenerating(false);
  };

  const handleDecision = async (id: string, decision: "approved" | "rejected") => {
    const supabase = getSupabase();
    await supabase.from("ai_approval_queue").update({ status: decision }).eq("id", id);
    fetchQueue();
  };

  if (!authorized) {
    return (
      <div style={{ minHeight: "100vh", background: "#050a14", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "sans-serif" }}>
        <div style={{ background: "#0f172a", padding: 32, borderRadius: 16, border: "1px solid #1e293b", width: 360 }}>
          <h2 style={{ color: "#38bdf8", marginTop: 0 }}>AFGI Command Center</h2>
          <p style={{ color: "#94a3b8", fontSize: 14 }}>ورود اختصاصی مدیر کل برای تایید عملیات هوش مصنوعی</p>
          <input
            type="password"
            placeholder="رمز عبور (AFGI2050)..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && checkAccess()}
            style={{ width: "100%", padding: 12, marginBottom: 16, borderRadius: 8, background: "#050a14", color: "#fff", border: "1px solid #334155" }}
          />
          <button
            onClick={checkAccess}
            style={{ width: "100%", padding: 12, background: "#0284c7", color: "#fff", border: "none", borderRadius: 8, fontWeight: "bold", cursor: "pointer" }}
          >
            ورود به ستاد فرماندهی
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#050a14", color: "#f8fafc", padding: 24, fontFamily: "sans-serif" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 24, borderBottom: "1px solid #1e293b", paddingBottom: 16 }}>
          <h1 style={{ color: "#38bdf8", margin: 0 }}>AFGI Autonomous AI Approval Queue</h1>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={triggerAiNow}
              disabled={generating}
              style={{ padding: "10px 18px", background: "#0284c7", color: "#fff", border: "none", borderRadius: 8, fontWeight: "bold", cursor: "pointer" }}
            >
              {generating ? "در حال تولید..." : "+ اجرای فوری هوش مصنوعی"}
            </button>
            <button onClick={fetchQueue} style={{ padding: "10px 16px", background: "#1e293b", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>
              بروزرسانی لیست
            </button>
          </div>
        </div>

        {statusMsg && (
          <div style={{ background: "#0f172a", border: "1px solid #38bdf8", color: "#38bdf8", padding: 14, borderRadius: 8, marginBottom: 20 }}>
            {statusMsg}
          </div>
        )}

        {loading && <p style={{ color: "#38bdf8" }}>در حال دریافت گزارش‌های هوش مصنوعی...</p>}

        {items.length === 0 && !loading && (
          <p style={{ color: "#94a3b8" }}>هنوز گزارشی در صف انتظار ثبت نشده است. روی دکمه آبی «+ اجرای فوری هوش مصنوعی» در بالا کلیک کنید.</p>
        )}

        {items.map((item) => (
          <div key={item.id} style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: 20, marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ color: "#38bdf8", fontWeight: "bold", fontSize: 13 }}>{item.agent_role}</span>
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: 20,
                  fontSize: 12,
                  background: item.status === "approved" ? "#065f46" : item.status === "rejected" ? "#7f1d1d" : "#78350f",
                }}
              >
                {item.status === "pending" ? "در انتظار تایید شما" : item.status === "approved" ? "تایید و منتشر شد" : "رد شد"}
              </span>
            </div>

            <h3 style={{ margin: "0 0 12px 0" }}>{item.title}</h3>
            <div style={{ background: "#050a14", padding: 14, borderRadius: 8, whiteSpace: "pre-wrap", lineHeight: 1.6, fontSize: 14, color: "#cbd5e1", marginBottom: 16 }}>
              {item.content?.text}
            </div>

            {item.status === "pending" && (
              <div style={{ display: "flex", gap: 12 }}>
                <button
                  onClick={() => handleDecision(item.id, "approved")}
                  style={{ padding: "10px 20px", background: "#10b981", color: "#fff", border: "none", borderRadius: 8, fontWeight: "bold", cursor: "pointer" }}
                >
                  تایید و انتشار در سایت
                </button>
                <button
                  onClick={() => handleDecision(item.id, "rejected")}
                  style={{ padding: "10px 20px", background: "#ef4444", color: "#fff", border: "none", borderRadius: 8, fontWeight: "bold", cursor: "pointer" }}
                >
                  رد کردن
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
