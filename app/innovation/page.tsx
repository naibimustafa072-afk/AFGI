import type { Metadata } from "next";
import InnovationContent from "@/components/innovation-content";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Open Innovation Hub | AFGI",
  description: "Explore, submit, and support open-source infrastructure concepts for Afghanistan."
};

export const dynamic = "force-dynamic";

export default async function InnovationPage() {
  if (!isSupabaseConfigured()) return <InnovationContent configured={false} blueprints={[]} reviews={[]} credentials={[]} />;
  const supabase = await createSupabaseServerClient();
  const [{ data, error }, { data: reviews, error: reviewsError }, { data: credentials, error: credentialsError }] = await Promise.all([
    supabase.from("public_blueprint_showcase")
      .select("*")
      .order("vote_count", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(100),
    supabase.from("public_blueprint_peer_reviews").select("*").order("created_at", { ascending: false }).limit(500),
    supabase.from("public_credential_verifications").select("*").eq("kind", "blueprint_author").limit(500)
  ]);

  if (error) throw new Error(`Could not load open blueprints: ${error.message}`);
  if (reviewsError) throw new Error(`Could not load blueprint peer reviews: ${reviewsError.message}`);
  if (credentialsError) throw new Error(`Could not load public blueprint credentials: ${credentialsError.message}`);
  return <InnovationContent blueprints={data ?? []} configured reviews={reviews ?? []} credentials={credentials ?? []} />;
}
