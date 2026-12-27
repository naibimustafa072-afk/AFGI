"use client";

import { useEffect, useState } from "react";
import styles from "./AFGIControl.module.css";

const sectors = [
{ icon: "⚡", title: "انرژی و برق", en: "ENERGY & POWER", desc: "زیرساخت انرژی، تولید برق و شبکه انتقال", status: "آماده اتصال" },
{ icon: "🚆", title: "راه‌آهن ملی", en: "NATIONAL RAILWAY", desc: "شبکه ریلی، مسیرهای ترانزیتی و حمل‌ونقل", status: "آماده اتصال" },
{ icon: "🛣️", title: "جاده‌ها و زیرساخت", en: "ROADS & INFRASTRUCTURE", desc: "راه‌های ملی، پل‌ها و پروژه‌های عمرانی", status: "آماده اتصال" },
{ icon: "🌍", title: "سرمایه‌گذاری", en: "INVESTMENT CENTER", desc: "پروژه‌ها، فرصت‌های اقتصادی و سرمایه‌گذاران", status: "آماده اتصال" },
];

export default function AFGIControl() {
const [api, setApi] = useState("در حال بررسی");
const [ai, setAi] = useState("در انتظار اتصال");
const [model, setModel] = useState("qwen3:4b");
const [prompt, setPrompt] = useState("");
const [answer, setAnswer] = useState("");
const [busy, setBusy] = useState(false);
const [events, setEvents] = useState<string[]>([]);

useEffect(() => {
let active = true;

async function check() {
try {
const response = await fetch("/api/multi-ai", { cache: "no-store" });
if (!response.ok) throw new Error("API unavailable");
const data = await response.json();
if (!active) return;
setApi("API پاسخ می‌دهد");
setModel(data.model || "qwen3:4b");
} catch {
if (active) setApi("اتصال برقرار نیست");
}
}

check();
const timer = setInterval(check, 15000);
return () => {
active = false;
clearInterval(timer);
};
}, []);

async function askAI() {
if (!prompt.trim() || busy) return;
setBusy(true);
setAnswer("");
setAi("در حال بررسی درخواست");

try {
const response = await fetch("/api/multi-ai", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({
province: "Afghanistan",
prompt: prompt.trim(),
}),
});

const data = await response.json();
if (!response.ok) throw new Error(data.error || "خطا در اتصال به هوش مصنوعی");

setAnswer(data.analysis || "پاسخی دریافت نشد.");
setAi("پاسخ واقعی دریافت شد");
setEvents(old => [
``${new Date().toLocaleString("fa-IR")} — درخواست هوش مصنوعی انجام شد`,
...old
 ].slice(0, 8));
} catch (error) {
setAi("اتصال ناموفق");
setAnswer(error instanceof Error ? error.message : "خطای نامشخص");
} finally {
setBusy(false);
}
}

return (
<main className={styles.page}>
<header className={styles.header}>
<a className={styles.brand} href="/">AFGI<span>GLOBAL</span></a>
<nav>
<a href="#command">فرماندهی</a>
<a href="#ai">هوش مصنوعی</a>
<a href="#sectors">بخش‌های ملی</a>
</nav>
<span className={styles.headerStatus}>● SYSTEM INTERFACE</span>
</header>

<section className={styles.hero}>
<div className={styles.eyebrow}>AFGHANISTAN · GLOBAL INTELLIGENCE PLATFORM</div>
<h1>مرکز هوشمند <span>افغانستان</span></h1>
<p>یک مرکز یکپارچه برای تحلیل، مدیریت و توسعه زیرساخت‌ها و اقتصاد افغانستان.</p>
<div className={styles.heroActions}>
<a href="#command">ورود به مرکز فرماندهی ↓</a>
<a href="#ai" className={styles.secondary}>مرکز هوش مصنوعی</a>
</div>
</section>

<section id="command" className={styles.section}>
<div className={styles.sectionHead}>
<div>
<div className={styles.eyebrow}>02 / COMMAND CENTER</div>
<h2>مرکز فرماندهی</h2>
<p>نمای کلی افغانستان و وضعیت اتصال سیستم‌ها</p>
</div>
<span className={styles.live}>● وضعیت اتصال</span>
</div>

<div className={styles.commandGrid}>
<div className={styles.mapCard}>
<div className={styles.mapTitle}>نقشه افغانستان</div>
<div className={styles.mapFrame}>
<iframe
title="نقشه افغانستان"
src="https://www.openstreetmap.org/export/embed.html?bbox=60.5%2C28%2C75.5%2C38.8&layer=mapnik"
loading="lazy"
/>
</div>
<small>نقشه جغرافیایی؛ هنوز به داده‌های زنده ولایات متصل نیست.</small>
</div>

<div className={styles.statusPanel}>
<h3>وضعیت سیستم‌ها</h3>
<div className={styles.statusRow}>
<span>مرکز وب AFGI</span><b>{api}</b>
</div>
<div className={styles.statusRow}>
<span>هوش مصنوعی</span><b>{ai}</b>
</div>
<div className={styles.statusRow}>
<span>مدل انتخاب‌شده</span><b>{model}</b>
</div>
<div className={styles.statusRow}>
<span>پایگاه اطلاعاتی</span><b>متصل نشده</b>
</div>
<div className={styles.notice}>
اطلاعات زنده انرژی، راه‌آهن و جاده‌ها پس از اتصال منابع رسمی نمایش داده می‌شوند.
</div>
</div>
</div>

<div className={styles.metrics}>
<div><strong>۳۴</strong><span>ولایت افغانستان</span></div>
<div><strong>۰</strong><span>منبع داده زنده متصل</span></div>
<div><strong>۰</strong><span>هشدار تأییدشده</span></div>
<div><strong>API</strong><span>وضعیت رابط برنامه‌نویسی</span></div>
</div>
</section>

<section id="ai" className={styles.section}>
<div className={styles.sectionHead}>
<div>
<div className={styles.eyebrow}>03 / ARTIFICIAL INTELLIGENCE</div>
<h2>مرکز هوش مصنوعی</h2>
<p>ارسال درخواست به API هوش مصنوعی AFGI</p>
</div>
<span className={styles.aiTag}>AI CORE</span>
</div>

<div className={styles.aiPanel}>
<div className={styles.aiInfo}>
<div className={styles.aiOrb}>✧</div>
<h3>AFGI INTELLIGENCE</h3>
<p>مدل پیش‌فرض: {model}</p>
<p>وضعیت: {ai}</p>
</div>
<div className={styles.aiChat}>
<label htmlFor="prompt">درخواست یا سؤال خود را بنویسید</label>
<textarea
id="prompt"
value={prompt}
onChange={e => setPrompt(e.target.value)}
placeholder="مثلاً وضعیت و ظرفیت توسعه انرژی افغانستان را تحلیل کن..."
/>
<button onClick={askAI} disabled={busy || !prompt.trim()}>
{busy ? "در حال پردازش..." : "ارسال به هوش مصنوعی"}
</button>
{answer && <div className={styles.answer}><b>پاسخ هوش مصنوعی</b><p>{answer}</p></div>}
</div>
</div>
<div className={styles.notice}>
برای اجرای واقعی مدل محلی، سرور Ollama باید از طریق بک‌اند امن در دسترس API باشد.
وجود API به‌تنهایی به معنی اتصال Ollama نیست.
</div>
</section>

<section id="sectors" className={styles.section}>
<div className={styles.sectionHead}>
<div>
<div className={styles.eyebrow}>04 / NATIONAL & ECONOMIC SECTORS</div>
<h2>بخش‌های ملی و اقتصادی</h2>
<p>پایه‌های توسعه و پیشرفت افغانستان</p>
</div>
</div>

<div className={styles.sectorGrid}>
{sectors.map((sector) => (
<article className={styles.sectorCard} key={sector.en}>
<div className={styles.sectorIcon}>{sector.icon}</div>
<div className={styles.eyebrow}>{sector.en}</div>
<h3>{sector.title}</h3>
<p>{sector.desc}</p>
<span className={styles.pending}>● {sector.status}</span>
</article>
))}
</div>
</section>

<section className={styles.section}>
<div className={styles.sectionHead}>
<div>
<div className={styles.eyebrow}>SYSTEM ACTIVITY</div>
<h2>گزارش فعالیت‌ها</h2>
</div>
</div>
<div className={styles.activity}>
{events.length ? events.map((event, index) => <p key={index}>● {event}</p>) : <p>هنوز گزارشی از عملیات واقعی ثبت نشده است.</p>}
</div>
</section>

<footer className={styles.footer}>
<b>AFGI GLOBAL</b>
<span>Building a smarter future for Afghanistan.</span>
<span>© {new Date().getFullYear()} AFGI GLOBAL</span>
</footer>
</main>
);
}
