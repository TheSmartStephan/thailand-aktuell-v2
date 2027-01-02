import type { LangCode } from '../data/types';
import type { FxCurrencyCode, FxCurrencyRate } from './readingExperience';

export type BudgetRegionId =
  | 'bangkok'
  | 'phuket'
  | 'koh_samui'
  | 'pattaya'
  | 'chiang_mai'
  | 'koh_chang'
  | 'isaan';

export type BudgetStyleId = 'budget' | 'midrange' | 'boutique' | 'expat_monthly';

export interface BudgetRegionConfig {
  id: BudgetRegionId;
  multiplier: number;
  labels: Record<LangCode, string>;
}

export const BUDGET_REGIONS: readonly BudgetRegionConfig[] = [
  {
    id: 'bangkok',
    multiplier: 1.0,
    labels: {
      de: 'Bangkok',
      th: 'กรุงเทพฯ',
      en: 'Bangkok',
      ru: 'Бангкок',
      zh: '曼谷',
      fr: 'Bangkok',
      es: 'Bangkok',
      it: 'Bangkok',
    },
  },
  {
    id: 'phuket',
    multiplier: 1.28,
    labels: {
      de: 'Phuket',
      th: 'ภูเก็ต',
      en: 'Phuket',
      ru: 'Пхукет',
      zh: '普吉岛',
      fr: 'Phuket',
      es: 'Phuket',
      it: 'Phuket',
    },
  },
  {
    id: 'koh_samui',
    multiplier: 1.22,
    labels: {
      de: 'Koh Samui',
      th: 'เกาะสมุย',
      en: 'Koh Samui',
      ru: 'Самуи',
      zh: '苏梅岛',
      fr: 'Koh Samui',
      es: 'Koh Samui',
      it: 'Koh Samui',
    },
  },
  {
    id: 'pattaya',
    multiplier: 0.94,
    labels: {
      de: 'Pattaya & Jomtien',
      th: 'พัทยาและจอมเทียน',
      en: 'Pattaya & Jomtien',
      ru: 'Паттайя и Джомтьен',
      zh: '芭堤雅与中天海滩',
      fr: 'Pattaya & Jomtien',
      es: 'Pattaya y Jomtien',
      it: 'Pattaya e Jomtien',
    },
  },
  {
    id: 'koh_chang',
    multiplier: 0.96,
    labels: {
      de: 'Koh Chang & Koh Kood',
      th: 'เกาะช้างและเกาะกูด',
      en: 'Koh Chang & Koh Kood',
      ru: 'Ко Чанг и Ко Куд',
      zh: '象岛与狗骨岛',
      fr: 'Koh Chang & Koh Kood',
      es: 'Koh Chang y Koh Kood',
      it: 'Koh Chang e Koh Kood',
    },
  },
  {
    id: 'chiang_mai',
    multiplier: 0.78,
    labels: {
      de: 'Chiang Mai & Norden',
      th: 'เชียงใหม่และภาคเหนือ',
      en: 'Chiang Mai & North',
      ru: 'Чиангмай и Север',
      zh: '清迈与泰北',
      fr: 'Chiang Mai & Nord',
      es: 'Chiang Mai y Norte',
      it: 'Chiang Mai e Nord',
    },
  },
  {
    id: 'isaan',
    multiplier: 0.65,
    labels: {
      de: 'Isaan (Nordosten)',
      th: 'ภาคอีสาน',
      en: 'Isaan (Northeast)',
      ru: 'Исан (Северо-Восток)',
      zh: '伊桑（东北部）',
      fr: 'Isaan (Nord-Est)',
      es: 'Isaan (Noreste)',
      it: 'Isaan (Nord-Est)',
    },
  },
] as const;

export interface BudgetStyleBaseThb {
  id: BudgetStyleId;
  /** Daily accommodation in THB per room (up to 2 persons share 1 room) */
  accommodationPerRoom: number;
  /** Daily food & drinks in THB per person */
  foodPerPerson: number;
  /** Daily local transport in THB per person */
  transportPerPerson: number;
  /** Daily leisure / excursions / SIM / misc in THB per person */
  leisurePerPerson: number;
  defaultDays: number;
}

export const BUDGET_STYLE_BASES: Record<BudgetStyleId, BudgetStyleBaseThb> = {
  budget: {
    id: 'budget',
    accommodationPerRoom: 850,
    foodPerPerson: 420,
    transportPerPerson: 180,
    leisurePerPerson: 260,
    defaultDays: 14,
  },
  midrange: {
    id: 'midrange',
    accommodationPerRoom: 2350,
    foodPerPerson: 880,
    transportPerPerson: 360,
    leisurePerPerson: 620,
    defaultDays: 14,
  },
  boutique: {
    id: 'boutique',
    accommodationPerRoom: 6200,
    foodPerPerson: 1950,
    transportPerPerson: 750,
    leisurePerPerson: 1450,
    defaultDays: 14,
  },
  expat_monthly: {
    id: 'expat_monthly',
    accommodationPerRoom: 780, // ~23,400 THB/month condo in Bangkok before regional multiplier
    foodPerPerson: 560,
    transportPerPerson: 210,
    leisurePerPerson: 340,
    defaultDays: 30,
  },
};

export interface BudgetCalculationInput {
  region: BudgetRegionId;
  style: BudgetStyleId;
  days: number;
  persons: number;
  currency: FxCurrencyCode;
  fxRates: FxCurrencyRate[];
}

export interface BudgetBreakdown {
  region: BudgetRegionId;
  style: BudgetStyleId;
  days: number;
  persons: number;
  currency: FxCurrencyCode;
  thbPerCurrencyUnit: number;
  dailyAccommodationThb: number;
  dailyFoodThb: number;
  dailyTransportThb: number;
  dailyLeisureThb: number;
  dailyTotalThb: number;
  totalThb: number;
  dailyTotalForeign: number;
  totalForeign: number;
  accommodationTotalThb: number;
  foodTotalThb: number;
  transportTotalThb: number;
  leisureTotalThb: number;
}

export function clampInteger(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function calculateThailandBudget(input: BudgetCalculationInput): BudgetBreakdown {
  const regionCfg = BUDGET_REGIONS.find((r) => r.id === input.region) ?? BUDGET_REGIONS[0];
  const styleBase = BUDGET_STYLE_BASES[input.style] ?? BUDGET_STYLE_BASES.midrange;
  const days = clampInteger(input.days, 1, 90);
  const persons = clampInteger(input.persons, 1, 6);
  const rooms = Math.ceil(persons / 2);

  const mult = regionCfg.multiplier;
  const dailyAccommodationThb = Math.round(styleBase.accommodationPerRoom * rooms * mult);
  const dailyFoodThb = Math.round(styleBase.foodPerPerson * persons * mult);
  const dailyTransportThb = Math.round(styleBase.transportPerPerson * persons * mult);
  const dailyLeisureThb = Math.round(styleBase.leisurePerPerson * persons * mult);

  const dailyTotalThb = dailyAccommodationThb + dailyFoodThb + dailyTransportThb + dailyLeisureThb;
  const totalThb = dailyTotalThb * days;

  const rateObj = input.fxRates.find((r) => r.code === input.currency) ?? input.fxRates[0];
  const thbPerCurrencyUnit = rateObj && rateObj.thbPerUnit > 0 ? rateObj.thbPerUnit : 36.34;
  const currency = rateObj ? rateObj.code : input.currency;

  const dailyTotalForeign = dailyTotalThb / thbPerCurrencyUnit;
  const totalForeign = totalThb / thbPerCurrencyUnit;

  return {
    region: regionCfg.id,
    style: styleBase.id,
    days,
    persons,
    currency,
    thbPerCurrencyUnit,
    dailyAccommodationThb,
    dailyFoodThb,
    dailyTransportThb,
    dailyLeisureThb,
    dailyTotalThb,
    totalThb,
    dailyTotalForeign,
    totalForeign,
    accommodationTotalThb: dailyAccommodationThb * days,
    foodTotalThb: dailyFoodThb * days,
    transportTotalThb: dailyTransportThb * days,
    leisureTotalThb: dailyLeisureThb * days,
  };
}

const BUDGET_NUMBER_LOCALES: Record<LangCode, string> = {
  de: 'de-DE',
  th: 'th-TH',
  en: 'en-GB',
  ru: 'ru-RU',
  zh: 'zh-CN',
  fr: 'fr-FR',
  es: 'es-ES',
  it: 'it-IT',
};

function formatWholeNumber(amount: number, lang: LangCode): string {
  const rounded = Math.round(amount);
  try {
    return new Intl.NumberFormat(BUDGET_NUMBER_LOCALES[lang], {
      maximumFractionDigits: 0,
    }).format(rounded);
  } catch {
    return String(rounded);
  }
}

export function formatThbWhole(amount: number, lang: LangCode): string {
  return `${formatWholeNumber(amount, lang)} ฿`;
}

export function formatForeignWhole(amount: number, currency: FxCurrencyCode, lang: LangCode): string {
  return `${formatWholeNumber(amount, lang)} ${currency}`;
}

export interface ServiceDeskTabLabels {
  visaTab: string;
  tdacTab: string;
  budgetTab: string;
  phrasesTab: string;
  embassiesTab: string;
  weatherTab: string;
  horoscopeTab: string;
  openWeatherStudioCta: string;
}

export const SERVICE_DESK_TAB_LABELS: Record<LangCode, ServiceDeskTabLabels> = {
  de: {
    visaTab: 'Visum & 90-Tage-Rechner',
    tdacTab: 'Einreise & TDAC (Digitalkarte)',
    budgetTab: 'Reisekosten & Lebenshaltung',
    phrasesTab: 'Thai-Phrasen & Notfallkarte',
    embassiesTab: 'Botschaften & Konsulate',
    weatherTab: 'Wetter-Studio (Satellit & Radar)',
    horoscopeTab: 'Thai-Horoskop (Pi Naksat)',
    openWeatherStudioCta: 'Satellit, Warnungen & 12-Std.-Radar im Service ↓',
  },
  th: {
    visaTab: 'คำนวณวีซ่าและรายงานตัว 90 วัน',
    tdacTab: 'ขั้นตอนเข้าประเทศ & TDAC',
    budgetTab: 'คำนวณงบเที่ยวและค่าครองชีพ',
    phrasesTab: 'การ์ดประโยคฉุกเฉินและคำศัพท์ไทย',
    embassiesTab: 'สถานทูตและสถานกงสุล',
    weatherTab: 'สตูดิโออากาศ (ดาวเทียมและเรดาร์)',
    horoscopeTab: 'ดวงรายวัน 12 นักษัตร',
    openWeatherStudioCta: 'ภาพดาวเทียม คำเตือน และเรดาร์ 12 ชม. (บริการ) ↓',
  },
  en: {
    visaTab: 'Visa & 90-Day Calculator',
    tdacTab: 'Entry Guide & TDAC Card',
    budgetTab: 'Trip & Living Cost Calculator',
    phrasesTab: 'Thai Phrases & Emergency Card',
    embassiesTab: 'Embassies & Consulates',
    weatherTab: 'Weather Studio (Satellite & Radar)',
    horoscopeTab: 'Thai Zodiac Horoscope',
    openWeatherStudioCta: 'Satellite, Alerts & 12h Radar in Service ↓',
  },
  ru: {
    visaTab: 'Калькулятор визы и 90 дней',
    tdacTab: 'Въезд и цифровая карта TDAC',
    budgetTab: 'Калькулятор бюджета и жизни',
    phrasesTab: 'Тайские фразы и экстренная карта',
    embassiesTab: 'Посольства и консульства',
    weatherTab: 'Метеостудия (спутник и радар)',
    horoscopeTab: 'Тайский гороскоп',
    openWeatherStudioCta: 'Спутник, предупреждения и радар 12 ч (Сервис) ↓',
  },
  zh: {
    visaTab: '签证与90天报到计算器',
    tdacTab: '入境流程与数字卡 TDAC',
    budgetTab: '泰国旅行与生活预算',
    phrasesTab: '泰语应急短语卡',
    embassiesTab: '使领馆地址查询',
    weatherTab: '气象雷达与卫星预警',
    horoscopeTab: '泰国十二生肖运势',
    openWeatherStudioCta: '卫星云图、预警与12小时雷达（服务区）↓',
  },
  fr: {
    visaTab: 'Calculateur Visa & 90 jours',
    tdacTab: 'Entrée & carte numérique TDAC',
    budgetTab: 'Budget voyage & coût de la vie',
    phrasesTab: 'Phrases thaï & carte d’urgence',
    embassiesTab: 'Ambassades & consulats',
    weatherTab: 'Studio Météo (Satellite & Radar)',
    horoscopeTab: 'Horoscope thaï (Pi Naksat)',
    openWeatherStudioCta: 'Satellite, alertes & radar 12 h (Service) ↓',
  },
  es: {
    visaTab: 'Calculadora Visa y 90 días',
    tdacTab: 'Entrada y tarjeta digital TDAC',
    budgetTab: 'Presupuesto de viaje y vida',
    phrasesTab: 'Frases en tailandés y emergencias',
    embassiesTab: 'Embajadas y consulados',
    weatherTab: 'Estudio Meteorológico (Satélite y Radar)',
    horoscopeTab: 'Horóscopo tailandés',
    openWeatherStudioCta: 'Satélite, alertas y radar 12 h (Servicio) ↓',
  },
  it: {
    visaTab: 'Calcolatore Visto e 90 giorni',
    tdacTab: 'Ingresso e carta digitale TDAC',
    budgetTab: 'Budget di viaggio e costo della vita',
    phrasesTab: 'Frasi thai e scheda d’emergenza',
    embassiesTab: 'Ambasciate e consolati',
    weatherTab: 'Studio Meteo (Satellite e Radar)',
    horoscopeTab: 'Oroscopo thai (Pi Naksat)',
    openWeatherStudioCta: 'Satellite, allerte e radar 12 h (Servizi) ↓',
  },
};

export interface BudgetCalcLabels {
  heading: string;
  subtitle: string;
  regionLabel: string;
  styleLabel: string;
  daysLabel: string;
  personsLabel: string;
  currencyLabel: string;
  styles: Record<BudgetStyleId, string>;
  dailyTotalLabel: string;
  grandTotalLabel: (days: number, persons: number) => string;
  categories: {
    accommodation: string;
    food: string;
    transport: string;
    leisure: string;
  };
  benchmarksTitle: string;
  benchmarks: string[];
  disclaimer: string;
}

export const BUDGET_CALC_LABELS: Record<LangCode, BudgetCalcLabels> = {
  de: {
    heading: 'Thailand-Reisekosten- & Lebenshaltungs-Rechner',
    subtitle: 'Kalkuliert auf Basis der heutigen Wechselkurse aus dem Börsen-Teil — inkl. Zimmerteilung ab 2 Personen',
    regionLabel: 'Region / Insel',
    styleLabel: 'Reisestil / Aufenthalt',
    daysLabel: 'Tage',
    personsLabel: 'Personen',
    currencyLabel: 'Währung',
    styles: {
      budget: 'Backpacker / Sparsam',
      midrange: 'Komfort / Mittelklasse',
      boutique: 'Boutique / Gehoben',
      expat_monthly: 'Expat / Langzeit (Condo)',
    },
    dailyTotalLabel: 'Tagesbudget (geschätzt)',
    grandTotalLabel: (d, p) => `Gesamtbudget (${d} Tage · ${p} Pers.)`,
    categories: {
      accommodation: 'Unterkunft',
      food: 'Essen & Getränke',
      transport: 'Transport vor Ort',
      leisure: 'Ausflüge & Freizeit',
    },
    benchmarksTitle: 'Typische Richtwerte vor Ort:',
    benchmarks: ['Streetfood-Gericht ~70 ฿', 'Thai-Massage (1 Std.) ~300 ฿', 'Roller / Tag ~250 ฿', 'Kaffee / Iced Latte ~85 ฿'],
    disclaimer: 'Orientierungswerte ohne Langstreckenflug & Krankenversicherung; reale Hochsaison-Preise können regional schwanken.',
  },
  th: {
    heading: 'เครื่องคำนวณงบประมาณท่องเที่ยวและค่าครองชีพในไทย',
    subtitle: 'คำนวณตามอัตราแลกเปลี่ยนจริงประจำวันจากส่วนตลาดการเงิน (แชร์ห้องพักทุก 2 ท่าน)',
    regionLabel: 'จังหวัด / เกาะ',
    styleLabel: 'รูปแบบการเดินทาง / พักอาศัย',
    daysLabel: 'จำนวนวัน',
    personsLabel: 'จำนวนคน',
    currencyLabel: 'สกุลเงิน',
    styles: {
      budget: 'ประหยัด / แบ็กแพ็ก',
      midrange: 'มาตรฐาน / สบายๆ',
      boutique: 'บูทีค / รีสอร์ตหรู',
      expat_monthly: 'อยู่ระยะยาว / คอนโดรายเดือน',
    },
    dailyTotalLabel: 'งบประมาณต่อวัน',
    grandTotalLabel: (d, p) => `งบรวมทั้งหมด (${d} วัน · ${p} ท่าน)`,
    categories: {
      accommodation: 'ที่พัก',
      food: 'อาหารและเครื่องดื่ม',
      transport: 'เดินทางในพื้นที่',
      leisure: 'กิจกรรมและท่องเที่ยว',
    },
    benchmarksTitle: 'ราคาอ้างอิงทั่วไป:',
    benchmarks: ['อาหารจานเดียว ~70 ฿', 'นวดไทย 1 ชม. ~300 ฿', 'เช่ามอเตอร์ไซค์/วัน ~250 ฿', 'กาแฟสด ~85 ฿'],
    disclaimer: 'ตัวเลขประมาณการไม่รวมตั๋วเครื่องบินและประกันการเดินทาง ราคาจริงอาจเปลี่ยนแปลงตามฤดูกาลท่องเที่ยว',
  },
  en: {
    heading: 'Thailand Trip & Cost-of-Living Calculator',
    subtitle: 'Calculated live with today’s exchange rates from our Markets desk — shares hotel rooms per 2 guests',
    regionLabel: 'Region / Island',
    styleLabel: 'Travel / Stay Style',
    daysLabel: 'Days',
    personsLabel: 'People',
    currencyLabel: 'Currency',
    styles: {
      budget: 'Backpacker / Budget',
      midrange: 'Comfort / Mid-Range',
      boutique: 'Boutique / Upscale',
      expat_monthly: 'Expat / Monthly Condo',
    },
    dailyTotalLabel: 'Estimated daily budget',
    grandTotalLabel: (d, p) => `Total estimate (${d} days · ${p} pax)`,
    categories: {
      accommodation: 'Accommodation',
      food: 'Food & Drinks',
      transport: 'Local Transport',
      leisure: 'Activities & Misc',
    },
    benchmarksTitle: 'Typical local benchmarks:',
    benchmarks: ['Street-food dish ~70 ฿', '1h Thai massage ~300 ฿', 'Scooter / day ~250 ฿', 'Iced coffee ~85 ฿'],
    disclaimer: 'Indicative estimates excluding international flights and travel insurance; peak-season rates vary by beach and venue.',
  },
  ru: {
    heading: 'Калькулятор бюджета поездки и жизни в Таиланде',
    subtitle: 'Расчёт по сегодняшнему курсу из биржевого блока (от 2 человек учитывается общий номер)',
    regionLabel: 'Регион / остров',
    styleLabel: 'Стиль поездки / проживания',
    daysLabel: 'Дней',
    personsLabel: 'Человек',
    currencyLabel: 'Валюта',
    styles: {
      budget: 'Эконом / бэкпэкер',
      midrange: 'Комфорт / средний класс',
      boutique: 'Бутик / премиум',
      expat_monthly: 'Экспат / долгосрочно (кондо)',
    },
    dailyTotalLabel: 'Бюджет в день',
    grandTotalLabel: (d, p) => `Итого (${d} дн. · ${p} чел.)`,
    categories: {
      accommodation: 'Жильё',
      food: 'Еда и напитки',
      transport: 'Местный транспорт',
      leisure: 'Экскурсии и досуг',
    },
    benchmarksTitle: 'Типичные цены на месте:',
    benchmarks: ['Уличная еда ~70 ฿', 'Тайский массаж 1 ч ~300 ฿', 'Байк / день ~250 ฿', 'Кофе со льдом ~85 ฿'],
    disclaimer: 'Ориентировочный расчёт без перелёта и страховки; в высокий сезон цены могут меняться.',
  },
  zh: {
    heading: '泰国旅行预算与生活成本计算器',
    subtitle: '按今日财经版实时汇率换算（每2人自动按合住一间客房估算）',
    regionLabel: '地区 / 海岛',
    styleLabel: '出行 / 旅居档次',
    daysLabel: '天数',
    personsLabel: '人数',
    currencyLabel: '币种',
    styles: {
      budget: '经济 / 背包客',
      midrange: '舒适 / 中端度假',
      boutique: '精品 / 高端酒店',
      expat_monthly: '旅居 / 长租公寓',
    },
    dailyTotalLabel: '预估每日花费',
    grandTotalLabel: (d, p) => `总预算（${d} 天 · ${p} 人）`,
    categories: {
      accommodation: '住宿',
      food: '餐饮',
      transport: '当地交通',
      leisure: '游玩与杂费',
    },
    benchmarksTitle: '当地常见参考价：',
    benchmarks: ['街头简餐 ~70 ฿', '泰式按摩1小时 ~300 ฿', '租摩托/天 ~250 ฿', '冰咖啡 ~85 ฿'],
    disclaimer: '估算不含往返国际机票与旅行保险，旺季热门海滩价格可能有所浮动。',
  },
  fr: {
    heading: 'Calculateur budget voyage & coût de la vie en Thaïlande',
    subtitle: 'Calculé avec les taux de change du jour (chambre partagée par tranche de 2 personnes)',
    regionLabel: 'Région / Île',
    styleLabel: 'Style de séjour',
    daysLabel: 'Jours',
    personsLabel: 'Personnes',
    currencyLabel: 'Devise',
    styles: {
      budget: 'Routard / Économique',
      midrange: 'Confort / Milieu de gamme',
      boutique: 'Boutique / Haut de gamme',
      expat_monthly: 'Expat / Long séjour (condo)',
    },
    dailyTotalLabel: 'Budget journalier estimé',
    grandTotalLabel: (d, p) => `Budget total (${d} j · ${p} pers.)`,
    categories: {
      accommodation: 'Hébergement',
      food: 'Repas & boissons',
      transport: 'Transports locaux',
      leisure: 'Loisirs & sorties',
    },
    benchmarksTitle: 'Repères de prix sur place :',
    benchmarks: ['Plat de rue ~70 ฿', 'Massage thaï 1 h ~300 ฿', 'Scooter / jour ~250 ฿', 'Café glacé ~85 ฿'],
    disclaimer: 'Estimation indicative hors vols internationaux et assurance ; les tarifs de haute saison varient selon les zones.',
  },
  es: {
    heading: 'Calculadora de presupuesto de viaje y vida en Tailandia',
    subtitle: 'Calculado con el tipo de cambio de hoy (comparte habitación cada 2 personas)',
    regionLabel: 'Región / Isla',
    styleLabel: 'Estilo de viaje / estancia',
    daysLabel: 'Días',
    personsLabel: 'Personas',
    currencyLabel: 'Moneda',
    styles: {
      budget: 'Mochilero / Económico',
      midrange: 'Confort / Gama media',
      boutique: 'Boutique / Alta gama',
      expat_monthly: 'Expat / Larga estancia',
    },
    dailyTotalLabel: 'Presupuesto diario estimado',
    grandTotalLabel: (d, p) => `Total estimado (${d} días · ${p} pers.)`,
    categories: {
      accommodation: 'Alojamiento',
      food: 'Comida y bebida',
      transport: 'Transporte local',
      leisure: 'Ocio y excursiones',
    },
    benchmarksTitle: 'Precios típicos de referencia:',
    benchmarks: ['Comida callejera ~70 ฿', 'Masaje tailandés 1 h ~300 ฿', 'Moto / día ~250 ฿', 'Café helado ~85 ฿'],
    disclaimer: 'Estimación orientativa sin vuelos internacionales ni seguro; las tarifas en temporada alta pueden variar.',
  },
  it: {
    heading: 'Calcolatore budget di viaggio e costo della vita in Thailandia',
    subtitle: 'Calcolato con i cambi odierni della sezione Mercati (stanza condivisa ogni 2 persone)',
    regionLabel: 'Regione / Isola',
    styleLabel: 'Stile di viaggio / soggiorno',
    daysLabel: 'Giorni',
    personsLabel: 'Persone',
    currencyLabel: 'Valuta',
    styles: {
      budget: 'Zaino in spalla / Economico',
      midrange: 'Comfort / Fascia media',
      boutique: 'Boutique / Fascia alta',
      expat_monthly: 'Expat / Lungo soggiorno (condo)',
    },
    dailyTotalLabel: 'Budget giornaliero stimato',
    grandTotalLabel: (d, p) => `Totale stimato (${d} giorni · ${p} pers.)`,
    categories: {
      accommodation: 'Alloggio',
      food: 'Cibo e bevande',
      transport: 'Trasporti locali',
      leisure: 'Svago ed escursioni',
    },
    benchmarksTitle: 'Prezzi tipici di riferimento:',
    benchmarks: ['Piatto street food ~70 ฿', 'Massaggio thai 1 h ~300 ฿', 'Scooter / giorno ~250 ฿', 'Caffè freddo ~85 ฿'],
    disclaimer: 'Stima indicativa esclusi voli internazionali e assicurazione; le tariffe in alta stagione possono variare.',
  },
};
