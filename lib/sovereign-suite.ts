import type { Locale } from "@/lib/translations";

export const sovereignCopy: Record<Locale, {
  navTwin: string;
  navCopilot: string;
  twinKicker: string;
  twinTitle: string;
  twinIntro: string;
  layers: string;
  transport: string;
  energy: string;
  minerals: string;
  water: string;
  satellite: string;
  terrain: string;
  investment: string;
  multiplier: string;
  technical: string;
  status: string;
  join: string;
  mapLoading: string;
  mapError: string;
  mapDisclaimer: string;
  copilotKicker: string;
  copilotTitle: string;
  copilotIntro: string;
  province: string;
  sector: string;
  budget: string;
  generate: string;
  phases: string;
  checklist: string;
  standards: string;
  risks: string;
  budgetFramework: string;
  candidate: string;
  noApi: string;
  phaseNames: string[];
  checklistItems: string[];
  riskItems: string[];
  disclaimer: string;
  matchmaking: string;
  openChallenges: string;
  matchProvince: string;
  matchSector: string;
  noMatches: string;
  technicalGroup: string;
}> = {
  en: {
    navTwin: "Digital Twin", navCopilot: "AI Copilot", twinKicker: "01 / National Digital Twin", twinTitle: "Afghanistan, in context.", twinIntro: "An exploratory terrain view connecting strategic corridors, energy, minerals, and water systems.", layers: "Strategic layers", transport: "Rail & transit", energy: "Clean energy", minerals: "Minerals & industry", water: "Water security", satellite: "Satellite", terrain: "Topographic", investment: "Indicative investment", multiplier: "Illustrative multiplier", technical: "Technical summary", status: "Planning status", join: "Join project consortium", mapLoading: "Loading the open terrain map…", mapError: "The map service could not be reached. Check your connection and reload.", mapDisclaimer: "Conceptual locations and route sketches only. They are not surveys, approved alignments, engineering designs, feasibility findings, or investment offers. Elevation and base-map tiles are provided by third parties.", copilotKicker: "02 / Engineering Copilot", copilotTitle: "Turn a challenge into a first roadmap.", copilotIntro: "Generate a structured, locally adaptable starting brief across Afghanistan’s provinces and priority sectors. No external AI service or paid API key is used.", province: "Province", sector: "Sector", budget: "Indicative planning envelope (EUR)", generate: "Generate roadmap", phases: "Phased roadmap", checklist: "Feasibility checklist", standards: "Candidate standards to verify", risks: "Risk & mitigation matrix", budgetFramework: "Illustrative budget framework", candidate: "Starting point only", noApi: "This offline planning assistant uses curated templates. It does not retrieve live data or replace qualified engineering, legal, environmental, or financial review.", phaseNames: ["Scope & baseline", "Options & feasibility", "Safeguards & design", "Financing & procurement", "Delivery & operations"], checklistItems: ["Confirm the service need, beneficiaries, and reliable baseline data.", "Compare technically viable options against local terrain, climate, and operating conditions.", "Complete site investigations and independent technical, economic, environmental, and social assessments.", "Define climate resilience, safety, land access, maintenance, and end-of-life requirements.", "Validate assumptions, costs, and approvals with competent local and international authorities."], riskItems: ["Access, security, and land-rights constraints — confirm site access and lawful processes before field work.", "Environmental and social impacts — assess alternatives and mitigation with affected communities.", "Cost, schedule, and lifecycle uncertainty — use independent estimates, contingencies, and maintenance plans."],     disclaimer: "Illustrative planning support, not a feasibility study, engineering instruction, financing commitment, or endorsement.", matchmaking: "Global talent & research matchmaking", openChallenges: "Open provincial challenges", matchProvince: "Filter by province", matchSector: "Filter by sector", noMatches: "No verified directory profiles currently match this challenge. Register to join a future working group.", technicalGroup: "Technical working group"
  },
  de: {
    navTwin: "Digitaler Zwilling", navCopilot: "KI-Copilot", twinKicker: "01 / Nationaler digitaler Zwilling", twinTitle: "Afghanistan im Zusammenhang.", twinIntro: "Eine explorative Geländedarstellung, die strategische Korridore, Energie, Rohstoffe und Wassersysteme verbindet.", layers: "Strategische Ebenen", transport: "Bahn & Transit", energy: "Saubere Energie", minerals: "Rohstoffe & Industrie", water: "Wassersicherheit", satellite: "Satellit", terrain: "Topografie", investment: "Indikative Investition", multiplier: "Illustrativer Multiplikator", technical: "Technische Übersicht", status: "Planungsstatus", join: "Projektkonsortium beitreten", mapLoading: "Offene Geländekarte wird geladen…", mapError: "Der Kartendienst ist nicht erreichbar. Verbindung prüfen und neu laden.", mapDisclaimer: "Nur konzeptionelle Standorte und Routenskizzen. Keine Vermessung, genehmigten Trassen, Entwürfe, Machbarkeitsnachweise oder Investitionsangebote. Höhen- und Basiskartenkacheln stammen von Drittanbietern.", copilotKicker: "02 / Engineering-Copilot", copilotTitle: "Aus einer Herausforderung wird ein erster Fahrplan.", copilotIntro: "Erstellen Sie eine strukturierte, lokal anpassbare Erstplanung für Provinzen und prioritäre Sektoren Afghanistans. Kein externer KI-Dienst und kein kostenpflichtiger API-Schlüssel.", province: "Provinz", sector: "Sektor", budget: "Indikativer Planungsrahmen (EUR)", generate: "Fahrplan erstellen", phases: "Etappenplan", checklist: "Machbarkeits-Checkliste", standards: "Zu prüfende Normenkandidaten", risks: "Risiko- und Minderungsmatrix", budgetFramework: "Illustrativer Budgetrahmen", candidate: "Nur ein Ausgangspunkt", noApi: "Dieser Offline-Assistent verwendet kuratierte Vorlagen. Er ruft keine aktuellen Daten ab und ersetzt keine qualifizierte technische, rechtliche, ökologische oder finanzielle Prüfung.", phaseNames: ["Umfang & Ausgangslage", "Optionen & Machbarkeit", "Schutz & Planung", "Finanzierung & Vergabe", "Umsetzung & Betrieb"], checklistItems: ["Bedarf, Begünstigte und verlässliche Ausgangsdaten bestätigen.", "Technisch tragfähige Optionen anhand lokaler Topografie, des Klimas und Betriebsbedingungen vergleichen.", "Standortuntersuchungen sowie unabhängige technische, wirtschaftliche, ökologische und soziale Bewertungen durchführen.", "Klimaanpassung, Sicherheit, Grundstückszugang, Instandhaltung und Lebenszyklusende festlegen.", "Annahmen, Kosten und Genehmigungen mit zuständigen lokalen und internationalen Stellen prüfen."], riskItems: ["Zugang, Sicherheit und Landrechte — Standortzugang und rechtmäßige Verfahren vor Feldarbeiten klären.", "Umwelt- und Sozialfolgen — Alternativen und Schutzmaßnahmen mit betroffenen Gemeinschaften bewerten.", "Kosten-, Termin- und Lebenszyklusunsicherheit — unabhängige Schätzungen, Reserven und Wartungspläne nutzen."],     disclaimer: "Illustrative Planungshilfe, keine Machbarkeitsstudie, technische Anweisung, Finanzierungszusage oder Befürwortung.", matchmaking: "Vernetzung globaler Fachkräfte & Forschung", openChallenges: "Offene Provinzaufgaben", matchProvince: "Nach Provinz filtern", matchSector: "Nach Sektor filtern", noMatches: "Derzeit passen keine geprüften Profile im Verzeichnis zu dieser Aufgabe. Registrieren Sie sich für eine künftige Arbeitsgruppe.", technicalGroup: "Technische Arbeitsgruppe"
  },
  "fa-AF": {
    navTwin: "دوقلوی دیجیتال", navCopilot: "دستیار هوشمند", twinKicker: "۰۱ / دوقلوی دیجیتال ملی", twinTitle: "افغانستان در بستر یکپارچه.", twinIntro: "نمایش اکتشافی زمین برای پیوند دهلیزهای راهبردی، انرژی، معادن و سامانه‌های آب.", layers: "لایه‌های راهبردی", transport: "ریل و ترانزیت", energy: "انرژی پاک", minerals: "معادن و صنعت", water: "امنیت آب", satellite: "ماهواره", terrain: "توپوگرافی", investment: "سرمایه‌گذاری تخمینی", multiplier: "ضریب تخمینی", technical: "خلاصهٔ تخنیکی", status: "وضعیت برنامه‌ریزی", join: "پیوستن به کنسرسیوم پروژه", mapLoading: "نقشهٔ آزاد در حال بارگذاری است…", mapError: "دسترسی به نقشه ممکن نشد. اتصال را بررسی و صفحه را دوباره بارگذاری کنید.", mapDisclaimer: "مکان‌ها و مسیرها فقط مفهومی‌اند؛ نقشه‌برداری، مسیر تأییدشده، طرح انجنیری، مطالعهٔ امکان‌سنجی یا پیشنهاد سرمایه‌گذاری نیستند. داده‌های ارتفاع و نقشه از ارائه‌دهندگان بیرونی است.", copilotKicker: "۰۲ / دستیار انجنیری", copilotTitle: "چالش را به نقشهٔ راه نخستین تبدیل کنید.", copilotIntro: "یک چارچوب ساختاریافته و قابل انطباق محلی برای ولایت‌ها و بخش‌های اولویت‌دار بسازید. بدون خدمت هوش مصنوعی بیرونی یا کلید API پولی.", province: "ولایت", sector: "بخش", budget: "چارچوب تخمینی برنامه‌ریزی (یورو)", generate: "ساخت نقشهٔ راه", phases: "مراحل نقشهٔ راه", checklist: "فهرست بررسی امکان‌سنجی", standards: "استانداردهای پیشنهادی برای بررسی", risks: "ماتریس خطر و کاهش آن", budgetFramework: "چارچوب تخمینی بودجه", candidate: "صرفاً نقطهٔ آغاز", noApi: "این دستیار آفلاین از الگوهای گزینش‌شده استفاده می‌کند. دادهٔ زنده نمی‌گیرد و جایگزین بررسی تخصصی انجنیری، حقوقی، محیط‌زیستی یا مالی نیست.", phaseNames: ["تعریف دامنه و خط مبنا", "گزینه‌ها و امکان‌سنجی", "مصونیت‌ها و طراحی", "تأمین مالی و تدارکات", "اجرا و بهره‌برداری"], checklistItems: ["نیاز خدمت، بهره‌مندان و داده‌های معتبر خط مبنا را تأیید کنید.", "گزینه‌های تخنیکی قابل اجرا را با زمین، اقلیم و شرایط عملیاتی محلی بسنجید.", "بررسی محل و ارزیابی‌های مستقل تخنیکی، اقتصادی، محیط‌زیستی و اجتماعی را انجام دهید.", "تاب‌آوری اقلیمی، ایمنی، دسترسی زمین، نگهداری و الزامات پایان عمر را تعیین کنید.", "فرض‌ها، هزینه‌ها و مجوزها را با مراجع صلاحیت‌دار محلی و بین‌المللی بررسی کنید."], riskItems: ["دسترسی، امنیت و حقوق زمین — پیش از کار میدانی، دسترسی و روند قانونی را تأیید کنید.", "پیامدهای محیط‌زیستی و اجتماعی — گزینه‌ها و کاهش پیامد را با جوامع متأثر بررسی کنید.", "ابهام هزینه، زمان و چرخهٔ عمر — برآورد مستقل، احتیاط مالی و برنامهٔ نگهداری داشته باشید."], disclaimer: "کمک برنامه‌ریزی مفهومی است؛ مطالعهٔ امکان‌سنجی، دستور انجنیری، تعهد مالی یا تأییدیه نیست.", matchmaking: "پیوند استعدادهای جهانی و پژوهش", openChallenges: "چالش‌های باز ولایت‌ها", matchProvince: "براساس ولایت", matchSector: "براساس بخش", noMatches: "در حال حاضر پروفایل تأییدشده‌ای در فهرست با این چالش مطابقت ندارد. برای پیوستن به گروه کاری آینده ثبت‌نام کنید.", technicalGroup: "گروه کاری تخنیکی"
  },
  ps: {
    navTwin: "ډیجیټلي دوه‌ګونی", navCopilot: "د انجنیري مرستیال", twinKicker: "۰۱ / ملي ډیجیټلي دوه‌ګونی", twinTitle: "افغانستان په تړلي لید کې.", twinIntro: "د ستراتیژیکو دهلېزونو، انرژۍ، کانونو او اوبو د سیستمونو لپاره د ځمکې اکتشافي لید.", layers: "ستراتیژیک پوړونه", transport: "اورګاډی او ترانزیټ", energy: "پاکه انرژي", minerals: "کانونه او صنعت", water: "د اوبو خوندیتوب", satellite: "سپوږمکۍ", terrain: "توپوګرافي", investment: "اټکلي پانګونه", multiplier: "اټکلي ضریب", technical: "تخنیکي لنډیز", status: "د پلان حالت", join: "د پروژې کنسرسیوم کې ګډون", mapLoading: "پرانیستې د ځمکې نقشه پورته کېږي…", mapError: "د نقشې خدمت ته لاسرسی ونه شو. اړیکه وګورئ او پاڼه بیا پورته کړئ.", mapDisclaimer: "ځایونه او لارې یوازې مفهومي دي؛ سروې، تایید شوې کرښه، انجنیري طرحه، د امکان‌سنجۍ پایله یا د پانګونې وړاندیز نه دی. د لوړوالي او نقشې ټایلونه د درېیمو خواوو دي.", copilotKicker: "۰۲ / د انجنیري مرستیال", copilotTitle: "ستونزه په لومړنۍ لارښود نقشه بدله کړئ.", copilotIntro: "د افغانستان ولایتونو او لومړیتوب لرونکو سکټورونو لپاره د ځایي بدلون وړ جوړښت لرونکی پلان جوړ کړئ. بهرنی AI خدمت یا د پیسو API کیلي نه کاروي.", province: "ولایت", sector: "سکټور", budget: "د پلان اټکلی بودیجه (یورو)", generate: "لارښود جوړول", phases: "پړاویز لارښود", checklist: "د امکان‌سنجۍ لېست", standards: "د تایید لپاره احتمالي معیارونه", risks: "د خطر او کمولو جدول", budgetFramework: "د بودیجې مفهومي چوکاټ", candidate: "یوازې د پیل ټکی", noApi: "دا آفلاین مرستیال ټاکل شوي قالبونه کاروي. ژوندۍ ډاټا نه رااخلي او د وړ انجنیري، حقوقي، چاپېریالي یا مالي ارزونې ځای نه نیسي.", phaseNames: ["ساحه او بنسټیز معلومات", "غوراوي او امکان‌سنجونه", "خوندیتوب او طرحه", "تمویل او تدارکات", "تطبیق او عملیات"], checklistItems: ["د خدمت اړتیا، ګټه‌اخیستونکي او د باور وړ بنسټیز معلومات تایید کړئ.", "تخنیکي غوراوي د ځایي ځمکې، اقلیم او کاري شرایطو له مخې پرتله کړئ.", "د ساحې څېړنې او خپلواکې تخنیکي، اقتصادي، چاپېریالي او ټولنیزې ارزونې بشپړې کړئ.", "د اقلیم مقاومت، خوندیتوب، ځمکې ته لاسرسی، ساتنه او د ژوند دورې پای وټاکئ.", "اټکلونه، لګښتونه او جوازونه له وړ سیمه‌ییزو او نړیوالو ادارو سره تایید کړئ."], riskItems: ["لاسرسی، امنیت او د ځمکې حقونه — د ساحوي کار مخکې لاسرسی او قانوني بهیر تایید کړئ.", "چاپېریالي او ټولنیزې اغېزې — بدیلونه او د اغېزو کمول له اغېزمنو ټولنو سره وارزوئ.", "د لګښت، مهالویش او ژوند دورې ناڅرګندتیا — خپلواک اټکلونه، احتیاطي بودیجه او د ساتنې پلانونه وکاروئ."],     disclaimer: "مفهومي پلان جوړونې مرسته ده، د امکان‌سنجۍ مطالعه، انجنیري لارښوونه، مالي ژمنه یا تایید نه دی.", matchmaking: "د نړیوالو استعدادونو او څېړنو نښلول", openChallenges: "د ولایتونو پرانیستې ننګونې", matchProvince: "د ولایت له مخې", matchSector: "د سکټور له مخې", noMatches: "اوس مهال په لړلیک کې تایید شوي پروفایلونه له دې ننګونې سره نه سمون خوري. د راتلونکې کاري ډلې لپاره نوم‌لیکنه وکړئ.", technicalGroup: "تخنیکي کاري ډله"
  },
  fr: {
    navTwin: "Jumeau numérique", navCopilot: "Copilote IA", twinKicker: "01 / Jumeau numérique national", twinTitle: "L’Afghanistan en perspective.", twinIntro: "Une vue topographique exploratoire reliant corridors stratégiques, énergie, minerais et systèmes hydriques.", layers: "Couches stratégiques", transport: "Rail & transit", energy: "Énergie propre", minerals: "Minerais & industrie", water: "Sécurité hydrique", satellite: "Satellite", terrain: "Topographie", investment: "Investissement indicatif", multiplier: "Multiplicateur illustratif", technical: "Résumé technique", status: "État de planification", join: "Rejoindre le consortium du projet", mapLoading: "Chargement de la carte topographique libre…", mapError: "Le service cartographique est inaccessible. Vérifiez la connexion et rechargez la page.", mapDisclaimer: "Emplacements et tracés conceptuels uniquement. Ni relevés, ni alignements approuvés, ni plans d’ingénierie, ni études de faisabilité, ni offres d’investissement. Les tuiles d’altitude et de fond de carte sont fournies par des tiers.", copilotKicker: "02 / Copilote d’ingénierie", copilotTitle: "Transformer un défi en première feuille de route.", copilotIntro: "Générez un cadrage structuré et adaptable pour les provinces et secteurs prioritaires d’Afghanistan. Sans service IA externe ni clé API payante.", province: "Province", sector: "Secteur", budget: "Enveloppe indicative de planification (EUR)", generate: "Générer la feuille de route", phases: "Feuille de route par phases", checklist: "Liste de vérification de faisabilité", standards: "Normes candidates à vérifier", risks: "Matrice des risques et mesures", budgetFramework: "Cadre budgétaire illustratif", candidate: "Point de départ uniquement", noApi: "Cet assistant hors ligne utilise des modèles éditoriaux. Il ne consulte pas de données en direct et ne remplace pas une expertise technique, juridique, environnementale ou financière qualifiée.", phaseNames: ["Cadrage & référence", "Options & faisabilité", "Garanties & conception", "Financement & marchés", "Réalisation & exploitation"], checklistItems: ["Confirmer le besoin de service, les bénéficiaires et les données de référence fiables.", "Comparer les options viables selon le terrain, le climat et les conditions d’exploitation locales.", "Réaliser les études de site et les évaluations indépendantes techniques, économiques, environnementales et sociales.", "Définir la résilience climatique, la sûreté, l’accès foncier, la maintenance et la fin de vie.", "Valider les hypothèses, coûts et autorisations auprès des autorités compétentes."], riskItems: ["Accès, sécurité et droits fonciers — confirmer l’accès au site et les procédures légales avant les travaux.", "Impacts environnementaux et sociaux — étudier les alternatives et mesures avec les communautés concernées.", "Incertitude des coûts, délais et cycle de vie — prévoir estimations indépendantes, provisions et maintenance."],     disclaimer: "Aide illustrative à la planification, pas une étude de faisabilité, instruction d’ingénierie, promesse de financement ou approbation.", matchmaking: "Mise en relation mondiale des talents et de la recherche", openChallenges: "Défis provinciaux ouverts", matchProvince: "Filtrer par province", matchSector: "Filtrer par secteur", noMatches: "Aucun profil vérifié de l’annuaire ne correspond actuellement. Inscrivez-vous pour un futur groupe de travail.", technicalGroup: "Groupe de travail technique"
  },
  ar: {
    navTwin: "التوأم الرقمي", navCopilot: "المساعد الهندسي", twinKicker: "٠١ / التوأم الرقمي الوطني", twinTitle: "أفغانستان ضمن صورة مترابطة.", twinIntro: "عرض تضاريسي استكشافي يربط الممرات الاستراتيجية والطاقة والمعادن وأنظمة المياه.", layers: "الطبقات الاستراتيجية", transport: "السكك والنقل العابر", energy: "الطاقة النظيفة", minerals: "المعادن والصناعة", water: "أمن المياه", satellite: "الأقمار الصناعية", terrain: "التضاريس", investment: "استثمار إرشادي", multiplier: "مضاعف توضيحي", technical: "ملخص تقني", status: "حالة التخطيط", join: "الانضمام إلى ائتلاف المشروع", mapLoading: "جارٍ تحميل خريطة التضاريس المفتوحة…", mapError: "تعذر الوصول إلى خدمة الخرائط. تحقق من الاتصال وأعد تحميل الصفحة.", mapDisclaimer: "المواقع والمسارات تصورية فقط، وليست مسحاً أو مسارات معتمدة أو تصاميم هندسية أو دراسات جدوى أو عروض استثمار. يوفر أطراف خارجية بيانات الارتفاع والخرائط.", copilotKicker: "٠٢ / المساعد الهندسي", copilotTitle: "حوّل التحدي إلى خارطة طريق أولية.", copilotIntro: "أنشئ إطاراً منظماً قابلاً للتكييف محلياً للمحافظات والقطاعات ذات الأولوية في أفغانستان، من دون خدمة ذكاء اصطناعي خارجية أو مفتاح API مدفوع.", province: "المحافظة", sector: "القطاع", budget: "مخصص تخطيط إرشادي (يورو)", generate: "إنشاء خارطة الطريق", phases: "خارطة الطريق المرحلية", checklist: "قائمة تحقق الجدوى", standards: "معايير مرشحة للتحقق", risks: "مصفوفة المخاطر والتخفيف", budgetFramework: "إطار ميزانية توضيحي", candidate: "نقطة بداية فقط", noApi: "يستخدم هذا المساعد غير المتصل قوالب منتقاة. لا يسترجع بيانات مباشرة ولا يحل محل مراجعة هندسية أو قانونية أو بيئية أو مالية مؤهلة.", phaseNames: ["النطاق وخط الأساس", "الخيارات والجدوى", "الضمانات والتصميم", "التمويل والمشتريات", "التنفيذ والتشغيل"], checklistItems: ["تأكيد الحاجة إلى الخدمة والمستفيدين وبيانات خط الأساس الموثوقة.", "مقارنة الخيارات المجدية تقنياً وفق التضاريس والمناخ وظروف التشغيل المحلية.", "إجراء دراسات الموقع وتقييمات مستقلة تقنية واقتصادية وبيئية واجتماعية.", "تحديد المرونة المناخية والسلامة والوصول إلى الأرض والصيانة ومتطلبات نهاية العمر.", "التحقق من الافتراضات والتكاليف والموافقات مع السلطات المختصة."], riskItems: ["الوصول والأمن وحقوق الأرض — تأكيد الوصول والإجراءات القانونية قبل العمل الميداني.", "الآثار البيئية والاجتماعية — تقييم البدائل والتدابير مع المجتمعات المتأثرة.", "عدم يقين التكلفة والجدول ودورة الحياة — استخدام تقديرات مستقلة واحتياطيات وخطط صيانة."],     disclaimer: "مساعدة تخطيطية توضيحية وليست دراسة جدوى أو تعليمات هندسية أو التزاماً تمويلياً أو مصادقة.", matchmaking: "الربط العالمي بين الكفاءات والبحث", openChallenges: "تحديات المحافظات المفتوحة", matchProvince: "التصفية حسب المحافظة", matchSector: "التصفية حسب القطاع", noMatches: "لا توجد حالياً ملفات موثقة في الدليل تطابق هذا التحدي. سجّل للانضمام إلى مجموعة عمل مستقبلية.", technicalGroup: "مجموعة عمل تقنية"
  },
  zh: {
    navTwin: "国家数字孪生", navCopilot: "工程助手", twinKicker: "01 / 国家数字孪生", twinTitle: "以互联视角观察阿富汗。", twinIntro: "探索性地形视图，连接战略走廊、能源、矿产和水系统。", layers: "战略图层", transport: "铁路与过境运输", energy: "清洁能源", minerals: "矿产与工业", water: "水安全", satellite: "卫星图", terrain: "地形图", investment: "参考投资额", multiplier: "示意乘数", technical: "技术摘要", status: "规划状态", join: "加入项目联盟", mapLoading: "正在加载开放地形图…", mapError: "无法连接地图服务。请检查网络后重新加载。", mapDisclaimer: "地点与路线仅为概念示意，不构成测绘、批准线路、工程设计、可行性结论或投资要约。高程和底图图块由第三方提供。", copilotKicker: "02 / 工程助手", copilotTitle: "将挑战转化为初步路线图。", copilotIntro: "为阿富汗各省和优先领域生成结构化、可本地调整的规划初稿。无需外部 AI 服务或付费 API 密钥。", province: "省份", sector: "领域", budget: "参考规划预算（欧元）", generate: "生成路线图", phases: "分阶段路线图", checklist: "可行性核查清单", standards: "待核实的候选标准", risks: "风险与缓解矩阵", budgetFramework: "示意预算框架", candidate: "仅供起步参考", noApi: "此离线助手使用精选模板，不检索实时数据，也不能替代合格的工程、法律、环境或财务审查。", phaseNames: ["范围与基线", "方案与可行性", "保障与设计", "融资与采购", "交付与运营"], checklistItems: ["确认服务需求、受益群体和可靠的基线数据。", "结合当地地形、气候和运营条件比较技术可行的方案。", "完成现场调查以及独立的技术、经济、环境和社会评估。", "明确气候韧性、安全、用地、维护和生命周期结束要求。", "与有权的本地和国际机构核实假设、成本和审批要求。"], riskItems: ["准入、安全与土地权属——现场工作前确认场地准入和合法程序。", "环境与社会影响——与受影响社区评估替代方案和缓解措施。", "成本、工期和生命周期不确定性——采用独立估算、预备金和维护计划。"],     disclaimer: "此内容仅为示意性规划辅助，不是可行性研究、工程指令、融资承诺或认可。", matchmaking: "全球人才与高校研究匹配", openChallenges: "开放的省级挑战", matchProvince: "按省份筛选", matchSector: "按领域筛选", noMatches: "当前目录中没有匹配此挑战的已验证档案。请注册以加入后续工作组。", technicalGroup: "技术工作组"
  },
  ru: {
    navTwin: "Цифровой двойник", navCopilot: "Инженерный помощник", twinKicker: "01 / Национальный цифровой двойник", twinTitle: "Афганистан в едином контексте.", twinIntro: "Исследовательское представление рельефа, связывающее стратегические коридоры, энергетику, минералы и водные системы.", layers: "Стратегические слои", transport: "Железные дороги и транзит", energy: "Чистая энергетика", minerals: "Минералы и промышленность", water: "Водная безопасность", satellite: "Спутник", terrain: "Топография", investment: "Ориентировочные инвестиции", multiplier: "Иллюстративный мультипликатор", technical: "Техническое резюме", status: "Статус планирования", join: "Вступить в консорциум проекта", mapLoading: "Загрузка открытой карты рельефа…", mapError: "Не удалось подключиться к картографическому сервису. Проверьте соединение и обновите страницу.", mapDisclaimer: "Показаны только концептуальные объекты и маршруты. Это не съёмка, утверждённые трассы, инженерный проект, технико-экономическое обоснование или инвестиционное предложение. Данные высот и карт предоставляются сторонними сервисами.", copilotKicker: "02 / Инженерный помощник", copilotTitle: "Превратите задачу в первоначальный план.", copilotIntro: "Создайте структурированный, адаптируемый к местным условиям план для провинций и приоритетных секторов Афганистана. Без внешнего ИИ-сервиса и платного API-ключа.", province: "Провинция", sector: "Сектор", budget: "Ориентировочный бюджет планирования (EUR)", generate: "Создать план", phases: "Поэтапный план", checklist: "Контрольный список обоснования", standards: "Кандидатные стандарты для проверки", risks: "Матрица рисков и мер", budgetFramework: "Иллюстративная бюджетная структура", candidate: "Только отправная точка", noApi: "Этот автономный помощник использует проверенные шаблоны. Он не получает актуальные данные и не заменяет квалифицированную инженерную, юридическую, экологическую или финансовую экспертизу.", phaseNames: ["Объём и исходные данные", "Варианты и обоснование", "Защита и проектирование", "Финансирование и закупки", "Реализация и эксплуатация"], checklistItems: ["Подтвердить потребность в услуге, бенефициаров и надёжные исходные данные.", "Сравнить технически осуществимые варианты с учётом местного рельефа, климата и эксплуатации.", "Провести изыскания и независимые технические, экономические, экологические и социальные оценки.", "Определить климатическую устойчивость, безопасность, доступ к земле, обслуживание и вывод из эксплуатации.", "Проверить предположения, затраты и разрешения с компетентными органами."], riskItems: ["Доступ, безопасность и права на землю — подтвердить доступ и законные процедуры до полевых работ.", "Экологические и социальные последствия — оценить варианты и меры совместно с затронутыми сообществами.", "Неопределённость затрат, сроков и жизненного цикла — использовать независимые оценки, резервы и планы обслуживания."],     disclaimer: "Иллюстративная помощь в планировании, а не технико-экономическое обоснование, инженерное указание, финансовое обязательство или одобрение.", matchmaking: "Глобальный подбор специалистов и исследователей", openChallenges: "Открытые задачи провинций", matchProvince: "Фильтр по провинции", matchSector: "Фильтр по сектору", noMatches: "В каталоге пока нет проверенных профилей, соответствующих этой задаче. Зарегистрируйтесь для будущей рабочей группы.", technicalGroup: "Техническая рабочая группа"
  }
};

export const copilotStandardsDisclaimer: Record<Locale, string> = {
  en: "Standards are candidate references; qualified professionals must confirm editions, applicability, and national adoption.",
  de: "Normen sind mögliche Referenzen; Fachleute müssen Ausgabe, Anwendbarkeit und nationale Übernahme bestätigen.",
  "fa-AF": "استانداردها مراجع پیشنهادی‌اند؛ متخصصان صلاحیت‌دار باید نسخه، کاربرد و پذیرش ملی آن‌ها را تأیید کنند.",
  ps: "معیارونه وړاندیز شوې سرچینې دي؛ مسلکي کسان باید نسخه، کارېدنه او ملي منل کېدل تایید کړي.",
  fr: "Les normes sont des références candidates ; des professionnels qualifiés doivent confirmer leur édition, leur applicabilité et leur adoption nationale.",
  ar: "المعايير مراجع مقترحة؛ ويجب على المختصين تأكيد الإصدار ومدى الانطباق والاعتماد الوطني.",
  zh: "所列标准仅为候选参考；须由合格专业人员确认版本、适用性及国家采纳情况。",
  ru: "Стандарты приведены для рассмотрения; специалисты должны подтвердить редакцию, применимость и национальное принятие."
};

export const digitalTwinUiCopy: Record<Locale, {
  mapLabel: string;
  closeProject: string;
  retry: string;
  viewControls: string;
  zoomIn: string;
  zoomOut: string;
  rotateLeft: string;
  rotateRight: string;
  pitch: string;
  resetView: string;
  fallback: string;
}> = {
  en: { mapLabel: "Interactive terrain map of Afghanistan", closeProject: "Close project details", retry: "Reload map", viewControls: "Map view controls", zoomIn: "Zoom in", zoomOut: "Zoom out", rotateLeft: "Rotate left", rotateRight: "Rotate right", pitch: "Toggle 3D pitch", resetView: "Reset view", fallback: "3D map unavailable; showing a clickable schematic instead." },
  de: { mapLabel: "Interaktive Geländekarte Afghanistans", closeProject: "Projektdetails schließen", retry: "Karte neu laden", viewControls: "Kartenansicht-Steuerung", zoomIn: "Vergrößern", zoomOut: "Verkleinern", rotateLeft: "Nach links drehen", rotateRight: "Nach rechts drehen", pitch: "3D-Neigung umschalten", resetView: "Ansicht zurücksetzen", fallback: "3D-Karte nicht verfügbar; stattdessen wird eine anklickbare schematische Karte angezeigt." },
  "fa-AF": { mapLabel: "نقشهٔ تعاملی زمین افغانستان", closeProject: "بستن جزئیات پروژه", retry: "بارگذاری دوبارهٔ نقشه", viewControls: "کنترل‌های نمای نقشه", zoomIn: "بزرگ‌نمایی", zoomOut: "کوچک‌نمایی", rotateLeft: "چرخش به چپ", rotateRight: "چرخش به راست", pitch: "تغییر زاویهٔ سه‌بعدی", resetView: "بازنشانی نما", fallback: "نقشهٔ سه‌بعدی در دسترس نیست؛ در عوض نقشهٔ شماتیکِ قابل کلیک نمایش داده می‌شود." },
  ps: { mapLabel: "د افغانستان متقابل توپوګرافیک نقشه", closeProject: "د پروژې جزئیات بندول", retry: "نقشه بیا پورته کول", viewControls: "د نقشې د لید کنټرولونه", zoomIn: "لویول", zoomOut: "کوچنیول", rotateLeft: "چپ لوري ته تاوول", rotateRight: "ښي لوري ته تاوول", pitch: "درې‌بعدي کږوالی بدلول", resetView: "لید بېرته سمول", fallback: "درې‌بعدي نقشه نشته؛ پر ځای یې د کلیک وړ سکیماتیکه نقشه ښودل کېږي." },
  fr: { mapLabel: "Carte topographique interactive de l’Afghanistan", closeProject: "Fermer les détails du projet", retry: "Recharger la carte", viewControls: "Commandes de la carte", zoomIn: "Zoom avant", zoomOut: "Zoom arrière", rotateLeft: "Tourner à gauche", rotateRight: "Tourner à droite", pitch: "Activer l’inclinaison 3D", resetView: "Réinitialiser la vue", fallback: "Carte 3D indisponible ; une carte schématique cliquable est affichée à la place." },
  ar: { mapLabel: "خريطة تضاريس تفاعلية لأفغانستان", closeProject: "إغلاق تفاصيل المشروع", retry: "إعادة تحميل الخريطة", viewControls: "عناصر التحكم في عرض الخريطة", zoomIn: "تكبير", zoomOut: "تصغير", rotateLeft: "تدوير لليسار", rotateRight: "تدوير لليمين", pitch: "تبديل الميل ثلاثي الأبعاد", resetView: "إعادة ضبط العرض", fallback: "الخريطة ثلاثية الأبعاد غير متاحة؛ تُعرض بدلاً منها خريطة تخطيطية قابلة للنقر." },
  zh: { mapLabel: "阿富汗交互式地形图", closeProject: "关闭项目详情", retry: "重新加载地图", viewControls: "地图视图控制", zoomIn: "放大", zoomOut: "缩小", rotateLeft: "向左旋转", rotateRight: "向右旋转", pitch: "切换 3D 倾斜", resetView: "重置视图", fallback: "3D 地图不可用；现改为显示可点击的示意图。" },
  ru: { mapLabel: "Интерактивная карта рельефа Афганистана", closeProject: "Закрыть сведения о проекте", retry: "Перезагрузить карту", viewControls: "Управление видом карты", zoomIn: "Приблизить", zoomOut: "Отдалить", rotateLeft: "Повернуть влево", rotateRight: "Повернуть вправо", pitch: "Включить наклон 3D", resetView: "Сбросить вид", fallback: "3D-карта недоступна; вместо неё показана интерактивная схема." }
};

export const matchmakingCopy: Record<Locale, {
  conceptStage: string;
  disclaimer: string;
  challengeTitles: Record<string, string>;
}> = {
  en: {
    conceptStage: "Concept stage",
    disclaimer: "These exploratory prompts are not official projects or confirmed vacancies. Matches use approved public profile expertise and do not imply endorsement or availability.",
    challengeTitles: { energy: "Solar and grid-integration screening", water: "Irrigation and basin-data coordination", digital: "Interoperable digital public infrastructure", rail: "Geotechnical and corridor-planning questions" }
  },
  de: {
    conceptStage: "Konzeptphase",
    disclaimer: "Diese Erkundungsfragen sind keine offiziellen Projekte oder bestätigten Stellen. Vorschläge nutzen Kompetenzen genehmigter öffentlicher Profile und bedeuten weder Empfehlung noch Verfügbarkeit.",
    challengeTitles: { energy: "Solarenergie und Netzintegration prüfen", water: "Bewässerung und Einordnung von Beckendaten", digital: "Interoperable digitale öffentliche Infrastruktur", rail: "Geotechnik und Korridorplanung" }
  },
  "fa-AF": {
    conceptStage: "مرحلهٔ مفهومی",
    disclaimer: "این پرسش‌های اکتشافی پروژهٔ رسمی یا فرصت کاری تأییدشده نیستند. تطبیق‌ها بر مهارت‌های پروفایل‌های عامه و تأییدشده تکیه دارند و به معنای تأیید یا موجودیت فرصت نیستند.",
    challengeTitles: { energy: "بررسی انرژی آفتابی و اتصال به شبکه", water: "هماهنگی آبیاری و داده‌های حوزه", digital: "زیرساخت عمومی دیجیتالِ تعامل‌پذیر", rail: "مسائل جیوتخنیکی و برنامه‌ریزی دهلیز" }
  },
  ps: {
    conceptStage: "مفهومي پړاو",
    disclaimer: "دا اکتشافي پوښتنې رسمي پروژې یا تایید شوې دندې نه دي. وړاندیزونه د تایید شویو عامه پروفایلونو پر مهارتونو ولاړ دي او د تایید یا شتون معنا نه لري.",
    challengeTitles: { energy: "د لمریزې انرژۍ او شبکې یوځای کول", water: "د اوبو لګولو او حوزې د معلوماتو همغږي", digital: "ګډ کار کوونکی ډیجیټلي عامه زېربنا", rail: "جیوتخنیکي او دهلېز پلان جوړونې پوښتنې" }
  },
  fr: {
    conceptStage: "Phase conceptuelle",
    disclaimer: "Ces pistes exploratoires ne sont ni des projets officiels ni des postes confirmés. Les correspondances utilisent les compétences de profils publics approuvés et ne valent ni recommandation ni disponibilité.",
    challengeTitles: { energy: "Étude solaire et intégration au réseau", water: "Coordination de l’irrigation et des données de bassin", digital: "Infrastructure publique numérique interopérable", rail: "Questions géotechniques et de planification des corridors" }
  },
  ar: {
    conceptStage: "مرحلة مفاهيمية",
    disclaimer: "هذه محاور استكشافية وليست مشاريع رسمية أو وظائف مؤكدة. تعتمد المطابقة على خبرات الملفات العامة المعتمدة ولا تعني التوصية أو التوفر.",
    challengeTitles: { energy: "دراسة الطاقة الشمسية وربط الشبكة", water: "تنسيق الري وبيانات الأحواض", digital: "بنية تحتية رقمية عامة قابلة للتشغيل البيني", rail: "مسائل الجيوتقنية وتخطيط الممرات" }
  },
  zh: {
    conceptStage: "概念阶段",
    disclaimer: "这些探索性议题并非官方项目或已确认职位。匹配依据已批准公开档案中的专业技能，不代表背书或人员可用。",
    challengeTitles: { energy: "太阳能与电网接入评估", water: "灌溉与流域数据协调", digital: "互操作数字公共基础设施", rail: "岩土工程与交通走廊规划议题" }
  },
  ru: {
    conceptStage: "Концептуальная стадия",
    disclaimer: "Эти исследовательские задачи не являются официальными проектами или подтверждёнными вакансиями. Подбор основан на компетенциях одобренных публичных профилей и не означает рекомендации или доступности.",
    challengeTitles: { energy: "Оценка солнечной энергетики и интеграции в сеть", water: "Координация ирригации и данных речных бассейнов", digital: "Совместимая цифровая общественная инфраструктура", rail: "Геотехнические вопросы и планирование коридоров" }
  }
};

export type TwinCategory = "rail" | "energy" | "minerals" | "water";

export type TwinProject = {
  id: string;
  name: string;
  category: TwinCategory;
  province: string;
  sector: string;
  investmentEuro: number | null;
  multiplier: string;
  summary: string;
  status: string;
  coordinates: [number, number];
};

export const twinProjects: TwinProject[] = [
  { id: "trans-afghan", name: "Trans-Afghan Railway", category: "rail", province: "Samangan · Kabul · Logar", sector: "sector_rail", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Cross-country railway concept linking northern freight gateways to Kabul and onward regional trade. Alignment, demand and safeguards require independent study.", status: "Concept", coordinates: [67.71, 34.75] },
  { id: "ring-road", name: "National Ring Road", category: "rail", province: "National", sector: "sector_transport", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Road network rehabilitation and resilience concept. This line is schematic and does not indicate current condition or approved work.", status: "Concept", coordinates: [64.5, 34.2] },
  { id: "herat-khaf", name: "Herat–Khaf Railway", category: "rail", province: "Herat", sector: "sector_rail", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Cross-border rail connection shown for regional context. Operational capacity and any future extensions require current verification.", status: "Exploration", coordinates: [62.2, 34.35] },
  { id: "lapis-lazuli", name: "Lapis Lazuli Corridor", category: "rail", province: "Herat · Faryab · Jawzjan", sector: "sector_transport", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Multimodal trade corridor concept connecting Afghanistan with regional markets. Border, logistics and route data are indicative only.", status: "Concept", coordinates: [65.5, 35.4] },
  { id: "kajaki", name: "Kajaki Hydropower", category: "energy", province: "Helmand", sector: "sector_energy", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Hydropower asset context marker; installed capacity, operating status and rehabilitation needs must be verified with authoritative sources.", status: "Assessment required", coordinates: [65.12, 32.31] },
  { id: "salma", name: "Salma Hydropower", category: "energy", province: "Herat", sector: "sector_energy", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Hydropower and irrigation context marker. Current generation, reservoir operations and downstream needs require verification.", status: "Assessment required", coordinates: [63.62, 34.76] },
  { id: "naghlu", name: "Naghlu Hydropower", category: "energy", province: "Kabul", sector: "sector_energy", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Hydropower context marker near the Kabul River. Asset condition, grid connection and environmental flows require study.", status: "Assessment required", coordinates: [69.72, 34.65] },
  { id: "solar-kandahar", name: "Kandahar solar resource zone", category: "energy", province: "Kandahar", sector: "sector_energy", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Indicative high-irradiance screening area, not a measured resource assessment. Grid, land, storage and seasonal demand studies are required.", status: "Screening concept", coordinates: [65.71, 31.63] },
  { id: "solar-herat", name: "Herat solar resource zone", category: "energy", province: "Herat", sector: "sector_energy", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Indicative solar screening area. Validate irradiation, grid capacity, land rights, water needs and environmental constraints.", status: "Screening concept", coordinates: [62.2, 34.35] },
  { id: "solar-farah", name: "Farah solar resource zone", category: "energy", province: "Farah", sector: "sector_energy", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Indicative solar screening area, subject to resource measurement, site assessment, grid study and community consultation.", status: "Screening concept", coordinates: [62.12, 32.37] },
  { id: "mes-aynak", name: "Mes Aynak Copper", category: "minerals", province: "Logar", sector: "sector_industry", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Mineral-development context marker. Resource, water, heritage, environmental, social and commercial data require independent verification.", status: "Assessment required", coordinates: [69.28, 34.23] },
  { id: "hajigak", name: "Hajigak Iron", category: "minerals", province: "Bamyan", sector: "sector_industry", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Iron-ore development and enabling-infrastructure concept. Resource classification and transport, energy and environmental studies are needed.", status: "Assessment required", coordinates: [67.9, 34.8] },
  { id: "lithium", name: "Ghazni / Nuristan lithium prospects", category: "minerals", province: "Ghazni · Nuristan", sector: "sector_industry", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Prospect-level marker only. No resource quantity, grade or commercial viability is implied; independent geological validation is essential.", status: "Prospect concept", coordinates: [68.42, 33.55] },
  { id: "helmand-rare-earths", name: "Helmand mineral prospects", category: "minerals", province: "Helmand", sector: "sector_industry", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Regional mineral prospect context. No reserve or economic claim is made; geological, environmental, water and social diligence is required.", status: "Prospect concept", coordinates: [64.9, 31.3] },
  { id: "qosh-tepa", name: "Qosh Tepa Canal", category: "water", province: "Balkh · Jawzjan · Faryab", sector: "sector_water", investmentEuro: null, multiplier: "Illustrative; not assessed", summary: "Water-transfer infrastructure context marker. Hydrology, transboundary impacts, operations, water allocation and environmental flows need transparent review.", status: "Assessment required", coordinates: [66.1, 36.3] },
  { id: "amu-darya", name: "Amu Darya Basin", category: "water", province: "Northern provinces", sector: "sector_water", investmentEuro: null, multiplier: "Not applicable", summary: "River-basin context layer. Boundaries and flows are simplified; consult basin authorities and current hydrological datasets.", status: "Reference layer", coordinates: [66.0, 37.2] },
  { id: "helmand-river", name: "Helmand River Basin", category: "water", province: "Central · Southern provinces", sector: "sector_water", investmentEuro: null, multiplier: "Not applicable", summary: "River-basin context layer. It does not show water rights, flow conditions or operational infrastructure.", status: "Reference layer", coordinates: [64.2, 33.3] },
  { id: "harirod", name: "Harirod Basin", category: "water", province: "Herat", sector: "sector_water", investmentEuro: null, multiplier: "Not applicable", summary: "River-basin context layer. Flow, allocation and cross-border water information require authoritative data.", status: "Reference layer", coordinates: [61.8, 34.5] }
];

export const twinLines: { category: TwinCategory; coordinates: [number, number][] }[] = [
  { category: "rail", coordinates: [[67.1, 36.7], [67.1, 36.7], [67.7, 34.7], [69.2, 34.5], [69.0, 34.0]] },
  { category: "rail", coordinates: [[62.2, 34.35], [63.1, 34.4], [64.2, 34.5], [65.5, 35.4], [67.1, 36.7], [69.7, 34.65], [65.7, 31.6], [62.2, 34.35]] },
  { category: "rail", coordinates: [[60.1, 34.6], [62.2, 34.35], [65.5, 35.4], [66.7, 36.7], [67.1, 36.7]] },
  { category: "rail", coordinates: [[62.2, 34.35], [65.5, 35.4], [66.1, 36.3], [67.1, 36.7]] },
  { category: "energy", coordinates: [[62.2, 34.35], [63.62, 34.76], [65.12, 32.31]] },
  { category: "energy", coordinates: [[62.12, 32.37], [65.71, 31.63], [68.0, 32.5], [69.72, 34.65]] },
  { category: "minerals", coordinates: [[67.9, 34.8], [67.71, 34.5], [69.28, 34.23]] },
  { category: "minerals", coordinates: [[64.9, 31.3], [65.71, 31.63], [67.0, 33.0], [69.28, 34.23]] },
  { category: "water", coordinates: [[60.5, 37.1], [62.4, 37.0], [64.0, 37.1], [66.0, 37.2], [68.0, 37.1]] },
  { category: "water", coordinates: [[66.1, 36.4], [66.3, 36.0], [65.8, 35.4], [65.5, 35.0]] },
  { category: "water", coordinates: [[66.0, 34.8], [65.1, 34.1], [64.1, 33.3], [63.2, 32.5], [62.9, 31.5]] },
  { category: "water", coordinates: [[60.8, 35.4], [61.8, 34.5], [62.2, 34.35], [62.7, 33.8]] }
];

export const afghanProvinces = [
  "Badakhshan", "Badghis", "Baghlan", "Balkh", "Bamyan", "Daykundi", "Farah", "Faryab", "Ghazni",
  "Ghor", "Helmand", "Herat", "Jawzjan", "Kabul", "Kandahar", "Kapisa", "Khost", "Kunar",
  "Kunduz", "Laghman", "Logar", "Nangarhar", "Nimroz", "Nuristan", "Paktia", "Paktika",
  "Panjshir", "Parwan", "Samangan", "Sar-e Pol", "Takhar", "Uruzgan", "Wardak", "Zabul"
] as const;

export const copilotSectors = [
  { id: "energy", labelKey: "sector_energy", standards: ["IEC 61724-1", "IEC 62257", "IEC 60364", "ISO 14001"] },
  { id: "water", labelKey: "sector_water", standards: ["ISO 14046", "ICOLD guidance", "WHO drinking-water guidelines", "ISO 31000"] },
  { id: "rail", labelKey: "sector_rail", standards: ["EN 50126 / EN 50128 / EN 50129", "UIC guidance", "Eurocodes (site-specific adoption)", "ISO 55001"] },
  { id: "digital", labelKey: "sector_digital", standards: ["OpenID Connect", "W3C accessibility guidance", "ISO/IEC 27001", "NIST Cybersecurity Framework"] },
  { id: "agriculture", labelKey: "sector_agriculture", standards: ["FAO irrigation and drainage guidance", "ISO 14046", "Codex Alimentarius", "ISO 22000"] },
  { id: "minerals", labelKey: "sector_industry", standards: ["CRIRSCO reporting templates", "IFC Performance Standards", "EITI Standard", "ISO 14001"] },
  { id: "education", labelKey: "sector_education", standards: ["ISO 21001", "UNESCO TVET guidance", "ISO 9001", "WCAG 2.2"] }
] as const;

export const suiteLabels: Record<Locale, {
  province: string;
  selectMarker: string;
  notAssessed: string;
  budgetEuro: string;
  timelineMonths: string;
  esgScore: string;
  technicalAbstract: string;
  peerReviews: string;
  writeReview: string;
  recommendation: string;
  endorse: string;
  revise: string;
  decline: string;
  reviewNote: string;
  submitReview: string;
  verifiedReviewers: string;
  verifiedAuthors: string;
  reviewSent: string;
  reviewError: string;
  months: string;
  consortiumTitle: string;
  consortiumIntro: string;
  projectTitle: string;
  institutions: string;
  technicalAssistance: string;
  submitProposal: string;
  proposalStatus: string;
  statusProposed: string;
  statusReviewing: string;
  statusActive: string;
  statusCompleted: string;
  statusDeclined: string;
  credentials: string;
  verifyCredential: string;
  issued: string;
  credentialHash: string;
  addLinkedIn: string;
  copyVerificationLink: string;
  impactTitle?: string;
  impactIntro?: string;
  impactDisclaimer?: string;
  assumptions?: string;
  gdpFactor?: string;
  compoundingRate?: string;
  jobsFactor?: string;
  tradeFactor?: string;
  mwFactor?: string;
  demandMw?: string;
  simulate?: string;
  modeledOutput?: string;
  jobYears?: string;
  tradeVolume?: string;
  energyIndependence?: string;
  to2040?: string;
}> = {
  en: { province: "Province", selectMarker: "Select a map marker to view its planning context.", notAssessed: "Not assessed", budgetEuro: "Indicative budget (EUR)", timelineMonths: "Timeline (months)", esgScore: "ESG / sustainability score (0–100)", technicalAbstract: "Technical abstract", peerReviews: "Peer reviews", writeReview: "Write a technical review", recommendation: "Recommendation", endorse: "Endorse", revise: "Revise", decline: "Do not endorse", reviewNote: "Review rationale (30–3,000 characters)", submitReview: "Submit review", verifiedReviewers: "Peer reviews are open to approved, verified engineers.", verifiedAuthors: "Blueprint submissions are open to approved, verified engineers.", reviewSent: "Review submitted. It will appear publicly with this blueprint after publication.", reviewError: "The review could not be saved. You may already have reviewed this blueprint.", months: "months", consortiumTitle: "Propose a project consortium", consortiumIntro: "Submit a cross-border research, engineering, or technical-assistance proposal for administrator review.", projectTitle: "Project or research-chair title", institutions: "Proposed partner institutions", technicalAssistance: "Technical assistance pledge / joint work plan", submitProposal: "Submit consortium proposal", proposalStatus: "Your proposal status", statusProposed: "Proposed", statusReviewing: "In review", statusActive: "Active", statusCompleted: "Completed", statusDeclined: "Declined", credentials: "Verifiable credential", verifyCredential: "Credential verification", issued: "Issued", credentialHash: "Verification hash", addLinkedIn: "Add to LinkedIn", copyVerificationLink: "Copy verification link", impactTitle: "Economic value-chain simulator", impactIntro: "Build a transparent, user-calibrated scenario for energy, rail, water, and local mineral processing through 2040.", impactDisclaimer: "This calculator does not forecast Afghanistan’s GDP or employment. Outputs are arithmetic scenarios from the assumptions you enter; no external economic data or multipliers are included.", assumptions: "Scenario assumptions", gdpFactor: "Value-chain output multiplier (EUR/EUR)", compoundingRate: "Annual compounding rate (%)", jobsFactor: "Job-years per EUR billion invested", tradeFactor: "Annual trade volume per EUR billion in rail + minerals", mwFactor: "New capacity MW per EUR billion in energy", demandMw: "Reference peak demand (MW)", simulate: "Update scenario", modeledOutput: "Modeled value-chain output by 2040", jobYears: "Cumulative job-years", tradeVolume: "Annual trade volume scenario", energyIndependence: "Additional energy capacity / reference demand", to2040: "Projection horizon to 2040" },
  de: { province: "Provinz", selectMarker: "Wählen Sie einen Kartenmarker für den Planungskontext.", notAssessed: "Nicht bewertet", budgetEuro: "Indikatives Budget (EUR)", timelineMonths: "Zeitrahmen (Monate)", esgScore: "ESG-/Nachhaltigkeitswert (0–100)", technicalAbstract: "Technische Kurzbeschreibung", peerReviews: "Fachgutachten", writeReview: "Fachliche Prüfung verfassen", recommendation: "Empfehlung", endorse: "Befürworten", revise: "Überarbeiten", decline: "Nicht befürworten", reviewNote: "Begründung (30–3.000 Zeichen)", submitReview: "Prüfung einreichen", verifiedReviewers: "Fachgutachten sind für zugelassene, verifizierte Ingenieure offen.", verifiedAuthors: "Blueprints können nur zugelassene, verifizierte Ingenieure einreichen.", reviewSent: "Prüfung eingereicht. Nach Veröffentlichung erscheint sie beim Blueprint.", reviewError: "Die Prüfung konnte nicht gespeichert werden. Möglicherweise wurde der Blueprint bereits geprüft.", months: "Monate", consortiumTitle: "Projektkonsortium vorschlagen", consortiumIntro: "Reichen Sie einen grenzüberschreitenden Forschungs-, Ingenieur- oder technischen Unterstützungsplan zur Prüfung ein.", projectTitle: "Titel des Projekts oder Forschungslehrstuhls", institutions: "Vorgeschlagene Partnerinstitutionen", technicalAssistance: "Technische Unterstützung / gemeinsamer Arbeitsplan", submitProposal: "Konsortiumsvorschlag einreichen", proposalStatus: "Status Ihres Vorschlags", statusProposed: "Vorgeschlagen", statusReviewing: "In Prüfung", statusActive: "Aktiv", statusCompleted: "Abgeschlossen", statusDeclined: "Abgelehnt", credentials: "Verifizierbarer Nachweis", verifyCredential: "Nachweis prüfen", issued: "Ausgestellt", credentialHash: "Prüfhash", addLinkedIn: "Zu LinkedIn hinzufügen", copyVerificationLink: "Prüflink kopieren", impactTitle: "Wirtschafts- und Wertschöpfungssimulator", impactIntro: "Erstellen Sie bis 2040 ein transparentes, nutzerkalibriertes Szenario für Energie, Bahn, Wasser und lokale Mineralverarbeitung.", impactDisclaimer: "Der Rechner prognostiziert weder Afghanistans BIP noch Beschäftigung. Ergebnisse sind Rechenszenarien aus Ihren Annahmen; externe Wirtschaftsdaten oder Multiplikatoren werden nicht verwendet.", assumptions: "Szenarioannahmen", gdpFactor: "Wertschöpfungsmultiplikator (EUR/EUR)", compoundingRate: "Jährliche Wachstumsrate (%)", jobsFactor: "Arbeitsjahre je investierter EUR-Milliarde", tradeFactor: "Jährliches Handelsvolumen je EUR-Milliarde für Bahn + Rohstoffe", mwFactor: "Neue Kapazität MW je EUR-Milliarde Energieinvestition", demandMw: "Referenz-Spitzenlast (MW)", simulate: "Szenario aktualisieren", modeledOutput: "Modellierte Wertschöpfung bis 2040", jobYears: "Kumulierte Arbeitsjahre", tradeVolume: "Szenario des jährlichen Handelsvolumens", energyIndependence: "Zusätzliche Energiekapazität / Referenzbedarf", to2040: "Prognosezeitraum bis 2040" },
  "fa-AF": { province: "ولایت", selectMarker: "برای دیدن زمینهٔ برنامه‌ریزی، یک نشانگر نقشه را انتخاب کنید.", notAssessed: "ارزیابی نشده", budgetEuro: "بودجهٔ تخمینی (یورو)", timelineMonths: "مدت اجرا (ماه)", esgScore: "امتیاز پایداری / ESG (۰–۱۰۰)", technicalAbstract: "چکیدهٔ تخنیکی", peerReviews: "بازبینی‌های تخصصی", writeReview: "نوشتن بازبینی تخنیکی", recommendation: "پیشنهاد", endorse: "تأیید", revise: "بازنگری", decline: "عدم تأیید", reviewNote: "دلیل بازبینی (۳۰ تا ۳۰۰۰ نویسه)", submitReview: "ارسال بازبینی", verifiedReviewers: "بازبینی تخصصی برای انجینران تأییدشده باز است.", verifiedAuthors: "ثبت طرح برای انجینران تأییدشده باز است.", reviewSent: "بازبینی ثبت شد؛ پس از نشر در کنار طرح نمایش داده می‌شود.", reviewError: "بازبینی ثبت نشد؛ شاید قبلاً این طرح را بررسی کرده باشید.", months: "ماه", consortiumTitle: "پیشنهاد کنسرسیوم پروژه", consortiumIntro: "پیشنهاد پژوهشی، انجنیری یا همکاری تخنیکی فرامرزی را برای بررسی ارائه کنید.", projectTitle: "عنوان پروژه یا کرسی پژوهشی", institutions: "مؤسسات همکار پیشنهادی", technicalAssistance: "تعهد همکاری تخنیکی / برنامهٔ مشترک", submitProposal: "ارسال پیشنهاد کنسرسیوم", proposalStatus: "وضعیت پیشنهاد شما", statusProposed: "پیشنهادشده", statusReviewing: "در حال بررسی", statusActive: "فعال", statusCompleted: "تکمیل‌شده", statusDeclined: "ردشده", credentials: "اعتبارنامهٔ قابل راستی‌آزمایی", verifyCredential: "راستی‌آزمایی اعتبارنامه", issued: "صادرشده", credentialHash: "هش راستی‌آزمایی", addLinkedIn: "افزودن به لینکدین", copyVerificationLink: "کپی پیوند راستی‌آزمایی", impactTitle: "شبیه‌ساز زنجیرهٔ ارزش اقتصادی", impactIntro: "سناریوی شفاف و تنظیم‌شده توسط کاربر برای انرژی، ریل، آب و فرآوری محلی معادن تا سال ۲۰۴۰ بسازید.", impactDisclaimer: "این ابزار تولید ناخالص داخلی یا اشتغال افغانستان را پیش‌بینی نمی‌کند. نتایج صرفاً محاسبه بر اساس فرض‌های شماست؛ دادهٔ اقتصادی یا ضریب بیرونی ندارد.", assumptions: "فرض‌های سناریو", gdpFactor: "ضریب خروجی زنجیرهٔ ارزش (یورو/یورو)", compoundingRate: "نرخ رشد سالانه (%)", jobsFactor: "سال‌کار به‌ازای هر میلیارد یورو سرمایه‌گذاری", tradeFactor: "حجم تجارت سالانه به‌ازای هر میلیارد یورو ریل و معادن", mwFactor: "ظرفیت جدید میگاوات به‌ازای هر میلیارد یورو انرژی", demandMw: "تقاضای اوج مرجع (میگاوات)", simulate: "به‌روزرسانی سناریو", modeledOutput: "خروجی زنجیرهٔ ارزش مدل‌شده تا ۲۰۴۰", jobYears: "سال‌کار تجمعی", tradeVolume: "سناریوی حجم تجارت سالانه", energyIndependence: "ظرفیت جدید انرژی / تقاضای مرجع", to2040: "دورهٔ پیش‌بینی تا ۲۰۴۰" },
  ps: { province: "ولایت", selectMarker: "Select a map marker to view its planning context.", notAssessed: "Not assessed", budgetEuro: "Indicative budget (EUR)", timelineMonths: "Timeline (months)", esgScore: "ESG / sustainability score (0–100)", technicalAbstract: "Technical abstract", peerReviews: "Peer reviews", writeReview: "Write a technical review", recommendation: "Recommendation", endorse: "Endorse", revise: "Revise", decline: "Do not endorse", reviewNote: "Review rationale (30–3,000 characters)", submitReview: "Submit review", verifiedReviewers: "Peer reviews are open to approved, verified engineers.", verifiedAuthors: "Blueprint submissions are open to approved, verified engineers.", reviewSent: "Review submitted. It will appear publicly with this blueprint after publication.", reviewError: "The review could not be saved. You may already have reviewed this blueprint.", months: "months", consortiumTitle: "Propose a project consortium", consortiumIntro: "Submit a cross-border research, engineering, or technical-assistance proposal for administrator review.", projectTitle: "Project or research-chair title", institutions: "Proposed partner institutions", technicalAssistance: "Technical assistance pledge / joint work plan", submitProposal: "Submit consortium proposal", proposalStatus: "Your proposal status", statusProposed: "Proposed", statusReviewing: "In review", statusActive: "Active", statusCompleted: "Completed", statusDeclined: "Declined", credentials: "Verifiable credential", verifyCredential: "Credential verification", issued: "Issued", credentialHash: "Verification hash", addLinkedIn: "Add to LinkedIn", copyVerificationLink: "Copy verification link", impactTitle: "Economic value-chain simulator", impactIntro: "Build a transparent, user-calibrated scenario for energy, rail, water, and local mineral processing through 2040.", impactDisclaimer: "This calculator does not forecast Afghanistan’s GDP or employment. Outputs are arithmetic scenarios from the assumptions you enter; no external economic data or multipliers are included.", assumptions: "Scenario assumptions", gdpFactor: "Value-chain output multiplier (EUR/EUR)", compoundingRate: "Annual compounding rate (%)", jobsFactor: "Job-years per EUR billion invested", tradeFactor: "Annual trade volume per EUR billion in rail + minerals", mwFactor: "New capacity MW per EUR billion in energy", demandMw: "Reference peak demand (MW)", simulate: "Update scenario", modeledOutput: "Modeled value-chain output by 2040", jobYears: "Cumulative job-years", tradeVolume: "Annual trade volume scenario", energyIndependence: "Additional energy capacity / reference demand", to2040: "Projection horizon to 2040" },
  fr: { province: "Province", selectMarker: "Sélectionnez un repère pour afficher son contexte de planification.", notAssessed: "Non évalué", budgetEuro: "Budget indicatif (EUR)", timelineMonths: "Calendrier (mois)", esgScore: "Score ESG / durabilité (0–100)", technicalAbstract: "Résumé technique", peerReviews: "Évaluations par les pairs", writeReview: "Rédiger une évaluation technique", recommendation: "Recommandation", endorse: "Approuver", revise: "Réviser", decline: "Ne pas approuver", reviewNote: "Justification (30 à 3 000 caractères)", submitReview: "Soumettre l’évaluation", verifiedReviewers: "Les évaluations sont réservées aux ingénieurs vérifiés et approuvés.", verifiedAuthors: "Les soumissions sont réservées aux ingénieurs vérifiés et approuvés.", reviewSent: "Évaluation soumise. Elle sera publiée avec le projet après approbation.", reviewError: "Échec de l’enregistrement. Vous avez peut-être déjà évalué ce projet.", months: "mois", consortiumTitle: "Proposer un consortium de projet", consortiumIntro: "Soumettez une proposition transfrontalière de recherche, d’ingénierie ou d’assistance technique pour examen.", projectTitle: "Titre du projet ou de la chaire de recherche", institutions: "Institutions partenaires proposées", technicalAssistance: "Engagement d’assistance technique / plan de travail conjoint", submitProposal: "Soumettre la proposition", proposalStatus: "État de votre proposition", statusProposed: "Proposé", statusReviewing: "En examen", statusActive: "Actif", statusCompleted: "Terminé", statusDeclined: "Refusé", credentials: "Titre vérifiable", verifyCredential: "Vérification du titre", issued: "Délivré", credentialHash: "Empreinte de vérification", addLinkedIn: "Ajouter à LinkedIn", copyVerificationLink: "Copier le lien de vérification" },
  ar: { province: "محافظة", selectMarker: "اختر علامة على الخريطة لعرض سياق التخطيط.", notAssessed: "لم يُقيّم", budgetEuro: "الميزانية الإرشادية (يورو)", timelineMonths: "الجدول الزمني (أشهر)", esgScore: "درجة ESG / الاستدامة (0–100)", technicalAbstract: "ملخص تقني", peerReviews: "مراجعات الأقران", writeReview: "كتابة مراجعة تقنية", recommendation: "التوصية", endorse: "تأييد", revise: "مراجعة", decline: "عدم التأييد", reviewNote: "مبررات المراجعة (30–3000 حرف)", submitReview: "إرسال المراجعة", verifiedReviewers: "المراجعات متاحة للمهندسين المعتمدين والموثقين.", verifiedAuthors: "تقديم المخططات متاح للمهندسين المعتمدين والموثقين.", reviewSent: "أُرسلت المراجعة وستظهر مع المخطط بعد نشره.", reviewError: "تعذر حفظ المراجعة. ربما راجعت هذا المخطط من قبل.", months: "أشهر", consortiumTitle: "اقتراح ائتلاف مشروع", consortiumIntro: "قدّم مقترحاً عابراً للحدود للبحث أو الهندسة أو المساعدة التقنية لمراجعته.", projectTitle: "عنوان المشروع أو كرسي البحث", institutions: "المؤسسات الشريكة المقترحة", technicalAssistance: "تعهد المساعدة التقنية / خطة العمل المشتركة", submitProposal: "إرسال مقترح الائتلاف", proposalStatus: "حالة مقترحك", statusProposed: "مقترح", statusReviewing: "قيد المراجعة", statusActive: "نشط", statusCompleted: "مكتمل", statusDeclined: "مرفوض", credentials: "اعتماد قابل للتحقق", verifyCredential: "التحقق من الاعتماد", issued: "تاريخ الإصدار", credentialHash: "بصمة التحقق", addLinkedIn: "إضافة إلى LinkedIn", copyVerificationLink: "نسخ رابط التحقق" },
  zh: { province: "省份", selectMarker: "选择地图标记以查看规划背景。", notAssessed: "尚未评估", budgetEuro: "参考预算（欧元）", timelineMonths: "时间表（月）", esgScore: "ESG / 可持续性评分（0–100）", technicalAbstract: "技术摘要", peerReviews: "同行评审", writeReview: "撰写技术评审", recommendation: "建议", endorse: "认可", revise: "修改", decline: "不予认可", reviewNote: "评审理由（30–3000 字符）", submitReview: "提交评审", verifiedReviewers: "已批准并验证的工程师可参与同行评审。", verifiedAuthors: "仅已批准并验证的工程师可提交蓝图。", reviewSent: "评审已提交，将在蓝图发布后公开显示。", reviewError: "无法保存评审。您可能已评审过此蓝图。", months: "个月", consortiumTitle: "提出项目联盟方案", consortiumIntro: "提交跨境研究、工程或技术援助方案以供管理员审核。", projectTitle: "项目或联合研究席位名称", institutions: "拟议合作机构", technicalAssistance: "技术援助承诺 / 联合工作计划", submitProposal: "提交联盟方案", proposalStatus: "方案状态", statusProposed: "已提出", statusReviewing: "审核中", statusActive: "进行中", statusCompleted: "已完成", statusDeclined: "未通过", credentials: "可验证凭证", verifyCredential: "凭证验证", issued: "签发日期", credentialHash: "验证哈希", addLinkedIn: "添加到 LinkedIn", copyVerificationLink: "复制验证链接" },
  ru: { province: "Провинция", selectMarker: "Выберите маркер на карте, чтобы увидеть контекст планирования.", notAssessed: "Не оценено", budgetEuro: "Ориентировочный бюджет (EUR)", timelineMonths: "Сроки (месяцев)", esgScore: "Оценка ESG / устойчивости (0–100)", technicalAbstract: "Техническая аннотация", peerReviews: "Экспертные рецензии", writeReview: "Подготовить техническую рецензию", recommendation: "Рекомендация", endorse: "Поддержать", revise: "Доработать", decline: "Не поддерживать", reviewNote: "Обоснование рецензии (30–3000 символов)", submitReview: "Отправить рецензию", verifiedReviewers: "Рецензирование доступно утверждённым проверенным инженерам.", verifiedAuthors: "Подавать проекты могут утверждённые проверенные инженеры.", reviewSent: "Рецензия отправлена и будет опубликована вместе с проектом.", reviewError: "Не удалось сохранить рецензию. Возможно, вы уже рецензировали этот проект.", months: "месяцев", consortiumTitle: "Предложить консорциум проекта", consortiumIntro: "Отправьте трансграничное предложение в области исследований, инженерии или технической помощи на рассмотрение.", projectTitle: "Название проекта или исследовательской кафедры", institutions: "Предлагаемые организации-партнёры", technicalAssistance: "Обязательство по технической помощи / совместный план работ", submitProposal: "Отправить предложение консорциума", proposalStatus: "Статус предложения", statusProposed: "Предложено", statusReviewing: "На рассмотрении", statusActive: "Активно", statusCompleted: "Завершено", statusDeclined: "Отклонено", credentials: "Проверяемый документ", verifyCredential: "Проверка документа", issued: "Выдано", credentialHash: "Хэш проверки", addLinkedIn: "Добавить в LinkedIn", copyVerificationLink: "Скопировать ссылку проверки" }
};

export const impactCopy: Record<Locale, {
  title: string; intro: string; disclaimer: string; assumptions: string;
  gdp: string; rate: string; jobs: string; trade: string; capacity: string; demand: string;
  run: string; output: string; jobYears: string; tradeVolume: string; independence: string; horizon: string;
}> = {
  en: { title: "Economic value-chain simulator", intro: "Build a transparent, user-calibrated scenario for energy, rail, water, and local mineral processing through 2040.", disclaimer: "This calculator does not forecast Afghanistan’s GDP or employment. Outputs are arithmetic scenarios from the assumptions you enter; no external economic data or multipliers are included.", assumptions: "Scenario assumptions", gdp: "Value-chain output multiplier (EUR/EUR)", rate: "Annual compounding rate (%)", jobs: "Job-years per EUR billion invested", trade: "Annual trade volume per EUR billion in rail + minerals", capacity: "New capacity MW per EUR billion in energy", demand: "Reference peak demand (MW)", run: "Update scenario", output: "Modeled value-chain output by 2040", jobYears: "Cumulative job-years", tradeVolume: "Annual trade volume scenario", independence: "Additional energy capacity / reference demand", horizon: "Projection horizon to 2040" },
  de: { title: "Wirtschafts- und Wertschöpfungssimulator", intro: "Erstellen Sie bis 2040 ein transparentes, nutzerkalibriertes Szenario für Energie, Bahn, Wasser und lokale Mineralverarbeitung.", disclaimer: "Der Rechner prognostiziert weder Afghanistans BIP noch Beschäftigung. Ergebnisse sind Rechenszenarien aus Ihren Annahmen; externe Wirtschaftsdaten oder Multiplikatoren werden nicht verwendet.", assumptions: "Szenarioannahmen", gdp: "Wertschöpfungsmultiplikator (EUR/EUR)", rate: "Jährliche Wachstumsrate (%)", jobs: "Arbeitsjahre je investierter EUR-Milliarde", trade: "Jährliches Handelsvolumen je EUR-Milliarde für Bahn + Rohstoffe", capacity: "Neue Kapazität MW je EUR-Milliarde Energieinvestition", demand: "Referenz-Spitzenlast (MW)", run: "Szenario aktualisieren", output: "Modellierte Wertschöpfung bis 2040", jobYears: "Kumulierte Arbeitsjahre", tradeVolume: "Szenario des jährlichen Handelsvolumens", independence: "Zusätzliche Energiekapazität / Referenzbedarf", horizon: "Prognosezeitraum bis 2040" },
  "fa-AF": { title: "شبیه‌ساز زنجیرهٔ ارزش اقتصادی", intro: "سناریوی شفاف و تنظیم‌شده توسط کاربر برای انرژی، ریل، آب و فرآوری محلی معادن تا سال ۲۰۴۰ بسازید.", disclaimer: "این ابزار تولید ناخالص داخلی یا اشتغال افغانستان را پیش‌بینی نمی‌کند. نتایج صرفاً محاسبه بر اساس فرض‌های شماست؛ دادهٔ اقتصادی یا ضریب بیرونی ندارد.", assumptions: "فرض‌های سناریو", gdp: "ضریب خروجی زنجیرهٔ ارزش (یورو/یورو)", rate: "نرخ رشد سالانه (%)", jobs: "سال‌کار به‌ازای هر میلیارد یورو سرمایه‌گذاری", trade: "حجم تجارت سالانه به‌ازای هر میلیارد یورو ریل و معادن", capacity: "ظرفیت جدید میگاوات به‌ازای هر میلیارد یورو انرژی", demand: "تقاضای اوج مرجع (میگاوات)", run: "به‌روزرسانی سناریو", output: "خروجی زنجیرهٔ ارزش مدل‌شده تا ۲۰۴۰", jobYears: "سال‌کار تجمعی", tradeVolume: "سناریوی حجم تجارت سالانه", independence: "ظرفیت جدید انرژی / تقاضای مرجع", horizon: "دورهٔ پیش‌بینی تا ۲۰۴۰" },
  ps: { title: "د اقتصادي ارزښت‌ځنځیر شبیه‌ساز", intro: "تر ۲۰۴۰ پورې د انرژۍ، اورګاډي، اوبو او سیمه‌ییزو کانونو پروسس لپاره روڼ، د کاروونکي له خوا برابر شوی سناریو جوړ کړئ.", disclaimer: "دا محاسبه د افغانستان GDP یا کارموندنه نه اټکلوي. پایلې یوازې ستاسو د فرضونو پر بنسټ حسابي سناریو ده؛ بهرني اقتصادي معلومات یا ضریبونه نه کاروي.", assumptions: "د سناریو فرضونه", gdp: "د ارزښت‌ځنځیر محصول ضریب (یورو/یورو)", rate: "کلنۍ مرکبه وده (%)", jobs: "د هر میلیارد یورو پر پانګونه کاري-کلونه", trade: "د ریل او کانونو پر هر میلیارد یورو کلنی سوداګریز حجم", capacity: "د انرژۍ پر هر میلیارد یورو نوې وړتیا (MW)", demand: "د اوج مرجع تقاضا (MW)", run: "سناریو تازه کول", output: "تر ۲۰۴۰ پورې ماډل شوی ارزښت‌ځنځیر محصول", jobYears: "ټولیز کاري-کلونه", tradeVolume: "د کلني سوداګریز حجم سناریو", independence: "نوې انرژۍ وړتیا / مرجع تقاضا", horizon: "تر ۲۰۴۰ پورې د اټکل موده" },
  fr: { title: "Simulateur de chaîne de valeur économique", intro: "Construisez jusqu’en 2040 un scénario transparent et calibré par l’utilisateur pour l’énergie, le rail, l’eau et la transformation locale des minerais.", disclaimer: "Ce calculateur ne prévoit ni le PIB ni l’emploi en Afghanistan. Les résultats sont des scénarios arithmétiques fondés sur vos hypothèses, sans données économiques ni multiplicateurs externes.", assumptions: "Hypothèses du scénario", gdp: "Multiplicateur de valeur (EUR/EUR)", rate: "Taux annuel composé (%)", jobs: "Années-emploi par milliard EUR investi", trade: "Volume commercial annuel par milliard EUR rail + minerais", capacity: "Capacité nouvelle en MW par milliard EUR énergie", demand: "Demande de pointe de référence (MW)", run: "Actualiser le scénario", output: "Valeur de chaîne modélisée à l’horizon 2040", jobYears: "Années-emploi cumulées", tradeVolume: "Scénario de volume commercial annuel", independence: "Capacité énergétique supplémentaire / demande de référence", horizon: "Horizon de projection jusqu’en 2040" },
  ar: { title: "محاكي سلسلة القيمة الاقتصادية", intro: "أنشئ سيناريو شفافاً يضبطه المستخدم للطاقة والسكك والمياه والمعالجة المحلية للمعادن حتى عام 2040.", disclaimer: "لا تتنبأ هذه الحاسبة بالناتج المحلي أو التوظيف في أفغانستان. النتائج سيناريوهات حسابية وفق افتراضاتك، من دون بيانات اقتصادية أو مضاعفات خارجية.", assumptions: "افتراضات السيناريو", gdp: "مضاعف مخرجات سلسلة القيمة (يورو/يورو)", rate: "معدل التركيب السنوي (%)", jobs: "سنوات العمل لكل مليار يورو مستثمر", trade: "حجم التجارة السنوي لكل مليار يورو للسكك والمعادن", capacity: "قدرة جديدة بالميغاواط لكل مليار يورو للطاقة", demand: "ذروة الطلب المرجعية (ميغاواط)", run: "تحديث السيناريو", output: "مخرجات سلسلة القيمة المحسوبة حتى 2040", jobYears: "سنوات العمل التراكمية", tradeVolume: "سيناريو حجم التجارة السنوي", independence: "القدرة الإضافية / الطلب المرجعي", horizon: "أفق التوقع حتى 2040" },
  zh: { title: "经济价值链情景模拟器", intro: "构建截至 2040 年、由用户校准的能源、铁路、水利和本地矿产加工透明情景。", disclaimer: "此计算器不预测阿富汗 GDP 或就业。结果仅依据您输入的假设进行计算，不包含外部经济数据或乘数。", assumptions: "情景假设", gdp: "价值链产出乘数（欧元/欧元）", rate: "年复合增长率（%）", jobs: "每十亿欧元投资的工作年数", trade: "铁路与矿产每十亿欧元对应的年度贸易量", capacity: "能源每十亿欧元新增容量（MW）", demand: "参考峰值需求（MW）", run: "更新情景", output: "至 2040 年的模拟价值链产出", jobYears: "累计工作年数", tradeVolume: "年度贸易量情景", independence: "新增能源容量 / 参考需求", horizon: "至 2040 年的预测期限" },
  ru: { title: "Симулятор экономической цепочки создания стоимости", intro: "Создайте прозрачный сценарий до 2040 года с собственными параметрами для энергетики, железных дорог, водного хозяйства и переработки минералов.", disclaimer: "Калькулятор не прогнозирует ВВП или занятость Афганистана. Результаты — арифметические сценарии на основе введённых вами предположений, без внешних данных и мультипликаторов.", assumptions: "Параметры сценария", gdp: "Мультипликатор выпуска (EUR/EUR)", rate: "Годовой темп сложного роста (%)", jobs: "Человеко-лет на миллиард EUR инвестиций", trade: "Годовой объём торговли на миллиард EUR в железные дороги + минералы", capacity: "Новая мощность MW на миллиард EUR в энергетике", demand: "Справочный пиковый спрос (MW)", run: "Обновить сценарий", output: "Моделируемый выпуск цепочки к 2040 году", jobYears: "Накопленные человеко-годы", tradeVolume: "Сценарий годового объёма торговли", independence: "Дополнительная мощность / справочный спрос", horizon: "Горизонт проекции до 2040 года" }
};

export const impactUiCopy: Record<Locale, {
  investmentUnit: string;
  years: string;
  perYear: string;
  jobYearsPerBillion: string;
  eurBillion: string;
  mw: string;
  resultsNote: string;
}> = {
  en: { investmentUnit: "investment (EUR bn)", years: "years", perYear: "/ year", jobYearsPerBillion: "job-years", eurBillion: "/ EUR bn", mw: "MW", resultsNote: "Outputs are scenarios based only on your inputs. Job-years are not permanent jobs; installed capacity is not the same as delivered or dependable electricity." },
  de: { investmentUnit: "Investition (EUR Mrd.)", years: "Jahre", perYear: "/ Jahr", jobYearsPerBillion: "Arbeitsjahre", eurBillion: "/ EUR Mrd.", mw: "MW", resultsNote: "Ergebnisse sind Szenarien ausschließlich auf Basis Ihrer Eingaben. Arbeitsjahre sind keine Dauerarbeitsplätze; installierte Leistung ist nicht gleich tatsächlich gelieferter oder verlässlicher Strom." },
  "fa-AF": { investmentUnit: "سرمایه‌گذاری (میلیارد یورو)", years: "سال", perYear: "در سال", jobYearsPerBillion: "سال‌کار", eurBillion: "به‌ازای میلیارد یورو", mw: "میگاوات", resultsNote: "نتایج فقط سناریوهایی بر اساس داده‌های ورودی شما هستند. سال‌کار به معنای شغل دایمی نیست؛ ظرفیت نصب‌شده با برق تحویل‌شده یا قابل اتکا یکسان نیست." },
  ps: { investmentUnit: "پانګونه (ملیارد یورو)", years: "کاله", perYear: "په کال کې", jobYearsPerBillion: "کاري-کلونه", eurBillion: "پر ملیارد یورو", mw: "میګاواټه", resultsNote: "پایلې یوازې ستاسو د ورکړل شویو معلوماتو سناریوګانې دي. کاري-کلونه دایمي دندې نه دي؛ نصب شوی ظرفیت د رسېدلې یا باوري برېښنا معنا نه لري." },
  fr: { investmentUnit: "investissement (mrd EUR)", years: "ans", perYear: "/ an", jobYearsPerBillion: "années-emploi", eurBillion: "/ mrd EUR", mw: "MW", resultsNote: "Les résultats sont des scénarios fondés uniquement sur vos données. Les années-emploi ne sont pas des emplois permanents ; la capacité installée ne correspond pas à une électricité livrée ou garantie." },
  ar: { investmentUnit: "الاستثمار (مليار يورو)", years: "سنوات", perYear: "سنوياً", jobYearsPerBillion: "سنوات عمل", eurBillion: "لكل مليار يورو", mw: "ميغاواط", resultsNote: "النتائج سيناريوهات مبنية على مدخلاتك فقط. سنوات العمل ليست وظائف دائمة؛ والقدرة المركبة لا تعني كهرباء مُسلّمة أو موثوقة." },
  zh: { investmentUnit: "投资（十亿欧元）", years: "年", perYear: "/年", jobYearsPerBillion: "工作人年", eurBillion: "/十亿欧元", mw: "兆瓦", resultsNote: "结果仅为基于用户输入的情景测算。工作人年不等于永久岗位；装机容量也不等于实际交付或可靠供电。" },
  ru: { investmentUnit: "инвестиции (млрд EUR)", years: "лет", perYear: "в год", jobYearsPerBillion: "человеко-лет", eurBillion: "на млрд EUR", mw: "МВт", resultsNote: "Результаты — сценарии только на основе ваших данных. Человеко-годы не равны постоянным рабочим местам; установленная мощность не равна фактически поставляемой или гарантированной электроэнергии." }
};

export const copilotSectorLabels: Record<Locale, { precisionAgriculture: string; criticalMinerals: string; educationResearch: string }> = {
  en: { precisionAgriculture: "Precision agriculture", criticalMinerals: "Critical minerals", educationResearch: "Education & R&D" },
  de: { precisionAgriculture: "Präzisionslandwirtschaft", criticalMinerals: "Kritische Rohstoffe", educationResearch: "Bildung & Forschung" },
  "fa-AF": { precisionAgriculture: "زراعت دقیق", criticalMinerals: "معادن حیاتی", educationResearch: "آموزش و تحقیق" },
  ps: { precisionAgriculture: "دقیق کرنه", criticalMinerals: "مهم کانونه", educationResearch: "زده‌کړه او څېړنه" },
  fr: { precisionAgriculture: "Agriculture de précision", criticalMinerals: "Minerais critiques", educationResearch: "Éducation & R&D" },
  ar: { precisionAgriculture: "الزراعة الدقيقة", criticalMinerals: "المعادن الحيوية", educationResearch: "التعليم والبحث والتطوير" },
  zh: { precisionAgriculture: "精准农业", criticalMinerals: "关键矿产", educationResearch: "教育与研发" },
  ru: { precisionAgriculture: "Точное земледелие", criticalMinerals: "Критически важные минералы", educationResearch: "Образование и НИОКР" }
};

export const copilotSectorFocus: Record<Locale, Record<string, string>> = {
  en: {
    energy: "Measure local renewable resources; assess grid capacity, storage, dispatch, seasonal demand, and environmental flows.",
    water: "Establish basin hydrology, water allocation, sediment, irrigation demand, dam safety, and transboundary effects.",
    rail: "Test freight/passenger demand, route alternatives, geotechnical risks, border operations, safety, and lifecycle maintenance.",
    digital: "Design privacy-preserving identity, interoperability, accessible services, cybersecurity, and sustainable operations.",
    agriculture: "Assess soils, water efficiency, crop suitability, climate exposure, extension services, and market access.",
    minerals: "Verify geological data and resource classification; assess processing, water, energy, tailings, heritage, and community safeguards.",
    education: "Map skills needs; scope accredited curricula, labs, faculty partnerships, research governance, and graduate pathways."
  },
  de: {
    energy: "Erneuerbare Ressourcen messen; Netzkapazität, Speicher, Einsatzplanung, saisonale Nachfrage und Umweltabflüsse prüfen.",
    water: "Beckenhydrologie, Wasserzuteilung, Sediment, Bewässerungsbedarf, Dammsicherheit und grenzüberschreitende Auswirkungen erfassen.",
    rail: "Güter-/Personenverkehr, Trassenoptionen, Geotechnik, Grenzbetrieb, Sicherheit und Lebenszykluswartung untersuchen.",
    digital: "Datenschutzfreundliche Identität, Interoperabilität, Barrierefreiheit, Cybersicherheit und nachhaltigen Betrieb gestalten.",
    agriculture: "Böden, Wassereffizienz, Kulturen, Klimarisiken, Beratung und Marktzugang bewerten.",
    minerals: "Geologische Daten und Klassifizierung prüfen; Verarbeitung, Wasser, Energie, Rückstände, Kulturerbe und Schutzmaßnahmen bewerten.",
    education: "Kompetenzbedarf, akkreditierte Lehrpläne, Labore, Hochschulkooperation, Forschungsregeln und Berufseinstieg planen."
  },
  "fa-AF": {
    energy: "منابع محلی تجدیدپذیر را اندازه‌گیری کنید؛ ظرفیت شبکه، ذخیره، توزیع، تقاضای فصلی و جریان محیط‌زیستی را بررسی کنید.",
    water: "هیدرولوژی حوزه، تخصیص آب، رسوب، نیاز آبیاری، ایمنی بند و پیامدهای فرامرزی را ارزیابی کنید.",
    rail: "تقاضای بار و مسافر، گزینه‌های مسیر، خطر ژئوتخنیکی، عملیات مرزی، ایمنی و نگهداری دورهٔ عمر را بسنجید.",
    digital: "هویت حافظ حریم خصوصی، تعامل‌پذیری، دسترس‌پذیری، امنیت سایبری و بهره‌برداری پایدار را طراحی کنید.",
    agriculture: "خاک، بهره‌وری آب، تناسب کشت، اقلیم، خدمات ترویجی و دسترسی بازار را ارزیابی کنید.",
    minerals: "داده‌های جیولوژیکی و طبقه‌بندی ذخایر را تأیید؛ پروسس، آب، انرژی، باطله، میراث و مصونیت جامعه را ارزیابی کنید.",
    education: "نیاز مهارت، نصاب معتبر، لابراتوار، همکاری پوهنتون، حکمرانی پژوهش و مسیر کاری را مشخص کنید."
  },
  ps: {
    energy: "سیمه‌ییزې نوې کېدونکې سرچینې اندازه کړئ؛ د شبکې وړتیا، زېرمه، وېش، موسمي تقاضا او چاپېریالي جریان وارزوئ.",
    water: "د حوزې هایدرولوژي، د اوبو وېش، رسوبات، د اوبو لګولو اړتیا، د بند خوندیتوب او د پولې اغېزې وارزوئ.",
    rail: "د بار او مسافر تقاضا، د لارې بدیلونه، جیوتخنیکي خطرونه، سرحدي عملیات، خوندیتوب او ساتنه وڅېړئ.",
    digital: "د محرمیت ساتونکی هویت، ګډ کار، لاسرسی، سایبري امنیت او دوامدار عملیات طرحه کړئ.",
    agriculture: "خاوره، د اوبو اغېزمنتیا، د فصل مناسبت، اقلیم، کرنیز خدمتونه او بازار ته لاسرسی وارزوئ.",
    minerals: "جیولوژیکي معلومات او زېرمو طبقه‌بندي تایید کړئ؛ پروسس، اوبه، انرژي، پاتي شوني، میراث او د ټولنې خوندیتوب وارزوئ.",
    education: "د مهارتونو اړتیا، معتبر نصاب، لابراتوارونه، پوهنتوني ملګرتیا، څېړنیز اصول او د فارغانو لارې وټاکئ."
  },
  fr: {
    energy: "Mesurer les ressources renouvelables locales et évaluer réseau, stockage, dispatch, demande saisonnière et débits écologiques.",
    water: "Établir hydrologie de bassin, allocation, sédiments, besoins d’irrigation, sûreté des barrages et effets transfrontaliers.",
    rail: "Évaluer demande, options de tracé, géotechnique, opérations frontalières, sécurité et maintenance du cycle de vie.",
    digital: "Concevoir identité respectueuse de la vie privée, interopérabilité, accessibilité, cybersécurité et exploitation durable.",
    agriculture: "Évaluer sols, efficacité hydrique, cultures adaptées, climat, conseil agricole et accès aux marchés.",
    minerals: "Vérifier données géologiques et classification; étudier transformation, eau, énergie, résidus, patrimoine et garanties communautaires.",
    education: "Cartographier les compétences et définir cursus accrédités, laboratoires, partenariats, gouvernance de la recherche et débouchés."
  },
  ar: {
    energy: "قياس الموارد المتجددة المحلية وتقييم الشبكة والتخزين والتشغيل والطلب الموسمي والتدفقات البيئية.",
    water: "تحديد هيدرولوجيا الحوض وتخصيص المياه والرواسب والري وسلامة السدود والآثار العابرة للحدود.",
    rail: "تقييم الطلب وخيارات المسار والمخاطر الجيوتقنية والعمليات الحدودية والسلامة والصيانة طوال العمر.",
    digital: "تصميم هوية تحمي الخصوصية وتوافقاً تشغيلياً وخدمات ميسرة وأمنًا سيبرانياً وتشغيلاً مستداماً.",
    agriculture: "تقييم التربة وكفاءة المياه وملاءمة المحاصيل والتعرض المناخي والإرشاد والوصول إلى الأسواق.",
    minerals: "التحقق من البيانات الجيولوجية وتصنيف الموارد؛ وتقييم المعالجة والمياه والطاقة والمخلفات والتراث وضمانات المجتمع.",
    education: "تحديد المهارات والمناهج المعتمدة والمختبرات والشراكات الجامعية وحوكمة البحث ومسارات الخريجين."
  },
  zh: {
    energy: "测量本地可再生资源，评估电网容量、储能、调度、季节性需求和生态流量。",
    water: "核实流域水文、水分配、泥沙、灌溉需求、水坝安全及跨境影响。",
    rail: "评估客货需求、线路方案、岩土风险、边境运营、安全与全生命周期维护。",
    digital: "设计保护隐私的身份体系、互操作性、无障碍服务、网络安全和可持续运营。",
    agriculture: "评估土壤、水效、作物适宜性、气候风险、农技服务和市场准入。",
    minerals: "核实地质数据与资源分类；评估加工、水、能源、尾矿、文化遗产及社区保障。",
    education: "梳理技能需求，规划认证课程、实验室、校际合作、科研治理和毕业就业路径。"
  },
  ru: {
    energy: "Измерить местные возобновляемые ресурсы; оценить сеть, накопители, диспетчеризацию, сезонный спрос и экологические расходы воды.",
    water: "Изучить гидрологию бассейна, распределение воды, наносы, орошение, безопасность плотин и трансграничные эффекты.",
    rail: "Оценить спрос на перевозки, варианты трассы, геотехнические риски, пограничные операции, безопасность и обслуживание.",
    digital: "Спроектировать защищённую идентификацию, совместимость систем, доступность, кибербезопасность и устойчивую эксплуатацию.",
    agriculture: "Оценить почвы, эффективность воды, пригодность культур, климатические риски, агроконсультации и доступ к рынкам.",
    minerals: "Проверить геологические данные и классификацию ресурсов; оценить переработку, воду, энергию, хвосты, наследие и защиту сообществ.",
    education: "Определить дефицит навыков, аккредитованные программы, лаборатории, партнёрства, управление исследованиями и трудоустройство."
  }
};
