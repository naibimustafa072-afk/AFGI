import Link from "next/link";

const rad = Math.PI / 180;
function project(lat: number, lon: number) {
  const a = lat * rad, o = (lon - 60) * rad, t = 25 * rad;
  const x = Math.cos(a) * Math.sin(o);
  const y = Math.cos(t) * Math.sin(a) - Math.sin(t) * Math.cos(a) * Math.cos(o);
  const z = Math.sin(t) * Math.sin(a) + Math.cos(t) * Math.cos(a) * Math.cos(o);
  return { x: +(250 + 220 * x).toFixed(1), y: +(250 - 220 * y).toFixed(1), z };
}

const dots: { x: number; y: number; z: number }[] = [];
for (let lat = -75; lat <= 75; lat += 10)
  for (let lon = -180; lon < 180; lon += 8) {
    const p = project(lat, lon);
    if (p.z > 0) dots.push(p);
  }

const kabul = project(34.5, 69.2);
const cities = [[52.5, 13.4], [48.1, 11.6], [41, 29], [25.2, 55.3], [39.9, 116.4], [28.6, 77.2], [-1.3, 36.8], [35.7, 139.7]]
  .map(([a, o]) => project(a, o)).filter((p) => p.z > 0);

const sections = [
  ["راه‌آهن و سرک", "طرح‌ها و دانش ترانسپورت", "/master-plan"],
  ["انرژی و آب", "نقشهٔ مفهومی زیرساخت", "/digital-twin"],
  ["مهندسان", "دانش خود را ثبت کنید", "/network/engineers/register"],
  ["همکاران", "دانشگاه‌ها و سازمان‌ها", "/network/partners"],
  ["آموزش", "اکادمی AFGI", "/academy"],
  ["دستیار هوشمند", "پس از ورود به حساب", "/ai-copilot"],
];

const css = `
.w{background:radial-gradient(circle at 70% 10%,#12325c,#050c18 60%);color:#eef5ff;padding:28px 16px 48px}
.w .in{max-width:1000px;margin:auto}
.w h1{font-size:clamp(30px,7vw,54px);line-height:1.5;margin:0;color:#fff}
.w h1 span{color:#6cb6ff}
.w p{color:#b4c7e0;line-height:2}
.w svg{width:100%;max-width:520px;display:block;margin:10px auto}
.w .btn{display:inline-block;background:#2f7de1;color:#fff;border-radius:10px;padding:12px 22px;margin-top:8px}
.w .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-top:28px}
.w .card{background:#0e1f37;border:1px solid #27476f;border-radius:14px;padding:16px;color:#fff}
.w .card b{display:block;color:#f0c566;font-size:17px}
.w .card small{color:#b4c7e0}
`;

export const metadata = { title: "AFGI — افغانستان و جهان" };

export default function WorldPage() {
  return (
    <main className="w" dir="rtl">
      <style>{css}</style>
      <div className="in">
        <h1>افغانستان،<br /><span>متصل به جهان</span></h1>
        <p>یک ابتکار عمومی و غیرتجاری برای گردآوردن دانش، متخصصان و ایده‌ها در زمینهٔ زیرساخت و توسعهٔ پایدار. این پورتال رسمی دولت نیست.</p>
        <Link className="btn" href="/network/engineers/register">به ما بپیوندید</Link>

        <svg viewBox="0 0 500 500" role="img" aria-label="کرهٔ زمین و پیوند کابل با جهان">
          <circle cx="250" cy="250" r="222" fill="#07162c" stroke="#2f7de1" />
          {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r="2" fill="#3f78b8" />)}
          {cities.map((c, i) => {
            const path = `M${kabul.x} ${kabul.y} Q${(kabul.x + c.x) / 2} ${(kabul.y + c.y) / 2 - 60} ${c.x} ${c.y}`;
            return (
              <g key={i}>
                <path d={path} fill="none" stroke="#f0c566" opacity="0.6" />
                <circle cx={c.x} cy={c.y} r="5" fill="#6cb6ff" />
                <circle r="3" fill="#fff">
                  <animateMotion dur={`${3 + i * 0.4}s`} repeatCount="indefinite" path={path} />
                </circle>
              </g>
            );
          })}
          <circle cx={kabul.x} cy={kabul.y} r="9" fill="#f0c566" />
        </svg>
        <p>خط‌ها نمایشی‌اند و همکاری رسمی را نشان نمی‌دهند.</p>

        <div className="grid">
          {sections.map(([title, text, href]) => (
            <Link key={href} href={href} className="card"><b>{title}</b><small>{text}</small></Link>
          ))}
        </div>
      </div>
    </main>
  );
}
