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
  const res = await POST(new Request("http://internal", { method: "POST", headers: { authorization: `Bearer ${process.env.CRON_SECRET}` } }));
  const body = await res.json();
  redirect(`/admin/command-center?msg=${encodeURIComponent(res.ok ? "گزارش تازه ساخته شد" : body.error)}`);
}

const css = `
.cc{max-width:820px;margin:0 auto;padding:20px 14px;color:#e8eef6;line-height:1.9}
.cc h1{font-size:26px;margin:0 0 6px}
.cc article{background:#0f1d30;border:1px solid #274463;border-radius:14px;padding:16px;margin-top:16px}
.cc h3{font-size:18px;margin:0 0 8px;color:#6cc4ff}
.cc .text{white-space:pre-wrap;font-size:15px}
.cc summary{cursor:pointer;color:#9db4cc}
.cc button{background:#2f7de1!important;color:#fff!important;border:0;border-radius:8px;padding:10px 22px;margin:8px 0 0 8px;font-size:15px}
.cc button.no{background:#8b2f3a!important}
.cc .note{background:#3a2e12;border-radius:10px;padding:10px 14px;font-size:14px}
`;

const labels: Record<string, string> = { pending: "در انتظار", approved: "تأیید شده", rejected: "رد شده" };

export default async function CommandCenterPage({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams;
  const { supabase, user, isAdmin } = await getSession();
  if (!user) redirect("/auth/login?next=%2Fadmin%2Fcommand-center");
  if (!supabase || !isAdmin) return <main style={{ padding: 24 }}>دسترسی ندارید.</main>;

  const { data, error } = await (supabase as any)
    .from("ai_approval_queue").select("*").order("created_at", { ascending: false }).limit(50);

  return (
    <main className="cc" dir="rtl">
      <style>{css}</style>
      <h1>صف تأیید بنیان‌گذار</h1>
      {msg && <p className="note" dir="auto">{msg}</p>}
      <p className="note">این متن‌ها ساختهٔ هوش مصنوعی‌اند. پیش از استفاده، ارقام و ادعاها را بررسی کنید.</p>
      <form action={generate}><button>ساخت گزارش تازه</button></form>
      {error && <p>خطا: {error.message}</p>}
      {(data ?? []).map((item: any) => (
        <article key={item.id}>
          <h3 dir="auto">{item.title}</h3>
          <p>وضعیت: {labels[item.status] ?? item.status}</p>
          <details>
            <summary>خواندن گزارش</summary>
            <div className="text" dir="auto">{String(item.content?.text ?? "").replace(/\*\*|^#+\s*/gm, "")}</div>
          </details>
          {item.status === "pending" && (
            <form action={decide}>
              <input type="hidden" name="id" value={item.id} />
              <button name="status" value="approved">تأیید</button>
              <button className="no" name="status" value="rejected">رد</button>
            </form>
          )}
        </article>
      ))}
    </main>
  );
}
