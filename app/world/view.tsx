"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

const text: Record<string, string> = {
  en: "Afghanistan’s infrastructure|in a global knowledge network|A public, non-commercial initiative connecting experts and ideas. Not an official government portal.|Join the network|The lines are illustrative and do not show official partnerships.|Provinces|Work areas|Shared network|Kabul|Transport|Railways|Roads and tunnels|Trade corridors|Energy and water|Hydro and solar|Water management|Power grid|Experts|Global registration|Profile review|Verified badge|Cooperation|Universities|Research institutes|Organisations|AI assistant|Multilingual|First drafts|Login required|Learning|Academy|Knowledge sharing|Meetings",
  de: "Afghanistans Infrastruktur|im globalen Wissensnetz|Eine öffentliche, nicht-kommerzielle Initiative, die Fachleute und Ideen verbindet. Kein offizielles Regierungsportal.|Netzwerk beitreten|Die Linien sind symbolisch und zeigen keine offiziellen Partnerschaften.|Provinzen|Arbeitsbereiche|Gemeinsames Netz|Kabul|Verkehr|Eisenbahn|Straßen und Tunnel|Handelskorridore|Energie und Wasser|Wasser- und Solarkraft|Wassermanagement|Stromnetz|Fachleute|Weltweite Registrierung|Profilprüfung|Verifizierungsabzeichen|Kooperation|Universitäten|Forschungsinstitute|Organisationen|KI-Assistent|Mehrsprachig|Erste Entwürfe|Anmeldung nötig|Lernen|Akademie|Wissensaustausch|Treffen",
  "fa-AF": "زیرساخت افغانستان|در شبکهٔ جهانی دانش|ابتکار عمومی و غیرتجاری برای پیوند متخصصان و ایده‌ها. پورتال رسمی دولت نیست.|به شبکه بپیوندید|خط‌ها نمایشی‌اند و همکاری رسمی را نشان نمی‌دهند.|ولایت|بخش کاری|شبکهٔ مشترک|کابل|ترانسپورت|راه‌آهن|سرک و تونل|دهلیزهای تجاری|انرژی و آب|برق آبی و آفتابی|مدیریت آب|شبکهٔ برق|متخصصان|ثبت‌نام جهانی|بررسی پروفایل|نشان تأیید|همکاری|دانشگاه‌ها|پژوهشگاه‌ها|سازمان‌ها|دستیار هوشمند|چندزبانه|طرح اولیه|نیازمند ورود|آموزش|اکادمی|اشتراک دانش|نشست‌ها",
  ps: "د افغانستان زیربناوې|د پوهې په نړیواله شبکه کې|یو عامه او غیر سوداګریز نوښت چې متخصصین او نظرونه سره نښلوي. د حکومت رسمي پورټال نه دی.|له شبکې سره یوځای شئ|کرښې نمایشي دي او رسمي همکاري نه ښيي.|ولایتونه|کاري برخې|ګډه شبکه|کابل|ترانسپورت|اورګاډی|سړکونه او تونلونه|سوداګریزې لارې|انرژي او اوبه|د اوبو او لمر برېښنا|د اوبو مدیریت|د برېښنا شبکه|متخصصین|نړیواله نوم لیکنه|د پروفایل کتنه|د تایید نښه|همکاري|پوهنتونونه|د څېړنې مرکزونه|سازمانونه|هوښیار مرستیال|څو ژبې|لومړنۍ مسوده|ننوتل اړین دي|زده کړه|اکاډمي|د پوهې شریکول|غونډې",
  fr: "Les infrastructures afghanes|dans un réseau mondial du savoir|Une initiative publique et non commerciale reliant experts et idées. Ce n’est pas un portail gouvernemental.|Rejoindre le réseau|Les lignes sont illustratives et n’indiquent aucun partenariat officiel.|Provinces|Domaines|Réseau commun|Kaboul|Transport|Chemins de fer|Routes et tunnels|Corridors commerciaux|Énergie et eau|Hydraulique et solaire|Gestion de l’eau|Réseau électrique|Experts|Inscription mondiale|Examen du profil|Badge vérifié|Coopération|Universités|Instituts de recherche|Organisations|Assistant IA|Multilingue|Premières ébauches|Connexion requise|Formation|Académie|Partage du savoir|Rencontres",
  ar: "البنية التحتية في أفغانستان|ضمن شبكة معرفة عالمية|مبادرة عامة غير تجارية تربط الخبراء والأفكار. ليست بوابة حكومية رسمية.|انضم إلى الشبكة|الخطوط توضيحية ولا تمثل شراكات رسمية.|ولاية|مجالات العمل|شبكة مشتركة|كابل|النقل|السكك الحديدية|الطرق والأنفاق|ممرات التجارة|الطاقة والمياه|الطاقة المائية والشمسية|إدارة المياه|شبكة الكهرباء|الخبراء|تسجيل عالمي|مراجعة الملف|شارة التوثيق|التعاون|الجامعات|مراكز الأبحاث|المنظمات|المساعد الذكي|متعدد اللغات|مسودات أولية|يتطلب تسجيل الدخول|التعليم|الأكاديمية|تبادل المعرفة|اللقاءات",
  zh: "阿富汗的基础设施|融入全球知识网络|连接专家与创意的公益、非商业项目。并非政府官方网站。|加入网络|连线仅为示意，不代表正式合作关系。|省份|工作领域|共享网络|喀布尔|交通|铁路|公路与隧道|贸易走廊|能源与水资源|水电与太阳能|水资源管理|电网|专家|全球注册|资料审核|认证徽章|合作|大学|研究机构|组织|人工智能助手|多语言|初步草案|需要登录|学习|学院|知识共享|会议",
  ru: "Инфраструктура Афганистана|в глобальной сети знаний|Общественная некоммерческая инициатива, объединяющая экспертов и идеи. Не является государственным порталом.|Присоединиться|Линии условные и не означают официального партнёрства.|Провинции|Направления|Общая сеть|Кабул|Транспорт|Железные дороги|Дороги и тоннели|Торговые коридоры|Энергия и вода|Гидро- и солнечная энергия|Управление водой|Электросеть|Эксперты|Регистрация со всего мира|Проверка профиля|Знак подтверждения|Сотрудничество|Университеты|Институты|Организации|ИИ-помощник|Многоязычный|Первые черновики|Нужен вход|Обучение|Академия|Обмен знаниями|Встречи",
};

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

const hubs = [[13, 52], [29, 41], [55, 25], [116, 40], [77, 28], [-79, 44], [151, -34], [37, -1]];
const panels = [["🚆", "/master-plan"], ["⚡", "/digital-twin"], ["👷", "/network/engineers"], ["🤝", "/network/partners"], ["🤖", "/ai-copilot"], ["🎓", "/academy"]];

const css = `
.d{background:#040b18;color:#eaf2ff;padding:14px}
.d .box{background:linear-gradient(160deg,#0d1d36,#081427);border:1px solid #1f3d66;border-radius:14px;padding:14px}
.d .hero{max-width:1100px;margin:auto}
.d h1{color:#fff;font-size:clamp(26px,6vw,50px);line-height:1.5;margin:0}
.d h1 span{color:#5aa9ff}
.d p{color:#a9bfdc;line-height:1.9}
.d svg{width:100%;display:block;direction:ltr}
.d .btn{display:inline-block;background:linear-gradient(90deg,#2f7de1,#7b4ff0);color:#fff;border-radius:9px;padding:11px 22px}
.d .kpi,.d .grid{display:grid;gap:10px;max-width:1100px;margin:12px auto}
.d .kpi{grid-template-columns:repeat(3,1fr);text-align:center}
.d .kpi b{display:block;font-size:26px;color:#6cc4ff}
.d .grid{grid-template-columns:repeat(auto-fit,minmax(210px,1fr))}
.d .grid a{color:#fff}
.d li{border-top:1px solid #1f3d66;padding:7px 0;font-size:13px;color:#b9cbe4}
.d ul{list-style:none;padding:0;margin:10px 0 0}
`;

export default function WorldView() {
  const { locale } = useLanguage();
  const t = (text[locale] ?? text.en).split("|");
  const rtl = ["fa-AF", "ps", "ar"].includes(locale);
  const numbers = locale === "fa-AF" || locale === "ps" ? ["۳۴", "۶", "۱"] : ["34", "6", "1"];
  const k = { x: 249, y: 50.5 };

  return (
    <main className="d" dir={rtl ? "rtl" : "ltr"}>
      <style>{css}</style>
      <section className="hero box">
        <h1>{t[0]}<br /><span>{t[1]}</span></h1>
        <p>{t[2]}</p>
        <Link className="btn" href="/network/engineers/register">{t[3]}</Link>
        <svg viewBox="0 0 360 145" role="img" aria-label={t[1]}>
          <path d={dots} stroke="#2f66a8" strokeWidth="1.6" strokeLinecap="round" />
          {hubs.map(([lon, lat], i) => {
            const x = lon + 180, y = 85 - lat;
            const d = `M${k.x} ${k.y}Q${(x + k.x) / 2} ${Math.min(y, k.y) - 22} ${x} ${y}`;
            return (
              <g key={i}>
                <path d={d} fill="none" stroke="#6c8cff" strokeWidth=".6" opacity=".8" />
                <circle r="1.4" fill="#fff"><animateMotion dur={`${3 + (i % 4)}s`} repeatCount="indefinite" path={d} /></circle>
                <circle cx={x} cy={y} r="2" fill="#5ac8ff" />
              </g>
            );
          })}
          <circle cx={k.x} cy={k.y} r="3.5" fill="#f0c566" />
          <text x={k.x} y={k.y + 10} fontSize="6" fill="#f0c566" textAnchor="middle">{t[8]}</text>
        </svg>
        <p style={{ fontSize: 12 }}>{t[4]}</p>
      </section>

      <div className="kpi">
        {numbers.map((n, i) => <div key={i} className="box"><b>{n}</b>{t[5 + i]}</div>)}
      </div>

      <div className="grid">
        {panels.map(([icon, href], i) => {
          const [title, ...items] = t.slice(9 + i * 4, 13 + i * 4);
          return (
            <Link key={href} href={href} className="box">
              <b>{icon} {title}</b>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
