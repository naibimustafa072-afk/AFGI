import type { Locale } from "@/lib/translations";

type Pillar = { title: string; description: string };
type DigitalTwinCopy = {
  timeline: string;
  governanceKicker: string;
  satellite: string;
  terrain: string;
  streets: string;
  layers: string;
  province: string;
  selectProvince: string;
  present: string;
  solution: string;
  future: string;
  stageNotes: [string, string, string];
  mapCenter: string;
  zoom: string;
  reset: string;
  provinces: string;
  noSelection: string;
  dossier: string;
  exists: string;
  deficits: string;
  engineering: string;
  futureVision: string;
  copilot: string;
  smartCityLink: string;
  mapDisclaimer: string;
  smart: {
    title: string;
    intro: string;
    pillars: Pillar[];
    roadmapTitle: string;
    chooseProvince: string;
    phases: [string, string, string];
    phaseDescriptions: [string, string, string];
    disclaimer: string;
  };
};

export const digitalTwinCopy: Record<Locale, DigitalTwinCopy> = {
  en: {
    timeline: "Temporal reconstruction",
    governanceKicker: "AFGI · Governance architecture",
    satellite: "Satellite Earth", terrain: "Topographic terrain", streets: "Street & city map", layers: "Map layers",
    province: "Province", selectProvince: "Select a province", present: "01 · Present reality", solution: "02 · Engineering solution",
    future: "03 · Future vision 2040",
    stageNotes: [
      "What exists today · Provincial context and infrastructure needs. Project overlays are illustrative, not verified live conditions.",
      "How it is rebuilt · Conceptual rail, energy, mineral-access and water interventions for planning discussion.",
      "What Afghanistan becomes · An illustrative 2040 network vision; routes and sites are not approved or funded."
    ],
    mapCenter: "Map center", zoom: "Zoom", reset: "Afghanistan overview", provinces: "Show province markers",
    noSelection: "Select a province or project marker to view its dossier and planning context.",
    dossier: "Provincial dossier", exists: "What exists today", deficits: "Current deficits & needs",
    engineering: "Engineering pathway", futureVision: "Future vision 2040", copilot: "Open in AI Copilot",
    smartCityLink: "Smart City Operating System & roadmap",
    mapDisclaimer: "Satellite and base-map imagery are third-party tiles and may not be current at the date of viewing. AFGI project corridors and locations are conceptual planning overlays, not surveyed or approved designs, live construction records, or investment commitments.",
    smart: {
      title: "Smart City Operating System",
      intro: "A practical governance architecture for planning connected, resilient cities and provinces. These are proposed capabilities, not a deployed system or confirmed provincial readiness assessment.",
      pillars: [
        { title: "AI command center & live urban digital twin", description: "Connect road, bridge, water-pipe and power-grid sensors to shared operations data for condition monitoring and predictive maintenance, subject to privacy, safety and procurement controls." },
        { title: "Clean-energy microgrids & precision water", description: "Plan rooftop and utility solar, storage and resilient microgrids alongside metered water networks, leak detection and watershed-aware allocation." },
        { title: "Intelligent clean transit & mobility", description: "Coordinate adaptive traffic management, electric bus and rail services, accessible stops and a unified transit-pass experience." },
        { title: "Zero-paper digital public governance", description: "Build secure digital identity and online permits, business registration and accessible public-budget reporting with clear data-protection safeguards." },
        { title: "Connected innovation, health & education hubs", description: "Extend resilient fiber and mobile connectivity between technical universities, research parks, clinics and telemedicine services across urban and rural districts." }
      ],
      roadmapTitle: "Smart City Readiness & Transformation Roadmap",
      chooseProvince: "Planning province",
      phases: ["Foundation", "Connected grid", "Autonomous AI city"],
      phaseDescriptions: [
        "Establish a verified service baseline, governance and data safeguards; prioritize maintainable connectivity, essential-service mapping and pilot procurement.",
        "Interconnect selected energy, water and mobility assets; introduce interoperable monitoring, public service portals and measurable operating standards.",
        "Consider carefully governed AI-assisted operations only after reliable data, cybersecurity, independent assurance, public accountability and human oversight are in place."
      ],
      disclaimer: "Roadmap stages are planning guidance only. No province is represented as having completed a phase; sequencing depends on feasibility, financing, local consultation and approvals."
    }
  },
  de: {
    timeline: "Zeitliche Rekonstruktion",
    governanceKicker: "AFGI · Governance-Architektur",
    satellite: "Satellitenkarte", terrain: "Topografisches Gelände", streets: "Straßen- und Stadtkarte", layers: "Kartenebenen",
    province: "Provinz", selectProvince: "Provinz auswählen", present: "01 · Gegenwart", solution: "02 · Technische Lösung",
    future: "03 · Zukunftsbild 2040",
    stageNotes: [
      "Was heute besteht · Provinzkontext und Infrastrukturbedarf. Projektüberlagerungen sind beispielhaft, keine verifizierten Live-Zustände.",
      "Wie es wiederaufgebaut wird · Konzeptionelle Bahn-, Energie-, Rohstoffzugangs- und Wassermaßnahmen zur Diskussion.",
      "Was Afghanistan werden könnte · Beispielhafte Netzvision 2040; Strecken und Standorte sind weder genehmigt noch finanziert."
    ],
    mapCenter: "Kartenzentrum", zoom: "Zoom", reset: "Afghanistan-Übersicht", provinces: "Provinzmarkierungen anzeigen",
    noSelection: "Wählen Sie eine Provinz- oder Projektmarkierung für Dossier und Planungskontext.",
    dossier: "Provinzdossier", exists: "Heutiger Bestand", deficits: "Aktuelle Defizite und Bedarfe",
    engineering: "Technischer Entwicklungspfad", futureVision: "Zukunftsbild 2040", copilot: "Im KI-Copilot öffnen",
    smartCityLink: "Smart-City-Betriebssystem und Fahrplan",
    mapDisclaimer: "Satelliten- und Basiskartenbilder stammen von Drittanbietern und sind möglicherweise nicht aktuell. AFGI-Korridore und Standorte sind konzeptionelle Planungsüberlagerungen, keine vermessenen oder genehmigten Entwürfe, Live-Baustellendaten oder Finanzierungszusagen.",
    smart: {
      title: "Smart-City-Betriebssystem",
      intro: "Eine Governance-Architektur für vernetzte und resiliente Städte und Provinzen. Vorgeschlagene Funktionen, kein eingeführtes System oder bestätigter Bereitschaftsstatus.",
      pillars: [
        { title: "KI-Leitstelle und urbaner Digital Twin", description: "Straßen-, Brücken-, Wasserleitungs- und Stromnetzdaten für Zustandsüberwachung und vorausschauende Wartung verbinden – mit Datenschutz- und Sicherheitskontrollen." },
        { title: "Saubere Energienetze und präzises Wassermanagement", description: "Solarenergie, Speicher und resiliente Mikronetze mit Wasserzählern, Lecksuche und einzugsgebietsbezogener Verteilung planen." },
        { title: "Intelligenter sauberer Verkehr", description: "Adaptive Verkehrssteuerung, Elektrobusse und Bahn, barrierefreie Haltestellen und ein einheitliches digitales Ticket koordinieren." },
        { title: "Papierlose digitale Verwaltung", description: "Sichere digitale Identität, Online-Genehmigungen und Unternehmensregistrierung sowie transparente Haushaltsdaten mit Datenschutz aufbauen." },
        { title: "Vernetzte Innovations-, Gesundheits- und Bildungszentren", description: "Robuste Glasfaser- und Mobilfunknetze zwischen Hochschulen, Forschung, Kliniken und Telemedizin in Stadt und Land ausbauen." }
      ],
      roadmapTitle: "Fahrplan für Smart-City-Bereitschaft und Transformation",
      chooseProvince: "Planungsprovinz",
      phases: ["Grundlagen", "Vernetztes Netz", "Autonome KI-Stadt"],
      phaseDescriptions: [
        "Verifizierte Ausgangslage, Governance und Datenschutz schaffen; wartbare Vernetzung, Grundversorgungsdaten und Pilotbeschaffung priorisieren.",
        "Ausgewählte Energie-, Wasser- und Mobilitätsanlagen verknüpfen; interoperable Überwachung, öffentliche Portale und messbare Betriebsstandards einführen.",
        "KI-gestützte Abläufe erst mit zuverlässigen Daten, Cybersicherheit, unabhängiger Prüfung, öffentlicher Rechenschaft und menschlicher Kontrolle erwägen."
      ],
      disclaimer: "Die Phasen sind nur Planungshinweise. Für keine Provinz wird ein abgeschlossener Abschnitt behauptet; die Reihenfolge hängt von Machbarkeit, Finanzierung, Konsultation und Genehmigungen ab."
    }
  },
  "fa-AF": {
    timeline: "بازسازی زمانی",
    governanceKicker: "AFGI · چارچوب حکمرانی",
    satellite: "نقشهٔ ماهواره‌ای", terrain: "زمین‌نگاری", streets: "نقشهٔ سرک و شهر", layers: "لایه‌های نقشه",
    province: "ولایت", selectProvince: "یک ولایت انتخاب کنید", present: "۰۱ · واقعیت امروز", solution: "۰۲ · راه‌حل انجنیری",
    future: "۰۳ · چشم‌انداز ۲۰۴۰",
    stageNotes: [
      "آنچه امروز وجود دارد · زمینهٔ ولایت و نیازهای زیربنا. لایه‌های پروژه مفهومی‌اند و وضعیت زندهٔ تأییدشده نیستند.",
      "چگونگی بازسازی · مداخلات مفهومی ریل، انرژی، دسترسی به معادن و آب برای گفت‌وگوی برنامه‌ریزی.",
      "افغانستان در آینده · چشم‌انداز شبکه‌ای مفهومی؛ مسیرها و مکان‌ها تأیید یا تمویل نشده‌اند."
    ],
    mapCenter: "مرکز نقشه", zoom: "بزرگ‌نمایی", reset: "نمای افغانستان", provinces: "نمایش نشان‌های ولایت",
    noSelection: "برای دیدن دوسیه و زمینهٔ برنامه‌ریزی، یک نشان ولایت یا پروژه را انتخاب کنید.",
    dossier: "دوسیهٔ ولایت", exists: "آنچه امروز وجود دارد", deficits: "کمبودها و نیازهای کنونی",
    engineering: "مسیر انجنیری", futureVision: "چشم‌انداز آیندهٔ ۲۰۴۰", copilot: "بازکردن در دستیار هوشمند",
    smartCityLink: "سیستم مدیریت شهر هوشمند و نقشهٔ راه",
    mapDisclaimer: "تصاویر ماهواره‌ای و نقشه از ارائه‌دهندگان بیرونی‌اند و ممکن است به‌روز نباشند. دهلیزها و مکان‌های پروژهٔ AFGI لایه‌های مفهومی برنامه‌ریزی‌اند؛ نه طرح‌های سروی یا تأییدشده، گزارش ساخت زنده یا تعهد سرمایه‌گذاری.",
    smart: {
      title: "سیستم مدیریت شهر هوشمند",
      intro: "چارچوب حکمرانی برای برنامه‌ریزی شهرها و ولایت‌های متصل و تاب‌آور. این‌ها قابلیت‌های پیشنهادی‌اند، نه سیستم فعال یا ارزیابی تأییدشدهٔ آمادگی.",
      pillars: [
        { title: "مرکز فرماندهی هوش مصنوعی و دوقلوی دیجیتال شهری", description: "داده‌های حسگر سرک، پل، پایپ آب و شبکهٔ برق را برای پایش وضعیت و نگهداری پیش‌بینانه، با حفاظت حریم خصوصی و ایمنی، پیوند دهید." },
        { title: "شبکهٔ انرژی پاک و مدیریت دقیق آب", description: "انرژی آفتابی، ذخیره‌سازی و شبکه‌های خرد تاب‌آور را با اندازه‌گیری آب، تشخیص نشت و تخصیص متناسب با حوضه برنامه‌ریزی کنید." },
        { title: "ترانزیت پاک و هوشمند", description: "چراغ‌های سازگار ترافیک، بس‌های برقی و ریل، ایستگاه‌های دسترس‌پذیر و تجربهٔ واحد کارت ترانزیت را هماهنگ کنید." },
        { title: "حکومت‌داری دیجیتال بدون کاغذ", description: "هویت دیجیتال امن، جواز و ثبت تجارت آنلاین و گزارش شفاف بودجه را با حفاظت روشن داده‌ها ایجاد کنید." },
        { title: "مرکزهای نوآوری، صحت و آموزش متصل", description: "ارتباط فیبر و مخابرات را میان دانشگاه‌های تخنیکی، پارک‌های پژوهشی، درمانگاه‌ها و طبابت از راه دور در شهر و روستا گسترش دهید." }
      ],
      roadmapTitle: "آمادگی شهر هوشمند و نقشهٔ راه تحول",
      chooseProvince: "ولایت برنامه‌ریزی",
      phases: ["بنیاد", "شبکهٔ متصل", "شهر خودمختار هوش مصنوعی"],
      phaseDescriptions: [
        "خط مبنای تأییدشده، حکمرانی و حفاظت داده را ایجاد کنید؛ ارتباط پایدار، نقشهٔ خدمات اساسی و خرید آزمایشی را اولویت دهید.",
        "دارایی‌های منتخب انرژی، آب و جابه‌جایی را پیوند دهید؛ پایش سازگار، درگاه خدمات عمومی و معیارهای عملیاتی سنجش‌پذیر را معرفی کنید.",
        "عملیات کمک‌گرفته از هوش مصنوعی را تنها پس از دادهٔ معتبر، امنیت سایبری، تضمین مستقل، پاسخ‌گویی عمومی و نظارت انسانی بررسی کنید."
      ],
      disclaimer: "مراحل رهنمود برنامه‌ریزی‌اند. تکمیل هیچ مرحله‌ای برای هیچ ولایت ادعا نمی‌شود؛ ترتیب کار به امکان‌سنجی، تمویل، مشورهٔ محلی و مجوزها بستگی دارد."
    }
  },
  ps: {
    timeline: "مهالنیزه بیارغونه",
    governanceKicker: "AFGI · د حکومتولۍ جوړښت",
    satellite: "سپوږمکۍ نقشه", terrain: "توپوګرافیکه ځمکه", streets: "د سړک او ښار نقشه", layers: "د نقشې پوړونه",
    province: "ولایت", selectProvince: "ولایت وټاکئ", present: "۰۱ · د نن ورځې واقعیت", solution: "۰۲ · انجنیري حل",
    future: "۰۳ · د ۲۰۴۰ راتلونکی",
    stageNotes: [
      "نن څه شته · د ولایت شرایط او د زیربنا اړتیاوې. د پروژې پوښښونه مفهومي دي، تایید شوي ژوندي شرایط نه دي.",
      "څنګه بیا رغول کېږي · د ریل، انرژۍ، کانونو ته لاسرسي او اوبو مفهومي مداخلې د پلان بحث لپاره.",
      "افغانستان به څه شي · د ۲۰۴۰ د شبکې مفهومي لید؛ لارې او ځایونه نه دي منظور یا تمویل شوي."
    ],
    mapCenter: "د نقشې مرکز", zoom: "لویوالی", reset: "د افغانستان کتنه", provinces: "د ولایت نښې ښکاره کړئ",
    noSelection: "د دوسیې او پلان شرایطو لپاره د ولایت یا پروژې نښه وټاکئ.",
    dossier: "د ولایت دوسیه", exists: "نن څه شته", deficits: "اوسنۍ نیمګړتیاوې او اړتیاوې",
    engineering: "د انجنیري پړاوونه", futureVision: "د ۲۰۴۰ راتلونکی لید", copilot: "د انجنیري مرستیال کې پرانیزئ",
    smartCityLink: "د هوښیار ښار عملیاتي سیستم او لارښود",
    mapDisclaimer: "سپوږمکۍ او بنسټیزې نقشې د درېیمو خواوو دي او ښايي تازه نه وي. د AFGI پروژې دهلېزونه او ځایونه مفهومي پلانیز پوښښونه دي، نه سروې یا منظور شوي ډیزاینونه، ژوندۍ ساختماني ریکارډونه یا د پانګونې ژمنې.",
    smart: {
      title: "د هوښیار ښار عملیاتي سیستم",
      intro: "د تړلو او مقاومو ښارونو او ولایتونو د پلان لپاره د حکومتولۍ جوړښت. دا وړاندیز شوې وړتیاوې دي، نه فعال سیستم یا د چمتووالي تایید شوې ارزونه.",
      pillars: [
        { title: "د AI قوماندې مرکز او ښاري ډیجیټلي دوه‌ګونی", description: "د سړکونو، پلونو، د اوبو پایپونو او برېښنا شبکو د سنسر معلومات د حالت څار او وړاندوینې ساتنې لپاره ونښلوئ، د محرمیت او خوندیتوب له اصولو سره." },
        { title: "د پاکې انرژۍ کوچنۍ شبکې او دقیقې اوبه", description: "لمریزې برېښنا، زېرمه او مقاومې کوچنۍ شبکې د اوبو له میټرونو، د لیک کشف او د حوزې له مخې وېش سره پلان کړئ." },
        { title: "هوښیار پاک ترانسپورټ", description: "د ترافیک تطبیقي نښې، برېښنايي بس او ریل، د لاسرسي وړ تمځایونه او ګډ ډیجیټلي ټکټ همغږي کړئ." },
        { title: "بې‌کاغذه ډیجیټلي عامه حکومتولي", description: "خوندي ډیجیټلي پېژند، انلاین جوازونه او د سوداګرۍ ثبت، او د بودیجې روڼ راپور جوړ کړئ، د معلوماتو د ساتنې له ضمانتونو سره." },
        { title: "د نوښت، روغتیا او زده‌کړې تړلي مرکزونه", description: "د تخنیکي پوهنتونونو، څېړنیزو پارکونو، کلینیکونو او لیرې روغتیا خدمتونو ترمنځ فایبر او ګرځنده اړیکې پراخې کړئ." }
      ],
      roadmapTitle: "د هوښیار ښار چمتووالی او د بدلون لارښود",
      chooseProvince: "د پلان ولایت",
      phases: ["بنسټ", "تړلې شبکه", "خپلواکه AI ښار"],
      phaseDescriptions: [
        "تایید شوی بنسټیز حالت، حکومتولي او د معلوماتو ساتنه رامنځته کړئ؛ دوامدارې اړیکې، د اړینو خدمتونو نقشه او ازمایښتي تدارکات لومړیتوب کړئ.",
        "د انرژۍ، اوبو او ترانسپورټ ټاکلې شتمنۍ ونښلوئ؛ ګډ څار، عامه خدمتونو پورټلونه او د اندازه کېدو وړ عملیاتي معیارونه معرفي کړئ.",
        "د AI په مرسته عملیات یوازې د باوري معلوماتو، سایبري امنیت، خپلواکې ارزونې، عامه حساب ورکونې او انساني څارنې وروسته وارزوئ."
      ],
      disclaimer: "پړاوونه یوازې د پلان لارښوونې دي. د هېڅ ولایت لپاره د کوم پړاو بشپړېدل نه ادعا کېږي؛ ترتیب د امکان‌سنجۍ، تمویل، سیمه‌ییزو مشورو او جوازونو پورې تړلی دی."
    }
  },
  fr: {
    timeline: "Reconstitution temporelle",
    governanceKicker: "AFGI · Architecture de gouvernance",
    satellite: "Imagerie satellite", terrain: "Relief topographique", streets: "Carte des rues et villes", layers: "Couches cartographiques",
    province: "Province", selectProvince: "Choisir une province", present: "01 · Réalité actuelle", solution: "02 · Solution d’ingénierie",
    future: "03 · Vision 2040",
    stageNotes: [
      "État actuel · Contexte provincial et besoins d’infrastructure. Les projets affichés sont indicatifs, pas des conditions en direct vérifiées.",
      "Reconstruction · Interventions conceptuelles ferroviaires, énergétiques, hydrauliques et d’accès aux minerais pour la planification.",
      "Afghanistan à l’horizon 2040 · Vision de réseau illustrative ; tracés et sites ne sont ni approuvés ni financés."
    ],
    mapCenter: "Centre de la carte", zoom: "Zoom", reset: "Vue d’ensemble Afghanistan", provinces: "Afficher les marqueurs provinciaux",
    noSelection: "Choisissez un marqueur de province ou de projet pour consulter son dossier et son contexte.",
    dossier: "Dossier provincial", exists: "Situation actuelle", deficits: "Déficits et besoins actuels",
    engineering: "Parcours d’ingénierie", futureVision: "Vision 2040", copilot: "Ouvrir dans le copilote IA",
    smartCityLink: "Système d’exploitation de ville intelligente et feuille de route",
    mapDisclaimer: "Les images satellite et fonds de carte proviennent de tiers et peuvent ne pas être à jour. Les corridors et sites AFGI sont des couches conceptuelles, non des plans approuvés ou relevés, des chantiers en direct ou des engagements d’investissement.",
    smart: {
      title: "Système d’exploitation de ville intelligente",
      intro: "Une architecture de gouvernance pour planifier des villes et provinces connectées et résilientes. Capacités proposées, et non système déployé ou évaluation confirmée.",
      pillars: [
        { title: "Centre de commande IA et jumeau numérique urbain", description: "Relier les données des capteurs routiers, ponts, conduites d’eau et réseaux électriques pour surveiller l’état et prévoir la maintenance, avec garanties de confidentialité et de sécurité." },
        { title: "Micro-réseaux propres et gestion précise de l’eau", description: "Planifier solaire, stockage et micro-réseaux résilients avec comptage, détection des fuites et allocation tenant compte des bassins." },
        { title: "Mobilité et transports propres intelligents", description: "Coordonner feux adaptatifs, bus électriques et rail, arrêts accessibles et titre de transport numérique unifié." },
        { title: "Gouvernance publique numérique sans papier", description: "Mettre en place identité numérique sécurisée, permis et immatriculations en ligne, et transparence budgétaire avec protection des données." },
        { title: "Pôles connectés d’innovation, santé et éducation", description: "Étendre fibre et réseau mobile résilients entre universités techniques, parcs de recherche, cliniques et télémédecine en ville et en zone rurale." }
      ],
      roadmapTitle: "Feuille de route de préparation et de transformation",
      chooseProvince: "Province de planification",
      phases: ["Fondations", "Réseau connecté", "Ville IA autonome"],
      phaseDescriptions: [
        "Établir un état de référence vérifié, une gouvernance et des garanties des données ; prioriser la connectivité maintenable et les services essentiels.",
        "Interconnecter des actifs sélectionnés d’énergie, d’eau et de mobilité ; introduire suivi interopérable, services publics en ligne et indicateurs mesurables.",
        "N’envisager l’IA opérationnelle qu’après des données fiables, cybersécurité, assurance indépendante, responsabilité publique et supervision humaine."
      ],
      disclaimer: "Étapes à titre indicatif. Aucune province n’est présentée comme ayant achevé une phase ; la séquence dépend des études, financements, consultations et autorisations."
    }
  },
  ar: {
    timeline: "إعادة البناء الزمني",
    governanceKicker: "AFGI · هيكل الحوكمة",
    satellite: "صور الأقمار الصناعية", terrain: "التضاريس الطبوغرافية", streets: "خريطة الشوارع والمدن", layers: "طبقات الخريطة",
    province: "الولاية", selectProvince: "اختر ولاية", present: "٠١ · الواقع الحالي", solution: "٠٢ · الحل الهندسي",
    future: "٠٣ · رؤية ٢٠٤٠",
    stageNotes: [
      "ما هو قائم اليوم · سياق الولاية واحتياجات البنية التحتية. طبقات المشروعات تصورية وليست أوضاعاً مباشرة مؤكدة.",
      "كيفية إعادة البناء · تدخلات تصورية للسكك والطاقة والمياه والوصول إلى المعادن للنقاش التخطيطي.",
      "ما الذي قد تصبح عليه أفغانستان · رؤية شبكية تصورية لعام ٢٠٤٠؛ المسارات والمواقع غير معتمدة أو ممولة."
    ],
    mapCenter: "مركز الخريطة", zoom: "التكبير", reset: "نظرة عامة على أفغانستان", provinces: "إظهار علامات الولايات",
    noSelection: "اختر علامة ولاية أو مشروع لعرض الملف والسياق التخطيطي.",
    dossier: "ملف الولاية", exists: "ما هو قائم اليوم", deficits: "العجز والاحتياجات الحالية",
    engineering: "مسار الحل الهندسي", futureVision: "رؤية ٢٠٤٠", copilot: "فتح في المساعد الذكي",
    smartCityLink: "نظام تشغيل المدينة الذكية وخارطة الطريق",
    mapDisclaimer: "صور الأقمار الصناعية والخرائط الأساسية من جهات خارجية وقد لا تكون محدثة. ممرات ومواقع AFGI طبقات تخطيط تصورية وليست تصاميم ممسوحة أو معتمدة، أو سجلات إنشاء مباشرة، أو التزامات استثمارية.",
    smart: {
      title: "نظام تشغيل المدينة الذكية",
      intro: "هيكل حوكمة لتخطيط مدن وولايات مترابطة ومرنة. قدرات مقترحة وليست نظاماً مطبقاً أو تقييماً مؤكداً للجاهزية.",
      pillars: [
        { title: "مركز قيادة بالذكاء الاصطناعي وتوأم رقمي حضري", description: "ربط بيانات حساسات الطرق والجسور وأنابيب المياه وشبكات الكهرباء لمراقبة الحالة والصيانة التنبؤية، مع ضوابط الخصوصية والسلامة." },
        { title: "شبكات طاقة نظيفة وإدارة دقيقة للمياه", description: "تخطيط الطاقة الشمسية والتخزين والشبكات المصغرة المرنة مع عدادات المياه وكشف التسرب والتوزيع على مستوى الأحواض." },
        { title: "تنقل ونقل نظيف ذكي", description: "تنسيق إشارات المرور التكيفية والحافلات الكهربائية والسكك والمحطات الميسرة وبطاقة نقل رقمية موحدة." },
        { title: "حوكمة عامة رقمية بلا أوراق", description: "إنشاء هوية رقمية آمنة وتصاريح وتسجيل أعمال عبر الإنترنت وشفافية الميزانية مع ضمانات واضحة لحماية البيانات." },
        { title: "مراكز مترابطة للابتكار والصحة والتعليم", description: "توسيع الألياف والاتصال المحمول بين الجامعات التقنية ومراكز البحث والعيادات والطب عن بعد في المناطق الحضرية والريفية." }
      ],
      roadmapTitle: "خارطة جاهزية المدينة الذكية والتحول",
      chooseProvince: "ولاية التخطيط",
      phases: ["الأساس", "الشبكة المترابطة", "مدينة ذكاء اصطناعي ذاتية"],
      phaseDescriptions: [
        "إنشاء خط أساس موثوق وحوكمة وضمانات للبيانات؛ وإعطاء الأولوية للاتصال القابل للصيانة ورسم الخدمات الأساسية والمشتريات التجريبية.",
        "ربط أصول مختارة للطاقة والمياه والتنقل؛ وإدخال المراقبة المتوافقة وبوابات الخدمات العامة ومعايير تشغيل قابلة للقياس.",
        "النظر في العمليات المدعومة بالذكاء الاصطناعي بعد توافر بيانات موثوقة وأمن سيبراني وضمان مستقل ومساءلة عامة وإشراف بشري."
      ],
      disclaimer: "المراحل إرشادات تخطيطية فقط. لا يُدّعى اكتمال أي مرحلة لأي ولاية؛ ويتوقف التسلسل على الجدوى والتمويل والتشاور المحلي والموافقات."
    }
  },
  zh: {
    timeline: "时序重建",
    governanceKicker: "AFGI · 治理架构",
    satellite: "卫星影像", terrain: "地形图", streets: "街道与城市地图", layers: "地图图层",
    province: "省", selectProvince: "选择省份", present: "01 · 当前现实", solution: "02 · 工程解决方案",
    future: "03 · 2040 愿景",
    stageNotes: [
      "今日现状 · 省级背景与基础设施需求。项目叠加信息为示意，并非经核实的实时状况。",
      "如何重建 · 用于规划讨论的铁路、能源、水利和矿产通达概念性干预。",
      "阿富汗的未来 · 2040 年示意网络愿景；线路和地点尚未获批或融资。"
    ],
    mapCenter: "地图中心", zoom: "缩放", reset: "阿富汗全景", provinces: "显示省份标记",
    noSelection: "选择省份或项目标记，查看档案和规划背景。",
    dossier: "省级档案", exists: "现有情况", deficits: "当前短板与需求",
    engineering: "工程实施路径", futureVision: "2040 愿景", copilot: "在 AI 助手中打开",
    smartCityLink: "智慧城市运营系统与路线图",
    mapDisclaimer: "卫星和底图由第三方提供，可能不是最新数据。AFGI 项目走廊和地点为概念性规划图层，并非测绘或批准的设计、实时施工记录或投资承诺。",
    smart: {
      title: "智慧城市运营系统",
      intro: "用于规划互联、韧性城市和省份的治理架构。以下为拟议能力，并非已部署系统或经确认的省级准备度评估。",
      pillars: [
        { title: "AI 指挥中心与城市数字孪生", description: "连接道路、桥梁、水管和电网传感器数据，用于状态监测与预测性维护，并设置隐私和安全保障。" },
        { title: "清洁能源微电网与精准水务", description: "规划屋顶及公用事业太阳能、储能和韧性微电网，并结合水表、漏损检测和流域管理。" },
        { title: "智能清洁交通与出行", description: "协调自适应信号灯、电动公交与铁路、无障碍站点及统一数字交通票证。" },
        { title: "无纸化数字公共治理", description: "建设安全数字身份、在线许可和企业注册，以及具备数据保护措施的公共预算透明机制。" },
        { title: "互联创新、医疗与教育中心", description: "扩展韧性光纤和移动网络，连接技术大学、研发园区、诊所和城乡远程医疗服务。" }
      ],
      roadmapTitle: "智慧城市准备度与转型路线图",
      chooseProvince: "规划省份",
      phases: ["基础建设", "互联网络", "自主 AI 城市"],
      phaseDescriptions: [
        "建立经核实的服务基线、治理与数据保障；优先发展可维护的连接、基本服务地图和试点采购。",
        "互联选定的能源、水务和交通资产；引入互操作监测、公共服务门户和可衡量的运营标准。",
        "仅在可靠数据、网络安全、独立保证、公共问责和人工监督具备后，考虑审慎治理的 AI 辅助运营。"
      ],
      disclaimer: "阶段仅供规划参考。不表示任何省份已完成某阶段；推进顺序取决于可行性、融资、地方协商和审批。"
    }
  },
  ru: {
    timeline: "Временная реконструкция",
    governanceKicker: "AFGI · Архитектура управления",
    satellite: "Спутниковые снимки", terrain: "Топографический рельеф", streets: "Карта улиц и городов", layers: "Слои карты",
    province: "Провинция", selectProvince: "Выберите провинцию", present: "01 · Текущая реальность", solution: "02 · Инженерное решение",
    future: "03 · Видение 2040",
    stageNotes: [
      "Что есть сегодня · Контекст провинции и инфраструктурные потребности. Проектные слои иллюстративны, это не проверенные данные в реальном времени.",
      "Как восстанавливать · Концептуальные железнодорожные, энергетические, водные и горнодобывающие решения для обсуждения.",
      "Будущее Афганистана · Иллюстративное видение сети на 2040 год; маршруты и объекты не утверждены и не профинансированы."
    ],
    mapCenter: "Центр карты", zoom: "Масштаб", reset: "Обзор Афганистана", provinces: "Показать маркеры провинций",
    noSelection: "Выберите маркер провинции или проекта, чтобы открыть досье и плановый контекст.",
    dossier: "Досье провинции", exists: "Что существует сегодня", deficits: "Текущие дефициты и потребности",
    engineering: "Инженерный путь", futureVision: "Видение 2040", copilot: "Открыть в ИИ-помощнике",
    smartCityLink: "Операционная система умного города и дорожная карта",
    mapDisclaimer: "Спутниковые снимки и базовые карты предоставлены сторонними сервисами и могут быть неактуальны. Коридоры и объекты AFGI — концептуальные плановые слои, а не утверждённые проекты, данные о текущем строительстве или инвестиционные обязательства.",
    smart: {
      title: "Операционная система умного города",
      intro: "Архитектура управления для планирования взаимосвязанных и устойчивых городов и провинций. Это предлагаемые возможности, а не внедрённая система или подтверждённая оценка готовности.",
      pillars: [
        { title: "Центр управления ИИ и городской цифровой двойник", description: "Объединять данные датчиков дорог, мостов, водопроводов и электросетей для мониторинга состояния и прогнозного обслуживания с защитой приватности и безопасности." },
        { title: "Чистые микросети и точное управление водой", description: "Планировать солнечную генерацию, накопители и устойчивые микросети вместе с учётом воды, обнаружением утечек и бассейновым распределением." },
        { title: "Интеллектуальный чистый транспорт", description: "Согласовывать адаптивные светофоры, электрические автобусы и железную дорогу, доступные остановки и единую цифровую карту проезда." },
        { title: "Безбумажное цифровое управление", description: "Создавать защищённую цифровую идентичность, онлайн-разрешения и регистрацию бизнеса, а также прозрачность бюджета с гарантиями защиты данных." },
        { title: "Связанные центры инноваций, здоровья и образования", description: "Расширять устойчивую оптику и мобильную связь между техническими вузами, исследовательскими парками, клиниками и телемедициной в городах и сёлах." }
      ],
      roadmapTitle: "Готовность умного города и дорожная карта преобразований",
      chooseProvince: "Плановая провинция",
      phases: ["Основа", "Связанная сеть", "Автономный ИИ-город"],
      phaseDescriptions: [
        "Создать проверенную базовую оценку, управление и защиту данных; приоритет — обслуживаемая связь, карта основных услуг и пилотные закупки.",
        "Связать выбранные объекты энергетики, водоснабжения и транспорта; внедрить совместимый мониторинг, порталы услуг и измеримые стандарты работы.",
        "Рассматривать ИИ-поддержку только при наличии надёжных данных, кибербезопасности, независимой проверки, общественной подотчётности и контроля человека."
      ],
      disclaimer: "Этапы служат только плановыми рекомендациями. Завершение этапов ни для одной провинции не заявляется; последовательность зависит от обоснования, финансирования, консультаций и разрешений."
    }
  }
};

export type { DigitalTwinCopy };
