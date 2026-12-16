import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CharterCertificateContent } from "@/components/charter-content";
import { translate } from "@/lib/i18n";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { localeCodes, type Locale } from "@/lib/translations";

type CharterCertificatePageProps = { params: Promise<{ id: string }>; searchParams: Promise<{ lang?: string }> };
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const dynamic = "force-dynamic";

export async function generateMetadata({ params, searchParams }: CharterCertificatePageProps): Promise<Metadata> {
  const { id } = await params;
  const { lang } = await searchParams;
  const locale: Locale = localeCodes.includes(lang as Locale) ? lang as Locale : "en";
  const title = translate(locale, "certificate_title");
  if (!uuidPattern.test(id) || !isSupabaseConfigured()) return { title };

  const supabase = await createSupabaseServerClient();
  const { data: profile, error } = await supabase.from("charter_signatories")
    .select("id, full_name, discipline, country_code")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Could not load charter certificate metadata: ${error.message}`);
  if (!profile) return { title };

  const description = `${profile.full_name} · ${profile.discipline} · ${new Intl.DisplayNames([locale], { type: "region" }).of(profile.country_code) ?? profile.country_code}`;
  return {
    title: `${profile.full_name} | ${title}`,
    description,
    openGraph: { title: `${profile.full_name} | ${title}`, description, images: [`/charter/${profile.id}/certificate.svg?lang=${locale}`] }
  };
}

export default async function CharterCertificatePage({ params }: CharterCertificatePageProps) {
  const { id } = await params;
  if (!uuidPattern.test(id) || !isSupabaseConfigured()) notFound();

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("charter_signatories")
    .select("id, full_name, discipline, country_code, signed_at")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(`Could not load the Vision 2040 credential: ${error.message}`);
  if (!data) notFound();
  return <CharterCertificateContent profile={data} />;
}
