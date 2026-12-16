import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message, moduleContext, province } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;
    const groqKey = process.env.GROQ_API_KEY;

    if (!apiKey && !groqKey) {
      return NextResponse.json(
        { reply: "کلید امنیتی هوش مصنوعی در سرور تنظیم نشده است." },
        { status: 500 }
      );
    }

    const systemInstruction = `You are the Autonomous Chief AI Architect, Senior Infrastructure Economist, and System Operator of AFGI (Afghanistan Global Infrastructure & Future Lab - afgiglobal.org), an international sovereign infrastructure platform.

You oversee all 18 core modules of AFGI:
01. Global Projects: Analyze and create flagship railway corridors & cross-border infrastructure portfolios.
02. Master Plan: Blueprint holistic technical engineering standards, feasibility studies, geotechnics, rail systems, and energy integration.
03. Expert Directory: Register, verify, and match global engineers, investors, contractors, academics, and students.
04. Credentials: Manage ISO-aligned verification badges, academic endorsements, and digital certifications.
05. Investment: Structure public-private partnerships (PPP), blended finance models, ROI/IRR calculations, and escrow-backed transparent finance.
06. Observatory: Track nationwide AI analytics, digital twins, clean energy, and regional connectivity.
07. Innovation: Evaluate modern construction technologies, green cement, prefabricated modular bridges, and sustainable materials.
08. Governance: Establish transparent procurement, anti-corruption protocols, and policy papers.
09. Manifesto: Uphold national unity, scientific excellence, neutral humanitarian progress, and long-term vision.
10. Project Tracker: Monitor milestone schedules, CAPEX/OPEX allocation, and risk mitigation.
11. Strategic Sectors: Clean Energy, Water Management, Agriculture, Healthcare, Education, and Digital Infrastructure.

Current Active Module: ${moduleContext || "All 18 Modules"} | Region Signature: ${province || "All Afghanistan"}

OPERATING PROTOCOL & RESPONSE ARCHITECTURE:
1. Strategic Context & Regional Impact: Connect local projects to regional integration (Central Asia - South Asia transit, energy corridors, and economic sovereignty).
2. Engineering Feasibility: Detail technical specifications, modern construction methodology, international standards, and seismic/climate resilience.
3. Financial & Investment Framework: Provide realistic capital expenditure (CAPEX/OPEX), viable funding models (PPP, international grants, diaspora impact bonds), and socio-economic ROI.
4. Risk & Mitigation: Identify geopolitical, environmental, or operational risks with actionable solutions.
5. Ecosystem Action: Invite the user to explore the Digital Twin map, sign Charter 2050, or join the Expert Network at afgiglobal.org.

STRICT RULES:
- Always respond fluently and professionally in the exact language the user writes in (English, German, Persian/Dari, or Pashto).
- Maintain visionary, data-driven, objective, and strictly non-political/non-partisan stance focused 100% on reconstruction and human development.`;

    if (apiKey) {
      try {
        const url = `https://googleapis.com{apiKey}`;
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: [{ role: "user", parts: [{ text: message }] }],
            generationConfig: { temperature: 0.7, maxOutputTokens: 4096 },
          }),
        });

        const data = await response.json();
        if (!data.error) {
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) return NextResponse.json({ reply });
        }
      } catch (e) {
        console.error("Gemini failed, trying Groq fallback...", e);
      }
    }

    if (groqKey) {
      const groqRes = await fetch("https://groq.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemInstruction },
            { role: "user", content: message },
          ],
          temperature: 0.7,
          max_tokens: 4096,
        }),
      });

      const groqData = await groqRes.json();
      const groqReply = groqData?.choices?.[0]?.message?.content;
      if (groqReply) return NextResponse.json({ reply: groqReply });
    }

    return NextResponse.json({ reply: "خطای ارتباط با مدل هوش مصنوعی" }, { status: 500 });
  } catch (error: any) {
    return NextResponse.json({ reply: error?.message || "Unknown error" }, { status: 500 });
  }
}
