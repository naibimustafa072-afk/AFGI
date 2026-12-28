import Link from "next/link";

const land = [
  "-168,66 -140,70 -95,72 -80,62 -55,52 -75,40 -81,25 -97,26 -105,20 -83,9 -105,22 -124,40 -135,58 -165,55",
  "-80,9 -60,10 -35,-6 -40,-22 -58,-38 -68,-55 -75,-45 -70,-18 -81,-5",
  "-55,60 -20,70 -20,82 -60,82 -60,70",
  "-17,15 -10,30 0,36 32,31 43,12 51,11 40,-5 35,-25 20,-35 12,-17 9,4 -8,5",
  "-10,36 -9,44 0,50 10,57 5,61 25,71 70,73 140,73 180,68 160,60 140,54 130,42 122,30 108,20 105,9 98,16 92,22 80,8 72,20 57,25 48,30 43,13 35,30 27,37 15,40 5,43",
  "114,-22 130,-12 142,-11 153,-28 145,-39 131,-32 115,-34",
].map((s) => s.split(" ").map((p) => p.split(",").map(Number)));

function inside(x: number, y: number, poly: number[][]) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [a, b] = poly[i], [c, d] = poly[j];
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) hit = !hit;
  }
  return hit;
}

let dots = "";
for (let lat = -55; lat <= 80; lat += 3)
  for (let lon = -177; lon < 180; lon += 3)
    if (land.some((p) => inside(lon, lat, p))) dots += `M${lon + 180} ${85 - lat}h0`;

const hubs: [string, number, number][] = [["برلین", 13, 52], ["استانبول", 29, 41], ["دبی", 55, 25], ["بیجینگ", 116, 40], ["دهلی", 77, 28], ["تورنتو", -79, 44], ["سیدنی", 151, -34], ["نایروبی", 37, -1]];
const k = { x: 249, y: 50.5 };

const panels: [string, string, string, string[]][] = [
  ["🚆", "ترانسپورت", "/master-plan", ["راه‌آهن", "سرک و تونل", "دهلیزهای تجاری"]],
  ["⚡", "انرژی و آب", "/digital-twin", ["برق آبی و آفتابی", "مدیریت آب", "شبکهٔ برق"]],
  ["👷", "متخصصان", "/network/engineers", ["ثبت‌نام جهانی", "بررسی پروفایل", "نشان تأیید"]],
  ["🤝", "همکاری", "/network/partners", ["دانشگاه‌ها", "پژوهشگاه‌ها", "سازمان‌ها"]],
  ["🤖", "دستیار هوشمند", "/ai-copilot", ["چندزبانه", "طرح اولیه", "نیازمند ورود"]],
  ["🎓", "آموزش", "/academy", ["اکادمی", "اشتراک دانش", "نشست‌ها"]],
];

const css = `
.d{background:#040b18;color:#eaf2ff;padding:14px}
.d .box{background:linear-gradient(160deg,#0d1d36,#081427);border:1px solid #1f3d66;border-radius:14px;padding:14px}
.d .hero{max-width:1100px;margin:auto}
.d h1{color:#fff;font-size:clamp(28px,6vw,50px);line-height:1.5;margin:0}
.d h1 span{color:#5aa9ff}
.d p{color:#a9bfdc;line-height:1.9}
.d svg{width:100%;display:block;direction:ltr}
.d .btn{display:inline-block;background:linear-gradient(90deg,#2f7de1,#7b4ff0);color:#fff;border-radius:9px;padding:11px 22px}
.d .kpi,.d .grid{display:grid;gap:10px;max-width:1100px;margin:12px auto}
.d .kpi{grid-template-columns:repeat(3,1fr);text-align:center}
.d .kpi b{display:block;font-size:26px;color:#6cc4ff}
.d .grid{grid-template-columns:repeat(auto-fit,minmax(210px,1fr))}
.d .grid a{color:#fff}
.d .grid b{font-size:17px}
.d li{display:flex;justify-content:space-between;border-top:1px solid #1f3d66;padding:7px 0;font-size:13px;color:#b9cbe4}
.d ul{list-style:none;padding:0;margin:10px 0 0}
`;

export const metadata = { title: "AFGI — شبکهٔ جهانی" };

export default function WorldPage() {
  return (
    <main className="d" dir="rtl">
      <style>{css}</style>
      <section className="hero box">
        <h1>زیرساخت افغانستان<br /><span>در شبکهٔ جهانی دانش</span></h1>
        <p>ابتکار عمومی و غیرتجاری برای پیوند متخصصان و ایده‌ها. پورتال رسمی دولت نیست.</p>
        <Link className="btn" href="/network/engineers/register">به شبکه بپیوندید ←</Link>
        <svg viewBox="0 0 360 145" role="img" aria-label="نقشهٔ جهان و پیوند با کابل">
          <path d={dots} stroke="#2f66a8" strokeWidth="1.6" strokeLinecap="round" />
          {hubs.map(([name, lon, lat], i) => {
            const x = lon + 180, y = 85 - lat;
            const d = `M${k.x} ${k.y}Q${(x + k.x) / 2} ${Math.min(y, k.y) - 22} ${x} ${y}`;
            return (
              <g key={name}>
                <path d={d} fill="none" stroke="#6c8cff" strokeWidth=".6" opacity=".8" />
                <circle r="1.4" fill="#fff"><animateMotion dur={`${3 + (i % 4)}s`} repeatCount="indefinite" path={d} /></circle>
                <circle cx={x} cy={y} r="2" fill="#5ac8ff" />
                <text x={x} y={y + 7} fontSize="4.5" fill="#cfe3ff" textAnchor="middle">{name}</text>
              </g>
            );
          })}
          <circle cx={k.x} cy={k.y} r="3" fill="#f0c566">
            <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" />
          </circle>
          <text x={k.x} y={k.y + 9} fontSize="5.5" fill="#f0c566" textAnchor="middle">کابل</text>
        </svg>
        <p style={{ fontSize: 12 }}>خط‌ها نمایشی‌اند و همکاری رسمی را نشان نمی‌دهند.</p>
      </section>

      <div className="kpi">
        <div className="box"><b>۳۴</b>ولایت</div>
        <div className="box"><b>۶</b>بخش کاری</div>
        <div className="box"><b>۱</b>شبکهٔ مشترک</div>
      </div>

      <div className="grid">
        {panels.map(([icon, title, href, items]) => (
          <Link key={href} href={href} className="box">
            <b>{icon} {title}</b>
            <ul>{items.map((t) => <li key={t}>{t}<span>←</span></li>)}</ul>
          </Link>
        ))}
      </div>
    </main>
  );
}
