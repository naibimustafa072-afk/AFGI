import type { Metadata } from "next";
import { CharterPageContent } from "@/components/charter-content";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Vision 2040 Open Charter | AFGI",
  description: "Sign the Vision 2040 Open Charter and join a global community supporting sustainable development in Afghanistan."
};

export const dynamic = "force-dynamic";

export default async function CharterPage() {
  if (!isSupabaseConfigured()) return <CharterPageContent configured={false} countryCounts={[]} />;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("public_charter_country_counts")
    .select("*")
    .order("signatories", { ascending: false });

  if (error) throw new Error(`Could not load charter participation: ${error.message}`);
  return <CharterPageContent configured countryCounts={data ?? []} />;
}
