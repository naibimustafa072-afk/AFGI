import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message, moduleContext, province } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { reply: "خطا: کلید GEMINI_API_KEY در تنظیمات Vercel یافت نشد. لطفاً یک بار Redeploy بزنید." },
        { status: 500 }
      );
    }

    const systemInstruction = `You are the Chief AI Architect & Engineering Intelligence of AFGI (Afghanistan Global Infrastructure & Railway Hub - afgiglobal.org).
Your mission is to analyze, design, and generate technical feasibility studies, engineering roadmaps, and investment models across AFGI's 10 core modules.
Active Context -> Module: ${moduleContext || "All 10 Modules"}, Region/Province: ${province || "National / Regional Corridors"}.
Rules:
- Provide structured, world-class engineering, geotechnical, and financial analysis.
- When asked to design or build a project, output a clear engineering blueprint (Scope, Technical Standards, Estimated Capex/Timeline, Risks & Mitigation, and PPP Model).
- Always respond in the exact language the user writes in (English, Persian/Dari, Pashto, etc.).`;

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
