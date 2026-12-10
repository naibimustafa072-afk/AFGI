import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MemberProfileContent } from "@/components/registry-content";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type MemberPageProps = { params: Promise<{ id: string }> };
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

export async function generateMetadata({ params }: MemberPageProps): Promise<Metadata> {
  const { id } = await params;
  const profile = await getPublicProfile(id);
  if (!profile) return { title: "Contributor profile | AFGI" };

  return {
    title: `${profile.full_name} | AFGI Global Contributor`,
    description: `${profile.discipline} contributor from ${profile.country}, verified by the AFGI Global Contributor Network.`,
    openGraph: {
      title: `${profile.full_name} | AFGI Global Contributor`,
      description: `${profile.discipline} · ${profile.country}`,
      images: [`/member/${profile.id}/badge.svg`]
    }
  };
}

export default async function MemberProfilePage({ params }: MemberPageProps) {
  const { id } = await params;
  const profile = await getPublicProfile(id);
  if (!profile) notFound();

  return <MemberProfileContent profile={profile} />;
}
