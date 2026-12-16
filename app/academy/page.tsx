import type { Metadata } from "next";
import AcademyContent from "@/components/academy-content";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Global Academy & Mentorship | AFGI",
  description: "Free online engineering webinars, workshops, mentorship, and open technical resources."
};

export const dynamic = "force-dynamic";

export default async function AcademyPage() {
  if (!isSupabaseConfigured()) return <AcademyContent configured={false} sessions={[]} />;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("public_academy_sessions")
    .select("*")
    .gte("starts_at", new Date().toISOString())
    .order("starts_at", { ascending: true })
    .limit(100);

  if (error) throw new Error(`Could not load Academy sessions: ${error.message}`);
  return <AcademyContent sessions={data ?? []} configured />;
}
