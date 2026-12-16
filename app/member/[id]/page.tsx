import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MemberProfileContent } from "@/components/registry-content";
import { translate } from "@/lib/i18n";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { localeCodes, type Locale } from "@/lib/translations";

type MemberPageProps = { params: Promise<{ id: string }>; searchParams: Promise<{ lang?: string }> };
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

async function getPublicProfile(id: string) {
  if (!uuidPattern.test(id) || !isSupabaseConfigured()) return null;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("public_engineer_directory")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(`Could not load contributor profile: ${error.message}`);
  return data;
}

async function getContributorCredentialId(id: string) {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("public_credential_verifications")
    .select("id")
    .eq("subject_user_id", id)
    .eq("kind", "contributor")
    .maybeSingle();
  if (error) throw new Error(`Could not load contributor credential: ${error.message}`);
  return data?.id ?? null;
}

export async function generateMetadata({ params, searchParams }: MemberPageProps): Promise<Metadata> {
  const { id } = await params;
  const profile = await getPublicProfile(id);
  const { lang } = await searchParams;
  const locale: Locale = localeCodes.includes(lang as Locale) ? lang as Locale : "en";
  if (!profile) return { title: translate(locale, "verified_contributor") };
  const country = new Intl.DisplayNames([locale], { type: "region" }).of(profile.country) ?? profile.country;
  const verifiedLabel = translate(locale, "verified_contributor");

  return {
    title: `${profile.full_name} | ${verifiedLabel}`,
    description: `${profile.discipline} · ${country} · ${verifiedLabel}`,
    openGraph: {
      title: `${profile.full_name} | ${verifiedLabel}`,
      description: `${profile.discipline} · ${country}`,
      images: [`/member/${profile.id}/badge.svg?lang=${locale}`]
    }
  };
}

export default async function MemberProfilePage({ params }: MemberPageProps) {
  const { id } = await params;
  const profile = await getPublicProfile(id);
  if (!profile) notFound();

  const credentialId = await getContributorCredentialId(id);
  return <MemberProfileContent profile={profile} credentialId={credentialId} />;
}
