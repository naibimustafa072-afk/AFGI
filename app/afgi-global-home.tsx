"use client";

import { useState } from "react";

const modules = [
  ["01", "⚡", "ENERGY & POWER", "انرژی و برق", "توسعه منابع انرژی و شبکه برق افغانستان"],
  ["02", "🚆", "NATIONAL RAILWAY", "راه‌آهن ملی", "اتصال افغانستان به مسیرهای تجاری منطقه"],
  ["03", "🛣", "ROADS & INFRASTRUCTURE", "جاده‌ها و زیرساخت", "برنامه‌ریزی شبکه راه‌ها و پروژه‌های ملی"],
  ["04", "◇", "INVESTMENT CENTER", "مرکز سرمایه‌گذاری", "فرصت‌های اقتصادی و توسعه پروژه‌ها"]
];

export default function AFGIGlobalHome() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("بررسی نشده");

  async function askAI() {
    if (!prompt.trim() || busy) return;
    setBusy(true);
    setAnswer("");

    try {
      const response = await fetch("/api/multi-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ province: "Kabul", prompt })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "خطا در اتصال");
      }

      setAnswer(data.analysis);
      setStatus("پاسخ واقعی دریافت شد");
    } catch (error) {
      setStatus("اتصال ناموفق");
      setAnswer(error instanceof Error ? error.message : "خطای نامشخص");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="afgi">
      <style>{`
        .afgi{--gold:#e5c27b;--muted:#91a5bd;min-height:100vh;background:#050b15;color:#edf4ff;font-family:Arial,sans-serif;overflow:hidden}
        .afgi *{box-sizing:border-box}
        .afgi a{color:inherit;text-decoration:none}
        .afgi header{height:82px;padding:0 6%;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263449;background:#080f1c}
        .afgi .logo{font-size:24px;font-weight:900;letter-spacing:3px}
        .afgi .logo span,.afgi .gold{color:var(--gold)}
        .afgi nav{display:flex;gap:24px;font-size:12px;color:#aab8ca}
        .afgi .tag{font-size:10px;letter-spacing:2px;color:var(--gold)}
        .afgi .hero{position:relative;min-height:650px;display:grid;grid-template-columns:1.2fr 1fr;align-items:center;padding:60px 7%;background:radial-gradient(ellipse at 75% 45%,#173452,#091526 40%,#050b15 75%)}
        .afgi .hero h1{font-size:clamp(42px,6vw,82px);line-height:1.2;margin:25px 0}
        .afgi .hero p{color:#a7b8cc;font-size:17px;line-height:2;max-width:560px}
        .afgi .actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:35px}
        .afgi .btn{display:inline-block;background:var(--gold);color:#101827;padding:15px 25px;border:0;border-radius:6px;font-weight:bold;cursor:pointer}
        .afgi .outline{background:transparent;color:var(--gold);border:1px solid #8a744a}
        .afgi .earth{position:relative;width:min(100%,480px);aspect-ratio:1;border:1px solid #3e6c8c;border-radius:50%;background:radial-gradient(circle at 38% 30%,#477797,#16334d 40%,#091727 72%);box-shadow:0 0 75px #1a527a88;overflow:hidden}
        .afgi .earth svg{width:100%;height:100%;opacity:.8}
        .afgi .orbit{position:absolute;inset:10%;border:1px dashed #e5c27b77;border-radius:50%;transform:rotate(-25deg) scaleY(.65)}
        .afgi .earthLabel{position:absolute;bottom:15%;left:10%;color:var(--gold);font-size:12px;letter-spacing:3px}
        .afgi section{padding:85px 7%;border-top:1px solid #1d2b40}
        .afgi h2{font-size:clamp(30px,4vw,48px);margin:14px 0}
        .afgi .sub{color:var(--muted);line-height:1.8}
        .afgi .grid2{display:grid;grid-template-columns:1.6fr 1fr;gap:22px;margin-top:35px}
        .afgi .panel,.afgi .sector{background:linear-gradient(145deg,#101d30,#0a1422);border:1px solid #263a54;border-radius:12px;padding:23px}
        .afgi iframe{width:100%;height:400px;border:0;border-radius:8px;margin-top:15px}
        .afgi .row{display:flex;justify-content:space-between;gap:10px;padding:18px 0;border-bottom:1px solid #26364a;font-size:13px}
        .afgi .row span{color:var(--muted)}
        .afgi .row b{color:var(--gold)}
        .afgi .notice{margin-top:20px;padding:15px;background:#17253a;border-right:3px solid var(--gold);color:#aab8ca;font-size:12px;line-height:1.8}
        .afgi textarea{width:100%;min-height:130px;padding:15px;background:#070e1b;color:white;border:1px solid #354c69;border-radius:8px;font:inherit;resize:vertical;margin:15px 0}
        .afgi button:disabled{opacity:.5;cursor:not-allowed}
        .afgi .answer{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.9;margin-top:20px}
        .afgi .sectors{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:35px}
        .afgi .sector{transition:.25s}
        .afgi .sector:hover{transform:translateY(-7px);border-color:var(--gold)}
        .afgi .number{display:flex;justify-content:space-between;color:var(--gold);font-size:13px}
        .afgi .symbol{font-size:40px;margin:25px 0}
        .afgi .sector h3{font-size:21px}
        .afgi .sector p{color:var(--muted);font-size:13px;line-height:1.8}
        .afgi footer{padding:35px 7%;display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap;color:var(--muted);font-size:12px}
        @media(max-width:850px){.afgi .hero,.afgi .grid2{grid-template-columns:1fr}.afgi .sectors{grid-template-columns:repeat(2,1fr)}.afgi .earth{margin:auto}.afgi nav{display:none}}
        @media(max-width:500px){.afgi .hero{padding:55px 6%}.afgi section{padding:55px 6%}.afgi .sectors{grid-template-columns:1fr}.afgi iframe{height:280px}.afgi .earth{width:90%}}
      `}</style>

      <header>
        <a href="/" className="logo">AFGI<span>GLOBAL</span></a>
        <nav>
          <a href="#command">COMMAND CENTER</a>
          <a href="#ai">AI CENTER</a>
          <a href="#national">NATIONAL SECTORS</a>
        </nav>
        <span className="tag">AFGHANISTAN 2040</span>
      </header>

      <div className="hero">
        <div>
          <div className="tag">THE FUTURE OF AFGHANISTAN STARTS HERE</div>
          <h1>آینده افغانستان<br/><span className="gold">از اینجا آغاز می‌شود</span></h1>
          <p>پلتفرم جهانی هوشمند برای توسعه افغانستان، مدیریت زیرساخت‌های ملی و ساختن آینده‌ای قدرتمند و دیجیتال.</p>
          <div className="actions">
            <a className="btn" href="#command">مرکز فرماندهی</a>
            <a className="btn outline" href="#ai">هوش مصنوعی AFGI</a>
          </div>
        </div>

        <div className="earth">
          <svg viewBox="0 0 400 400" fill="none">
            {[70,120,165].map(r=><circle key={r} cx="200" cy="200" r={r} stroke="#76a6c5" opacity=".3"/>)}
            {[50,100,150].map(y=><ellipse key={y} cx="200" cy="200" rx="195" ry={y} stroke="#76a6c5" opacity=".35"/>)}
            <path d="M75 100L120 80L155 100L170 135L150 170L120 165L105 200L75 180L55 140Z M175 65L245 55L270 90L320 95L345 140L310 160L290 145L265 185L225 165L205 130L175 110Z M170 180L220 175L250 210L235 265L205 315L175 270L155 225Z M275 280L325 270L345 305L300 330L270 310Z" fill="#70a8a0" opacity=".6" stroke="#a9d8d0"/>
            <circle cx="267" cy="145" r="7" fill="#e5c27b"/>
            <circle cx="267" cy="145" r="16" stroke="#e5c27b"/>
          </svg>
          <div className="orbit"/>
          <div className="earthLabel">AFGHANISTAN · CENTRAL ASIA</div>
        </div>
      </div>

      <section id="command">
        <div className="tag">02 / GLOBAL COMMAND CENTER</div>
        <h2>مرکز فرماندهی افغانستان</h2>
        <p className="sub">نقشه ملی، وضعیت اتصال سیستم‌ها و زیرساخت‌های افغانستان</p>

        <div className="grid2">
          <div className="panel">
            <div className="tag">AFGHANISTAN NATIONAL MAP</div>
            <iframe
              title="نقشه افغانستان"
              loading="lazy"
              src="https://openstreetmap.org"
            />
            <small className="sub">نقشه OpenStreetMap — داده‌های زنده ولایات هنوز متصل نیست.</small>
          </div>

          <div className="panel">
            <div className="tag">SYSTEM STATUS</div>
            <h3>وضعیت واقعی سیستم‌ها</h3>
            <div className="row"><span>رابط وب</span><b>در حال اجرا</b></div>
            <div className="row"><span>هوش مصنوعی</span><b>{status}</b></div>
            <div className="row"><span>داده‌های زنده</span><b>متصل نشده</b></div>
            <div className="row"><span>پایگاه اطلاعاتی</span><b>تأیید نشده</b></div>
            <div className="notice">گزارش‌های زنده پس از اتصال به منابع واقعی نمایش داده می‌شوند.</div>
          </div>
        </div>
      </section>

            <section id="ai">
        <div className="tag">03 / AFGI ARTIFICIAL INTELLIGENCE</div>
        <h2>مرکز هوش مصنوعی</h2>
        <p className="sub">تحلیل، برنامه‌ریزی و پاسخ‌گویی با مدل‌های هوش مصنوعی</p>

        <div className="grid2">
          <div className="panel">
            <div className="tag">AFGI INTELLIGENCE CORE</div>
            <h3>درخواست خود را بنویسید</h3>
            <textarea
              value={prompt}
              onChange={e=>setPrompt(e.target.value)}
              placeholder="مثلاً برای توسعه برق افغانستان یک برنامه بنویس..."
            />
            <button className="btn" disabled={busy || !prompt.trim()} onClick={askAI}>
              {busy ? "در حال پردازش..." : "ارسال به هوش مصنوعی"}
            </button>
            {answer && <div className="answer">{answer}</div>}
          </div>

          <div className="panel">
            <div className="tag">AI INFRASTRUCTURE</div>
            <h3>Ollama · Multi AI</h3>
            <div className="row"><span>مدل پیش‌فرض</span><b>qwen3:4b</b></div>
            <div className="row"><span>API</span><b>/api/multi-ai</b></div>
            <div className="row"><span>وضعیت</span><b>{status}</b></div>
            <div className="notice">اتصال واقعی فقط پس از پاسخ موفق بک‌اند Ollama تأیید می‌شود.</div>
          </div>
        </div>
      </section>

      <section id="national">
        <div className="tag">04 / NATIONAL & ECONOMIC DEVELOPMENT</div>
        <h2>بخش‌های ملی و اقتصادی</h2>
        <p className="sub">چهار پایه اصلی برای توسعه افغانستان</p>

        <div className="sectors">
          {modules.map(([number,icon,en,fa,desc])=>(
            <article className="sector" key={number}>
              <div className="number"><span>{number}</span><span>AFGI</span></div>
              <div className="symbol">{icon}</div>
              <div className="tag">{en}</div>
              <h3>{fa}</h3>
              <p>{desc}</p>
              <div className="notice">آماده اتصال</div>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <strong className="gold">AFGI GLOBAL</strong>
        <span>Building a smarter future for Afghanistan</span>
        <span>© AFGI GLOBAL</span>
      </footer>
    </main>
  );
}
