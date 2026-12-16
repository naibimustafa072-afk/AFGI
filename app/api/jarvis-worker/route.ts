import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    const cronSecret = process.env.CRON_SECRET || "afgi-autonomous-key";

    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      process.env.SUPABASE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json({ error: "Supabase credentials missing" }, { status: 500 });
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    const hour = new Date().getUTCHours();
    const tasks = [
      {
        role: "Chief Architect (Google Gemini)",
        type: "infrastructure_blueprint",
        title: "Strategic Infrastructure & Regional Corridor Brief",
        prompt:
          "Generate a concise, high-impact engineering and regional transit update for Afghanistan reconstruction (focusing on Trans-Afghan Railway, CASA-1000, or clean energy corridors) in English and Persian.",
        engine: "gemini",
      },
      {
        role: "Engineering & Translation Officer (Groq Llama 3)",
        type: "multilingual_digest",
        title: "Trilingual Technical Summary (EN / Dari / Pashto)",
        prompt:
          "Provide a short, professional summary on modern seismic-resistant infrastructure standards for Afghanistan in English, Persian (Dari), and Pashto.",
        engine: "groq",
      },
      {
        role: "PPP Investment Analyst (OpenRouter Multi-Model)",
        type: "investment_model",
        title: "PPP & Diaspora Impact Bond Opportunity",
        prompt:
          "Outline a transparent Public-Private Partnership (PPP) investment structure for solar microgrids in rural Afghanistan with estimated ROI and risk mitigation.",
        engine: "openrouter",
      },
    ];

    const selectedTask = tasks[hour % tasks.length];
    let aiOutput = "";

    // ۱. Google Gemini
    if (selectedTask.engine === "gemini" && process.env.GEMINI_API_KEY) {
      const geminiUrl =
        String.fromCharCode(
          104,116,116,112,115,58,47,47,103,101,110,101,114,97,116,105,118,101,108,97,110,103,117,97,103,101,46,103,111,111,103,108,101,97,112,105,115,46,99,111,109,47,118,49,98,101,116,97,47,109,111,100,101,108,115,47,103,101,109,105,110,105,45,50,46,53,45,102,108,97,115,104,58,103,101,110,101,114,97,116,101,67,111,110,116,101,110,116,63,107,101,121,61
        ) + process.env.GEMINI_API_KEY;
      const res = await fetch(geminiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: selectedTask.prompt }] }],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        aiOutput = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      }
    }

    // ۲. Groq (Llama 3.3 70B)
    if (!aiOutput && process.env.GROQ_API_KEY) {
      const groqUrl = String.fromCharCode(
        104,116,116,112,115,58,47,47,97,112,105,46,103,114,111,113,46,99,111,109,47,111,112,101,110,97,105,47,118,49,47,99,104,97,116,47,99,111,109,112,108,101,116,105,111,110,115
      );
      const res = await fetch(groqUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + process.env.GROQ_API_KEY,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "user", content: selectedTask.prompt }],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        aiOutput = data?.choices?.[0]?.message?.content || "";
      }
    }

    // ۳. OpenRouter
    if (!aiOutput && process.env.OPENROUTER_API_KEY) {
      const orUrl = String.fromCharCode(
        104,116,116,112,115,58,47,47,111,112,101,110,114,111,117,116,101,114,46,97,105,47,97,112,105,47,118,49,47,99,104,97,116,47,99,111,109,112,108,101,116,105,111,110,115
      );
      const res = await fetch(orUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + process.env.OPENROUTER_API_KEY,
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3.3-70b-instruct:free",
          messages: [{ role: "user", content: selectedTask.prompt }],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        aiOutput = data?.choices?.[0]?.message?.content || "";
      }
    }

    if (!aiOutput) {
      return NextResponse.json({ error: "All AI engines failed or keys missing" }, { status: 500 });
    }

    const { error: dbError } = await supabase.from("ai_approval_queue").insert([
      {
        agent_role: selectedTask.role,
        task_type: selectedTask.type,
        title: selectedTask.title,
        content: { text: aiOutput, generated_at: new Date().toISOString() },
        status: "pending",
      },
    ]);

    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      agent: selectedTask.role,
      status: "Saved to Admin Approval Queue",
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
