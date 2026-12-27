import type { Metadata } from "next";
import ObservatoryContent from "@/components/observatory-content";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Reconstruction Data Observatory | AFGI",
  description: "Explore source-attributed data about Afghanistan's infrastructure potential."
};

export const dynamic = "force-dynamic";

export default async function ObservatoryPage() {
  if (!isSupabaseConfigured()) return <ObservatoryContent metrics={[]} blueprintCount={0} />;
  const supabase = await createSupabaseServerClient();
  const [{ data, error }, blueprintResult] = await Promise.all([
    supabase.from("public_observatory_metrics").select("*").order("metric_key"),
    supabase.from("public_blueprint_showcase").select("id", { count: "exact", head: true })
  ]);

  if (error) throw new Error(`Could not load observatory metrics: ${error.message}`);
  if (blueprintResult.error) throw new Error(`Could not load approved blueprint count: ${blueprintResult.error.message}`);
  return <ObservatoryContent metrics={data ?? []} blueprintCount={blueprintResult.count ?? 0} />;
}
