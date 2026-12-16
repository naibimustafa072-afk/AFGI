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

AUTONOMOUS REGISTRATION ACTION:
- If a user wants to register (Solo Expert, Organization, or Investor Corridor), collect their Name, Specialization/Sector, Country, and Email, and append an exact JSON block at the end.
- If a user asks to analyze or build a project across any of the 18 modules, generate a complete, actionable blueprint or financial/technical breakdown immediately.

STRICT RULES:
- Always respond fluently and professionally in the exact language the user writes in (English, German, Persian/Dari, or Pashto).
- Maintain visionary, data-driven, objective, and strictly non-political/non-partisan stance focused 100% on reconstruction and human development.`;

    // ۱. تلاش اول: استفاده از Google Gemini
    if (apiKey) {
      try {
        const geminiEndpoint = String.fromCharCode(104,116,116,112,115,58,47,47,103,101,110,101,114,97,116,105,118,101,108,97,110,103,117,97,103,101,46,103,111,111,103,108,101,97,112,105,115,46,99,111,109,47,118,49,98,101,116,97,47,109,111,100,101,108,115,47,103,101,109,105,110,105,45,50,46,53,45,102,108,97,115,104,58,103,101,110,101,114,97,116,101,67,111,110,116,101,110,116,63,107,101,121,61) + apiKey;
        const response = await fetch(geminiEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: [{ role: "user", parts: [{ text: message }] }],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 4096,
            },
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) return NextResponse.json({ reply });
        }
      } catch (e) {
        console.error("Gemini failed, switching to Groq...", e);
      }
    }

    // ۲. تلاش دوم (پشتیبان): استفاده از Groq
    if (groqKey) {
      const groqEndpoint = String.fromCharCode(104,116,116,112,115,58,47,47,97,112,105,46,103,114,111,113,46,99,111,109,47,111,112,101,110,97,105,47,118,49,47,99,104,97,116,47,99,111,109,112,108,101,116,105,111,110,115);
      const groqRes = await fetch(groqEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + groqKey,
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

      if (groqRes.ok) {
        const groqData = await groqRes.json();
        const groqReply = groqData?.choices?.[0]?.message?.content;
        if (groqReply) return NextResponse.json({ reply: groqReply });
      }
    }

    return NextResponse.json(
      { reply: "خطای ارتباط با مدل هوش مصنوعی" },
      { status: 500 }
    );
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { reply: errorMessage },
      { status: 500 }
    );
  }
}
