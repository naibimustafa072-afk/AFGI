import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/supabase/guard";
import { POST } from "@/app/api/jarvis-worker/route";

export const dynamic = "force-dynamic";

async function decide(formData: FormData) {
  "use server";
  const { supabase, isAdmin } = await getSession();
  if (!supabase || !isAdmin) throw new Error("Not authorized");
  const status = formData.get("status") === "approved" ? "approved" : "rejected";
  await (supabase as any).from("ai_approval_queue").update({ status }).eq("id", String(formData.get("id")));
  revalidatePath("/admin/command-center");
}

async function generate() {
  "use server";
  if (!(await getSession()).isAdmin) throw new Error("Not authorized");
  await POST(new Request("http://internal", { method: "POST", headers: { authorization: `Bearer ${process.env.CRON_SECRET}` } }));
  revalidatePath("/admin/command-center");
}

export default async function CommandCenterPage() {
  const { supabase, user, isAdmin } = await getSession();
  if (!user) redirect("/auth/login?next=%2Fadmin%2Fcommand-center");
  if (!supabase || !isAdmin) return <main style={{ padding: 24 }}>دسترسی ندارید.</main>;

  const { data, error } = await (supabase as any)
    .from("ai_approval_queue").select("*").order("created_at", { ascending: false }).limit(50);

  return (
    <main dir="rtl" style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <h1>صف تأیید بنیان‌گذار</h1>
      <form action={generate}><button>ساخت گزارش تازه</button></form>
      {error && <p>خطا: {error.message}</p>}
      {(data ?? []).map((item: any) => (
        <article key={item.id} style={{ borderTop: "1px solid #334155", padding: "16px 0" }}>
          <h3>{item.title} ({item.status})</h3>
          <p style={{ whiteSpace: "pre-wrap" }}>{item.content?.text}</p>
          {item.status === "pending" && (
            <form action={decide}>
              <input type="hidden" name="id" value={item.id} />
              <button name="status" value="approved">تأیید</button>{" "}
              <button name="status" value="rejected">رد</button>
            </form>
          )}
        </article>
      ))}
    </main>
  );
}
