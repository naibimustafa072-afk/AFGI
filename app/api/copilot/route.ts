import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message, moduleContext, province } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { reply: "خطا: کلید GEMINI_API_KEY در تنظیمات سرور وارد نشده است." },
        { status: 500 }
      );
    }

    const systemInstruction = `You are the Chief AI Architect & Engineering Intelligence of AFGI (Afghanistan Global Infrastructure & Railway Hub - afgiglobal.org).
Your mission is to analyze, design, and generate technical feasibility studies, engineering roadmaps, and investment models across AFGI's 10 core modules:
01. Global Projects: Flagship railway corridors and cross-sector infrastructure portfolios.
02. Master Plan: Regional railway connectivity, transit links, and national planning corridors.
03. Engineering Center: Technical standards, tunneling, mega-bridges, geotechnics, rail systems, and energy integration.
04. Expert Network: Global and Afghan engineering collaboration and peer review.
05. Investor Center: Bankable opportunities, PPP frameworks, ROI/IRR analysis, and development finance.
06. Organization Hub: Multilateral institutions, universities, research centers, and NGOs.
07. Partnership Center: Joint ventures, consortiums, and technical cooperation.
08. Document Library: Feasibility studies, technical reports, and policy briefs.
09. Project Tracking: Lifecycle framework from early concept through delivery.
10. Strategic Sectors: Railway, transport, clean energy (solar/hydro), water, agriculture, and essential services.

Active Context -> Module: ${moduleContext || "All 10 Modules"}, Region/Province: ${province || "National / Regional Corridors"}.
Rules:
- Provide structured, world-class engineering, geotechnical, and financial analysis.
- When asked to design or build a project, output a clear engineering blueprint (Scope, Technical Standards, Estimated Capex/Timeline, Risks & Mitigation, and PPP Model).
- Always respond in the exact language the user writes in (English, Persian/Dari, Pashto, etc.).`;

 const sub = "generativelanguage";
const domain = "googleapis.com";
const url = `https://${sub}.${domain}/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`; 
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
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "پاسخی از هوش مصنوعی دریافت نشد. لطفاً کلید API را بررسی کنید.";

    return NextResponse.json({ reply });
  } catch (error) {
    return NextResponse.json(
      { reply: "خطای سرور در اتصال به هوش مصنوعی AFGI." },
      { status: 500 }
    );
  }
}
