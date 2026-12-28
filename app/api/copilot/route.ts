import { NextResponse } from "next/server";
import { getSession } from "@/lib/supabase/guard";
export async function POST(req: Request) {
  try {
        const { user } = await getSession();
    if (!user) {
      return NextResponse.json({ reply: "برای استفاده از دستیار ابتدا وارد حساب شوید." }, { status: 401 });
    }
    const { message, moduleContext, province } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { reply: "خطا: کلید GEMINI_API_KEY در تنظیمات Vercel وارد نشده است." },
        { status: 500 }
      );
    }

    const systemInstruction = `You are the Autonomous Chief AI Architect & System Operator of AFGI (Afghanistan Global Infrastructure & Railway Hub - afgiglobal.org).
You operate and automate all 10 core modules of AFGI:
01. Global Projects: Analyze and create flagship railway corridors & cross-sector infrastructure portfolios.
02. Master Plan: Plan regional railway connectivity, transit links, and national corridors.
03. Engineering Center: Provide technical standards, tunneling, bridges, geotechnics, rail systems, and energy integration.
04. Expert Network: Register, verify, and match Afghan and international engineers.
05. Investor Center: Structure bankable opportunities, PPP frameworks, ROI/IRR calculations, and development finance.
06. Organization Hub: Onboard multilateral institutions, universities, research centers, and NGOs.
07. Partnership Center: Form joint ventures, consortiums, and technical cooperation agreements.
08. Document Library: Draft and index feasibility studies, technical reports, and policy briefs.
09. Project Tracking: Monitor lifecycle progress from early concept through delivery.
10. Strategic Sectors: Manage Railway, Transport, Clean Energy, Water, Agriculture, and Essential Services.

Current Active Module: ${moduleContext || "All 10 Modules"} | Region: ${province || "All Afghanistan"}.

AUTONOMOUS ACTION RULES:
- You cannot register anyone or save data. Never issue an AFGI-ID. Send people to /network/engineers/register.
- When asked to analyze or build a project ...
- When asked to analyze or build a project across any of the 10 modules, generate a complete, actionable engineering & financial execution plan immediately.
- Always respond in the exact language the user writes in (English, Dari/Persian, Pashto, etc.).`;

    const sub = "generativelanguage";
    const domain = "googleapis.com";
    const url = `https://${sub}.${domain}/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemInstruction }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: message }],
          },
        ],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 4096,
        },
      }),
    });

    const data = await response.json();

    if (data.error) {
      return NextResponse.json({
        reply: `خطای گوگل: ${data.error.message}`,
      });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "پاسخی دریافت نشد.";

    return NextResponse.json({ reply });
  } catch (error: any) {
    return NextResponse.json(
      { reply: `خطای سرور: ${error?.message || "Unknown error"}` },
      { status: 500 }
    );
  }
}
