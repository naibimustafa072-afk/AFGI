import type { Metadata } from "next";
import { EngineerDirectory } from "@/components/registry-content";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Global Engineer Registry | AFGI",
  description: "Discover approved engineering and research contributors in the AFGI global network."
};

export const dynamic = "force-dynamic";

export default async function EngineerDirectoryPage() {
  if (!isSupabaseConfigured()) return <EngineerDirectory configured={false} profiles={[]} />;

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("public_engineer_directory")
    .select("*")
    .order("full_name", { ascending: true })
    .limit(100);

  if (error) throw new Error(`Could not load the public engineer directory: ${error.message}`);

  return <EngineerDirectory configured profiles={data ?? []} />;
}
