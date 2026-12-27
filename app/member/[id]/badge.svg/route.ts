import { NextResponse } from "next/server";
import { translate } from "@/lib/i18n";
import { localeCodes, type Locale } from "@/lib/translations";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function escapeXml(value: string) {
  return value.replace(/[<>&"']/g, (character) => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;"
  })[character] || character);
}

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!uuidPattern.test(id) || !isSupabaseConfigured()) {
    return new NextResponse("Not found", { status: 404 });
  }
  const requestedLocale = new URL(request.url).searchParams.get("lang");
  const locale: Locale = localeCodes.includes(requestedLocale as Locale) ? requestedLocale as Locale : "en";

  const supabase = await createSupabaseServerClient();
  const { data: profile, error } = await supabase
    .from("public_engineer_directory")
    .select("id, full_name, discipline, country")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(`Could not verify contributor badge: ${error.message}`);
  if (!profile) return new NextResponse("Not found", { status: 404 });

  const name = escapeXml(profile.full_name);
  const discipline = escapeXml(profile.discipline);
  const country = escapeXml(profile.country);
  const title = escapeXml(translate(locale, "verified_contributor"));
  const contributorLabel = escapeXml(translate(locale, "badge_contributor"));
  const verifiedLabel = escapeXml(translate(locale, "badge_verified"));
  const rtl = locale === "fa-AF" || locale === "ps" || locale === "ar";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="180" viewBox="0 0 720 180" role="img" aria-labelledby="title description" lang="${locale}" direction="${rtl ? "rtl" : "ltr"}"><title id="title">${title}</title><desc id="description">${name}, ${discipline}, ${country}</desc><rect width="720" height="180" rx="8" fill="#173a30"/><circle cx="82" cy="90" r="44" fill="none" stroke="#c9dca2" stroke-width="2"/><circle cx="82" cy="90" r="33" fill="none" stroke="#c9dca2" stroke-opacity=".5"/><text x="82" y="95" text-anchor="middle" fill="#fffefa" font-family="Arial,sans-serif" font-size="16" font-weight="700">AFGI</text><text x="150" y="66" fill="#c9dca2" font-family="Arial,sans-serif" font-size="13" letter-spacing="2">${contributorLabel}</text><text x="150" y="102" fill="#fffefa" font-family="Arial,sans-serif" font-size="25" font-weight="700">${name}</text><text x="150" y="130" fill="#d2ded5" font-family="Arial,sans-serif" font-size="15">${discipline} · ${country}</text><text x="670" y="155" text-anchor="end" fill="#c9dca2" font-family="Arial,sans-serif" font-size="10">${verifiedLabel}</text></svg>`;

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=3600",
      "X-Content-Type-Options": "nosniff"
    }
  });
}
