import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CredentialPageContent from "@/components/credential-page-content";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type CredentialPageProps = { params: Promise<{ id: string }> };
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

async function getCredential(id: string) {
  if (!uuidPattern.test(id) || !isSupabaseConfigured()) return null;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("public_credential_verifications")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Could not verify contributor credential: ${error.message}`);
  return data;
}

export async function generateMetadata({ params }: CredentialPageProps): Promise<Metadata> {
  const { id } = await params;
  const credential = await getCredential(id);
  return { title: credential ? `${credential.display_name} | AFGI Credential` : "Credential verification | AFGI" };
}

export default async function CredentialPage({ params }: CredentialPageProps) {
  const { id } = await params;
  const credential = await getCredential(id);
  if (!credential) notFound();
  return <CredentialPageContent credential={credential} />;
}
