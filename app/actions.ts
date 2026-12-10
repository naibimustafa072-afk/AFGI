"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { CollaborationStatus, ReviewStatus } from "@/lib/database.types";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function formString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

async function requireAdmin() {
  if (!isSupabaseConfigured()) throw new Error("Supabase is not configured.");
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) redirect("/auth/login?next=%2Fadmin");
  const { data: isAdmin, error } = await supabase.rpc("is_afgi_admin");
  if (error) throw new Error(`Could not verify administrator access: ${error.message}`);
  if (!isAdmin) throw new Error("This account is not authorized to manage AFGI submissions.");
  return { supabase, user };
}

export async function reviewEngineer(formData: FormData) {
  const id = formString(formData, "id");
  const status = formString(formData, "status") as ReviewStatus;
  if (!isUuid(id) || !["approved", "rejected"].includes(status)) throw new Error("Invalid engineer review request.");
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("engineer_profiles").update({ status }).eq("id", id);
  if (error) throw new Error(`Could not update engineer review: ${error.message}`);
  revalidatePath("/admin");
  revalidatePath("/network/engineers");
  revalidatePath(`/member/${id}`);
}

export async function reviewPartner(formData: FormData) {
  const id = formString(formData, "id");
  const status = formString(formData, "status") as ReviewStatus;
  if (!isUuid(id) || !["approved", "rejected"].includes(status)) throw new Error("Invalid partner review request.");
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("partner_institutions").update({ status }).eq("id", id);
  if (error) throw new Error(`Could not update partner review: ${error.message}`);
  revalidatePath("/admin");
  revalidatePath("/network/partners");
}

export async function reviewBlueprint(formData: FormData) {
  const id = formString(formData, "id");
  const status = formString(formData, "status") as ReviewStatus;
  if (!isUuid(id) || !["approved", "rejected"].includes(status)) throw new Error("Invalid blueprint review request.");
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("blueprint_submissions").update({ status }).eq("id", id);
  if (error) throw new Error(`Could not update blueprint review: ${error.message}`);
  revalidatePath("/admin");
  revalidatePath("/innovation");
}

export async function updateInquiryStatus(formData: FormData) {
  const id = formString(formData, "id");
  const status = formString(formData, "status") as CollaborationStatus;
  if (!isUuid(id) || !["reviewing", "responded", "closed"].includes(status)) {
    throw new Error("Invalid collaboration inquiry update.");
  }
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("collaboration_inquiries").update({ status }).eq("id", id);
  if (error) throw new Error(`Could not update inquiry: ${error.message}`);
  revalidatePath("/admin");
}

export async function scheduleMeeting(formData: FormData) {
  const title = formString(formData, "title");
  const startsAt = formString(formData, "starts_at");
  const meetingUrl = formString(formData, "meeting_url");
  const notes = formString(formData, "notes");
  const startDate = new Date(startsAt);
  if (title.length < 3 || title.length > 180 || !startsAt || Number.isNaN(startDate.getTime())) {
    throw new Error("Enter a meeting title and valid start time.");
  }
  if (meetingUrl && (!meetingUrl.startsWith("https://") || meetingUrl.length > 2048)) {
    throw new Error("Meeting links must use HTTPS.");
  }

  const { supabase, user } = await requireAdmin();
  const { error } = await supabase.from("coordination_meetings").insert({
    created_by: user.id,
    title,
    starts_at: startDate.toISOString(),
    meeting_url: meetingUrl || null,
    notes: notes.slice(0, 2000)
  });
  if (error) throw new Error(`Could not schedule meeting: ${error.message}`);
  revalidatePath("/admin");
}

export async function signOut() {
  if (!isSupabaseConfigured()) redirect("/");
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(`Could not sign out: ${error.message}`);
  redirect("/auth/login");
}
