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
  if (!isSupabaseConfigured()) return <InnovationContent configured={false} blueprints={[]} />;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("public_blueprint_showcase")
    .select("*")
    .order("vote_count", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) throw new Error(`Could not load open blueprints: ${error.message}`);
  return <InnovationContent blueprints={data ?? []} configured />;
}
