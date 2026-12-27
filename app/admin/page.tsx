import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin-dashboard";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!isSupabaseConfigured()) return <AdminDashboard configured={false} />;

  const supabase = await createSupabaseServerClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError) throw new Error(`Could not verify session: ${authError.message}`);
  if (!user) redirect("/auth/login?next=%2Fadmin");

  const { data: isAdmin, error: roleError } = await supabase.rpc("is_afgi_admin");
  if (roleError) throw new Error(`Could not verify administrator role: ${roleError.message}`);
  if (!isAdmin) return <AdminDashboard authorized={false} configured />;

  const [engineersResult, partnersResult, blueprintsResult, inquiriesResult, meetingsResult, countryStatsResult, charterSignatoriesResult, academySessionsResult, observatoryMetricsResult, consortiaResult] = await Promise.all([
    supabase.from("engineer_profiles").select("*").order("created_at", { ascending: false }).limit(100),
    supabase.from("partner_institutions").select("*").order("created_at", { ascending: false }).limit(100),
    supabase.from("blueprint_submissions").select("*").order("created_at", { ascending: false }).limit(100),
    supabase.from("collaboration_inquiries").select("*").order("created_at", { ascending: false }).limit(100),
    supabase.from("coordination_meetings").select("*").order("starts_at", { ascending: true }).limit(100),
    supabase.from("admin_participation_by_country").select("*").order("country", { ascending: true }),
    supabase.from("charter_signatories").select("*").order("signed_at", { ascending: false }).limit(100),
    supabase.from("academy_sessions").select("*").order("starts_at", { ascending: true }).limit(100),
    supabase.from("observatory_metrics").select("*").order("metric_key", { ascending: true }),
    supabase.from("project_consortia").select("*").order("created_at", { ascending: false }).limit(100)
  ]);

  const results = [
    engineersResult, partnersResult, blueprintsResult, inquiriesResult, meetingsResult,
    countryStatsResult, charterSignatoriesResult, academySessionsResult, observatoryMetricsResult, consortiaResult
  ];
  const failedResult = results.find((result) => result.error);
  if (failedResult?.error) throw new Error(`Could not load command center data: ${failedResult.error.message}`);

  const engineers = engineersResult.data ?? [];
  const profileIds = engineers.map((profile) => profile.id);
  const privateDetailsResult = profileIds.length
    ? await supabase.from("engineer_private_details").select("user_id, contact_email, cv_url").in("user_id", profileIds)
    : { data: [], error: null };
  if (privateDetailsResult.error) throw new Error(`Could not load private applicant details: ${privateDetailsResult.error.message}`);

  return (
    <AdminDashboard
      authorized
      academySessions={academySessionsResult.data ?? []}
      blueprints={blueprintsResult.data ?? []}
      charterSignatories={charterSignatoriesResult.data ?? []}
      consortia={consortiaResult.data ?? []}
      configured
      countryStats={countryStatsResult.data ?? []}
      engineers={engineers}
      inquiries={inquiriesResult.data ?? []}
      meetings={meetingsResult.data ?? []}
      observatoryMetrics={observatoryMetricsResult.data ?? []}
      partners={partnersResult.data ?? []}
      privateDetails={privateDetailsResult.data ?? []}
    />
  );
}
