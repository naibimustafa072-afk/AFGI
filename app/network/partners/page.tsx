import type { Metadata } from "next";
import PartnerDirectoryContent from "@/components/partner-directory-content";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Partner Institutions | AFGI",
  description: "Meet international institutions and organizations collaborating on sustainable development in Afghanistan."
};

export const dynamic = "force-dynamic";

export default async function PartnerDirectoryPage() {
  if (!isSupabaseConfigured()) return <PartnerDirectoryContent configured={false} partners={[]} consortia={[]} />;
  const supabase = await createSupabaseServerClient();
  const [{ data, error }, { data: consortia, error: consortiumError }] = await Promise.all([
    supabase.from("public_partner_institutions").select("*").order("name").limit(100),
    supabase.from("public_project_consortia").select("*").order("updated_at", { ascending: false }).limit(100)
  ]);

  if (error) throw new Error(`Could not load approved partner institutions: ${error.message}`);
  if (consortiumError) throw new Error(`Could not load public consortium milestones: ${consortiumError.message}`);
  return <PartnerDirectoryContent configured partners={data ?? []} consortia={consortia ?? []} />;
}
