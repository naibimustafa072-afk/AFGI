import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";
export const metadata = { title: "AFGI — Reports" };

const css = `
.rp{max-width:820px;margin:0 auto;padding:20px 14px;color:#e8eef6;line-height:1.9}
.rp h1{font-size:28px;margin:0}
.rp article{background:#0f1d30;border:1px solid #274463;border-radius:14px;padding:16px;margin-top:16px}
.rp h2{font-size:19px;color:#6cc4ff;margin:0}
.rp small{color:#9db4cc}
.rp summary{cursor:pointer;margin-top:8px}
.rp p{margin:4px 0;min-height:8px}
.rp .note{background:#3a2e12;border-radius:10px;padding:10px 14px;font-size:14px}
`;

export default async function ReportsPage() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  let reports: any[] = [];
  if (url && key) {
    const { data } = await createClient(url, key)
      .from("ai_approval_queue")
      .select("id,title,content,created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(30);
    reports = data ?? [];
  }

  return (
    <main className="rp">
      <style>{css}</style>
      <h1>گزارش‌ها · Reports</h1>
      <p className="note" dir="auto">این گزارش‌ها با هوش مصنوعی ساخته و توسط مدیر سایت تأیید شده‌اند. ممکن است اشتباه داشته باشند.<br />AI-generated, approved by the site operator. May contain errors.</p>
      {reports.length === 0 && <p dir="rtl">هنوز گزارشی منتشر نشده است.</p>}
      {reports.map((r) => (
        <article key={r.id}>
          <h2 dir="auto">{r.title}</h2>
          <small>{String(r.created_at).slice(0, 10)}</small>
          <details>
            <summary>خواندن · Read</summary>
            {String(r.content?.text ?? "").replace(/\*\*|^#+\s*/gm, "").split("\n").map((line, i) => (
              <p key={i} dir="auto">{line}</p>
            ))}
          </details>
        </article>
      ))}
    </main>
  );
}
