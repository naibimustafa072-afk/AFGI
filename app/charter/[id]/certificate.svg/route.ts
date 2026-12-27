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
  if (!uuidPattern.test(id) || !isSupabaseConfigured()) return new NextResponse(null, { status: 404 });

  const requestedLocale = new URL(request.url).searchParams.get("lang");
  const locale: Locale = localeCodes.includes(requestedLocale as Locale) ? requestedLocale as Locale : "en";
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("charter_signatories")
    .select("id, full_name, discipline, country_code")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(`Could not verify the Vision 2040 certificate: ${error.message}`);
  if (!data) return new NextResponse(null, { status: 404 });

  const displayNames = new Intl.DisplayNames([locale], { type: "region" });
  const rtl = locale === "fa-AF" || locale === "ps" || locale === "ar";
  const title = escapeXml(translate(locale, "certificate_title"));
  const overline = escapeXml(translate(locale, "certificate_overline"));
  const awarded = escapeXml(translate(locale, "certificate_awarded_to"));
  const supporter = escapeXml(translate(locale, "certificate_supporter_role"));
  const message = escapeXml(translate(locale, "certificate_charter_message"));
  const name = escapeXml(data.full_name);
  const discipline = escapeXml(data.discipline);
  const country = escapeXml(displayNames.of(data.country_code) ?? data.country_code);
  const direction = rtl ? "rtl" : "ltr";
  const anchor = rtl ? "end" : "start";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="600" viewBox="0 0 1000 600" role="img" aria-labelledby="title description" lang="${locale}" direction="${direction}"><title id="title">${title}</title><desc id="description">${name} · ${discipline} · ${country}</desc><rect width="1000" height="600" rx="18" fill="#173a30"/><rect x="22" y="22" width="956" height="556" rx="12" fill="none" stroke="#c9dca2" stroke-width="2"/><circle cx="500" cy="142" r="44" fill="none" stroke="#c9dca2" stroke-width="2"/><text x="500" y="151" text-anchor="middle" fill="#fffefa" font-family="Arial,sans-serif" font-size="26" font-weight="700">AFGI</text><text x="500" y="225" text-anchor="middle" fill="#c9dca2" font-family="Arial,sans-serif" font-size="16" letter-spacing="2">${overline}</text><text x="500" y="277" text-anchor="middle" fill="#fffefa" font-family="Arial,sans-serif" font-size="22">${awarded}</text><text x="500" y="343" text-anchor="middle" fill="#fffefa" font-family="Arial,sans-serif" font-size="38" font-weight="700">${name}</text><text x="500" y="386" text-anchor="middle" fill="#d2ded5" font-family="Arial,sans-serif" font-size="20">${supporter}</text><text x="500" y="427" text-anchor="middle" fill="#c9dca2" font-family="Arial,sans-serif" font-size="17">${discipline} · ${country}</text><text x="500" y="490" text-anchor="middle" fill="#d2ded5" font-family="Arial,sans-serif" font-size="15">${message}</text><text x="${rtl ? 950 : 50}" y="540" text-anchor="${anchor}" fill="#c9dca2" font-family="Arial,sans-serif" font-size="12">AFGIGLOBAL.ORG/CHARTER/${id.slice(0, 8).toUpperCase()}</text></svg>`;

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=3600",
      "X-Content-Type-Options": "nosniff"
    }
  });
}
