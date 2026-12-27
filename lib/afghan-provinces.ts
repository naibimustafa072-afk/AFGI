import type { Locale } from "@/lib/translations";

export type AfghanProvinceId =
  | "Kabul" | "Herat" | "Balkh" | "Kandahar" | "Nangarhar" | "Kunduz" | "Baghlan"
  | "Badakhshan" | "Takhar" | "Faryab" | "Jawzjan" | "Sar-e Pol" | "Samangan"
  | "Badghis" | "Ghor" | "Bamyan" | "Daykundi" | "Ghazni" | "Paktia" | "Paktika"
  | "Khost" | "Logar" | "Wardak" | "Parwan" | "Kapisa" | "Panjshir" | "Laghman"
  | "Kunar" | "Nuristan" | "Helmand" | "Farah" | "Nimroz" | "Zabul" | "Uruzgan";

export type AfghanRegion = "central" | "east" | "northeast" | "north" | "west" | "south" | "southeast" | "southwest";
export type ProvinceStrength =
  | "irrigatedCrops" | "horticulture" | "livestock" | "drylandCrops" | "saffron"
  | "gemstones" | "metalOres" | "coalStone" | "hydropower" | "solarPotential"
  | "waterSystems" | "tradeTransit" | "forestry";
export type ProvinceProject =
  | "irrigation" | "agroProcessing" | "renewable" | "freight"
  | "borderLogistics" | "watershed" | "mineAccess" | "roadResilience" | "urbanTransit";
export type ProvinceMetric =
  | "population" | "urbanPopulation" | "ruralPopulation" | "workingAgePopulation"
  | "youthWorkforce" | "povertyFoodSecurity"
  | "housingEmployment" | "humanCapital" | "powerDeficit" | "roadsRail"
  | "waterIrrigation" | "healthcare" | "education" | "digitalConnectivity";

export type AfghanProvinceProfile = {
  id: AfghanProvinceId;
  coordinates: [number, number];
  region: AfghanRegion;
  strengths: ProvinceStrength[];
  projects: ProvinceProject[];
};

export type VerifiedProvinceFact = {
  value: string;
  source: string;
  sourceUrl: string;
  year?: string;
};

const englishNames: Record<AfghanProvinceId, string> = {
  Kabul: "Kabul", Herat: "Herat", Balkh: "Balkh", Kandahar: "Kandahar",
  Nangarhar: "Nangarhar", Kunduz: "Kunduz", Baghlan: "Baghlan", Badakhshan: "Badakhshan",
  Takhar: "Takhar", Faryab: "Faryab", Jawzjan: "Jawzjan", "Sar-e Pol": "Sar-e Pol",
  Samangan: "Samangan", Badghis: "Badghis", Ghor: "Ghor", Bamyan: "Bamyan",
  Daykundi: "Daykundi", Ghazni: "Ghazni", Paktia: "Paktia", Paktika: "Paktika",
  Khost: "Khost", Logar: "Logar", Wardak: "Wardak", Parwan: "Parwan", Kapisa: "Kapisa",
  Panjshir: "Panjshir", Laghman: "Laghman", Kunar: "Kunar", Nuristan: "Nuristan",
  Helmand: "Helmand", Farah: "Farah", Nimroz: "Nimroz", Zabul: "Zabul", Uruzgan: "Uruzgan"
};

const dariNames: Record<AfghanProvinceId, string> = {
  Kabul: "کابل", Herat: "هرات", Balkh: "بلخ", Kandahar: "کندهار",
  Nangarhar: "ننگرهار", Kunduz: "کندز", Baghlan: "بغلان", Badakhshan: "بدخشان",
  Takhar: "تخار", Faryab: "فاریاب", Jawzjan: "جوزجان", "Sar-e Pol": "سرپل",
  Samangan: "سمنگان", Badghis: "بادغیس", Ghor: "غور", Bamyan: "بامیان",
  Daykundi: "دایکندی", Ghazni: "غزنی", Paktia: "پکتیا", Paktika: "پکتیکا",
  Khost: "خوست", Logar: "لوگر", Wardak: "وردک", Parwan: "پروان", Kapisa: "کاپیسا",
  Panjshir: "پنجشیر", Laghman: "لغمان", Kunar: "کنر", Nuristan: "نورستان",
  Helmand: "هلمند", Farah: "فراه", Nimroz: "نیمروز", Zabul: "زابل", Uruzgan: "ارزگان"
};

const pashtoNames: Record<AfghanProvinceId, string> = {
  Kabul: "کابل", Herat: "هرات", Balkh: "بلخ", Kandahar: "کندهار",
  Nangarhar: "ننګرهار", Kunduz: "کندز", Baghlan: "بغلان", Badakhshan: "بدخشان",
  Takhar: "تخار", Faryab: "فاریاب", Jawzjan: "جوزجان", "Sar-e Pol": "سرپل",
  Samangan: "سمنګان", Badghis: "بادغیس", Ghor: "غور", Bamyan: "بامیان",
  Daykundi: "دایکندي", Ghazni: "غزني", Paktia: "پکتیا", Paktika: "پکتیکا",
  Khost: "خوست", Logar: "لوګر", Wardak: "وردګ", Parwan: "پروان", Kapisa: "کاپیسا",
  Panjshir: "پنجشېر", Laghman: "لغمان", Kunar: "کونړ", Nuristan: "نورستان",
  Helmand: "هلمند", Farah: "فراه", Nimroz: "نیمروز", Zabul: "زابل", Uruzgan: "اروزګان"
};

const arabicNames: Record<AfghanProvinceId, string> = {
  Kabul: "كابول", Herat: "هرات", Balkh: "بلخ", Kandahar: "قندهار",
  Nangarhar: "ننكرهار", Kunduz: "قندوز", Baghlan: "بغلان", Badakhshan: "بدخشان",
  Takhar: "تخار", Faryab: "فارياب", Jawzjan: "جوزجان", "Sar-e Pol": "سرپل",
  Samangan: "سمنغان", Badghis: "بادغيس", Ghor: "غور", Bamyan: "باميان",
  Daykundi: "دايكوندي", Ghazni: "غزني", Paktia: "بكتيا", Paktika: "بكتيكا",
  Khost: "خوست", Logar: "لوغر", Wardak: "ورداك", Parwan: "بروان", Kapisa: "كابيسا",
  Panjshir: "بانجشير", Laghman: "لغمان", Kunar: "كونر", Nuristan: "نورستان",
  Helmand: "هلمند", Farah: "فراه", Nimroz: "نيمروز", Zabul: "زابل", Uruzgan: "أوروزغان"
};

const russianNames: Record<AfghanProvinceId, string> = {
  Kabul: "Кабул", Herat: "Герат", Balkh: "Балх", Kandahar: "Кандагар",
  Nangarhar: "Нангархар", Kunduz: "Кундуз", Baghlan: "Баглан", Badakhshan: "Бадахшан",
  Takhar: "Тахар", Faryab: "Фарьяб", Jawzjan: "Джаузджан", "Sar-e Pol": "Сари-Пуль",
  Samangan: "Саманган", Badghis: "Бадгис", Ghor: "Гор", Bamyan: "Бамиан",
  Daykundi: "Дайкунди", Ghazni: "Газни", Paktia: "Пактия", Paktika: "Пактика",
  Khost: "Хост", Logar: "Логар", Wardak: "Вардак", Parwan: "Парван", Kapisa: "Каписа",
  Panjshir: "Панджшер", Laghman: "Лагман", Kunar: "Кунар", Nuristan: "Нуристан",
  Helmand: "Гильменд", Farah: "Фарах", Nimroz: "Нимроз", Zabul: "Забуль", Uruzgan: "Урузган"
};

const chineseNames: Record<AfghanProvinceId, string> = {
  Kabul: "喀布尔", Herat: "赫拉特", Balkh: "巴尔赫", Kandahar: "坎大哈",
  Nangarhar: "楠格哈尔", Kunduz: "昆都士", Baghlan: "巴格兰", Badakhshan: "巴达赫尚",
  Takhar: "塔哈尔", Faryab: "法里亚布", Jawzjan: "朱兹詹", "Sar-e Pol": "萨尔普勒",
  Samangan: "萨曼甘", Badghis: "巴德吉斯", Ghor: "古尔", Bamyan: "巴米扬",
  Daykundi: "代孔迪", Ghazni: "加兹尼", Paktia: "帕克蒂亚", Paktika: "帕克蒂卡",
  Khost: "霍斯特", Logar: "洛加尔", Wardak: "瓦尔达克", Parwan: "帕尔旺", Kapisa: "卡比萨",
  Panjshir: "潘杰希尔", Laghman: "拉格曼", Kunar: "库纳尔", Nuristan: "努里斯坦",
  Helmand: "赫尔曼德", Farah: "法拉", Nimroz: "尼姆鲁兹", Zabul: "扎布尔", Uruzgan: "乌鲁兹甘"
};

export const provinceNamesByLocale: Record<Locale, Record<AfghanProvinceId, string>> = {
  en: englishNames,
  de: englishNames,
  fr: englishNames,
  "fa-AF": dariNames,
  ps: pashtoNames,
  ar: arabicNames,
  zh: chineseNames,
  ru: russianNames
};

type ProvinceSeed = [
  AfghanProvinceId,
  number,
  number,
  AfghanRegion,
  ProvinceStrength[],
  ProvinceProject[]
];

const provinceSeeds: ProvinceSeed[] = [
  ["Kabul", 69.2075, 34.5553, "central", ["horticulture", "metalOres", "solarPotential", "tradeTransit"], ["urbanTransit", "renewable", "freight"]],
  ["Herat", 62.2040, 34.3529, "west", ["saffron", "horticulture", "solarPotential", "tradeTransit"], ["borderLogistics", "renewable", "agroProcessing"]],
  ["Balkh", 67.1100, 36.7100, "north", ["irrigatedCrops", "horticulture", "coalStone", "tradeTransit"], ["freight", "irrigation", "agroProcessing"]],
  ["Kandahar", 65.7153, 31.6289, "south", ["horticulture", "livestock", "solarPotential", "tradeTransit"], ["agroProcessing", "borderLogistics", "roadResilience"]],
  ["Nangarhar", 70.4501, 34.4342, "east", ["irrigatedCrops", "horticulture", "waterSystems", "tradeTransit"], ["irrigation", "borderLogistics", "agroProcessing"]],
  ["Kunduz", 68.8600, 36.7300, "northeast", ["irrigatedCrops", "horticulture", "waterSystems", "tradeTransit"], ["irrigation", "freight", "agroProcessing"]],
  ["Baghlan", 68.7000, 35.9500, "northeast", ["irrigatedCrops", "coalStone", "hydropower", "tradeTransit"], ["irrigation", "mineAccess", "renewable"]],
  ["Badakhshan", 70.5800, 37.1200, "northeast", ["horticulture", "livestock", "gemstones", "hydropower"], ["watershed", "roadResilience", "mineAccess"]],
  ["Takhar", 69.5200, 36.7300, "northeast", ["irrigatedCrops", "horticulture", "metalOres", "tradeTransit"], ["irrigation", "mineAccess", "freight"]],
  ["Faryab", 64.7700, 35.9200, "north", ["irrigatedCrops", "livestock", "solarPotential", "tradeTransit"], ["irrigation", "renewable", "freight"]],
  ["Jawzjan", 65.7500, 36.6600, "north", ["irrigatedCrops", "coalStone", "solarPotential", "tradeTransit"], ["renewable", "freight", "agroProcessing"]],
  ["Sar-e Pol", 66.9000, 36.2200, "north", ["irrigatedCrops", "livestock", "metalOres", "tradeTransit"], ["mineAccess", "roadResilience", "irrigation"]],
  ["Samangan", 67.2500, 36.2600, "north", ["irrigatedCrops", "horticulture", "coalStone", "tradeTransit"], ["freight", "roadResilience", "agroProcessing"]],
  ["Badghis", 63.1300, 34.9900, "west", ["drylandCrops", "livestock", "solarPotential", "waterSystems"], ["watershed", "roadResilience", "renewable"]],
  ["Ghor", 65.2500, 34.5200, "west", ["livestock", "drylandCrops", "hydropower", "waterSystems"], ["watershed", "roadResilience", "renewable"]],
  ["Bamyan", 67.8200, 34.8200, "central", ["horticulture", "livestock", "coalStone", "hydropower"], ["roadResilience", "mineAccess", "renewable"]],
  ["Daykundi", 66.1300, 33.7200, "southwest", ["horticulture", "livestock", "waterSystems", "hydropower"], ["watershed", "roadResilience", "irrigation"]],
  ["Ghazni", 68.4200, 33.5500, "southeast", ["irrigatedCrops", "livestock", "coalStone", "tradeTransit"], ["roadResilience", "renewable", "agroProcessing"]],
  ["Paktia", 69.2200, 33.6000, "southeast", ["horticulture", "livestock", "forestry", "tradeTransit"], ["roadResilience", "watershed", "borderLogistics"]],
  ["Paktika", 68.4200, 33.1300, "southeast", ["drylandCrops", "livestock", "solarPotential", "tradeTransit"], ["roadResilience", "renewable", "borderLogistics"]],
  ["Khost", 69.9200, 33.3400, "southeast", ["horticulture", "livestock", "forestry", "tradeTransit"], ["borderLogistics", "roadResilience", "agroProcessing"]],
  ["Logar", 69.0200, 33.9950, "central", ["irrigatedCrops", "metalOres", "coalStone", "tradeTransit"], ["mineAccess", "freight", "irrigation"]],
  ["Wardak", 68.8600, 34.3900, "central", ["irrigatedCrops", "livestock", "coalStone", "tradeTransit"], ["roadResilience", "watershed", "agroProcessing"]],
  ["Parwan", 69.1700, 35.0200, "central", ["irrigatedCrops", "horticulture", "hydropower", "tradeTransit"], ["irrigation", "renewable", "freight"]],
  ["Kapisa", 69.3800, 35.0000, "central", ["irrigatedCrops", "horticulture", "hydropower", "waterSystems"], ["irrigation", "renewable", "agroProcessing"]],
  ["Panjshir", 69.5200, 35.3100, "central", ["horticulture", "gemstones", "hydropower", "waterSystems"], ["watershed", "renewable", "roadResilience"]],
  ["Laghman", 70.2000, 34.6700, "east", ["irrigatedCrops", "horticulture", "hydropower", "waterSystems"], ["irrigation", "renewable", "agroProcessing"]],
  ["Kunar", 71.1500, 34.8700, "east", ["horticulture", "forestry", "hydropower", "waterSystems"], ["watershed", "renewable", "roadResilience"]],
  ["Nuristan", 70.9200, 35.4200, "east", ["horticulture", "forestry", "hydropower", "waterSystems"], ["watershed", "renewable", "roadResilience"]],
  ["Helmand", 64.3600, 31.5900, "southwest", ["irrigatedCrops", "horticulture", "solarPotential", "waterSystems"], ["irrigation", "watershed", "renewable"]],
  ["Farah", 62.1200, 32.3700, "southwest", ["irrigatedCrops", "drylandCrops", "solarPotential", "tradeTransit"], ["irrigation", "renewable", "roadResilience"]],
  ["Nimroz", 61.8600, 30.9600, "southwest", ["drylandCrops", "solarPotential", "waterSystems", "tradeTransit"], ["borderLogistics", "renewable", "watershed"]],
  ["Zabul", 66.9100, 32.1000, "south", ["drylandCrops", "livestock", "solarPotential", "tradeTransit"], ["roadResilience", "renewable", "borderLogistics"]],
  ["Uruzgan", 65.8800, 32.6300, "south", ["horticulture", "livestock", "metalOres", "waterSystems"], ["mineAccess", "watershed", "roadResilience"]]
];

export const afghanProvinceProfiles: AfghanProvinceProfile[] = provinceSeeds.map(
  ([id, longitude, latitude, region, strengths, projects]) => {
    const coordinates: [number, number] = [longitude, latitude];
    return { id, coordinates, region, strengths, projects };
  }
);

const populationSource = "Afghanistan Data Working Group / OCHA estimated population";
const populationSourceUrl = "https://data.humdata.org/dataset/b052afcb-bbea-45b7-b279-40fc2d6bd00b";
const populationRows: Array<[AfghanProvinceId, number, number, number, number]> = [
  ["Badakhshan", 1660781, 149658, 1511123, 694307],
  ["Badghis", 883280, 49052, 834228, 372063],
  ["Baghlan", 1798071, 415207, 1382864, 755693],
  ["Balkh", 2802998, 1448565, 1354433, 1184960],
  ["Bamyan", 530420, 21438, 508982, 262097],
  ["Daykundi", 845104, 12629, 832475, 417988],
  ["Farah", 889819, 143020, 746799, 378898],
  ["Faryab", 1795949, 200730, 1595219, 743842],
  ["Ghazni", 1622991, 257217, 1365774, 703889],
  ["Ghor", 1236877, 31194, 1205683, 519377],
  ["Helmand", 2925138, 380203, 2544935, 1148363],
  ["Herat", 3958782, 1753131, 2205651, 1734397],
  ["Jawzjan", 811353, 219739, 591614, 338774],
  ["Kabul", 6654226, 5764421, 889805, 3036680],
  ["Kandahar", 2206604, 798153, 1408451, 886391],
  ["Kapisa", 687332, 85549, 601783, 326898],
  ["Khost", 1457086, 304688, 1152398, 633090],
  ["Kunar", 1285887, 103206, 1182681, 510425],
  ["Kunduz", 1470110, 366485, 1103625, 618284],
  ["Laghman", 1050425, 289184, 761241, 425132],
  ["Logar", 742826, 199325, 543501, 350516],
  ["Wardak", 987298, 20265, 967033, 472223],
  ["Nangarhar", 3793784, 1182289, 2611495, 1540928],
  ["Nimroz", 455112, 249070, 206042, 186140],
  ["Nuristan", 309068, 3447, 305621, 121832],
  ["Paktika", 562956, 12928, 550028, 242965],
  ["Paktia", 1225534, 212880, 1012654, 531804],
  ["Panjshir", 257993, 17389, 240604, 123083],
  ["Parwan", 1025091, 236232, 788859, 484718],
  ["Samangan", 721776, 179558, 542218, 301035],
  ["Sar-e Pol", 882347, 83019, 799328, 365117],
  ["Takhar", 1945021, 474572, 1470449, 817852],
  ["Uruzgan", 622287, 68982, 553305, 243832],
  ["Zabul", 384778, 35866, 348912, 150502]
];

const populationFact = (value: number): VerifiedProvinceFact => ({
  value: String(value),
  source: populationSource,
  sourceUrl: populationSourceUrl,
  year: "2027"
});

export const verifiedProvinceFacts: Partial<Record<
  AfghanProvinceId,
  Partial<Record<ProvinceMetric, VerifiedProvinceFact>>
>> = {};

for (const [province, population, urban, rural, workingAge] of populationRows) {
  verifiedProvinceFacts[province] = {
    population: populationFact(population),
    urbanPopulation: populationFact(urban),
    ruralPopulation: populationFact(rural),
    workingAgePopulation: populationFact(workingAge)
  };
}

export const provinceProfileCopy: Record<Locale, {
  provinceLayer: string;
  jumpToProvince: string;
  regionLabel: string;
  strengthsLabel: string;
  projectsLabel: string;
  openCopilot: string;
  locationNote: string;
  regions: Record<AfghanRegion, string>;
  strengths: Record<ProvinceStrength, string>;
  projects: Record<ProvinceProject, string>;
  dossier: {
    title: string;
    people: string;
    assets: string;
    assetsNote: string;
    populationNote: string;
    deficits: string;
    rebuild: string;
    vision: string;
    metrics: Record<ProvinceMetric, string>;
    notVerified: string;
    phases: string[];
    targets: string[];
    investmentLabel: string;
    investmentTbd: string;
  };
}> = {
  en: {
    provinceLayer: "All 34 Provinces", jumpToProvince: "Jump to a province…", regionLabel: "Regional zone", strengthsLabel: "Core economic strengths", projectsLabel: "Strategic priority projects", openCopilot: "Open in AI Copilot", locationNote: "Pin marks the provincial capital. Profile and project priorities are indicative, not approved plans.",
    regions: { central: "Central", east: "East", northeast: "Northeast", north: "North", west: "West", south: "South", southeast: "Southeast", southwest: "Southwest" },
    strengths: { irrigatedCrops: "Irrigated crops", horticulture: "Orchards and horticulture", livestock: "Livestock", drylandCrops: "Dryland farming", saffron: "Saffron and high-value crops", gemstones: "Gemstones", metalOres: "Metal ores and mineral prospects", coalStone: "Coal and industrial stone", hydropower: "Hydropower potential", solarPotential: "Solar potential", waterSystems: "River and irrigation systems", tradeTransit: "Regional trade and transit", forestry: "Forest resources" },
    projects: { irrigation: "Irrigation rehabilitation", agroProcessing: "Agro-processing and cold-chain links", renewable: "Renewable-energy and grid screening", freight: "Rail, freight, and logistics connections", borderLogistics: "Border logistics and trade access", watershed: "Watershed and river-basin planning", mineAccess: "Responsible mineral-site access studies", roadResilience: "Climate-resilient road and pass upgrades", urbanTransit: "Urban transit and mobility planning" },
    dossier: {
      title: "Civic, socio-economic & reconstruction dossier", people: "People, livelihoods & demographics",
      assets: "Existing assets & natural wealth", assetsNote: "Candidate assets are indicative leads, not verified inventories; validate through geospatial, engineering, environmental and community assessment.",
      populationNote: "2027 DWG/OCHA planning estimate, not a census. Urban/rural definitions and age-sex distributions are modeled or interpolated. The 18–59 age band is not an employment or youth-workforce measure.",
      deficits: "Infrastructure damage & critical deficits", rebuild: "Phased delivery method", vision: "Future smart province 2040",
      metrics: {
        population: "Estimated population (2027)", urbanPopulation: "Urban population", ruralPopulation: "Rural population",
        workingAgePopulation: "Population aged 18–59 (age-band count)", youthWorkforce: "Youth workforce / employment ratio",
        povertyFoodSecurity: "Multidimensional poverty & food security", housingEmployment: "Housing & employment gaps",
        humanCapital: "Education, skills & human-capital profile", powerDeficit: "Electricity deficit (MW)",
        roadsRail: "Paved roads & rail gaps", waterIrrigation: "Drinking water & irrigation coverage",
        healthcare: "Healthcare & hospital capacity", education: "Schools & technical universities",
        digitalConnectivity: "Fiber-optic & mobile connectivity"
      },
      notVerified: "Not verified from a comparable public province-level source; a baseline is needed.",
      phases: [
        "Baseline: refresh community, asset, hazard, service-access and environmental surveys; publish assumptions and safeguards.",
        "Essential services: prioritize water, health, education and road repairs; screen solar/hydro microgrids only after grid, load, watershed and environmental studies.",
        "Resilient build-out: use locally appropriate modular and seismic design, precision drip/canal irrigation, low-carbon transit, local skills and supply chains, and staged digital links.",
        "Commissioning: independently audit safety, environmental and financial performance; train operators and monitor service outcomes."
      ],
      targets: [
        "Reliable, affordable clean power for communities and public services, measured against a verified baseline.",
        "Safer drinking water and water-efficient irrigation designed for drought and watershed limits.",
        "Seismic- and climate-resilient homes, roads, clinics and schools, plus accessible low-carbon transit.",
        "Local employment and value creation, accessible digital public services, and protection of land, watersheds and heritage."
      ],
      investmentLabel: "Indicative investment", investmentTbd: "TBD after a province baseline, feasibility studies, cost estimates and financing review."
    }
  },
  de: {
    provinceLayer: "Alle 34 Provinzen", jumpToProvince: "Provinz auswählen…", regionLabel: "Regionale Zone", strengthsLabel: "Zentrale wirtschaftliche Stärken", projectsLabel: "Strategische Projektprioritäten", openCopilot: "Im KI-Copilot öffnen", locationNote: "Die Markierung zeigt den Provinzhauptort. Profil und Projektprioritäten sind indikativ, keine genehmigten Pläne.",
    regions: { central: "Zentral", east: "Osten", northeast: "Nordosten", north: "Norden", west: "Westen", south: "Süden", southeast: "Südosten", southwest: "Südwesten" },
    strengths: { irrigatedCrops: "Bewässerter Ackerbau", horticulture: "Obstbau und Gartenbau", livestock: "Viehwirtschaft", drylandCrops: "Trockenfeldbau", saffron: "Safran und hochwertige Kulturen", gemstones: "Edelsteine", metalOres: "Metallerze und Mineralvorkommen", coalStone: "Kohle und Industriestein", hydropower: "Wasserkraftpotenzial", solarPotential: "Solarpotenzial", waterSystems: "Fluss- und Bewässerungssysteme", tradeTransit: "Regionaler Handel und Transit", forestry: "Waldressourcen" },
    projects: { irrigation: "Sanierung von Bewässerungssystemen", agroProcessing: "Agrarverarbeitung und Kühlketten", renewable: "Prüfung erneuerbarer Energien und Netze", freight: "Bahn-, Fracht- und Logistikverbindungen", borderLogistics: "Grenzlogistik und Handelszugang", watershed: "Einzugsgebiets- und Flussgebietsplanung", mineAccess: "Studien zu verantwortungsvollem Zugang zu Rohstoffstandorten", roadResilience: "Klimaresiliente Straßen- und Passverbesserungen", urbanTransit: "Planung des städtischen Nahverkehrs" },
    dossier: {
      title: "Dossier zu Gemeinwesen, Wirtschaft und Wiederaufbau", people: "Bevölkerung, Lebensgrundlagen und Demografie",
      assets: "Bestehende Ressourcen und Naturvermögen", assetsNote: "Mögliche Ressourcen sind Hinweise, keine geprüften Bestandslisten; sie müssen durch Geodaten-, Ingenieur-, Umwelt- und Gemeindebewertungen validiert werden.",
      populationNote: "Planungsschätzung 2027 von DWG/OCHA, keine Volkszählung. Stadt-Land-Abgrenzungen sowie Alters- und Geschlechtsverteilungen sind modelliert oder interpoliert. Die Altersgruppe 18–59 misst weder Beschäftigung noch die Erwerbsquote junger Menschen.",
      deficits: "Infrastrukturschäden und kritische Defizite", rebuild: "Etappenweise Umsetzung", vision: "Zukunftsbild einer smarten Provinz 2040",
      metrics: {
        population: "Geschätzte Bevölkerung (2027)", urbanPopulation: "Städtische Bevölkerung", ruralPopulation: "Ländliche Bevölkerung",
        workingAgePopulation: "Bevölkerung im Alter von 18–59 Jahren", youthWorkforce: "Erwerbs-/Beschäftigungsquote junger Menschen",
        povertyFoodSecurity: "Mehrdimensionale Armut und Ernährungssicherheit", housingEmployment: "Wohnraum- und Beschäftigungslücken",
        humanCapital: "Bildung, Kompetenzen und Humankapital", powerDeficit: "Stromdefizit (MW)",
        roadsRail: "Lücken bei befestigten Straßen und Bahn", waterIrrigation: "Trinkwasser- und Bewässerungsversorgung",
        healthcare: "Gesundheits- und Krankenhauskapazität", education: "Schulen und technische Hochschulen",
        digitalConnectivity: "Glasfaser- und Mobilfunkversorgung"
      },
      notVerified: "Keine vergleichbare öffentliche Provinzquelle verifiziert; eine Ausgangserhebung ist erforderlich.",
      phases: [
        "Ausgangslage: Gemeinde-, Anlagen-, Gefahren-, Versorgungs- und Umweltanalysen aktualisieren; Annahmen und Schutzmaßnahmen offenlegen.",
        "Grundversorgung: Wasser, Gesundheit, Bildung und Straßen priorisieren; Solar-/Wasserkraft-Mikronetze erst nach Netz-, Last-, Einzugsgebiets- und Umweltprüfungen bewerten.",
        "Resilienter Ausbau: geeignete modulare und erdbebensichere Bauweisen, präzise Tröpfchen-/Kanalbewässerung, emissionsarme Mobilität sowie lokale Kompetenzen, Lieferketten und digitale Verbindungen schrittweise stärken.",
        "Inbetriebnahme: Sicherheit, Umwelt- und Finanzleistung unabhängig prüfen; Betreiber schulen und Versorgungsergebnisse überwachen."
      ],
      targets: [
        "Zuverlässiger, bezahlbarer sauberer Strom für Gemeinden und öffentliche Dienste, gemessen an einer geprüften Ausgangslage.",
        "Sichereres Trinkwasser und wassersparende Bewässerung unter Berücksichtigung von Dürre und Einzugsgebieten.",
        "Erdbeben- und klimaresiliente Wohnungen, Straßen, Kliniken und Schulen sowie zugängliche emissionsarme Mobilität.",
        "Lokale Beschäftigung und Wertschöpfung, zugängliche digitale öffentliche Dienste sowie Schutz von Land, Wassereinzugsgebieten und Kulturerbe."
      ],
      investmentLabel: "Indikative Investition", investmentTbd: "Nach Provinz-Basiserhebung, Machbarkeitsstudien, Kostenschätzungen und Finanzierungsprüfung festzulegen."
    }
  },
  "fa-AF": {
    provinceLayer: "هر ۳۴ ولایت", jumpToProvince: "رفتن به یک ولایت…", regionLabel: "حوزهٔ منطقه‌ای", strengthsLabel: "توانمندی‌های اساسی اقتصادی", projectsLabel: "اولویت‌های راهبردی پروژه", openCopilot: "بازکردن در دستیار هوشمند", locationNote: "نشانگر مرکز ولایت را نشان می‌دهد. پروفایل و اولویت‌های پروژه پیشنهادی‌اند و طرح‌های تأییدشده نیستند.",
    regions: { central: "مرکز", east: "شرق", northeast: "شمال‌شرق", north: "شمال", west: "غرب", south: "جنوب", southeast: "جنوب‌شرق", southwest: "جنوب‌غرب" },
    strengths: { irrigatedCrops: "کشت آبی", horticulture: "باغداری و محصولات باغی", livestock: "دامداری", drylandCrops: "زراعت دیم", saffron: "زعفران و محصولات باارزش", gemstones: "سنگ‌های قیمتی", metalOres: "کانسنگ‌های فلزی و ذخایر معدنی", coalStone: "زغال‌سنگ و سنگ‌های صنعتی", hydropower: "ظرفیت برق‌آبی", solarPotential: "ظرفیت انرژی خورشیدی", waterSystems: "رودخانه‌ها و سامانه‌های آبیاری", tradeTransit: "تجارت و ترانزیت منطقه‌ای", forestry: "منابع جنگلی" },
    projects: { irrigation: "بازسازی سامانه‌های آبیاری", agroProcessing: "فرآوری محصولات کشاورزی و زنجیرهٔ سرد", renewable: "ارزیابی انرژی تجدیدپذیر و شبکه", freight: "پیوندهای ریل، بار و لوژستیک", borderLogistics: "لوژستیک مرزی و دسترسی تجاری", watershed: "برنامه‌ریزی حوزهٔ آبریز و رودخانه", mineAccess: "مطالعهٔ دسترسی مسئولانه به محل‌های معدنی", roadResilience: "بهسازی مقاوم جاده‌ها و گذرگاه‌ها در برابر اقلیم", urbanTransit: "برنامه‌ریزی ترانسپورت شهری" },
    dossier: {
      title: "پروندهٔ بازسازی اجتماعی، اقتصادی و عمرانی", people: "مردم، معیشت و جمعیت‌شناسی",
      assets: "دارایی‌های موجود و منابع طبیعی", assetsNote: "این منابع فقط سرنخ‌های پیشنهادی‌اند، نه فهرست‌های تأییدشده؛ باید با ارزیابی جغرافیایی، مهندسی، محیط‌زیستی و اجتماعی بررسی شوند.",
      populationNote: "برآورد برنامه‌ریزی سال ۲۰۲۷ گروه کاری داده‌های افغانستان و اوچا است، نه سرشماری. تعریف شهری/روستایی و توزیع سن/جنس مدل‌سازی یا درون‌یابی شده‌اند. گروه سنی ۱۸ تا ۵۹ سال، شاخص اشتغال یا نیروی کار جوانان نیست.",
      deficits: "آسیب زیرساخت‌ها و کمبودهای اساسی", rebuild: "روش اجرای مرحله‌ای", vision: "چشم‌انداز ولایت هوشمند ۲۰۴۰",
      metrics: {
        population: "جمعیت برآوردی (۲۰۲۷)", urbanPopulation: "جمعیت شهری", ruralPopulation: "جمعیت روستایی",
        workingAgePopulation: "جمعیت ۱۸ تا ۵۹ سال", youthWorkforce: "نسبت اشتغال / نیروی کار جوانان",
        povertyFoodSecurity: "فقر چندبعدی و امنیت غذایی", housingEmployment: "کمبود مسکن و اشتغال",
        humanCapital: "آموزش، مهارت و سرمایهٔ انسانی", powerDeficit: "کمبود برق (مگاوات)",
        roadsRail: "کمبود جادهٔ آسفالت و راه‌آهن", waterIrrigation: "دسترسی به آب آشامیدنی و آبیاری",
        healthcare: "ظرفیت بهداشت و شفاخانه", education: "مکتب‌ها و دانشگاه‌های فنی",
        digitalConnectivity: "اتصال فیبر نوری و موبایل"
      },
      notVerified: "با منبع عمومی قابل‌مقایسه در سطح ولایت تأیید نشده است؛ به خط مبنا نیاز دارد.",
      phases: [
        "خط مبنا: بررسی‌های اجتماعی، دارایی‌ها، خطرها، دسترسی به خدمات و محیط‌زیست را به‌روز کنید و فرض‌ها و تدابیر حفاظتی را منتشر سازید.",
        "خدمات اساسی: آب، صحت، آموزش و ترمیم جاده‌ها را در اولویت بگذارید؛ ریزشبکه‌های خورشیدی/برق‌آبی را پس از بررسی شبکه، بار، حوزهٔ آبریز و محیط‌زیست ارزیابی کنید.",
        "ساخت مقاوم: طراحی ماژولار و زلزله‌مقاوم، آبیاری دقیق قطره‌ای/کانالی و ترانسپورت کم‌کربن را به‌کار برید و مهارت‌ها، زنجیرهٔ تأمین و اتصال دیجیتال را مرحله‌ای تقویت کنید.",
        "راه‌اندازی: ایمنی، محیط‌زیست و عملکرد مالی را مستقل بررسی کنید؛ بهره‌برداران را آموزش داده و نتایج خدمات را پایش کنید."
      ],
      targets: [
        "برق پاک، قابل‌اعتماد و مقرون‌به‌صرفه برای مردم و خدمات عمومی، سنجیده بر پایهٔ خط مبنای تأییدشده.",
        "آب آشامیدنی امن‌تر و آبیاری کم‌مصرف با توجه به خشکسالی و محدودیت حوزه‌های آبریز.",
        "خانه‌ها، جاده‌ها، درمانگاه‌ها و مکتب‌های مقاوم در برابر زلزله و تغییر اقلیم، همراه با ترانسپورت کم‌کربن و در دسترس.",
        "کار و ارزش‌آفرینی محلی، خدمات عمومی دیجیتال در دسترس و حفاظت از زمین، حوزه‌های آبریز و میراث فرهنگی."
      ],
      investmentLabel: "برآورد سرمایه‌گذاری", investmentTbd: "پس از خط مبنا، مطالعات امکان‌سنجی، برآورد هزینه و بررسی تأمین مالی تعیین می‌شود."
    }
  },
  ps: {
    provinceLayer: "ټول ۳۴ ولایتونه", jumpToProvince: "یو ولایت وټاکئ…", regionLabel: "سیمه‌ییزه حوزه", strengthsLabel: "بنسټیز اقتصادي ځواکونه", projectsLabel: "ستراتیژیکې لومړیتوبي پروژې", openCopilot: "د انجنیري مرستیال کې پرانیستل", locationNote: "نښه د ولایت مرکز ښيي. پروفایل او د پروژو لومړیتوبونه وړاندیزونه دي، منظور شوي پلانونه نه دي.",
    regions: { central: "مرکزي", east: "ختیځ", northeast: "شمال ختیځ", north: "شمال", west: "لوېدیځ", south: "جنوب", southeast: "جنوب ختیځ", southwest: "جنوب لوېدیځ" },
    strengths: { irrigatedCrops: "اوبه لرونکي فصلونه", horticulture: "باغونه او بڼوالي", livestock: "مالداري", drylandCrops: "د للمي ځمکې کرنه", saffron: "زعفران او لوړ ارزښت لرونکي فصلونه", gemstones: "قیمتي ډبرې", metalOres: "فلزي کانونه او معدني زېرمې", coalStone: "د ډبرو سکاره او صنعتي ډبرې", hydropower: "د اوبو برېښنا وړتیا", solarPotential: "د لمریزې انرژۍ وړتیا", waterSystems: "سیندونه او د اوبو لګولو سیستمونه", tradeTransit: "سیمه‌ییزه سوداګري او ترانزیټ", forestry: "ځنګلي سرچینې" },
    projects: { irrigation: "د اوبو لګولو د سیستمونو بیارغونه", agroProcessing: "کرنیز پروسس او سړه ځنځیر", renewable: "د نوي کېدونکې انرژۍ او شبکې ارزونه", freight: "د رېل، باروړنې او لوژستیک اړیکې", borderLogistics: "سرحدي لوژستیک او سوداګریز لاسرسی", watershed: "د اوبو حوزې او سیندونو پلان جوړونه", mineAccess: "د کانونو ځایونو ته د مسؤلانه لاسرسي څېړنې", roadResilience: "د اقلیم پر وړاندې د سړکونو او لارو پیاوړتیا", urbanTransit: "د ښاري ترانسپورت پلان جوړونه" },
    dossier: {
      title: "د ټولنیز، اقتصادي او بیارغونې دوسیه", people: "خلک، معیشت او نفوس",
      assets: "شته شتمنۍ او طبیعي سرچینې", assetsNote: "دا سرچینې یوازې اټکلي وړاندیزونه دي، تایید شوي لېستونه نه دي؛ د جغرافیایي، انجنیري، چاپېریالي او ټولنیزو ارزونو له لارې یې وڅېړئ.",
      populationNote: "د افغانستان د معلوماتو کاري ډلې / اوچا د ۲۰۲۷ کال د پلان اټکل دی، سرشمېرنه نه ده. ښاري/کلیوالي تعریفونه او د عمر/جنس وېش موډل شوي یا منځګړي شوي دي. د ۱۸–۵۹ کلونو عمر ډله د کارموندنې یا د ځوانانو د کاري ځواک کچه نه ښيي.",
      deficits: "د زیربناوو زیان او مهمې نیمګړتیاوې", rebuild: "پړاویز تطبیقي میتود", vision: "د ۲۰۴۰ کال د هوښیار ولایت لید",
      metrics: {
        population: "اټکلی نفوس (۲۰۲۷)", urbanPopulation: "ښاري نفوس", ruralPopulation: "کلیوالي نفوس",
        workingAgePopulation: "د ۱۸–۵۹ کلونو نفوس", youthWorkforce: "د ځوانانو د کار ځواک / کارموندنې کچه",
        povertyFoodSecurity: "څو اړخیزه بېوزلي او د خوړو خوندیتوب", housingEmployment: "د استوګنې او کارموندنې تشې",
        humanCapital: "زده‌کړه، مهارتونه او بشري پانګه", powerDeficit: "د برېښنا کمښت (میګاواټ)",
        roadsRail: "د پاخه سړک او رېل تشې", waterIrrigation: "د څښاک اوبو او اوبو لګولو پوښښ",
        healthcare: "روغتیايي او روغتونیز ظرفیت", education: "ښوونځي او تخنیکي پوهنتونونه",
        digitalConnectivity: "فایبر او ګرځنده اړیکې"
      },
      notVerified: "د ولایت په کچه له پرتله کېدونکې عامه سرچینې سره نه دی تایید شوی؛ بنسټیزه ارزونه پکار ده.",
      phases: [
        "بنسټیزه ارزونه: د ټولنې، شتمنیو، خطرونو، خدمتونو او چاپېریال سروې تازه کړئ؛ انګېرنې او خوندیتوبونه خپاره کړئ.",
        "اړین خدمتونه: اوبه، روغتیا، زده‌کړه او د سړکونو ترمیم لومړیتوب کړئ؛ لمریزې/اوبیزې کوچنۍ شبکې د شبکې، بار، اوبو حوزې او چاپېریال تر ارزونې وروسته وڅېړئ.",
        "مقاوم پرمختګ: ماډولي او زلزله‌مقاوم جوړښتونه، دقیق څاڅکي/کانالي خړوبول او کم‌کاربنه ترانسپورت وکاروئ؛ سیمه‌ییز مهارتونه، اکمالات او ډیجیټلي اړیکې پیاوړې کړئ.",
        "سپارل او فعالول: خوندیتوب، چاپېریالي او مالي فعالیتونه خپلواکه وڅېړئ؛ چلوونکي وروزئ او د خدمتونو پایلې وڅارئ."
      ],
      targets: [
        "د خلکو او عامه خدمتونو لپاره باوري، ارزانه او پاکه برېښنا، د تایید شوې بنسټیزې ارزونې پر بنسټ.",
        "خوندي څښاک اوبه او د اوبو سپما کوونکی خړوبول، د وچکالۍ او حوزو محدودیتونو ته په پام.",
        "د زلزلې او اقلیم پر وړاندې مقاوم کورونه، سړکونه، کلینیکونه او ښوونځي، او د لاسرسي وړ کم‌کاربنه ترانسپورت.",
        "سیمه‌ییز کار او ارزښت‌زیاتونه، د لاسرسي وړ ډیجیټلي عامه خدمتونه، او د ځمکې، اوبو حوزو او میراث ساتنه."
      ],
      investmentLabel: "اټکلي پانګونه", investmentTbd: "د ولایت د بنسټیزې ارزونې، امکان‌سنجۍ، لګښت اټکل او تمویل له ارزونې وروسته به وټاکل شي."
    }
  },
  fr: {
    provinceLayer: "Les 34 provinces", jumpToProvince: "Aller à une province…", regionLabel: "Zone régionale", strengthsLabel: "Principales forces économiques", projectsLabel: "Priorités stratégiques", openCopilot: "Ouvrir dans le copilote IA", locationNote: "Le repère indique le chef-lieu provincial. Profil et priorités sont indicatifs, non approuvés.",
    regions: { central: "Centre", east: "Est", northeast: "Nord-est", north: "Nord", west: "Ouest", south: "Sud", southeast: "Sud-est", southwest: "Sud-ouest" },
    strengths: { irrigatedCrops: "Cultures irriguées", horticulture: "Vergers et horticulture", livestock: "Élevage", drylandCrops: "Cultures pluviales", saffron: "Safran et cultures à forte valeur", gemstones: "Pierres précieuses", metalOres: "Minerais métalliques et ressources minérales", coalStone: "Charbon et pierres industrielles", hydropower: "Potentiel hydroélectrique", solarPotential: "Potentiel solaire", waterSystems: "Rivières et systèmes d’irrigation", tradeTransit: "Commerce et transit régionaux", forestry: "Ressources forestières" },
    projects: { irrigation: "Réhabilitation de l’irrigation", agroProcessing: "Transformation agricole et chaîne du froid", renewable: "Études sur les énergies renouvelables et le réseau", freight: "Connexions ferroviaires, fret et logistique", borderLogistics: "Logistique frontalière et accès commercial", watershed: "Planification des bassins versants et fluviaux", mineAccess: "Études d’accès responsable aux sites miniers", roadResilience: "Amélioration climatique des routes et cols", urbanTransit: "Planification des transports urbains" },
    dossier: {
      title: "Dossier civique, socio-économique et de reconstruction", people: "Population, moyens de subsistance et démographie",
      assets: "Atouts existants et richesses naturelles", assetsNote: "Les ressources potentielles sont des pistes indicatives, pas des inventaires vérifiés ; elles doivent être validées par des évaluations géospatiales, techniques, environnementales et communautaires.",
      populationNote: "Estimation de planification 2027 du groupe de données d’Afghanistan / OCHA, et non un recensement. Les définitions urbain/rural et les répartitions par âge et sexe sont modélisées ou interpolées. La tranche 18–59 ans ne mesure ni l’emploi ni le taux d’activité des jeunes.",
      deficits: "Dommages aux infrastructures et déficits critiques", rebuild: "Méthode de mise en œuvre par phases", vision: "Province intelligente à l’horizon 2040",
      metrics: {
        population: "Population estimée (2027)", urbanPopulation: "Population urbaine", ruralPopulation: "Population rurale",
        workingAgePopulation: "Population âgée de 18 à 59 ans", youthWorkforce: "Taux d’activité / d’emploi des jeunes",
        povertyFoodSecurity: "Pauvreté multidimensionnelle et sécurité alimentaire", housingEmployment: "Déficits de logement et d’emploi",
        humanCapital: "Éducation, compétences et capital humain", powerDeficit: "Déficit électrique (MW)",
        roadsRail: "Manques de routes revêtues et de rail", waterIrrigation: "Accès à l’eau potable et couverture d’irrigation",
        healthcare: "Capacité sanitaire et hospitalière", education: "Écoles et universités techniques",
        digitalConnectivity: "Fibre optique et connectivité mobile"
      },
      notVerified: "Non vérifié par une source publique provinciale comparable ; un état de référence est nécessaire.",
      phases: [
        "État initial : actualiser les enquêtes communautaires, patrimoniales, de risques, d’accès aux services et d’environnement ; publier hypothèses et mesures de sauvegarde.",
        "Services essentiels : prioriser eau, santé, éducation et routes ; étudier les micro-réseaux solaires/hydro après analyses du réseau, de la demande, des bassins et de l’environnement.",
        "Construction résiliente : adapter la conception modulaire et parasismique, l’irrigation de précision par goutte-à-goutte/canaux et les transports bas carbone ; renforcer compétences, filières et liens numériques.",
        "Mise en service : auditer indépendamment la sécurité, l’environnement et les finances ; former les exploitants et suivre les résultats des services."
      ],
      targets: [
        "Une énergie propre, fiable et abordable pour les communautés et services publics, évaluée à partir d’un état initial vérifié.",
        "Une eau potable plus sûre et une irrigation économe, adaptées à la sécheresse et aux limites des bassins versants.",
        "Des logements, routes, cliniques et écoles résilients aux séismes et au climat, ainsi que des transports bas carbone accessibles.",
        "Emplois et valeur ajoutée locaux, services publics numériques accessibles, et protection des terres, bassins versants et patrimoines."
      ],
      investmentLabel: "Investissement indicatif", investmentTbd: "À définir après l’état initial provincial, les études de faisabilité, les estimations de coûts et l’examen du financement."
    }
  },
  ar: {
    provinceLayer: "المحافظات الـ34", jumpToProvince: "انتقل إلى محافظة…", regionLabel: "المنطقة الإقليمية", strengthsLabel: "مقومات الاقتصاد الأساسية", projectsLabel: "أولويات المشاريع الاستراتيجية", openCopilot: "فتح في المساعد الهندسي", locationNote: "تشير العلامة إلى عاصمة الولاية. الملف والأولويات استرشادية وليست خططاً معتمدة.",
    regions: { central: "الوسط", east: "الشرق", northeast: "الشمال الشرقي", north: "الشمال", west: "الغرب", south: "الجنوب", southeast: "الجنوب الشرقي", southwest: "الجنوب الغربي" },
    strengths: { irrigatedCrops: "محاصيل مروية", horticulture: "البساتين والبستنة", livestock: "الثروة الحيوانية", drylandCrops: "الزراعة البعلية", saffron: "الزعفران والمحاصيل عالية القيمة", gemstones: "الأحجار الكريمة", metalOres: "خامات المعادن والموارد المعدنية", coalStone: "الفحم والحجر الصناعي", hydropower: "إمكانات الطاقة الكهرومائية", solarPotential: "إمكانات الطاقة الشمسية", waterSystems: "الأنهار وأنظمة الري", tradeTransit: "التجارة والعبور الإقليميان", forestry: "الموارد الحرجية" },
    projects: { irrigation: "تأهيل أنظمة الري", agroProcessing: "التصنيع الزراعي وسلاسل التبريد", renewable: "دراسة الطاقة المتجددة والشبكة", freight: "روابط السكك الحديدية والشحن والخدمات اللوجستية", borderLogistics: "لوجستيات الحدود والوصول التجاري", watershed: "تخطيط مستجمعات المياه والأحواض النهرية", mineAccess: "دراسات الوصول المسؤول إلى مواقع التعدين", roadResilience: "تطوير الطرق والممرات لمقاومة المناخ", urbanTransit: "تخطيط النقل الحضري" },
    dossier: {
      title: "ملف إعادة الإعمار المدني والاجتماعي والاقتصادي", people: "السكان وسبل العيش والتركيبة السكانية",
      assets: "الأصول القائمة والثروات الطبيعية", assetsNote: "الموارد المحتملة مؤشرات استرشادية وليست قوائم موثقة؛ ويجب التحقق منها بتقييمات مكانية وهندسية وبيئية ومجتمعية.",
      populationNote: "تقدير تخطيطي لعام 2027 صادر عن فريق بيانات أفغانستان / أوتشا، وليس تعداداً. تعريفات الحضر والريف وتوزيعات العمر والجنس نمذجت أو استوفيت. الفئة العمرية 18–59 ليست مقياساً للتوظيف أو عمل الشباب.",
      deficits: "أضرار البنية التحتية والعجز الحرج", rebuild: "منهج التنفيذ المرحلي", vision: "رؤية المحافظة الذكية 2040",
      metrics: {
        population: "السكان التقديريون (2027)", urbanPopulation: "السكان في المناطق الحضرية", ruralPopulation: "السكان في المناطق الريفية",
        workingAgePopulation: "السكان بعمر 18–59 سنة", youthWorkforce: "معدل عمل / توظيف الشباب",
        povertyFoodSecurity: "الفقر متعدد الأبعاد والأمن الغذائي", housingEmployment: "فجوات السكن والعمل",
        humanCapital: "التعليم والمهارات ورأس المال البشري", powerDeficit: "عجز الكهرباء (ميغاواط)",
        roadsRail: "نقص الطرق المعبدة والسكك الحديدية", waterIrrigation: "تغطية مياه الشرب والري",
        healthcare: "قدرة الرعاية الصحية والمستشفيات", education: "المدارس والجامعات التقنية",
        digitalConnectivity: "الألياف الضوئية والاتصال المحمول"
      },
      notVerified: "لم يتم التحقق منه بمصدر عام قابل للمقارنة على مستوى الولاية؛ يلزم إعداد خط أساس.",
      phases: [
        "خط الأساس: تحديث مسوح المجتمع والأصول والمخاطر والوصول إلى الخدمات والبيئة؛ ونشر الافتراضات والضمانات.",
        "الخدمات الأساسية: إعطاء الأولوية للمياه والصحة والتعليم وإصلاح الطرق؛ ودراسة الشبكات الشمسية/الكهرومائية بعد تحليل الشبكة والأحمال والأحواض والبيئة.",
        "بناء مرن: اعتماد تصميم معياري ومقاوم للزلازل وري دقيق بالتنقيط/القنوات ونقل منخفض الكربون؛ وتعزيز المهارات وسلاسل الإمداد والاتصال الرقمي تدريجياً.",
        "التشغيل: إجراء تدقيق مستقل للسلامة والبيئة والتمويل؛ وتدريب المشغلين ومراقبة نتائج الخدمات."
      ],
      targets: [
        "طاقة نظيفة وموثوقة وميسورة للمجتمعات والخدمات العامة، تقاس وفق خط أساس موثوق.",
        "مياه شرب أكثر أماناً وري كفؤ للمياه يراعي الجفاف وحدود الأحواض.",
        "مساكن وطرق وعيادات ومدارس مقاومة للزلازل والمناخ، مع نقل منخفض الكربون ومتاح للجميع.",
        "وظائف وقيمة محلية وخدمات عامة رقمية ميسرة وحماية الأراضي والأحواض والتراث."
      ],
      investmentLabel: "الاستثمار التقديري", investmentTbd: "يحدد بعد خط أساس الولاية ودراسات الجدوى وتقدير التكاليف ومراجعة التمويل."
    }
  },
  zh: {
    provinceLayer: "全部34个省", jumpToProvince: "跳转至省份…", regionLabel: "区域", strengthsLabel: "核心经济优势", projectsLabel: "战略优先项目", openCopilot: "在 AI 助手中打开", locationNote: "标记点为省会。档案与项目优先事项仅供参考，并非已批准规划。",
    regions: { central: "中部", east: "东部", northeast: "东北部", north: "北部", west: "西部", south: "南部", southeast: "东南部", southwest: "西南部" },
    strengths: { irrigatedCrops: "灌溉农业", horticulture: "果园与园艺", livestock: "畜牧业", drylandCrops: "旱作农业", saffron: "藏红花及高价值作物", gemstones: "宝石资源", metalOres: "金属矿与矿产资源", coalStone: "煤炭与工业石材", hydropower: "水电潜力", solarPotential: "太阳能潜力", waterSystems: "河流与灌溉系统", tradeTransit: "区域贸易与过境运输", forestry: "森林资源" },
    projects: { irrigation: "灌溉系统修复", agroProcessing: "农产品加工与冷链", renewable: "可再生能源与电网评估", freight: "铁路、货运与物流连接", borderLogistics: "边境物流与贸易通道", watershed: "流域与河流规划", mineAccess: "负责任的矿区通达性研究", roadResilience: "提升道路与山口的气候韧性", urbanTransit: "城市公共交通规划" },
    dossier: {
      title: "公民社会、社会经济与重建档案", people: "人口、生计与人口结构",
      assets: "现有资产与自然资源", assetsNote: "候选资源仅为线索，并非经核实的清单；须经地理空间、工程、环境和社区评估验证。",
      populationNote: "阿富汗数据工作组 / OCHA 的 2027 年规划估算，并非人口普查。城乡定义及年龄、性别分布经过建模或插值。18–59 岁年龄段不代表就业率或青年劳动力比例。",
      deficits: "基础设施损坏与关键缺口", rebuild: "分阶段实施方法", vision: "2040 智慧省份愿景",
      metrics: {
        population: "估算人口（2027）", urbanPopulation: "城镇人口", ruralPopulation: "农村人口",
        workingAgePopulation: "18–59 岁人口", youthWorkforce: "青年劳动力 / 就业比例",
        povertyFoodSecurity: "多维贫困与粮食安全", housingEmployment: "住房与就业缺口",
        humanCapital: "教育、技能与人力资本", powerDeficit: "电力缺口（兆瓦）",
        roadsRail: "铺装道路与铁路缺口", waterIrrigation: "饮用水与灌溉覆盖",
        healthcare: "医疗与医院能力", education: "学校与技术大学",
        digitalConnectivity: "光纤与移动网络连接"
      },
      notVerified: "尚无可比的省级公开来源验证；需要先建立基线。",
      phases: [
        "基线调查：更新社区、资产、灾害、服务可及性和环境调查；公开假设与保障措施。",
        "基本服务：优先修复供水、医疗、教育和道路；完成电网、负荷、流域和环境研究后再评估太阳能/水电微电网。",
        "韧性建设：采用适合当地的模块化与抗震设计、精准滴灌/渠道灌溉和低碳交通，并逐步加强本地技能、供应链和数字连接。",
        "验收运营：独立审计安全、环境和财务表现；培训运营人员并持续监测服务成效。"
      ],
      targets: [
        "为社区和公共服务提供可靠、可负担的清洁电力，并以经核实的基线衡量。",
        "更安全的饮用水和节水灌溉，兼顾干旱风险与流域承载能力。",
        "抗震、耐气候的住房、道路、诊所和学校，以及便捷可及的低碳交通。",
        "创造本地就业与价值、提供易用的数字公共服务，并保护土地、流域和文化遗产。"
      ],
      investmentLabel: "参考投资额", investmentTbd: "待完成省级基线、可行性研究、成本估算和融资审查后确定。"
    }
  },
  ru: {
    provinceLayer: "Все 34 провинции", jumpToProvince: "Перейти к провинции…", regionLabel: "Региональная зона", strengthsLabel: "Основные экономические преимущества", projectsLabel: "Стратегические приоритеты", openCopilot: "Открыть в ИИ-помощнике", locationNote: "Маркер показывает административный центр провинции. Профиль и приоритеты ориентировочные, не утверждённые планы.",
    regions: { central: "Центр", east: "Восток", northeast: "Северо-восток", north: "Север", west: "Запад", south: "Юг", southeast: "Юго-восток", southwest: "Юго-запад" },
    strengths: { irrigatedCrops: "Орошаемые культуры", horticulture: "Садоводство и плодоводство", livestock: "Животноводство", drylandCrops: "Богарное земледелие", saffron: "Шафран и ценные культуры", gemstones: "Драгоценные камни", metalOres: "Руды и минеральные ресурсы", coalStone: "Уголь и промышленный камень", hydropower: "Потенциал гидроэнергетики", solarPotential: "Потенциал солнечной энергетики", waterSystems: "Реки и ирригационные системы", tradeTransit: "Региональная торговля и транзит", forestry: "Лесные ресурсы" },
    projects: { irrigation: "Восстановление ирригации", agroProcessing: "Переработка сельхозпродукции и холодовая цепь", renewable: "Оценка возобновляемой энергетики и сетей", freight: "Железнодорожные, грузовые и логистические связи", borderLogistics: "Приграничная логистика и торговый доступ", watershed: "Планирование водосборов и речных бассейнов", mineAccess: "Исследования ответственного доступа к месторождениям", roadResilience: "Повышение климатической устойчивости дорог и перевалов", urbanTransit: "Планирование городского транспорта" },
    dossier: {
      title: "Гражданский, социально-экономический и восстановительный профиль", people: "Население, источники дохода и демография",
      assets: "Имеющиеся активы и природные ресурсы", assetsNote: "Возможные ресурсы — это ориентировочные направления, а не проверенные реестры; необходима геопространственная, инженерная, экологическая и общественная оценка.",
      populationNote: "Плановая оценка на 2027 год группы данных Афганистана / OCHA, не перепись. Городские и сельские категории, а также возрастно-половой состав смоделированы или интерполированы. Возраст 18–59 лет не является показателем занятости или доли молодёжи в рабочей силе.",
      deficits: "Повреждения инфраструктуры и критические дефициты", rebuild: "Поэтапная реализация", vision: "Видение умной провинции 2040",
      metrics: {
        population: "Расчётная численность населения (2027)", urbanPopulation: "Городское население", ruralPopulation: "Сельское население",
        workingAgePopulation: "Население в возрасте 18–59 лет", youthWorkforce: "Занятость / доля молодёжи в рабочей силе",
        povertyFoodSecurity: "Многомерная бедность и продовольственная безопасность", housingEmployment: "Дефицит жилья и рабочих мест",
        humanCapital: "Образование, навыки и человеческий капитал", powerDeficit: "Дефицит электроэнергии (МВт)",
        roadsRail: "Недостаток дорог с покрытием и железных дорог", waterIrrigation: "Питьевая вода и охват орошением",
        healthcare: "Медицинская помощь и потенциал больниц", education: "Школы и технические университеты",
        digitalConnectivity: "Оптоволоконная и мобильная связь"
      },
      notVerified: "Нет подтверждения сопоставимым открытым источником по провинции; необходима базовая оценка.",
      phases: [
        "Исходная оценка: обновить обследования общин, активов, рисков, доступа к услугам и экологии; раскрыть допущения и меры защиты.",
        "Основные услуги: приоритетно восстановить водоснабжение, здравоохранение, образование и дороги; оценивать солнечные/гидроэнергетические микросети после изучения сети, нагрузки, бассейнов и экологии.",
        "Устойчивое строительство: применять модульные и сейсмостойкие решения, точное капельное/канальное орошение и низкоуглеродный транспорт; поэтапно развивать навыки, цепочки поставок и цифровую связь.",
        "Ввод в эксплуатацию: независимо проверить безопасность, экологические и финансовые показатели; обучить операторов и отслеживать качество услуг."
      ],
      targets: [
        "Надёжная и доступная чистая энергия для жителей и общественных служб с оценкой по проверенной исходной базе.",
        "Более безопасная питьевая вода и водосберегающее орошение с учётом засух и ограничений бассейнов.",
        "Жильё, дороги, клиники и школы, устойчивые к землетрясениям и климату, и доступный низкоуглеродный транспорт.",
        "Местная занятость и добавленная стоимость, доступные цифровые госуслуги и защита земель, бассейнов и наследия."
      ],
      investmentLabel: "Ориентировочные инвестиции", investmentTbd: "Определить после базовой оценки провинции, технико-экономических исследований, расчёта затрат и анализа финансирования."
    }
  }
};

export function provinceName(profile: AfghanProvinceProfile, locale: Locale): string {
  return provinceNamesByLocale[locale][profile.id];
}
export interface ProjectFinancialProfile {
  capex: string;
  irr: string;
  fundingModel: string;
  securedPercent: number;
  timeline: string;
}

export function getProjectFinancials(category: ProjectCategory, status?: string): ProjectFinancialProfile {
  const isCompleted = status?.toLowerCase().includes("active") || status?.toLowerCase().includes("operational");
  const isInProgress = status?.toLowerCase().includes("progress") || status?.toLowerCase().includes("construction");

  const baseProfiles: Record<ProjectCategory, Omit<ProjectFinancialProfile, "securedPercent">> = {
    rail: {
      capex: "$450M – $1.2B",
      irr: "14.5% – 18.0%",
      fundingModel: "BOT / Regional Transit Consortium",
      timeline: "2026 – 2032"
    },
    energy: {
      capex: "$180M – $650M",
      irr: "16.2% – 21.0%",
      fundingModel: "PPP / Green Climate & Sovereign Grants",
      timeline: "2026 – 2030"
    },
    water: {
      capex: "$120M – $400M",
      irr: "11.5% – 15.0%",
      fundingModel: "Multilateral Development Grants (ADB/WB)",
      timeline: "2026 – 2031"
    },
    connectivity: {
      capex: "$65M – $220M",
      irr: "19.0% – 24.5%",
      fundingModel: "Private Equity / Diaspora Impact Bonds",
      timeline: "2026 – 2028"
    }
  };

  const profile = baseProfiles[category] || baseProfiles.energy;
  const securedPercent = isCompleted ? 100 : isInProgress ? 65 : 25;

  return { ...profile, securedPercent };
}
