"use client";

import React, { useCallback, useEffect, useState } from "react";
import styles from "./LiveIntelligence.module.css";

const provinces = [
"Kabul", "Herat", "Balkh", "Kandahar", "Nangarhar",
"Badakhshan", "Baghlan", "Bamyan", "Daykundi", "Farah",
"Faryab", "Ghazni", "Ghor", "Helmand", "Jawzjan",
"Khost", "Kunar", "Kunduz", "Laghman", "Logar",
"Nimroz", "Nuristan", "Paktia", "Paktika", "Panjshir",
"Parwan", "Samangan", "Sar-e Pol", "Takhar",
"Uruzgan", "Wardak", "Zabul", "Kapisa", "Badghis"
];

const navigation = [
{ name: "Overview", icon: "◈" },
{ name: "Infrastructure", icon: "⌘" },
{ name: "Energy & Power", icon: "ϟ" },
{ name: "Security Center", icon: "⬡" },
{ name: "Investor Center", icon: "◇" },
{ name: "AI Workflows", icon: "✧" },
{ name: "Analytics", icon: "▥" },
{ name: "Data Streams", icon: "⌁" },
{ name: "Automations", icon: "⚙" },
{ name: "Predictions", icon: "◉" },
{ name: "Alerts & Logs", icon: "⚠" }
];

type SystemHealth = {
core: boolean;
ai: boolean;
db: boolean;
};

export default function LiveIntelligence() {
const [activeTab, setActiveTab] = useState("Overview");
const [province, setProvince] = useState("Kabul");
const [aiReport, setAiReport] = useState(
"AFGI Intelligence Core is ready. Select a province to begin an analysis."
);
const [analyzing, setAnalyzing] = useState(false);
const [error, setError] = useState("");
const [health, setHealth] = useState<SystemHealth>({
core: false,
ai: false,
db: false
});

const triggerAutonomousAI = useCallback(async () => {
if (analyzing) return;

setAnalyzing(true);
setError("");

try {
const response = await fetch("/api/multi-ai", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({
province,
prompt:
Analyze infrastructure, energy, transportation, +
investment opportunities and development priorities +
for ${province}, Afghanistan. Return a factual report.`
})
});

if (!response.ok) {
throw new Error(AI API returned HTTP${response.status}`);
}

const data = await response.json();

if (!data.analysis || typeof data.analysis !== "string") {
throw new Error("Invalid AI API response.");
}

setAiReport(data.analysis);

setHealth({
core: true,
ai: true,
db: data.databaseConnected === true
});
} catch (err) {
setError(
err instanceof Error
? err.message
: "Unable to connect to AFGI AI."
);

setHealth({
core: false,
ai: false,
db: false
});
} finally {
setAnalyzing(false);
}
}, [province, analyzing]);

useEffect(() => {
const controller = new AbortController();

async function checkHealth() {
try {
const response = await fetch("/api/health", {
signal: controller.signal,
cache: "no-store"
});

if (!response.ok) return;

const data = await response.json();

setHealth({
core: data.core === true,
ai: data.ai === true,
db: data.db === true
});
} catch {
if (!controller.signal.aborted) {
setHealth({
core: false,
ai: false,
db: false
});
}
}
}

checkHealth();
const timer = window.setInterval(checkHealth, 15000);

return () => {
controller.abort();
window.clearInterval(timer);
};
}, []);

const operationalCount = Object.values(health).filter(Boolean).length;

return (
<main className={styles.dashboard}>
<aside className={styles.sidebar}>
<div>
<div className={styles.brand}>
<div className={styles.logo}>A</div>
<div>
<strong>AFGI GLOBAL</strong>
<small>QUANTUM INTELLIGENCE</small>
</div>
</div>

<div className={styles.navTitle}>COMMAND CENTER</div>

<nav className={styles.navigation}>
{navigation.map((item) => (
<button
key={item.name}
onClick={() => setActiveTab(item.name)}
className={
activeTab === item.name
? styles.navActive
: styles.navItem
}
>
<span>{item.icon}</span>
{item.name}
</button>
))}
</nav>
</div>

<div className={styles.aiBox}>
<div className={styles.aiHeading}>
<span className={styles.pulse} />
MULTI-AI CORE
</div>
<p>Intelligence Engine</p>
<small>Connected services are verified by API.</small>
<button
onClick={triggerAutonomousAI}
disabled={analyzing}
className={styles.syncButton}
>
{analyzing ? "PROCESSING..." : "RUN AI ANALYSIS"}
</button>
</div>

<div className={styles.sidebarFooter}>
AFGI GLOBAL © 2026
<br />
Intelligent Infrastructure Platform
</div>
</aside>

<section className={styles.main}>
<header className={styles.topbar}>
<div>
<div className={styles.eyebrow}>GLOBAL OPERATIONS / AFGANISTAN</div>
<h1>{activeTab}</h1>
</div>

<div className={styles.topActions}>
<span className={styles.status}>
<span className={styles.pulse} />
{operationalCount}/3 SERVICES ONLINE
</span>
<span className={styles.user}>ADMIN</span>
</div>
</header>

<section className={styles.controlBar}>
<div>
<label htmlFor="province">TARGET PROVINCE</label>
<select
id="province"
value={province}
onChange={(e) => setProvince(e.target.value)}
>
{provinces.map((item) => (
<option key={item} value={item}>
{item}
</option>
))}
</select>
</div>

<button
className={styles.primaryButton}
onClick={triggerAutonomousAI}
disabled={analyzing}
>
{analyzing ? "ANALYZING..." : "✧ GENERATE AI REPORT"}
</button>
</section>

<section className={styles.hero}>
<div className={styles.heroContent}>
<div className={styles.heroLabel}>
✦ NATIONAL INTELLIGENCE PLATFORM
</div>

<h2>
Building the
<br />
<span>Future of Afghanistan.</span>
</h2>

<p>
One intelligent platform for infrastructure,
energy, investment, transportation and
nationwide digital transformation.
</p>

<div className={styles.heroActions}>
<button onClick={triggerAutonomousAI}>
START INTELLIGENCE ANALYSIS →
</button>
<a href="https://www.afgiglobal.org">
VISIT AFGI GLOBAL
</a>
</div>
</div>

<div className={styles.orbit}>
<div className={styles.orbitOuter}>
<div className={styles.orbitInner}>
<div className={styles.orbitCore}>
<span>AFGI</span>
<small>AI CORE</small>
</div>
</div>
</div>
</div>
</section>

<section className={styles.metrics}>
{[
{ label: "PROVINCES", value: "34", detail: "National coverage" },
{ label: "AI ENGINE", value: health.ai ? "ONLINE" : "OFFLINE", detail: "API verified" },
{ label: "CORE STATUS", value: health.core ? "ONLINE" : "OFFLINE", detail: "Server connection" },
{ label: "DATABASE", value: health.db ? "ONLINE" : "OFFLINE", detail: "Database connection" }
 ].map((item) => (
<article key={item.label} className={styles.metricCard}>
<small>{item.label}</small>
<strong>{item.value}</strong>
<span>{item.detail}</span>
</article>
))}
</section>

<section className={styles.contentGrid}>
<article className={styles.panel}>
<div className={styles.panelHeader}>
<div>
<small>INTELLIGENCE ENGINE</small>
<h3>AI Analysis Report</h3>
</div>
<span className={styles.liveTag}>
{analyzing ? "PROCESSING" : "REPORT"}
</span>
</div>

<div className={styles.report}>
{analyzing ? (
<div className={styles.loading}>
<span className={styles.pulse} />
Analyzing {province}...
</div>
) : (
aiReport
)}
</div>

{error && (
<div className={styles.error}>
Connection error: {error}
</div>
)}

<button
className={styles.textButton}
onClick={triggerAutonomousAI}
disabled={analyzing}
>
REFRESH ANALYSIS →
</button>
</article>

<article className={styles.panel}>
<div className={styles.panelHeader}>
<div>
<small>SYSTEM INFRASTRUCTURE</small>
<h3>Service Monitoring</h3>
</div>
<span className={styles.liveTag}>API STATUS</span>
</div>

{[
{ name: "AFGI Core", value: health.core },
{ name: "Multi-AI Engine", value: health.ai },
{ name: "Database", value: health.db }
 ].map((service) => (
<div className={styles.service} key={service.name}>
<span>{service.name}</span>
<span className={service.value ? styles.online : styles.offline}>
{service.value ? "● ONLINE" : "● OFFLINE"}
</span>
</div>
))}

<p className={styles.monitorNote}>
Status is based on the health API response.
No simulated uptime is displayed.
</p>
</article>
</section>

<section className={styles.panel}>
<div className={styles.panelHeader}>
<div>
<small>NATIONAL DEVELOPMENT</small>
<h3>Strategic Development Modules</h3>
</div>
</div>

<div className={styles.modules}>
{[
["ϟ", "Energy & Power", "National energy systems"],
["⌘", "Infrastructure", "Roads, railways and connectivity"],
["◇", "Investor Center", "Investment opportunities"],
["✧", "AI Intelligence", "Advanced data analysis"],
["⬡", "Security Center", "System security monitoring"],
["▥", "Analytics", "National data intelligence"]
].map(([icon, title, description]) => (
<button
className={styles.moduleCard}
key={title}
onClick={() => setActiveTab(title)}
>
<span className={styles.moduleIcon}>{icon}</span>
<strong>{title}</strong>
<small>{description}</small>
<span className={styles.moduleArrow}>EXPLORE →</span>
</button>
))}
</div>
</section>

<footer className={styles.footer}>
AFGI GLOBAL · INTELLIGENCE FOR A BETTER FUTURE
<span>COMMAND CENTER v1.0</span>
</footer>
</section>
</main>
);
}
