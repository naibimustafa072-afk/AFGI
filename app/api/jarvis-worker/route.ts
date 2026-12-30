import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const rule = " Do not invent facts, figures or project progress. Mark uncertain points and list sources the founder should check. Plain text, no markdown.";

const tasks = [
  { role: "Infrastructure analyst", type: "infrastructure_blueprint", title: "Infrastructure and corridor brief", prompt: "Write a short brief in English and Dari on transport and clean energy infrastructure options for Afghanistan." },
  { role: "Standards officer", type: "multilingual_digest", title: "Technical summary (EN / Dari / Pashto)", prompt: "Summarise modern earthquake resistant building principles for Afghanistan in English, Dari and Pashto." },
  { role: "Partnership analyst", type: "investment_model", title: "Cooperation model for rural solar", prompt: "Outline a transparent cooperation model for rural solar microgrids in Afghanistan, including risks. No return estimates." },
];

async function ask(prompt: string) {
  if (process.env.GROQ_API_KEY) {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
      body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages: [{ role: "user", content: prompt }] }),
    });
    if (res.ok) {
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content;
      if (text) return text as string;
    }
  }
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
  });
  if (!res.ok) throw new Error(`Gemini error ${res.status}`);
  const data = await res.json();
  return (data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "") as string;
}

export async function POST(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: "Supabase service key missing" }, { status: 500 });

  try {
    const task = tasks[new Date().getUTCDate() % tasks.length];
    const text = await ask(task.prompt + rule);
    if (!text) throw new Error("Empty AI response");

    const { error } = await createClient(url, key).from("ai_approval_queue").insert({
      agent_role: task.role,
      task_type: task.type,
      title: task.title,
      content: { text, generated_at: new Date().toISOString() },
      status: "pending",
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Unknown error" }, { status: 500 });
  }
}

export const GET = POST;
