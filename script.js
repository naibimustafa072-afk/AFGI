document.getElementById("year").textContent = new Date().getFullYear();

const translations = {
  en: {
    page_title: "AFGI — Afghanistan Global Infrastructure & Railway Hub", page_description: "AFGI connects global railway engineering, infrastructure development, investment, and international cooperation for Afghanistan.", primary_navigation: "Primary navigation", brand_home: "AFGI home", close_form: "Close inquiry form",
    brand_descriptor: "Global Infrastructure & Railway Hub",
    nav_platform: "Platform", nav_master_plan: "Master Plan", nav_projects: "Projects", nav_sectors: "Sectors",
    join_expert: "Join as Expert", join_organization: "Join as Organization", become_partner: "Become a Partner", investment_opportunities: "Investment Opportunities",
    hero_eyebrow: "An international development platform", hero_title: "Connecting Afghanistan to the World.", hero_subtitle: "A global platform for railway engineering, infrastructure development, investment, and international cooperation.", hero_status: "Independent initiative · Concept and development stage", art_label_country: "AFGHANISTAN", art_label_motto: "Connected by possibility",
    portal_prompt: "Choose your way to connect", platform_kicker: "01 / The platform", platform_title: "A shared hub for real-world progress.", platform_intro: "AFGI brings engineers, institutions, companies, and capital together to explore practical, sustainable development opportunities across Afghanistan.", independent_note: "AFGI is an independent international initiative. It is not a government or multilateral institution portal. Opportunities require feasibility, safeguards, financing, and relevant approvals.", explore_modules: "Explore the platform modules",
    metric_modules: "Connected platform modules", metric_languages: "Working languages", metric_vision: "Shared vision for connectivity",
    master_kicker: "02 / Railway & transit", master_title: "A network vision built around connection.", master_intro: "Explore a conceptual regional overview of Afghanistan's potential railway and transit links. Select a region to see the planning focus.", network_svg_title: "Illustrative Afghanistan regional connectivity network", network_svg_desc: "A conceptual diagram connecting five regions. It does not show approved routes.",
    region_west: "West", region_north: "North", region_central: "Central", region_south: "South", region_east: "East", conceptual_map: "Conceptual network · not an approved alignment", planning_focus: "Planning focus", region_central_desc: "Inter-regional connections, passenger access, and freight interchange options for further study.", region_west_desc: "Potential cross-border connections, freight access, and links to western regional centers for assessment.", region_north_desc: "Potential railway and logistics connections supporting northern trade and regional interchange.", region_south_desc: "Potential passenger, freight, and regional links for evaluation alongside local development needs.", region_east_desc: "Potential transit and trade connections linking eastern communities with wider regional networks.", map_disclaimer: "This schematic is an exploratory planning concept. Routes, locations, costs, and delivery timelines have not been established or approved.", discuss_network: "Discuss network development",
    modules_kicker: "03 / A connected ecosystem", modules_title: "Ten modules. One development hub.", modules_intro: "A structured place to discover opportunities, exchange expertise, and support responsible project development.",
    module_projects: "Global Projects", module_projects_desc: "Flagship railway corridors and cross-sector infrastructure pipelines at concept and feasibility stages.", learn_more: "Explore module", module_master: "Master Plan", module_master_desc: "An interactive overview of regional railway connectivity, transit links, and planning questions.", view_network: "View network", module_engineering: "Engineering Center", module_engineering_desc: "Technical standards, tunneling, bridges, geotechnics, rail systems, and energy integration.", share_expertise: "Share expertise", module_experts: "Expert Network", module_experts_desc: "A global and Afghan engineering community for knowledge exchange and collaboration.", register_expert: "Register as expert", module_investor: "Investor Center", module_investor_desc: "Explore potential bankable opportunities, PPP frameworks, and development finance pathways.", investor_inquiry: "Investor inquiry", module_orgs: "Organization Hub", module_orgs_desc: "Connect multilateral institutions, universities, research centers, NGOs, and companies.", module_partners: "Partnership Center", module_partners_desc: "Find collaboration opportunities for joint ventures, consortia, and technical cooperation.", module_library: "Document Library", module_library_desc: "A planned knowledge library for feasibility studies, technical reports, and policy briefs.", contribute_research: "Contribute research", module_tracking: "Project Tracking", module_tracking_desc: "A lifecycle framework for tracking work from early concept through delivery.", view_lifecycle: "View lifecycle", module_sectors: "Strategic Sectors", module_sectors_desc: "An integrated view across railway, transport, energy, water, agriculture, and essential services.", view_sectors: "View all sectors",
    projects_kicker: "04 / Opportunity pipeline", projects_title: "From bold ideas to bankable projects.", projects_intro: "AFGI provides a place to explore potential railway corridors and infrastructure pipelines. Every opportunity is subject to independent assessment, safeguards, financing, and approval.", explore_investment: "Explore investment", pipeline_rail: "National & cross-border railway corridors", pipeline_logistics: "Freight, logistics & intermodal hubs", pipeline_energy: "Energy, grid & storage infrastructure", pipeline_water: "Water resilience & agricultural connectivity", stage_concept: "Concept", stage_exploration: "Exploration", pipeline_disclaimer: "Illustrative areas of interest only. This is not a list of approved or financed projects.",
    engineering_kicker: "05 / Engineering center", engineering_title: "Built on knowledge. Designed for resilience.", engineering_intro: "A cross-disciplinary center to connect international standards, local context, and practical engineering expertise.", cap_rail: "Railway systems & operations", cap_tunnels: "Tunnels & underground works", cap_bridges: "Bridges & structures", cap_geo: "Geotechnics & seismic resilience", cap_energy: "Energy systems & electrification", cap_standards: "Standards, safeguards & quality",
    lifecycle_kicker: "06 / Responsible development", lifecycle_title: "A transparent path from concept to impact.", lifecycle_intro: "A project lifecycle framework. AFGI does not represent live project approvals or implementation status.", stage_feasibility: "Feasibility", stage_structuring: "Structuring", stage_implementation: "Implementation", lifecycle_concept_desc: "Define the need and explore options.", lifecycle_feasibility_desc: "Assess technical, economic, environmental, and social viability.", lifecycle_structuring_desc: "Develop financing, safeguards, partners, and delivery plans.", lifecycle_implementation_desc: "Proceed only after appropriate approvals and financing.",
    sectors_kicker: "07 / Integrated development", sectors_title: "Ten sectors. Connected outcomes.", sectors_intro: "Rail is a catalyst within a wider development ecosystem, linked to essential infrastructure and human development.", sector_rail: "Railway", sector_transport: "Transport", sector_energy: "Energy", sector_water: "Water", sector_agriculture: "Agriculture", sector_health: "Healthcare", sector_education: "Education", sector_urban: "Urban development", sector_industry: "Industry", sector_digital: "Digital technology",
    closing_kicker: "Join the global network", closing_title: "The next connection starts with you.", footer_summary: "Connecting people, expertise, and opportunity to support Afghanistan's sustainable development.", coordination_hub: "Coordination hub", munich_germany: "Munich, Germany", contact_partnerships: "Contact partnerships", quick_links: "Quick links", footer_disclaimer: "An independent international initiative — not an official government portal.",
    inquiry_kicker: "Connect with AFGI", inquiry_title_expert: "Join as Expert", inquiry_title_organization: "Join as Organization", inquiry_title_partner: "Become a Partner", inquiry_title_investor: "Investment Opportunities", inquiry_title_module: "Explore a Platform Module", inquiry_desc_expert: "Share your expertise and areas of interest with the AFGI network.", inquiry_desc_organization: "Tell us about your organization and how you would like to engage.", inquiry_desc_partner: "Tell us about a partnership, consortium, or collaboration opportunity.", inquiry_desc_investor: "Share your investment interests and preferred infrastructure sectors.", inquiry_desc_module: "Send a question or proposal about this AFGI platform module.", form_name: "Full name", form_org: "Organization / company", form_email: "Email address", form_sector: "Sector of interest", form_select_sector: "Select a sector (optional)", form_message: "Message / proposal", form_submit: "Send inquiry", form_sending: "Sending...", form_success_title: "Thank you for reaching out.", form_success_message: "Your inquiry has been sent. We appreciate your interest in AFGI.", close: "Close", form_error: "We couldn't send your inquiry. Please check your connection and try again.", form_error_detail: "Your inquiry could not be sent. Please review the form and try again.", language_label: "Choose language", menu_open: "Open navigation", menu_close: "Close navigation"
  },
  de: {
    page_title: "AFGI — Afghanistan Global Infrastructure & Railway Hub", page_description: "AFGI vernetzt internationale Eisenbahntechnik, Infrastrukturentwicklung, Investitionen und Zusammenarbeit für Afghanistan.", primary_navigation: "Hauptnavigation", brand_home: "AFGI Startseite", close_form: "Anfrageformular schließen",
    brand_descriptor: "Globale Infrastruktur- & Eisenbahnplattform",
    nav_platform: "Plattform", nav_master_plan: "Masterplan", nav_projects: "Projekte", nav_sectors: "Sektoren",
    join_expert: "Als Experte mitwirken", join_organization: "Organisation anmelden", become_partner: "Partner werden", investment_opportunities: "Investitionsmöglichkeiten",
    hero_eyebrow: "Eine internationale Entwicklungsplattform", hero_title: "Afghanistan mit der Welt verbinden.", hero_subtitle: "Eine globale Plattform für Eisenbahntechnik, Infrastrukturentwicklung, Investitionen und internationale Zusammenarbeit.", hero_status: "Unabhängige Initiative · Konzept- und Entwicklungsphase", art_label_country: "AFGHANISTAN", art_label_motto: "Verbunden durch Chancen",
    portal_prompt: "Wählen Sie Ihren Zugang zur Zusammenarbeit", platform_kicker: "01 / Die Plattform", platform_title: "Ein gemeinsamer Ort für konkreten Fortschritt.", platform_intro: "AFGI bringt Ingenieure, Institutionen, Unternehmen und Kapital zusammen, um praktische und nachhaltige Entwicklungsmöglichkeiten in Afghanistan zu erschließen.", independent_note: "AFGI ist eine unabhängige internationale Initiative und kein Portal einer Regierung oder multilateralen Institution. Möglichkeiten erfordern Machbarkeitsprüfungen, Schutzmaßnahmen, Finanzierung und erforderliche Genehmigungen.", explore_modules: "Plattformmodule entdecken",
    metric_modules: "Vernetzte Plattformmodule", metric_languages: "Arbeitssprachen", metric_vision: "Gemeinsame Vision für Vernetzung",
    master_kicker: "02 / Eisenbahn & Verkehr", master_title: "Eine Netzvision, die Verbindungen schafft.", master_intro: "Entdecken Sie eine konzeptionelle regionale Übersicht möglicher Eisenbahn- und Verkehrsverbindungen Afghanistans. Wählen Sie eine Region für den Planungsschwerpunkt.", network_svg_title: "Schematische regionale Vernetzung Afghanistans", network_svg_desc: "Konzeptionelle Darstellung mit fünf Regionen. Keine genehmigten Streckenverläufe.",
    region_west: "Westen", region_north: "Norden", region_central: "Zentrum", region_south: "Süden", region_east: "Osten", conceptual_map: "Konzeptuelles Netz · keine genehmigte Trasse", planning_focus: "Planungsschwerpunkt", region_central_desc: "Überregionale Verbindungen, Zugang für Fahrgäste und Optionen für den Güterumschlag zur weiteren Prüfung.", region_west_desc: "Mögliche grenzüberschreitende Verbindungen, Güterzugang und Verbindungen zu westlichen Regionalzentren zur Prüfung.", region_north_desc: "Mögliche Bahn- und Logistikverbindungen zur Unterstützung des Handels im Norden und des regionalen Austauschs.", region_south_desc: "Mögliche Personen-, Güter- und Regionalverbindungen zur Bewertung im lokalen Entwicklungskontext.", region_east_desc: "Mögliche Verkehrs- und Handelsverbindungen zwischen östlichen Gemeinden und überregionalen Netzen.", map_disclaimer: "Diese Skizze ist ein exploratives Planungskonzept. Strecken, Standorte, Kosten und Zeitpläne wurden weder festgelegt noch genehmigt.", discuss_network: "Netzentwicklung besprechen",
    modules_kicker: "03 / Ein vernetztes Ökosystem", modules_title: "Zehn Module. Eine Entwicklungsplattform.", modules_intro: "Ein strukturierter Ort, um Chancen zu entdecken, Fachwissen auszutauschen und verantwortungsvolle Projektentwicklung zu fördern.",
    module_projects: "Globale Projekte", module_projects_desc: "Wichtige Eisenbahnkorridore und sektorübergreifende Infrastrukturvorhaben in Konzept- oder Machbarkeitsphasen.", learn_more: "Modul entdecken", module_master: "Masterplan", module_master_desc: "Interaktive Übersicht regionaler Bahnverbindungen, Verkehrsnetze und Planungsfragen.", view_network: "Netz ansehen", module_engineering: "Engineering Center", module_engineering_desc: "Technische Standards, Tunnelbau, Brücken, Geotechnik, Bahnsysteme und Energieintegration.", share_expertise: "Fachwissen teilen", module_experts: "Expertennetzwerk", module_experts_desc: "Eine internationale und afghanische Ingenieursgemeinschaft für Wissensaustausch und Zusammenarbeit.", register_expert: "Als Experte registrieren", module_investor: "Investoren-Center", module_investor_desc: "Mögliche finanzierbare Vorhaben, PPP-Modelle und Wege der Entwicklungsfinanzierung erkunden.", investor_inquiry: "Anfrage für Investoren", module_orgs: "Organisations-Hub", module_orgs_desc: "Multilaterale Institutionen, Universitäten, Forschungszentren, NGOs und Unternehmen vernetzen.", module_partners: "Partnerschafts-Center", module_partners_desc: "Kooperationsmöglichkeiten für Joint Ventures, Konsortien und technische Zusammenarbeit finden.", module_library: "Dokumentenbibliothek", module_library_desc: "Geplante Wissensbibliothek mit Machbarkeitsstudien, technischen Berichten und Strategiepapieren.", contribute_research: "Forschung beitragen", module_tracking: "Projektverfolgung", module_tracking_desc: "Ein Lebenszyklusmodell zur Begleitung von der ersten Idee bis zur Umsetzung.", view_lifecycle: "Lebenszyklus ansehen", module_sectors: "Strategische Sektoren", module_sectors_desc: "Vernetzte Betrachtung von Bahn, Verkehr, Energie, Wasser, Landwirtschaft und grundlegenden Diensten.", view_sectors: "Alle Sektoren ansehen",
    projects_kicker: "04 / Projektpipeline", projects_title: "Von mutigen Ideen zu finanzierbaren Projekten.", projects_intro: "AFGI bietet Raum, mögliche Eisenbahnkorridore und Infrastrukturvorhaben zu erkunden. Jede Möglichkeit bedarf unabhängiger Prüfung, Schutzmaßnahmen, Finanzierung und Genehmigung.", explore_investment: "Investitionen erkunden", pipeline_rail: "Nationale und grenzüberschreitende Eisenbahnkorridore", pipeline_logistics: "Fracht-, Logistik- und intermodale Zentren", pipeline_energy: "Energie-, Netz- und Speicherinfrastruktur", pipeline_water: "Wasserresilienz und landwirtschaftliche Vernetzung", stage_concept: "Konzept", stage_exploration: "Prüfung", pipeline_disclaimer: "Nur beispielhafte Interessengebiete. Keine Liste genehmigter oder finanzierter Projekte.",
    engineering_kicker: "05 / Engineering Center", engineering_title: "Auf Wissen gebaut. Für Resilienz entwickelt.", engineering_intro: "Ein fachübergreifendes Zentrum, das internationale Standards, lokale Gegebenheiten und praktische Ingenieurkompetenz verbindet.", cap_rail: "Bahnsysteme und Betrieb", cap_tunnels: "Tunnel und unterirdische Bauwerke", cap_bridges: "Brücken und Tragwerke", cap_geo: "Geotechnik und Erdbebensicherheit", cap_energy: "Energiesysteme und Elektrifizierung", cap_standards: "Standards, Schutzmaßnahmen und Qualität",
    lifecycle_kicker: "06 / Verantwortungsvolle Entwicklung", lifecycle_title: "Ein transparenter Weg von der Idee zur Wirkung.", lifecycle_intro: "Ein Projektlebenszyklus-Modell. AFGI bildet keine aktuellen Genehmigungen oder Umsetzungsstände ab.", stage_feasibility: "Machbarkeit", stage_structuring: "Strukturierung", stage_implementation: "Umsetzung", lifecycle_concept_desc: "Bedarf definieren und Optionen erkunden.", lifecycle_feasibility_desc: "Technische, wirtschaftliche, ökologische und soziale Machbarkeit prüfen.", lifecycle_structuring_desc: "Finanzierung, Schutzmaßnahmen, Partner und Umsetzung planen.", lifecycle_implementation_desc: "Erst nach den erforderlichen Genehmigungen und der Finanzierung beginnen.",
    sectors_kicker: "07 / Integrierte Entwicklung", sectors_title: "Zehn Sektoren. Vernetzte Wirkung.", sectors_intro: "Die Bahn ist Impulsgeber eines umfassenderen Entwicklungsökosystems, das grundlegende Infrastruktur und menschliche Entwicklung verbindet.", sector_rail: "Eisenbahn", sector_transport: "Verkehr", sector_energy: "Energie", sector_water: "Wasser", sector_agriculture: "Landwirtschaft", sector_health: "Gesundheitswesen", sector_education: "Bildung", sector_urban: "Stadtentwicklung", sector_industry: "Industrie", sector_digital: "Digitale Technologie",
    closing_kicker: "Dem globalen Netzwerk beitreten", closing_title: "Die nächste Verbindung beginnt mit Ihnen.", footer_summary: "Menschen, Fachwissen und Chancen verbinden, um Afghanistans nachhaltige Entwicklung zu unterstützen.", coordination_hub: "Koordinationsbüro", munich_germany: "München, Deutschland", contact_partnerships: "Partnerschaften kontaktieren", quick_links: "Direktlinks", footer_disclaimer: "Eine unabhängige internationale Initiative — kein offizielles Regierungsportal.",
    inquiry_kicker: "Mit AFGI vernetzen", inquiry_title_expert: "Als Experte mitwirken", inquiry_title_organization: "Organisation anmelden", inquiry_title_partner: "Partner werden", inquiry_title_investor: "Investitionsmöglichkeiten", inquiry_title_module: "Plattformmodul erkunden", inquiry_desc_expert: "Teilen Sie Ihr Fachwissen und Ihre Interessengebiete mit dem AFGI-Netzwerk.", inquiry_desc_organization: "Stellen Sie Ihre Organisation vor und beschreiben Sie mögliche Formen der Zusammenarbeit.", inquiry_desc_partner: "Beschreiben Sie eine Partnerschaft, ein Konsortium oder eine Kooperationsmöglichkeit.", inquiry_desc_investor: "Teilen Sie Ihre Investitionsinteressen und bevorzugten Infrastruktursektoren mit.", inquiry_desc_module: "Senden Sie eine Frage oder einen Vorschlag zu diesem AFGI-Plattformmodul.", form_name: "Vollständiger Name", form_org: "Organisation / Unternehmen", form_email: "E-Mail-Adresse", form_sector: "Interessensektor", form_select_sector: "Sektor auswählen (optional)", form_message: "Nachricht / Vorschlag", form_submit: "Anfrage senden", form_sending: "Wird gesendet...", form_success_title: "Vielen Dank für Ihre Nachricht.", form_success_message: "Ihre Anfrage wurde gesendet. Vielen Dank für Ihr Interesse an AFGI.", close: "Schließen", form_error: "Ihre Anfrage konnte nicht gesendet werden. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.", form_error_detail: "Ihre Anfrage konnte nicht gesendet werden. Bitte prüfen Sie das Formular und versuchen Sie es erneut.", language_label: "Sprache wählen", menu_open: "Navigation öffnen", menu_close: "Navigation schließen"
  },
  fa: {
    page_title: "AFGI — مرکز جهانی زیربنا و راه‌آهن افغانستان", page_description: "AFGI مهندسی راه‌آهن، توسعه زیربنا، سرمایه‌گذاری و همکاری بین‌المللی را برای افغانستان پیوند می‌دهد.", primary_navigation: "راهبری اصلی", brand_home: "صفحه اصلی AFGI", close_form: "بستن فورم درخواست",
    brand_descriptor: "مرکز جهانی زیربنا و راه‌آهن",
    nav_platform: "پلتفرم", nav_master_plan: "طرح جامع", nav_projects: "پروژه‌ها", nav_sectors: "بخش‌ها",
    join_expert: "پیوستن به‌عنوان کارشناس", join_organization: "پیوستن سازمان", become_partner: "همکار شوید", investment_opportunities: "فرصت‌های سرمایه‌گذاری",
    hero_eyebrow: "پلتفرم بین‌المللی توسعه", hero_title: "افغانستان را به جهان وصل می‌کنیم.", hero_subtitle: "پلتفرمی جهانی برای مهندسی راه‌آهن، توسعه زیربنا، سرمایه‌گذاری و همکاری بین‌المللی.", hero_status: "ابتکار مستقل · در مرحله طرح و توسعه", art_label_country: "افغانستان", art_label_motto: "پیوند با فرصت",
    portal_prompt: "راه همکاری خود را انتخاب کنید", platform_kicker: "۰۱ / پلتفرم", platform_title: "مرکزی مشترک برای پیشرفت واقعی.", platform_intro: "AFGI مهندسان، نهادها، شرکت‌ها و سرمایه را گردهم می‌آورد تا فرصت‌های عملی و پایدار توسعه را در سراسر افغانستان بررسی کنند.", independent_note: "AFGI یک ابتکار مستقل بین‌المللی است و پورتال دولتی یا نهاد چندجانبه نیست. فرصت‌ها نیازمند امکان‌سنجی، تدابیر حفاظتی، تأمین مالی و مجوزهای مربوط هستند.", explore_modules: "بررسی بخش‌های پلتفرم",
    metric_modules: "بخش‌های به‌هم‌پیوسته پلتفرم", metric_languages: "زبان‌های کاری", metric_vision: "چشم‌انداز مشترک اتصال",
    master_kicker: "۰۲ / راه‌آهن و ترانزیت", master_title: "چشم‌انداز شبکه‌ای برای پیوند مناطق.", master_intro: "نمای مفهومی منطقه‌ای از پیوندهای احتمالی راه‌آهن و ترانزیت افغانستان را ببینید. برای مشاهده محور برنامه‌ریزی یک منطقه را انتخاب کنید.", network_svg_title: "شبکه نمایشی اتصال منطقه‌ای افغانستان", network_svg_desc: "نموداری مفهومی از پیوند پنج منطقه؛ مسیرهای تأییدشده را نشان نمی‌دهد.",
    region_west: "غرب", region_north: "شمال", region_central: "مرکز", region_south: "جنوب", region_east: "شرق", conceptual_map: "شبکه مفهومی · مسیر تأییدشده نیست", planning_focus: "محور برنامه‌ریزی", region_central_desc: "پیوندهای میان‌منطقه‌ای، دسترسی مسافران و گزینه‌های تبادله بار برای بررسی بیشتر.", region_west_desc: "بررسی پیوندهای احتمالی فرامرزی، دسترسی باربری و ارتباط با مراکز منطقه‌ای غرب.", region_north_desc: "پیوندهای احتمالی راه‌آهن و لوژستیک برای پشتیبانی از تجارت شمال و تبادله منطقه‌ای.", region_south_desc: "ارزیابی پیوندهای احتمالی مسافری، باربری و منطقه‌ای با توجه به نیازهای توسعه محلی.", region_east_desc: "پیوندهای احتمالی ترانزیتی و تجارتی میان جوامع شرقی و شبکه‌های گسترده‌تر منطقه‌ای.", map_disclaimer: "این طرح یک مفهوم اکتشافی برنامه‌ریزی است. مسیرها، مکان‌ها، هزینه‌ها و زمان‌بندی اجرا تعیین یا تأیید نشده‌اند.", discuss_network: "گفتگو درباره توسعه شبکه",
    modules_kicker: "۰۳ / زیست‌بوم به‌هم‌پیوسته", modules_title: "ده بخش. یک مرکز توسعه.", modules_intro: "فضایی ساختاریافته برای یافتن فرصت‌ها، تبادل تخصص و پشتیبانی از توسعه مسئولانه پروژه‌ها.",
    module_projects: "پروژه‌های جهانی", module_projects_desc: "دهلیزهای شاخص راه‌آهن و پروژه‌های زیربنایی میان‌بخشی در مرحله طرح یا امکان‌سنجی.", learn_more: "بررسی بخش", module_master: "طرح جامع", module_master_desc: "نمای تعاملی از پیوندهای منطقه‌ای راه‌آهن، ترانزیت و پرسش‌های برنامه‌ریزی.", view_network: "دیدن شبکه", module_engineering: "مرکز مهندسی", module_engineering_desc: "استانداردهای فنی، تونل‌سازی، پل‌ها، ژئوتکنیک، سامانه‌های ریلی و انرژی.", share_expertise: "تبادل تخصص", module_experts: "شبکه کارشناسان", module_experts_desc: "جامعه جهانی و افغان مهندسان برای تبادل دانش و همکاری.", register_expert: "ثبت‌نام کارشناس", module_investor: "مرکز سرمایه‌گذاران", module_investor_desc: "بررسی فرصت‌های احتمالی قابل تأمین مالی، چارچوب‌های مشارکت عمومی-خصوصی و تمویل توسعه.", investor_inquiry: "درخواست سرمایه‌گذاری", module_orgs: "مرکز سازمان‌ها", module_orgs_desc: "پیوند نهادهای چندجانبه، دانشگاه‌ها، مراکز پژوهشی، سازمان‌های غیردولتی و شرکت‌ها.", module_partners: "مرکز مشارکت‌ها", module_partners_desc: "یافتن فرصت‌های همکاری برای سرمایه‌گذاری مشترک، کنسرسیوم‌ها و همکاری فنی.", module_library: "کتابخانه اسناد", module_library_desc: "کتابخانه دانشی پیشنهادی برای مطالعات امکان‌سنجی، گزارش‌های فنی و یادداشت‌های سیاستی.", contribute_research: "همکاری پژوهشی", module_tracking: "پیگیری پروژه", module_tracking_desc: "چارچوب چرخه حیات برای پیگیری کار از طرح اولیه تا اجرا.", view_lifecycle: "دیدن چرخه پروژه", module_sectors: "بخش‌های راهبردی", module_sectors_desc: "نگاه یکپارچه به راه‌آهن، ترانسپورت، انرژی، آب، زراعت و خدمات اساسی.", view_sectors: "دیدن همه بخش‌ها",
    projects_kicker: "۰۴ / روند فرصت‌ها", projects_title: "از ایده‌های بزرگ تا پروژه‌های قابل تمویل.", projects_intro: "AFGI فضایی برای بررسی دهلیزهای احتمالی راه‌آهن و پروژه‌های زیربنایی فراهم می‌کند. هر فرصت نیازمند ارزیابی مستقل، تدابیر حفاظتی، تأمین مالی و تأیید است.", explore_investment: "بررسی سرمایه‌گذاری", pipeline_rail: "دهلیزهای ملی و فرامرزی راه‌آهن", pipeline_logistics: "باربری، لوژستیک و مراکز چندوجهی", pipeline_energy: "زیربنای انرژی، شبکه و ذخیره‌سازی", pipeline_water: "تاب‌آوری آب و پیوندهای زراعتی", stage_concept: "طرح", stage_exploration: "بررسی", pipeline_disclaimer: "صرفاً حوزه‌های نمونه مورد توجه؛ این فهرست پروژه‌های تأییدشده یا تمویل‌شده نیست.",
    engineering_kicker: "۰۵ / مرکز مهندسی", engineering_title: "بر پایه دانش. برای تاب‌آوری.", engineering_intro: "مرکزی میان‌رشته‌ای برای پیوند استانداردهای بین‌المللی، شرایط محلی و تخصص عملی مهندسی.", cap_rail: "سامانه‌ها و عملیات راه‌آهن", cap_tunnels: "تونل‌ها و کارهای زیرزمینی", cap_bridges: "پل‌ها و سازه‌ها", cap_geo: "ژئوتکنیک و تاب‌آوری زلزله", cap_energy: "سامانه‌های انرژی و برقی‌سازی", cap_standards: "استانداردها، حفاظت و کیفیت",
    lifecycle_kicker: "۰۶ / توسعه مسئولانه", lifecycle_title: "مسیر شفاف از طرح تا اثرگذاری.", lifecycle_intro: "چارچوب چرخه حیات پروژه. AFGI وضعیت زنده تأیید یا اجرای پروژه‌ها را گزارش نمی‌کند.", stage_feasibility: "امکان‌سنجی", stage_structuring: "ساختاربندی", stage_implementation: "اجرا", lifecycle_concept_desc: "نیاز را تعریف و گزینه‌ها را بررسی کنید.", lifecycle_feasibility_desc: "امکان‌پذیری فنی، اقتصادی، زیست‌محیطی و اجتماعی را ارزیابی کنید.", lifecycle_structuring_desc: "تمویل، تدابیر حفاظتی، همکاران و برنامه اجرا را تدوین کنید.", lifecycle_implementation_desc: "تنها پس از مجوزهای لازم و تأمین مالی اقدام شود.",
    sectors_kicker: "۰۷ / توسعه یکپارچه", sectors_title: "ده بخش. نتایج به‌هم‌پیوسته.", sectors_intro: "راه‌آهن در اکوسیستم گسترده‌تری از توسعه نقش محرک دارد و با زیربناهای اساسی و توسعه انسانی پیوند می‌یابد.", sector_rail: "راه‌آهن", sector_transport: "ترانسپورت", sector_energy: "انرژی", sector_water: "آب", sector_agriculture: "زراعت", sector_health: "صحت", sector_education: "آموزش", sector_urban: "توسعه شهری", sector_industry: "صنعت", sector_digital: "فناوری دیجیتال",
    closing_kicker: "به شبکه جهانی بپیوندید", closing_title: "پیوند بعدی با شما آغاز می‌شود.", footer_summary: "پیوند مردم، تخصص و فرصت‌ها برای پشتیبانی از توسعه پایدار افغانستان.", coordination_hub: "مرکز هماهنگی", munich_germany: "مونیخ، آلمان", contact_partnerships: "تماس برای مشارکت", quick_links: "پیوندهای سریع", footer_disclaimer: "یک ابتکار مستقل بین‌المللی — نه پورتال رسمی دولت.",
    inquiry_kicker: "با AFGI پیوند شوید", inquiry_title_expert: "پیوستن به‌عنوان کارشناس", inquiry_title_organization: "پیوستن سازمان", inquiry_title_partner: "همکار شوید", inquiry_title_investor: "فرصت‌های سرمایه‌گذاری", inquiry_title_module: "بررسی بخش پلتفرم", inquiry_desc_expert: "تخصص و حوزه‌های علاقه‌مندی خود را با شبکه AFGI شریک سازید.", inquiry_desc_organization: "درباره سازمان و راه‌های همکاری مورد نظر خود معلومات دهید.", inquiry_desc_partner: "درباره مشارکت، کنسرسیوم یا فرصت همکاری خود معلومات دهید.", inquiry_desc_investor: "علاقه‌مندی سرمایه‌گذاری و بخش‌های زیربنایی مورد نظر خود را شریک سازید.", inquiry_desc_module: "پرسش یا پیشنهاد خود را درباره این بخش پلتفرم AFGI بفرستید.", form_name: "نام کامل", form_org: "سازمان / شرکت", form_email: "آدرس ایمیل", form_sector: "بخش مورد علاقه", form_select_sector: "انتخاب بخش (اختیاری)", form_message: "پیام / پیشنهاد", form_submit: "ارسال درخواست", form_sending: "در حال ارسال...", form_success_title: "از تماس شما سپاسگزاریم.", form_success_message: "درخواست شما ارسال شد. از علاقه‌مندی‌تان به AFGI سپاسگزاریم.", close: "بستن", form_error: "درخواست شما ارسال نشد. اتصال خود را بررسی کرده و دوباره تلاش کنید.", form_error_detail: "درخواست شما ارسال نشد. فورم را بررسی کرده و دوباره تلاش کنید.", language_label: "انتخاب زبان", menu_open: "بازکردن راهبری", menu_close: "بستن راهبری"
  },
  ps: {
    page_title: "AFGI — د افغانستان د زېربناوو او اورګاډي نړیوال مرکز", page_description: "AFGI د افغانستان لپاره د اورګاډي نړیواله انجینري، د زېربناوو پراختیا، پانګونه او نړیواله همکاري سره نښلوي.", primary_navigation: "اصلي لارښود", brand_home: "د AFGI کورپاڼه", close_form: "د پوښتنې فورمه وتړئ",
    brand_descriptor: "د زېربناوو او اورګاډي نړیوال مرکز",
    nav_platform: "پلاتفورم", nav_master_plan: "ماسټر پلان", nav_projects: "پروژې", nav_sectors: "سکتورونه",
    join_expert: "د متخصص په توګه ګډون", join_organization: "د سازمان په توګه ګډون", become_partner: "شریک شئ", investment_opportunities: "د پانګونې فرصتونه",
    hero_eyebrow: "د نړیوال پرمختګ پلاتفورم", hero_title: "افغانستان له نړۍ سره نښلول.", hero_subtitle: "د اورګاډي انجینرۍ، د زېربناوو پراختیا، پانګونې او نړیوالې همکارۍ لپاره یو نړیوال پلاتفورم.", hero_status: "خپلواک نوښت · د مفکورې او پراختیا پړاو", art_label_country: "افغانستان", art_label_motto: "د فرصتونو په مټ نښلول",
    portal_prompt: "د اړیکې لپاره خپله لاره وټاکئ", platform_kicker: "۰۱ / پلاتفورم", platform_title: "د عملي پرمختګ لپاره ګډ مرکز.", platform_intro: "AFGI انجنیران، ادارې، شرکتونه او پانګه سره نښلوي، څو په افغانستان کې عملي او دوامدار پرمختیایي فرصتونه وڅېړي.", independent_note: "AFGI یو خپلواک نړیوال نوښت دی، د حکومت یا څو اړخیزې ادارې رسمي پورتل نه دی. فرصتونه د امکان‌سنجۍ، خوندیتوب، تمویل او اړینو منظوریو ته اړتیا لري.", explore_modules: "د پلاتفورم برخې وګورئ",
    metric_modules: "یو له بل سره تړلې برخې", metric_languages: "کاري ژبې", metric_vision: "د نښلونې ګډ لید",
    master_kicker: "۰۲ / اورګاډی او ټرانزیټ", master_title: "د نښلونې پر بنسټ د شبکې لید.", master_intro: "د افغانستان د احتمالي سیمه‌ییزو اورګاډي او ټرانزیټي اړیکو مفهومي کتنه وګورئ. د پلان د تمرکز لپاره یوه سیمه وټاکئ.", network_svg_title: "د افغانستان د سیمه‌ییزې نښلونې انځوریزه شبکه", network_svg_desc: "د پنځو سیمو د نښلولو مفهومي انځور؛ منظور شوې لارې نه ښيي.",
    region_west: "لوېدیځ", region_north: "شمال", region_central: "مرکز", region_south: "جنوب", region_east: "ختیځ", conceptual_map: "مفهومي شبکه · منظوره شوې لاره نه ده", planning_focus: "د پلان تمرکز", region_central_desc: "د سیمو ترمنځ اړیکې، د مسافرو لاسرسی او د بارونو د لېږد انتخابونه د نورو څېړنو لپاره.", region_west_desc: "د احتمالي پولو هاخوا اړیکو، د بار وړلو لاسرسي او د لوېدیځو سیمه‌ییزو مرکزونو د نښلولو ارزونه.", region_north_desc: "د شمالي سوداګرۍ او سیمه‌ییزو تبادلو د ملاتړ لپاره احتمالي اورګاډي او لوژستیکي اړیکې.", region_south_desc: "د سیمه‌ییزو پرمختیایي اړتیاوو ترڅنګ د احتمالي مسافرو، بار وړلو او سیمه‌ییزو اړیکو ارزونه.", region_east_desc: "ختیځې ټولنې له پراخو سیمه‌ییزو شبکو سره د نښلولو احتمالي ټرانزیټي او سوداګریزې اړیکې.", map_disclaimer: "دا انځور د لومړنۍ پلان جوړونې مفکوره ده. لارې، ځایونه، لګښتونه او د پلي کېدو مهالویش نه دي ټاکل شوي یا منظور شوي.", discuss_network: "د شبکې د پراختیا په اړه خبرې",
    modules_kicker: "۰۳ / تړلی اکوسیستم", modules_title: "لس برخې. یو پرمختیایي مرکز.", modules_intro: "د فرصتونو موندلو، د تخصص تبادلې او د مسؤلانه پروژو د پراختیا لپاره منظم ځای.",
    module_projects: "نړیوالې پروژې", module_projects_desc: "د اورګاډي مهم دهلېزونه او د بېلابېلو سکتورونو د زېربناوو پروژې د مفکورې یا امکان‌سنجۍ پړاو کې.", learn_more: "برخه وګورئ", module_master: "ماسټر پلان", module_master_desc: "د سیمه‌ییزو اورګاډي اړیکو، ټرانزیټي لارو او د پلان پوښتنو متقابل انځور.", view_network: "شبکه وګورئ", module_engineering: "د انجینرۍ مرکز", module_engineering_desc: "تخنیکي معیارونه، تونلونه، پلونه، جیوتخنیک، د اورګاډي سیستمونه او انرژي.", share_expertise: "تخصص شریک کړئ", module_experts: "د متخصصینو شبکه", module_experts_desc: "د پوهې او همکارۍ لپاره د افغان او نړیوالو انجنیرانو ټولنه.", register_expert: "د متخصص په توګه ثبت", module_investor: "د پانګه‌والو مرکز", module_investor_desc: "د تمویل وړ احتمالي فرصتونه، د عامه او خصوصي مشارکت چوکاټونه او پرمختیایي تمویل وڅېړئ.", investor_inquiry: "د پانګه‌وال پوښتنه", module_orgs: "د سازمانونو مرکز", module_orgs_desc: "څو اړخیزې ادارې، پوهنتونونه، څېړنیز مرکزونه، نادولتي ادارې او شرکتونه نښلول.", module_partners: "د مشارکت مرکز", module_partners_desc: "د ګډو پانګونو، کنسرسیومونو او تخنیکي همکارۍ فرصتونه ومومئ.", module_library: "د اسنادو کتابتون", module_library_desc: "د امکان‌سنجۍ مطالعاتو، تخنیکي راپورونو او پالیسۍ لنډیزونو لپاره پلان شوی کتابتون.", contribute_research: "څېړنه شریکول", module_tracking: "د پروژې څارنه", module_tracking_desc: "د مفکورې له لومړي پړاو څخه تر پلي کېدو پورې د پروژې د تعقیب چوکاټ.", view_lifecycle: "د پروژې پړاوونه وګورئ", module_sectors: "ستراتیژیک سکتورونه", module_sectors_desc: "د اورګاډي، ترانسپورټ، انرژۍ، اوبو، کرنې او بنسټیزو خدمتونو ګډ لید.", view_sectors: "ټول سکتورونه وګورئ",
    projects_kicker: "۰۴ / د فرصتونو لړۍ", projects_title: "له زړورو مفکورو څخه تر تمویل‌وړ پروژو.", projects_intro: "AFGI د احتمالي اورګاډي دهلېزونو او زېربناوو د پروژو د څېړلو ځای برابروي. هر فرصت خپلواکې ارزونې، خوندیتوب، تمویل او منظورۍ ته اړتیا لري.", explore_investment: "پانګونه وڅېړئ", pipeline_rail: "ملي او د پولو هاخوا د اورګاډي دهلېزونه", pipeline_logistics: "بار وړل، لوژستیک او ګډ مرکزونه", pipeline_energy: "د انرژۍ، شبکې او زېرمه کولو زېربناوې", pipeline_water: "د اوبو پیاوړتیا او د کرنې نښلونې", stage_concept: "مفکوره", stage_exploration: "څېړنه", pipeline_disclaimer: "یوازې د علاقې بېلګې دي؛ د منظور شوو یا تمویل شوو پروژو لېست نه دی.",
    engineering_kicker: "۰۵ / د انجینرۍ مرکز", engineering_title: "پر پوهې ولاړ. د پیاوړتیا لپاره جوړ.", engineering_intro: "یو څوڅانګیز مرکز چې نړیوال معیارونه، سیمه‌ییز شرایط او عملي انجینري تخصص سره نښلوي.", cap_rail: "د اورګاډي سیستمونه او چارې", cap_tunnels: "تونلونه او تر ځمکې لاندې کارونه", cap_bridges: "پلونه او جوړښتونه", cap_geo: "جیوتخنیک او د زلزلې پر وړاندې پیاوړتیا", cap_energy: "د انرژۍ سیستمونه او برېښنايي کول", cap_standards: "معیارونه، خوندیتوب او کیفیت",
    lifecycle_kicker: "۰۶ / مسؤلانه پرمختګ", lifecycle_title: "له مفکورې تر اغېزې روښانه لاره.", lifecycle_intro: "د پروژې د پړاوونو چوکاټ. AFGI د پروژو د اوسنیو منظوریو یا پلي کېدو حالت نه بیانوي.", stage_feasibility: "امکان‌سنجۍ", stage_structuring: "جوړښت", stage_implementation: "پلي کېدل", lifecycle_concept_desc: "اړتیا وپېژنئ او انتخابونه وڅېړئ.", lifecycle_feasibility_desc: "تخنیکي، اقتصادي، چاپېریالي او ټولنیز امکان وارزوئ.", lifecycle_structuring_desc: "تمویل، خوندیتوب، شریکان او د پلي کېدو پلان جوړ کړئ.", lifecycle_implementation_desc: "یوازې د اړینو منظوریو او تمویل وروسته پیل کړئ.",
    sectors_kicker: "۰۷ / ګډ پرمختګ", sectors_title: "لس سکتورونه. تړلې پایلې.", sectors_intro: "اورګاډی د پراخ پرمختیایي اکوسیستم محرک دی او له بنسټیزو زېربناوو او انساني پرمختګ سره تړاو لري.", sector_rail: "اورګاډی", sector_transport: "ترانسپورټ", sector_energy: "انرژي", sector_water: "اوبه", sector_agriculture: "کرنه", sector_health: "روغتیا", sector_education: "ښوونه", sector_urban: "ښاري پراختیا", sector_industry: "صنعت", sector_digital: "ډیجیټلي ټکنالوژي",
    closing_kicker: "نړیوالې شبکې سره یوځای شئ", closing_title: "راتلونکې اړیکه له تاسو پیلېږي.", footer_summary: "خلک، تخصص او فرصتونه سره نښلول، څو د افغانستان د دوامدار پرمختګ ملاتړ وشي.", coordination_hub: "د همغږۍ مرکز", munich_germany: "مونیخ، جرمني", contact_partnerships: "د مشارکتونو اړیکه", quick_links: "چټک لینکونه", footer_disclaimer: "یو خپلواک نړیوال نوښت — رسمي دولتي پورتل نه دی.",
    inquiry_kicker: "له AFGI سره اړیکه", inquiry_title_expert: "د متخصص په توګه ګډون", inquiry_title_organization: "د سازمان په توګه ګډون", inquiry_title_partner: "شریک شئ", inquiry_title_investor: "د پانګونې فرصتونه", inquiry_title_module: "د پلاتفورم برخه وڅېړئ", inquiry_desc_expert: "خپل تخصص او د علاقې برخې د AFGI له شبکې سره شریکې کړئ.", inquiry_desc_organization: "د خپل سازمان او د همکارۍ د لارو په اړه معلومات راکړئ.", inquiry_desc_partner: "د مشارکت، کنسرسیوم یا همکارۍ د فرصت په اړه معلومات راکړئ.", inquiry_desc_investor: "د خپلې پانګونې علاقې او د زېربناوو غوره سکتورونه شریک کړئ.", inquiry_desc_module: "د AFGI د دې پلاتفورم برخې په اړه پوښتنه یا وړاندیز راولېږئ.", form_name: "بشپړ نوم", form_org: "سازمان / شرکت", form_email: "برېښنالیک", form_sector: "د علاقې سکتور", form_select_sector: "سکتور وټاکئ (اختیاري)", form_message: "پیغام / وړاندیز", form_submit: "پوښتنه ولېږئ", form_sending: "لېږل کېږي...", form_success_title: "له اړیکې مو مننه.", form_success_message: "ستاسو پیغام ولېږل شو. له AFGI سره ستاسو د علاقې مننه.", close: "بندول", form_error: "ستاسو پیغام ونه لېږل شو. اړیکه وګورئ او بیا هڅه وکړئ.", form_error_detail: "ستاسو پیغام ونه لېږل شو. فورمه وګورئ او بیا هڅه وکړئ.", language_label: "ژبه وټاکئ", menu_open: "لارښود پرانیزئ", menu_close: "لارښود وتړئ"
  }
};

const roleValues = {
  expert: { en: "Expert", de: "Experte", fa: "کارشناس", ps: "متخصص" },
  organization: { en: "Organization", de: "Organisation", fa: "سازمان", ps: "سازمان" },
  partner: { en: "Partner", de: "Partner", fa: "همکار", ps: "شریک" },
  investor: { en: "Investor", de: "Investor", fa: "سرمایه‌گذار", ps: "پانګه‌وال" },
  module: { en: "General inquiry", de: "Allgemeine Anfrage", fa: "درخواست عمومی", ps: "عمومي پوښتنه" }
};

let currentLanguage = "en";
let activePortal = "expert";
let isSubmitting = false;

const menuButton = document.querySelector(".menu-button");
const navLinks = document.getElementById("nav-links");
const inquiryDialog = document.getElementById("inquiry-dialog");
const inquiryForm = document.getElementById("inquiry-form");
const inquiryTitle = document.getElementById("inquiry-title");
const inquiryDescription = document.getElementById("inquiry-description");
const formError = document.getElementById("form-error");
const formSuccess = document.getElementById("form-success");
const submitLabel = document.querySelector(".form-submit span[data-i18n]");

function applyLanguage(language) {
  if (!translations[language]) return;

  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" || language === "ps" ? "rtl" : "ltr";
  document.title = translations[language].page_title;
  document.querySelector('meta[name="description"]').content = translations[language].page_description;
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.textContent = translations[language][element.dataset.i18nTitle];
  });
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    element.content = translations[language][element.dataset.i18nContent];
  });

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translation = translations[language][element.dataset.i18n];
    if (translation) element.textContent = translation;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", translations[language][element.dataset.i18nAria]);
  });

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });

  document.querySelector(".language-switch").setAttribute("aria-label", translations[language].language_label);
  menuButton.setAttribute("aria-label", translations[language][navLinks.classList.contains("is-open") ? "menu_close" : "menu_open"]);

  const activeRegion = document.querySelector(".region-node.is-active")?.dataset.region || "central";
  updateRegion(activeRegion);
  updateInquiryCopy();
  updateSubmitLabel();
}

function updateRegion(region) {
  const key = `region_${region}`;
  document.getElementById("region-title").textContent = translations[currentLanguage][key];
  document.getElementById("region-description").textContent = translations[currentLanguage][`${key}_desc`];
}

function updateInquiryCopy() {
  inquiryTitle.textContent = translations[currentLanguage][`inquiry_title_${activePortal}`];
  inquiryDescription.textContent = translations[currentLanguage][`inquiry_desc_${activePortal}`];
}

function updateSubmitLabel() {
  const key = isSubmitting ? "form_sending" : "form_submit";
  submitLabel.dataset.i18n = key;
  submitLabel.textContent = translations[currentLanguage][key];
}

function openInquiry(portal, moduleName = "") {
  activePortal = translations[currentLanguage][`inquiry_title_${portal}`] ? portal : "module";
  inquiryForm.reset();
  inquiryForm.hidden = false;
  formSuccess.hidden = true;
  formError.hidden = true;
  inquiryForm.elements.portal.value = activePortal;
  inquiryForm.elements.role.value = roleValues[activePortal][currentLanguage];
  inquiryForm.elements.module.value = moduleName;
  document.getElementById("form-subject").value = `AFGI ${inquiryForm.elements.role.value} inquiry`;
  updateInquiryCopy();
  updateSubmitLabel();
  if (!inquiryDialog.open) inquiryDialog.showModal();
  inquiryForm.elements.name.focus();
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.language));
});

document.querySelectorAll("[data-portal]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", translations[currentLanguage].menu_open);
    openInquiry(trigger.dataset.portal, trigger.dataset.module || "");
  });
});

document.querySelectorAll(".region-node").forEach((node) => {
  node.addEventListener("click", () => {
    document.querySelectorAll(".region-node").forEach((item) => item.classList.toggle("is-active", item === node));
    updateRegion(node.dataset.region);
  });
});

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", translations[currentLanguage][open ? "menu_close" : "menu_open"]);
});

navLinks.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", translations[currentLanguage].menu_open);
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => inquiryDialog.close());
document.querySelector("[data-close-dialog]").addEventListener("click", () => inquiryDialog.close());
inquiryDialog.addEventListener("click", (event) => {
  if (event.target === inquiryDialog) inquiryDialog.close();
});

inquiryForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formError.hidden = true;

  if (!inquiryForm.reportValidity()) return;

  isSubmitting = true;
  updateSubmitLabel();
  document.querySelector(".form-submit").disabled = true;

  try {
    const response = await fetch(inquiryForm.action, {
      method: "POST",
      body: new FormData(inquiryForm),
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      throw new Error(`Form submission failed with status ${response.status}`);
    }

    inquiryForm.hidden = true;
    formSuccess.hidden = false;
    formSuccess.querySelector("h3").focus();
  } catch (error) {
    formError.textContent = translations[currentLanguage].form_error;
    formError.hidden = false;
    console.error("AFGI inquiry submission failed:", error);
  } finally {
    isSubmitting = false;
    document.querySelector(".form-submit").disabled = false;
    updateSubmitLabel();
  }
});

applyLanguage("en");
