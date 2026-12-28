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

function inline(text: string) {
  return text.split("**").map((part, i) => {
    const clean = part.replace(/\*/g, "");
    return i % 2 ? <strong key={i}>{clean}</strong> : clean;
  });
}

function Report({ text }: { text: string }) {
  const lines = text.replace(/<br\s*\/?>/g, " ").replace(/\$\\rightarrow\$/g, "→").split("\n");
  return (
    <>
      {lines.map((raw, i) => {
        const line = raw.trim();
        if (!line || /^[-*_|: ]+$/.test(line)) return null;
        if (line.startsWith("#")) return <h4 key={i} dir="auto">{inline(line.replace(/^#+\s*/, ""))}</h4>;
        if (/^[*-]\s+/.test(line)) return <p key={i} dir="auto" className="cc-li">• {inline(line.replace(/^[*-]\s+/, ""))}</p>;
        if (line.startsWith("|")) return <p key={i} dir="auto" className="cc-row">{inline(line.split("|").filter(Boolean).join(" — "))}</p>;
        return <p key={i} dir="auto">{inline(line)}</p>;
      })}
    </>
  );
}

const css = `
.cc{max-width:820px;margin:0 auto;padding:20px 14px;color:#e8eef6;line-height:1.9}
.cc h1{font-size:26px;margin:0 0 6px}
.cc article{background:#0f1d30;border:1px solid #274463;border-radius:14px;padding:16px;margin-top:16px}
.cc h3{font-size:18px;margin:0 0 8px;color:#6cc4ff}
.cc h4{font-size:16px;margin:18px 0 6px;color:#e0b65c}
.cc p{margin:6px 0;font-size:15px}
.cc summary{cursor:pointer;color:#9db4cc}
.cc .cc-li{padding-inline-start:12px}
.cc .cc-row{border-bottom:1px solid #274463;padding-bottom:6px}
.cc button{background:#2f7de1!important;color:#fff!important;border:0;border-radius:8px;padding:10px 22px;margin:8px 0 0 8px;font-size:15px}
.cc button.no{background:#8b2f3a!important}
.cc .note{background:#3a2e12;border-radius:10px;padding:10px 14px;font-size:14px}
`;

const labels: Record<string, string> = { pending: "در انتظار", approved: "تأیید شده", rejected: "رد شده" };

export default async function CommandCenterPage() {
  const { supabase, user, isAdmin } = await getSession();
  if (!user) redirect("/auth/login?next=%2Fadmin%2Fcommand-center");
  if (!supabase || !isAdmin) return <main style={{ padding: 24 }}>دسترسی ندارید.</main>;

  const { data, error } = await (supabase as any)
    .from("ai_approval_queue").select("*").order("created_at", { ascending: false }).limit(50);

  return (
    <main className="cc" dir="rtl">
      <style>{css}</style>
      <h1>صف تأیید بنیان‌گذار</h1>
      <p className="note">این متن‌ها ساختهٔ هوش مصنوعی‌اند. پیش از استفاده، ارقام و ادعاها را از منبع معتبر بررسی کنید.</p>
      <form action={generate}><button>ساخت گزارش تازه</button></form>
      {error && <p>خطا: {error.message}</p>}
      {(data ?? []).map((item: any) => (
        <article key={item.id}>
          <h3 dir="auto">{item.title}</h3>
          <p>وضعیت: {labels[item.status] ?? item.status}</p>
          <details>
            <summary>خواندن گزارش</summary>
            <Report text={String(item.content?.text ?? "")} />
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
