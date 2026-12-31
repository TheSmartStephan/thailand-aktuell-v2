import type { LangCode, RubricId } from '../data/types';
import {
  THAILAND_ISLAND_PATHS,
  THAILAND_MAINLAND_PATH,
  THAILAND_MAP_VIEWBOX,
} from './thailandMap';

export type WeatherRadarHubId =
  | 'bangkok'
  | 'pattaya'
  | 'koh-samui'
  | 'koh-chang'
  | 'phuket'
  | 'chiang-mai'
  | 'isaan';

export type WeatherAlertSeverity = 'normal' | 'advisory' | 'warning' | 'severe';

export type SatelliteLayerId = 'clouds' | 'precip' | 'wind';

export interface WeatherRadarHub {
  id: WeatherRadarHubId;
  rubricId: Extract<RubricId, WeatherRadarHubId>;
  lat: number;
  lon: number;
  /** Coordinates in THAILAND_MAP_VIEWBOX (0 0 380 560) */
  mapX: number;
  mapY: number;
  labelAnchor: 'start' | 'middle' | 'end';
  labelDx: number;
  labelDy: number;
  names: Record<LangCode, string>;
  defaultSeverity: WeatherAlertSeverity;
  defaultTempC: number;
  defaultCloudPct: number;
  defaultRainPct: number;
  defaultRainMm: number;
  defaultWindKmh: number;
  defaultGustKmh: number;
  defaultWaveM: number | null;
  defaultAlertTitle: Record<LangCode, string>;
  defaultAlertDetail: Record<LangCode, string>;
  defaultSafetyTip: Record<LangCode, string>;
}

export interface LiveHubObservation {
  hubId: WeatherRadarHubId;
  tempC: number;
  cloudPct: number;
  rainMm: number;
  rainPct: number;
  windKmh: number;
  gustKmh: number;
  waveM: number | null;
  weatherCode: number;
  severity: WeatherAlertSeverity;
  alertTitle: string;
  alertDetail: string;
  safetyTip: string;
  observedAtIso: string;
}

export interface SatelliteCloudCell {
  id: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rotation: number;
  opacity: number;
  kind: 'thin' | 'dense' | 'storm';
  rainIntensity?: 'light' | 'moderate' | 'heavy';
}

export interface SatelliteTimeFrame {
  index: number;
  offsetHours: number;
  labels: Record<LangCode, string>;
}

export interface WeatherSatelliteUiLabels {
  sectionKicker: string;
  sectionTitle: string;
  sourceEditorialLabel: string;
  sourceLiveLabel: string;
  collapseLabel: string;
  expandLabel: string;
  layerCloudsLabel: string;
  layerPrecipLabel: string;
  layerWindLabel: string;
  playLabel: string;
  pauseLabel: string;
  timelineLabel: string;
  liveRefreshLabel: string;
  liveLoadingLabel: string;
  liveConsentHint: string;
  liveErrorLabel: string;
  liveTileBadge: string;
  severityLabels: Record<WeatherAlertSeverity, string>;
  alertsHeading: string;
  allHubsSummaryLabel: (warnings: number, advisories: number, calm: number) => string;
  metricCloud: string;
  metricWind: string;
  metricRain: string;
  metricWaves: string;
  metricNoWaves: string;
  safetyHeading: string;
  jumpToRubricLabel: (hubName: string) => string;
  tmdHotlineLabel: string;
  mapAriaLabel: string;
  legendThinCloud: string;
  legendDenseCloud: string;
  legendStormCore: string;
  legendMonsoonFlow: string;
}

export const SATELLITE_MAP_VIEWBOX = THAILAND_MAP_VIEWBOX;
export const SATELLITE_MAINLAND_PATH = THAILAND_MAINLAND_PATH;
export const SATELLITE_ISLAND_PATHS = THAILAND_ISLAND_PATHS;

export const SATELLITE_LAYERS: readonly SatelliteLayerId[] = ['clouds', 'precip', 'wind'] as const;

export const SATELLITE_TIME_FRAMES: readonly SatelliteTimeFrame[] = [
  {
    index: 0,
    offsetHours: -3,
    labels: {
      de: '−3 Std.',
      th: '−3 ชม.',
      en: '−3h',
      ru: '−3 ч',
      zh: '−3小时',
      fr: '−3 h',
      es: '−3 h',
      it: '−3 h',
    },
  },
  {
    index: 1,
    offsetHours: -2,
    labels: {
      de: '−2 Std.',
      th: '−2 ชม.',
      en: '−2h',
      ru: '−2 ч',
      zh: '−2小时',
      fr: '−2 h',
      es: '−2 h',
      it: '−2 h',
    },
  },
  {
    index: 2,
    offsetHours: -1,
    labels: {
      de: '−1 Std.',
      th: '−1 ชม.',
      en: '−1h',
      ru: '−1 ч',
      zh: '−1小时',
      fr: '−1 h',
      es: '−1 h',
      it: '−1 h',
    },
  },
  {
    index: 3,
    offsetHours: 0,
    labels: {
      de: 'Jetzt',
      th: 'ล่าสุด',
      en: 'Now',
      ru: 'Сейчас',
      zh: '当前',
      fr: 'Maint.',
      es: 'Ahora',
      it: 'Ora',
    },
  },
  {
    index: 4,
    offsetHours: 1,
    labels: {
      de: '+1 Std.',
      th: '+1 ชม.',
      en: '+1h',
      ru: '+1 ч',
      zh: '+1小时',
      fr: '+1 h',
      es: '+1 h',
      it: '+1 h',
    },
  },
  {
    index: 5,
    offsetHours: 3,
    labels: {
      de: '+3 Std.',
      th: '+3 ชม.',
      en: '+3h',
      ru: '+3 ч',
      zh: '+3小时',
      fr: '+3 h',
      es: '+3 h',
      it: '+3 h',
    },
  },
];

/**
 * All 7 regional Thailand hubs (Bangkok, Pattaya, Koh Samui, Koh Chang, Phuket, Chiang Mai, Isaan).
 * Default readings and advisories match official Thai Meteorological Department (TMD)
 * daily bulletin & New Year cold-snap outlook for 31 December 2026, and upgrade live on click.
 */
export const WEATHER_RADAR_HUBS: readonly WeatherRadarHub[] = [
  {
    id: 'bangkok',
    rubricId: 'bangkok',
    lat: 13.7563,
    lon: 100.5018,
    mapX: 167,
    mapY: 255,
    labelAnchor: 'end',
    labelDx: -11,
    labelDy: 4,
    names: {
      de: 'Bangkok',
      th: 'กรุงเทพฯ',
      en: 'Bangkok',
      ru: 'Бангкок',
      zh: '曼谷',
      fr: 'Bangkok',
      es: 'Bangkok',
      it: 'Bangkok',
    },
    defaultSeverity: 'warning',
    defaultTempC: 33,
    defaultCloudPct: 24,
    defaultRainPct: 5,
    defaultRainMm: 0,
    defaultWindKmh: 6,
    defaultGustKmh: 12,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'PM2.5-Smogwarnung: Alle 50 Bezirke belastet (Ø 58,6 · Pathum Wan 75,3 µg/m³)',
      th: 'เตือนภัยฝุ่น PM2.5 เกินค่ามาตรฐานครบ 50 เขต (เฉลี่ย 58.6 · ปทุมวัน 75.3 µg/m³)',
      en: 'PM2.5 Smog Warning: All 50 Districts Exceed Safe Limit (Avg 58.6 · Pathum Wan 75.3 µg/m³)',
      ru: 'Тревога PM2.5: все 50 районов выше нормы (ср. 58,6 · Патхумван 75,3 мкг/м³)',
      zh: 'PM2.5雾霾预警：曼谷50区全面超标（均值58.6 · 巴吞旺75.3 µg/m³）',
      fr: 'Alerte smog PM2.5 : les 50 districts en alerte (moy. 58,6 · Pathum Wan 75,3 µg/m³)',
      es: 'Alerta smog PM2.5: los 50 distritos sobre el límite (media 58,6 · Pathum Wan 75,3 µg/m³)',
      it: 'Allerta smog PM2.5: tutti i 50 distretti oltre soglia (media 58,6 · Pathum Wan 75,3 µg/m³)',
    },
    defaultAlertDetail: {
      de: 'BMA & TMD (31.12.): Stagnierende Luft am Silvestermorgen lässt die Feinstaubwerte in allen 50 Bezirken über den Grenzwert (37,5 µg/m³) schnellen; Pathum Wan liegt mit 75,3 µg/m³ im roten Bereich. Tagsüber trocken bis 33 °C.',
      th: 'กทม. และกรมอุตุฯ (31 ธ.ค.): อากาศปิดเช้าวันสิ้นปีดันค่า PM2.5 เกินมาตรฐาน (37.5 µg/m³) ครบทั้ง 50 เขต โดยปทุมวันพุ่งเข้าโซนสีแดง 75.3 µg/m³ กลางวันแดดร้อนแห้ง 33 °C',
      en: 'BMA & TMD (31 Dec): stagnant NYE air pushes PM2.5 past the 37.5 µg/m³ threshold across all 50 districts, with Pathum Wan hitting red-zone 75.3 µg/m³. Dry 33 °C afternoon before Jan 2 winds clear the haze.',
      ru: 'BMA и TMD (31.12): застойный воздух 31 декабря поднял PM2.5 выше порога 37,5 мкг/м³ во всех 50 районах; Патхумван достиг красной зоны 75,3 мкг/м³. Днём сухо до 33 °C.',
      zh: '曼谷市政与气象局（12月31日）：跨年清晨空气静稳，全市50区PM2.5全部超37.5 µg/m³安全线，巴吞旺区飙升至75.3 µg/m³红警，白天干燥33 °C。',
      fr: 'BMA & TMD (31 déc.) : l’air stagnant fait dépasser le seuil de 37,5 µg/m³ aux 50 districts, Pathum Wan atteignant la zone rouge à 75,3 µg/m³. Après-midi sec à 33 °C.',
      es: 'BMA y TMD (31 dic.): el aire estancado dispara el PM2.5 por encima de 37,5 µg/m³ en los 50 distritos, con Pathum Wan en zona roja (75,3 µg/m³). Tarde seca de 33 °C.',
      it: 'BMA e TMD (31 dic.): aria stagnante spinge il PM2.5 oltre 37,5 µg/m³ in tutti i 50 distretti, con Pathum Wan in zona rossa a 75,3 µg/m³. Pomeriggio asciutto a 33 °C.',
    },
    defaultSafetyTip: {
      de: 'Für Open-Air-Countdowns am CentralwOrld, ICONSIAM und One Bangkok eine N95-/PM2.5-Maske einpacken und BTS/MRT bis 02:00–02:45 Uhr nutzen.',
      th: 'พกหน้ากากป้องกัน PM2.5/N95 เมื่อร่วมงานเคาท์ดาวน์กลางแจ้ง และเดินทางด้วย BTS/MRT ที่ขยายเวลาถึง 02:00–02:45 น.',
      en: 'Pack an N95/PM2.5 mask for outdoor countdowns at CentralwOrld, ICONSIAM, or One Bangkok and use extended BTS/MRT rail through 02:00–02:45 AM.',
      ru: 'Возьмите маску N95/PM2.5 на уличные концерты у CentralwOrld и ICONSIAM и пользуйтесь BTS/MRT до 02:00–02:45.',
      zh: '参加中央世界、暹罗天地或One Bangkok户外跨年建议佩戴N95/PM2.5口罩，并优先搭乘延长运营至凌晨2:00–2:45的BTS/MRT。',
      fr: 'Emportez un masque N95/PM2.5 pour les réveillons en plein air et privilégiez le BTS/MRT prolongé jusqu’à 2h00–2h45.',
      es: 'Lleve mascarilla N95/PM2.5 a los escenarios al aire libre y use el BTS/MRT con horario ampliado hasta las 02:00–02:45.',
      it: 'Portate una mascherina N95/PM2.5 agli eventi all’aperto e usate BTS/MRT con servizio esteso fino alle 02:00–02:45.',
    },
  },
  {
    id: 'pattaya',
    rubricId: 'pattaya',
    lat: 12.9236,
    lon: 100.8825,
    mapX: 179,
    mapY: 282,
    labelAnchor: 'end',
    labelDx: -11,
    labelDy: 6,
    names: {
      de: 'Pattaya',
      th: 'พัทยา',
      en: 'Pattaya',
      ru: 'Паттайя',
      zh: '芭堤雅',
      fr: 'Pattaya',
      es: 'Pattaya',
      it: 'Pattaya',
    },
    defaultSeverity: 'normal',
    defaultTempC: 32,
    defaultCloudPct: 12,
    defaultRainPct: 5,
    defaultRainMm: 0,
    defaultWindKmh: 11,
    defaultGustKmh: 19,
    defaultWaveM: 0.7,
    defaultAlertTitle: {
      de: 'Sonniges Silvester (32°/23°C) · spiegelglatte See (<1 m) für Feuerwerksponton',
      th: 'ส่งท้ายปีแดดดี (32°/23°C) · ทะเลสงบ (<1 ม.) เหมาะจุดพลุกลางอ่าว',
      en: 'Sunny NYE (32°/23°C) · Calm Seas (<1 m) for Offshore Fireworks Barge',
      ru: 'Солнечный 31.12 (32°/23°C) · море <1 м для баржи с салютом',
      zh: '晴朗跨年夜（32°/23°C）· 浪高不足1米，海上烟花绝佳',
      fr: 'Réveillon ensoleillé (32°/23°C) · mer calme (<1 m) pour le feu d’artifice',
      es: 'Nochevieja soleada (32°/23°C) · mar calma (<1 m) para los fuegos artificiales',
      it: 'San Silvestro col sole (32°/23°C) · mare calmo (<1 m) per i fuochi in baia',
    },
    defaultAlertDetail: {
      de: 'TMD Ostküste (31.12.): Ideales Silvesterwetter bei 32 °C / 23 °C, trocken (5 % Regen) und ruhiger See unter 1 m für den Feuerwerksponton vor Central Pattaya Beach und die Überfahrten nach Koh Larn.',
      th: 'กรมอุตุฯ ฝั่งตะวันออก (31 ธ.ค.): อากาศดีเยี่ยม 32/23 °C แดดจ้า โอกาสฝน 5% คลื่นต่ำกว่า 1 ม. เอื้อต่อเรือยิงพลุหน้าหาดพัทยากลางและเรือไปเกาะล้าน',
      en: 'TMD Eastern Seaboard (31 Dec): prime NYE weather at 32 °C / 23 °C, dry skies (5% rain), and calm sub-1 m seas for Central Pattaya’s offshore fireworks barge and Koh Larn ferries.',
      ru: 'TMD Восточное побережье (31.12): идеальная погода 32/23 °C, сухо (5 % дождя), волны ниже 1 м для фейерверка у Центрального пляжа и паромов на Ко Лан.',
      zh: '东海岸气象局（12月31日）：绝佳跨年气候32/23 °C、干燥（降水5%）、海浪不足1米，保障中部海滩海上烟花驳船及格兰岛渡轮顺畅运行。',
      fr: 'TMD Côte Est (31 déc.) : conditions rêvées à 32/23 °C, ciel sec (5 % pluie) et mer sous 1 m pour le feu d’artifice au large et Koh Larn.',
      es: 'TMD Costa Este (31 dic.): condiciones inmejorables de 32/23 °C, tiempo seco (5 % lluvia) y mar por debajo de 1 m para la barcaza pirotécnica y Koh Larn.',
      it: 'TMD Costa Orientale (31 dic.): meteo perfetto a 32/23 °C, clima asciutto (5 % pioggia) e mare sotto 1 m per i fuochi al largo e Koh Larn.',
    },
    defaultSafetyTip: {
      de: 'Drohnenverbot rund um Beach Road und Koh Larn beachten und für die Rückfahrt nach Mitternacht Fußwege oder Songthaews einplanen.',
      th: 'งดบินโดรนรอบหาดพัทยาและเกาะล้าน และวางแผนเดินเท้าหรือขึ้นรถสองแถวหลังเที่ยงคืน',
      en: 'Observe the strict drone ban around Beach Road & Koh Larn and plan to walk or use songthaews after midnight.',
      ru: 'Соблюдайте запрет на дроны у Бич-роуд и Ко Лана; после полуночи удобнее идти пешком или на сонгтэо.',
      zh: '海滩路与格兰岛跨年区严禁放飞无人机，零点散场建议步行或乘双条车。',
      fr: 'Respectez l’interdiction de drones autour de Beach Road et Koh Larn et privilégiez la marche après minuit.',
      es: 'Respete la prohibición de drones en Beach Road y Koh Larn y camine o use songthaews tras la medianoche.',
      it: 'Rispettate il divieto di droni tra Beach Road e Koh Larn e rientrate a piedi o in songthaew dopo mezzanotte.',
    },
  },
  {
    id: 'koh-samui',
    rubricId: 'koh-samui',
    lat: 9.512,
    lon: 100.0136,
    mapX: 154,
    mapY: 397,
    labelAnchor: 'start',
    labelDx: 11,
    labelDy: 4,
    names: {
      de: 'Koh Samui',
      th: 'เกาะสมุย',
      en: 'Koh Samui',
      ru: 'Ко Самуи',
      zh: '苏梅岛',
      fr: 'Koh Samui',
      es: 'Koh Samui',
      it: 'Koh Samui',
    },
    defaultSeverity: 'advisory',
    defaultTempC: 30,
    defaultCloudPct: 36,
    defaultRainPct: 15,
    defaultRainMm: 0,
    defaultWindKmh: 15,
    defaultGustKmh: 26,
    defaultWaveM: 1.3,
    defaultAlertTitle: {
      de: 'Golf-Dünung beruhigt (1–1,5 m) für Silvester · ab 02.01. neue Regenschauer',
      th: 'คลื่นอ่าวไทยสงบขึ้น (1–1.5 ม.) รับคืนเคาท์ดาวน์ · 2 ม.ค. เฝ้าระวังฝนเพิ่ม',
      en: 'Gulf Swell Calms (1–1.5 m) for NYE · Localized Rain Watch Returning Jan 2',
      ru: 'Зыбь в заливе стихла (1–1,5 м) к 31.12 · со 2 января снова дожди',
      zh: '跨年夜涌浪回落（1–1.5米）· 1月2日起局部降雨再临',
      fr: 'Houle apaisée (1–1,5 m) pour le 31 · retour des pluies dès le 2 janv.',
      es: 'Oleaje calmado (1–1,5 m) para Nochevieja · aviso de lluvias desde el 2 ene.',
      it: 'Onda placata (1–1,5 m) per San Silvestro · nuove piogge dal 2 gen.',
    },
    defaultAlertDetail: {
      de: 'TMD Südostküste (31.12.): Die See im Golf beruhigt sich rechtzeitig für Silvester auf 1–1,5 m bei 30 °C / 24 °C (15 % Schauer). Ab 2. Januar bringt der neu auffrischende Nordostmonsun wieder kräftigere Küstenschauer.',
      th: 'กรมอุตุฯ ภาคใต้ฝั่งตะวันออก (31 ธ.ค.): คลื่นอ่าวไทยลดเหลือ 1–1.5 ม. ทันคืนสิ้นปี อุณหภูมิ 30/24 °C (ฝน 15%) แต่ตั้งแต่วันที่ 2 ม.ค. ลมมรสุมจะพัดฝนกลับมาตกหนักบางแห่ง',
      en: 'TMD Gulf Coast (31 Dec): sea conditions ease to 1–1.5 m in time for Chaweng NYE parties at 30 °C / 24 °C (15% shower risk), before strengthening NE monsoon winds renew localized rain from Jan 2.',
      ru: 'TMD Юго-Восток (31.12): море стихло до 1–1,5 м к празднику на Чавенге (30/24 °C, дождь 15 %), но со 2 января муссон вернёт локальные ливни.',
      zh: '泰国湾气象局（12月31日）：海浪降至1–1.5米，保障查汶跨年派对（30/24 °C，降雨15%）；1月2日起东北季风再度带来局地降雨。',
      fr: 'TMD Golfe (31 déc.) : mer apaisée à 1–1,5 m pour les fêtes de Chaweng (30/24 °C, 15 % averse), avant le retour d’averses locales dès le 2 janvier.',
      es: 'TMD Golfo (31 dic.): el mar cede a 1–1,5 m para Chaweng (30/24 °C, 15 % lluvia), antes de que el monzón reactive chubascos locales el 2 de enero.',
      it: 'TMD Golfo (31 dic.): mare calato a 1–1,5 m per le feste a Chaweng (30/24 °C, 15 % rovesci), prima del ritorno di piogge locali dal 2 gennaio.',
    },
    defaultSafetyTip: {
      de: 'Nach dem tödlichen Motorradunfall in Bo Phut auf der Ringstraße besonders defensiv fahren und Bootsausflüge für den 2. Januar flexibel planen.',
      th: 'ขับขี่รถจักรยานยนต์บนถนนรอบเกาะด้วยความระมัดระวังสูงสุดหลังเหตุสลดที่บ่อผุด และเผื่อแผนสำรองหากออกเรือวันที่ 2 ม.ค.',
      en: 'Ride with extra caution on the Ring Road after Bo Phut’s fatal crash, and keep boat itineraries flexible for Jan 2.',
      ru: 'Будьте предельно осторожны на кольцевой дороге после ДТП в Бопхуте и учитывайте дожди 2 января при бронировании лодок.',
      zh: '波普区致命摩托事故后环岛骑行务必减速佩戴头盔，1月2日出海行程请保持弹性。',
      fr: 'Redoublez de prudence en scooter sur la Ring Road après l’accident de Bo Phut et gardez vos sorties mer souples le 2 janv.',
      es: 'Extreme la precaución en moto en la Ring Road tras el accidente de Bo Phut y flexibilice salidas en barco el 2 ene.',
      it: 'Massima prudenza in scooter sulla Ring Road dopo l’incidente di Bo Phut e programmi flessibili in barca per il 2 gennaio.',
    },
  },
  {
    id: 'koh-chang',
    rubricId: 'koh-chang',
    lat: 12.0613,
    lon: 102.3333,
    mapX: 224,
    mapY: 311,
    labelAnchor: 'start',
    labelDx: 11,
    labelDy: 4,
    names: {
      de: 'Koh Chang',
      th: 'เกาะช้าง',
      en: 'Koh Chang',
      ru: 'Ко Чанг',
      zh: '象岛',
      fr: 'Koh Chang',
      es: 'Koh Chang',
      it: 'Koh Chang',
    },
    defaultSeverity: 'advisory',
    defaultTempC: 31,
    defaultCloudPct: 14,
    defaultRainPct: 5,
    defaultRainMm: 0,
    defaultWindKmh: 12,
    defaultGustKmh: 21,
    defaultWaveM: 0.7,
    defaultAlertTitle: {
      de: 'Sonnig (31°/23°C) · 1,5-km-Fährstau in Ao Thammachat (2 Fähren in Wartung)',
      th: 'แดดดี (31°/23°C) · คิวเฟอร์รี่อ่าวธรรมชาติยาว 1.5 กม. (เรือซ่อมบำรุง 2 ลำ)',
      en: 'Sunny (31°/23°C) · 1.5 km Ferry Queue at Ao Thammachat (2 Ferries in Maintenance)',
      ru: 'Солнечно (31°/23°C) · очередь 1,5 км в Ао Тхаммачат (2 парома в ремонте)',
      zh: '晴朗（31°/23°C）· 奥塔玛查码头排队1.5公里（2艘渡轮检修）',
      fr: 'Ensoleillé (31°/23°C) · 1,5 km d’attente à Ao Thammachat (2 ferries en maintenance)',
      es: 'Soleado (31°/23°C) · cola de 1,5 km en Ao Thammachat (2 ferris en mantenimiento)',
      it: 'Soleggiato (31°/23°C) · coda di 1,5 km ad Ao Thammachat (2 traghetti in manutenzione)',
    },
    defaultAlertDetail: {
      de: 'TMD & Hafenamt Trat (31.12.): Trockenes, sonniges Traumwetter (31 °C / 23 °C, 5 % Regen) und glatte Westbuchten. Da 2 von 5 Autofähren gewartet werden, stauen sich Pkw am Pier Ao Thammachat auf 1,5 km.',
      th: 'กรมอุตุฯ และเจ้าท่าตราด (31 ธ.ค.): อากาศแห้งแดดสวย 31/23 °C ฝน 5% ชายหาดฝั่งตะวันตกสงบ แต่เรือเฟอร์รี่เข้าซ่อม 2 จาก 5 ลำ ทำให้คิวรถยาว 1.5 กม.',
      en: 'TMD & Trat Marine Office (31 Dec): dry sunny skies (31 °C / 23 °C, 5% rain) and calm west bays, while sudden maintenance on 2 of 5 car ferries creates a 1.5-km vehicle queue at Ao Thammachat.',
      ru: 'TMD и порт Трата (31.12): сухое солнце 31/23 °C и тихие бухты, но из-за ремонта 2 из 5 паромов очередь машин в Ао Тхаммачат растянулась на 1,5 км.',
      zh: '达叻气象与港务局（12月31日）：晴朗干燥（31/23 °C）、西岸平静；因5艘汽车渡轮中有2艘临时检修，奥塔玛查码头排起1.5公里车龙。',
      fr: 'TMD & Port de Trat (31 déc.) : soleil sec (31/23 °C) et baies calmes, mais la maintenance de 2 ferries sur 5 provoque 1,5 km de file à Ao Thammachat.',
      es: 'TMD y Capitanía de Trat (31 dic.): sol seco (31/23 °C) y bahías calmas, pero el mantenimiento de 2 de 5 ferris genera 1,5 km de cola en Ao Thammachat.',
      it: 'TMD e Capitaneria di Trat (31 dic.): sole asciutto (31/23 °C) e baie calme, ma la manutenzione di 2 traghetti su 5 crea 1,5 km di coda ad Ao Thammachat.',
    },
    defaultSafetyTip: {
      de: 'Extra-Puffer für Fähr- und Katamaran-Transfers (Laem Sok) einplanen; Drängler werden von der Polizei streng ans Ende der Schlange verwiesen.',
      th: 'เผื่อเวลาต่อคิวเฟอร์รี่และเรือสปีดโบ๊ทท่าแหลมศอก ตำรวจกวดขันไม่ให้แซงคิวอย่างเคร่งครัด',
      en: 'Allow generous buffer time for Ao Thammachat and Laem Sok piers; police strictly send queue-jumpers to the back of the line.',
      ru: 'Закладывайте запас времени на паромы Ао Тхаммачат и Лаем Сок — полиция строго возвращает объезжающих в конец очереди.',
      zh: '前往奥塔玛查及莱姆索克码头请预留充足候船时间，警方严查插队车辆。',
      fr: 'Prévoyez une large marge aux embarcadères d’Ao Thammachat et Laem Sok ; la police renvoie les resquilleurs en fin de file.',
      es: 'Prevea tiempo extra en Ao Thammachat y Laem Sok; la policía devuelve al final de la fila a quien se cuele.',
      it: 'Calcolate ampio margine ai moli di Ao Thammachat e Laem Sok; la polizia rimanda in coda chi tenta di sorpassare.',
    },
  },
  {
    id: 'phuket',
    rubricId: 'phuket',
    lat: 7.8804,
    lon: 98.3923,
    mapX: 101,
    mapY: 451,
    labelAnchor: 'end',
    labelDx: -11,
    labelDy: 4,
    names: {
      de: 'Phuket',
      th: 'ภูเก็ต',
      en: 'Phuket',
      ru: 'Пхукет',
      zh: '普吉岛',
      fr: 'Phuket',
      es: 'Phuket',
      it: 'Phuket',
    },
    defaultSeverity: 'normal',
    defaultTempC: 32,
    defaultCloudPct: 30,
    defaultRainPct: 20,
    defaultRainMm: 0.2,
    defaultWindKmh: 12,
    defaultGustKmh: 22,
    defaultWaveM: 1.0,
    defaultAlertTitle: {
      de: 'Warm & meist sonnig (32°/25°C) · ruhige Andamanensee für Old Town & Patong',
      th: 'อบอุ่นแดดดี (32°/25°C) · ทะเลอันดามันสงบ เหมาะเคาท์ดาวน์เมืองเก่าและป่าตอง',
      en: 'Warm & Mostly Sunny (32°/25°C) · Calm Andaman Seas for Old Town & Patong NYE',
      ru: 'Тепло и солнечно (32°/25°C) · спокойное море для праздников в Патонге',
      zh: '温暖多晴（32°/25°C）· 安达曼海平稳，适宜老城与芭东跨年',
      fr: 'Chaud et ensoleillé (32°/25°C) · mer d’Andaman calme pour Old Town & Patong',
      es: 'Cálido y soleado (32°/25°C) · mar de Andamán calma para Old Town y Patong',
      it: 'Caldo e soleggiato (32°/25°C) · mare calmo per i palchi di Old Town e Patong',
    },
    defaultAlertDetail: {
      de: 'TMD Phuket (31.12.): Warmes, überwiegend sonniges Silvesterwetter bei 32 °C / 25 °C (nur 20 % kurzer Schauer) und entspannter Andamanensee um 1 m.',
      th: 'กรมอุตุฯ ภูเก็ต (31 ธ.ค.): อากาศอบอุ่นแดดดีเป็นส่วนใหญ่ 32/25 °C โอกาสฝนสั้นๆ เพียง 20% คลื่นอันดามันสงบราว 1 ม.',
      en: 'TMD Phuket (31 Dec): warm, mostly sunny NYE weather at 32 °C / 25 °C with just a 20% brief-shower chance and smooth 1 m Andaman seas.',
      ru: 'TMD Пхукет (31.12): тёплый солнечный канун Нового года 32/25 °C (лишь 20 % краткого дождя) и спокойное море около 1 м.',
      zh: '普吉气象局（12月31日）：跨年温暖多晴32/25 °C，短雨概率仅20%，安达曼海浪平稳约1米。',
      fr: 'TMD Phuket (31 déc.) : temps chaud et ensoleillé à 32/25 °C (20 % risque d’averse) et mer d’Andaman calme autour de 1 m.',
      es: 'TMD Phuket (31 dic.): ambiente cálido y mayormente soleado de 32/25 °C (20 % chubasco) y mar de Andamán tranquilo de 1 m.',
      it: 'TMD Phuket (31 dic.): clima caldo e prevalenza di sole a 32/25 °C (20 % rovesci) con mare delle Andamane calmo su 1 m.',
    },
    defaultSafetyTip: {
      de: 'Rund um Bangla Square und die Chartered-Bank-Kreuzung in Old Town Helm tragen und Verkehrsänderungen am Abend beachten.',
      th: 'สวมหมวกนิรภัยทุกครั้งและเช็กเส้นทางเลี่ยงรถติดรอบแยกธนาคารชาร์เตอร์ดและบางลา สแควร์',
      en: 'Always wear a helmet and allow extra time around evening closures near Chartered Bank Intersection and Bangla Square.',
      ru: 'Всегда надевайте шлем и учитывайте вечерние перекрытия у Бангла-сквер и Старого города.',
      zh: '夜间骑行请务必佩戴头盔，并避开老城渣打银行路口与芭东邦古拉广场周边晚间管制路段。',
      fr: 'Portez toujours le casque et anticipez les déviations du soir autour de Bangla Square et d’Old Town.',
      es: 'Use casco en todo momento y prevea cortes nocturnos cerca de Bangla Square y Old Town.',
      it: 'Indossate sempre il casco e considerate le chiusure serali attorno a Bangla Square e Old Town.',
    },
  },
  {
    id: 'chiang-mai',
    rubricId: 'chiang-mai',
    lat: 18.7883,
    lon: 98.9853,
    mapX: 120,
    mapY: 87,
    labelAnchor: 'start',
    labelDx: 11,
    labelDy: 4,
    names: {
      de: 'Chiang Mai',
      th: 'เชียงใหม่',
      en: 'Chiang Mai',
      ru: 'Чиангмай',
      zh: '清迈',
      fr: 'Chiang Mai',
      es: 'Chiang Mai',
      it: 'Chiang Mai',
    },
    defaultSeverity: 'advisory',
    defaultTempC: 30,
    defaultCloudPct: 14,
    defaultRainPct: 5,
    defaultRainMm: 0,
    defaultWindKmh: 7,
    defaultGustKmh: 14,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'TMD-Hinweis: Frischer Nebelmorgen (30°/17°C) · ab 02.01. Kältewelle (−3 bis −4 °C)',
      th: 'ประกาศกรมอุตุฯ: เช้าเย็นมีหมอก (30°/17°C) · 2 ม.ค. อุณหภูมิลดฮวบ 3–4 °C',
      en: 'TMD Advisory: Misty Dawn (30°/17°C) · Sharp −3 to −4 °C Cold Snap from Jan 2',
      ru: 'Сводка TMD: туманное утро (30°/17°C) · со 2 января похолодание на −3…−4 °C',
      zh: '气象局提示：晨雾清凉（30°/17°C）· 1月2日起强降温3–4 °C',
      fr: 'Avis TMD : Aube brumeuse (30°/17°C) · coup de froid de −3 à −4 °C dès le 2 janv.',
      es: 'Aviso TMD: Alba brumosa (30°/17°C) · desplome de −3 a −4 °C desde el 2 ene.',
      it: 'Avviso TMD: Alba fosca (30°/17°C) · brusco calo di −3/4 °C dal 2 gen.',
    },
    defaultAlertDetail: {
      de: 'TMD Nordthailand (31.12.): Frischer Morgen mit Talnebel (17 °C Chiang Mai, 14 °C Chiang Rai, 6–14 °C auf Gipfeln), sonnige 30 °C zu Silvester. Ab 2. Januar drückt eine kräftige Kaltfront die Temperaturen um 3–4 °C.',
      th: 'กรมอุตุฯ ภาคเหนือ (31 ธ.ค.): เช้าเย็นมีหมอก (เชียงใหม่ 17 °C เชียงราย 14 °C ยอดดอย 6–14 °C) กลางวัน 30 °C แต่วันที่ 2 ม.ค. ลมหนาวระลอกใหม่จะทำให้อุณหภูมิลดลง 3–4 °C',
      en: 'TMD North (31 Dec): crisp misty morning (17 °C Chiang Mai, 14 °C Chiang Rai, 6–14 °C on peaks) and sunny 30 °C NYE, followed by a sharp 3–4 °C drop starting Jan 2.',
      ru: 'TMD Север (31.12): свежее туманное утро (17 °C Чиангмай, 14 °C Чианграй, 6–14 °C в горах) и солнечные 30 °C 31 декабря, затем резкое похолодание на 3–4 °C со 2 января.',
      zh: '泰北气象局（12月31日）：清晨凉爽伴雾（清迈17 °C、清莱14 °C、山顶6–14 °C），跨年晴暖30 °C；1月2日起迎3–4 °C明显降温。',
      fr: 'TMD Nord (31 déc.) : matinée fraîche brumeuse (17 °C Chiang Mai, 14 °C Chiang Rai, 6–14 °C sur les sommets) et 30 °C au soleil, avant une baisse de 3–4 °C le 2 janvier.',
      es: 'TMD Norte (31 dic.): mañana fresca con niebla (17 °C Chiang Mai, 14 °C Chiang Rai, 6–14 °C en cumbres) y 30 °C soleados, antes de caer 3–4 °C el 2 de enero.',
      it: 'TMD Nord (31 dic.): mattina fresca con foschia (17 °C Chiang Mai, 14 °C Chiang Rai, 6–14 °C sulle vette) e 30 °C col sole, prima del calo di 3–4 °C dal 2 gennaio.',
    },
    defaultSafetyTip: {
      de: 'Für Doi Inthanon und Doi Suthep gelten Busverbote für große Reisebusse — lokale Songthaews nutzen und warme Jacke für den 2. Januar einpacken.',
      th: 'รถบัสขนาดใหญ่ห้ามขึ้นดอยอินทนนท์และดอยสุเทพ ให้ต่อรถสองแถวท้องถิ่นและเตรียมเสื้อกันหนาวรับวันที่ 2 ม.ค.',
      en: 'Large tour buses are banned from Doi Inthanon and Doi Suthep — transfer to local songthaews and pack warm layers for Jan 2.',
      ru: 'Большим автобусам въезд на Дой Интанон и Дой Сутеп запрещён — пересаживайтесь на местные сонгтэо и берите тёплые куртки ко 2 января.',
      zh: '大型旅游大巴禁入因他农山与素贴山，请换乘当地双条车，并为1月2日降温备好厚外套。',
      fr: 'Les grands cars sont interdits sur Doi Inthanon et Doi Suthep : empruntez les songthaews locaux et prévoyez des vêtements chauds pour le 2 janv.',
      es: 'Los autobuses grandes tienen prohibido subir a Doi Inthanon y Doi Suthep: use songthaews locales y lleve abrigo para el 2 ene.',
      it: 'I grandi pullman sono vietati su Doi Inthanon e Doi Suthep: usate i songthaew locali e portate capi caldi per il 2 gennaio.',
    },
  },
  {
    id: 'isaan',
    rubricId: 'isaan',
    lat: 16.4322,
    lon: 102.8236,
    mapX: 247,
    mapY: 172,
    labelAnchor: 'middle',
    labelDx: 0,
    labelDy: -11,
    names: {
      de: 'Isaan',
      th: 'อีสาน',
      en: 'Isaan',
      ru: 'Исан',
      zh: '伊桑地区',
      fr: 'Isaan',
      es: 'Isaan',
      it: 'Isaan',
    },
    defaultSeverity: 'advisory',
    defaultTempC: 32,
    defaultCloudPct: 8,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 9,
    defaultGustKmh: 18,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'Sonniges Silvester (32°/15°C) · TMD-Kältewarnung (−4 °C) ab 2. Januar',
      th: 'ส่งท้ายปีแดดดี (32°/15°C) · กรมอุตุฯ เตือนอีสานหนาวลงฮวบ −4 °C เริ่ม 2 ม.ค.',
      en: 'Sunny NYE (32°/15°C) · TMD Cold-Snap Advisory (−4 °C) Starting Jan 2',
      ru: 'Солнечный 31.12 (32°/15°C) · предупреждение TMD о похолодании −4 °C со 2.01',
      zh: '晴朗跨年（32°/15°C）· 气象局预警1月2日起强降温−4 °C',
      fr: 'Réveillon ensoleillé (32°/15°C) · avis de vague froide (−4 °C) dès le 2 janv.',
      es: 'Nochevieja soleada (32°/15°C) · aviso TMD de frente frío (−4 °C) el 2 ene.',
      it: 'San Silvestro col sole (32°/15°C) · avviso TMD freddo (−4 °C) dal 2 gen.',
    },
    defaultAlertDetail: {
      de: 'TMD Nordosten (31.12.): Trockenes, sonniges Silvesterwetter (Korat 32/16 °C, Khon Kaen 32/15 °C, 0 % Regen). Ab 2. Januar bringt ein kräftiges chinesisches Hoch einen spürbaren Kälteeinbruch von −4 °C (nachts bis 7–11 °C).',
      th: 'กรมอุตุฯ ภาคอีสาน (31 ธ.ค.): ส่งท้ายปีแดดจ้าไร้ฝน (โคราช 32/16 °C ขอนแก่น 32/15 °C ฝน 0%) แต่วันที่ 2 ม.ค. เตรียมรับมวลอากาศเย็นกำลังแรง อุณหภูมิลดฮวบ −4 °C (ยอดภู 7–11 °C)',
      en: 'TMD Northeast (31 Dec): sunny dry NYE (Korat 32/16 °C, Khon Kaen 32/15 °C, 0% rain), followed from Jan 2 by a fresh Chinese high-pressure surge dropping temperatures by up to 4 °C (7–11 °C overnight).',
      ru: 'TMD Северо-Восток (31.12): сухой солнечный праздник (Корат 32/16 °C, Кхонкэн 32/15 °C, 0 % дождя), но со 2 января мощный антициклон принесёт похолодание на −4 °C (ночью 7–11 °C).',
      zh: '东北部气象局（12月31日）：跨年干爽晴好（呵叻32/16 °C、孔敬32/15 °C，0%降雨），1月2日起强冷高压南下带来最高−4 °C降温（夜间低至7–11 °C）。',
      fr: 'TMD Nord-Est (31 déc.) : réveillon sec et ensoleillé (Korat 32/16 °C, Khon Kaen 32/15 °C), suivi dès le 2 janvier d’une chute de −4 °C (7–11 °C la nuit).',
      es: 'TMD Noreste (31 dic.): Nochevieja seca y soleada (Korat 32/16 °C, Khon Kaen 32/15 °C), seguida el 2 de enero por una ola fría de −4 °C (7–11 °C de noche).',
      it: 'TMD Nord-Est (31 dic.): San Silvestro asciutto e soleggiato (Korat 32/16 °C, Khon Kaen 32/15 °C), seguito dal 2 gennaio da un calo di −4 °C (7–11 °C di notte).',
    },
    defaultSafetyTip: {
      de: 'Für die Rückreise nach Neujahr auf M6 und Mittraphap Road Pausen einlegen, Tempolimits einhalten und warme Kleidung für die kalte Nacht zum 2. Januar bereithalten.',
      th: 'วางแผนพักรถบนมอเตอร์เวย์ M6 และถนนมิตรภาพช่วงเดินทางกลับ พร้อมเตรียมเสื้อกันหนาวสำหรับอากาศเย็นลงวันที่ 2 ม.ค.',
      en: 'Plan rest stops along the M6 motorway and Mittraphap Road for the return rush, and keep warm layers ready for Jan 2’s cold snap.',
      ru: 'Делайте паузы на трассах M6 и Миттрапхап при обратном трафике и держите тёплую одежду под рукой ко 2 января.',
      zh: '元旦返程行驶M6高速与友谊公路请定时休整，并为1月2日降温备好保暖衣物。',
      fr: 'Prévoyez des pauses sur l’autoroute M6 et la Mittraphap Road pour les retours et gardez une veste chaude pour le 2 janv.',
      es: 'Descanse periódicamente en la autopista M6 y Mittraphap Road y tenga abrigo a mano para el frío del 2 ene.',
      it: 'Programmate soste sulla M6 e sulla Mittraphap Road per i rientri e tenete capi caldi pronti per il 2 gennaio.',
    },
  },
];

export const WEATHER_SATELLITE_LABELS: Record<LangCode, WeatherSatelliteUiLabels> = {
  de: {
    sectionKicker: 'Satellit & Unwetterwarnungen',
    sectionTitle: 'Interaktives Wolkenbild & Warnlage (7 Regionen)',
    sourceEditorialLabel: 'TMD-Wetterbericht · Stand 31.12.2026',
    sourceLiveLabel: 'Live-Daten aktiv (Open-Meteo / RainViewer)',
    collapseLabel: 'Ausblenden',
    expandLabel: 'Satellit & Warnungen öffnen',
    layerCloudsLabel: 'Wolken (IR)',
    layerPrecipLabel: 'Niederschlag',
    layerWindLabel: 'Wind & Wellen',
    playLabel: 'Film starten',
    pauseLabel: 'Pause',
    timelineLabel: 'Satelliten-Zeitraffer',
    liveRefreshLabel: 'Live-Satellit & Warnungen laden',
    liveLoadingLabel: 'Lade Live-Daten…',
    liveConsentHint: 'Erst auf Klick werden externe Live-Wetterdaten (Open-Meteo & RainViewer) geladen.',
    liveErrorLabel: 'Live-Abruf gerade nicht erreichbar – aktuelle Redaktions-Warnlage bleibt aktiv.',
    liveTileBadge: 'Live-IR-Kachel aktiv',
    severityLabels: {
      normal: 'Stabil',
      advisory: 'Hinweis',
      warning: 'Warnung',
      severe: 'Unwetter',
    },
    alertsHeading: 'Warnstatus der 7 Regionen',
    allHubsSummaryLabel: (w, a, c) =>
      `${w} Warnung${w === 1 ? '' : 'en'} · ${a} Hinweis${a === 1 ? '' : 'e'} · ${c} Stabil`,
    metricCloud: 'Bewölkung',
    metricWind: 'Wind / Böen',
    metricRain: 'Regen',
    metricWaves: 'Wellenhöhe',
    metricNoWaves: 'Binnenland',
    safetyHeading: 'Handlungsempfehlung',
    jumpToRubricLabel: (hub) => `Zur Rubrik ${hub} ↓`,
    tmdHotlineLabel: 'TMD-Wetter-Hotline: 1182',
    mapAriaLabel: 'Interaktives Satelliten-Wolkenbild für Bangkok, Pattaya, Koh Samui, Koh Chang, Phuket, Chiang Mai und Isaan',
    legendThinCloud: 'Hohe Schleierwolken',
    legendDenseCloud: 'Dichte Monsunbewölkung',
    legendStormCore: 'Starkregen / Gewitterzelle',
    legendMonsoonFlow: 'Nordostmonsun-Strömung',
  },
  th: {
    sectionKicker: 'ภาพถ่ายดาวเทียมและเตือนภัยสภาพอากาศ',
    sectionTitle: 'เรดาร์เมฆดาวเทียมและประกาศเตือนภัย 7 ภูมิภาคหลัก',
    sourceEditorialLabel: 'รายงานกรมอุตุฯ · 31 ธ.ค. 2569',
    sourceLiveLabel: 'เชื่อมต่อข้อมูลสด (Open-Meteo / RainViewer)',
    collapseLabel: 'ซ่อนแผง',
    expandLabel: 'เปิดภาพดาวเทียมและเตือนภัย',
    layerCloudsLabel: 'เมฆ (IR)',
    layerPrecipLabel: 'ฝน / เรดาร์',
    layerWindLabel: 'ลมและคลื่น',
    playLabel: 'เล่นภาพเคลื่อนไหว',
    pauseLabel: 'หยุดชั่วคราว',
    timelineLabel: 'ช่วงเวลาภาพดาวเทียม',
    liveRefreshLabel: 'โหลดภาพดาวเทียมและเตือนภัยสด',
    liveLoadingLabel: 'กำลังโหลดข้อมูลสด…',
    liveConsentHint: 'ระบบจะเชื่อมต่อบริการภายนอก (Open-Meteo และ RainViewer) เฉพาะเมื่อท่านกดปุ่มนี้',
    liveErrorLabel: 'ไม่สามารถดึงข้อมูลสดได้ในขณะนี้ — แสดงข้อมูลเตือนภัยล่าสุดจากกองบรรณาธิการ',
    liveTileBadge: 'ภาพดาวเทียมสดเปิดอยู่',
    severityLabels: {
      normal: 'ปกติ',
      advisory: 'เฝ้าระวัง',
      warning: 'เตือนภัย',
      severe: 'อันตรายสูง',
    },
    alertsHeading: 'สถานะเตือนภัย 7 ภูมิภาคหลัก',
    allHubsSummaryLabel: (w, a, c) => `เตือนภัย ${w} · เฝ้าระวัง ${a} · ปกติ ${c}`,
    metricCloud: 'เมฆปกคลุม',
    metricWind: 'ลม / กระโชก',
    metricRain: 'ฝน',
    metricWaves: 'ความสูงคลื่น',
    metricNoWaves: 'พื้นที่แผ่นดิน',
    safetyHeading: 'คำแนะนำความปลอดภัย',
    jumpToRubricLabel: (hub) => `ไปหมวดข่าว ${hub} ↓`,
    tmdHotlineLabel: 'สายด่วนกรมอุตุฯ 1182',
    mapAriaLabel: 'แผนที่เมฆดาวเทียมแบบโต้ตอบสำหรับกรุงเทพฯ พัทยา เกาะสมุย เกาะช้าง ภูเก็ต เชียงใหม่ และอีสาน',
    legendThinCloud: 'เมฆชั้นสูงบางเบา',
    legendDenseCloud: 'กลุ่มเมฆมรสุมหนาแน่น',
    legendStormCore: 'ฝนตกหนัก / พายุฝนฟ้าคะนอง',
    legendMonsoonFlow: 'ทิศทางมรสุมตะวันออกเฉียงเหนือ',
  },
  en: {
    sectionKicker: 'Satellite & Severe Weather Alerts',
    sectionTitle: 'Interactive Cloud Imagery & Live Warnings (7 Regions)',
    sourceEditorialLabel: 'TMD Weather Bulletin · 31 Dec 2026',
    sourceLiveLabel: 'Live Feed Active (Open-Meteo / RainViewer)',
    collapseLabel: 'Hide panel',
    expandLabel: 'Open satellite & alerts',
    layerCloudsLabel: 'Clouds (IR)',
    layerPrecipLabel: 'Precipitation',
    layerWindLabel: 'Wind & Waves',
    playLabel: 'Play loop',
    pauseLabel: 'Pause',
    timelineLabel: 'Satellite time-lapse',
    liveRefreshLabel: 'Load live satellite & warnings',
    liveLoadingLabel: 'Fetching live feed…',
    liveConsentHint: 'External live weather feeds (Open-Meteo & RainViewer) load only when you click.',
    liveErrorLabel: 'Live feed temporarily unavailable — showing latest editorial TMD advisory.',
    liveTileBadge: 'Live IR overlay active',
    severityLabels: {
      normal: 'Stable',
      advisory: 'Advisory',
      warning: 'Warning',
      severe: 'Severe',
    },
    alertsHeading: 'Warning Status Across 7 Key Regions',
    allHubsSummaryLabel: (w, a, c) =>
      `${w} Warning${w === 1 ? '' : 's'} · ${a} Advisor${a === 1 ? 'y' : 'ies'} · ${c} Stable`,
    metricCloud: 'Cloud cover',
    metricWind: 'Wind / Gusts',
    metricRain: 'Rain',
    metricWaves: 'Wave height',
    metricNoWaves: 'Inland',
    safetyHeading: 'Safety Guidance',
    jumpToRubricLabel: (hub) => `Jump to ${hub} section ↓`,
    tmdHotlineLabel: 'TMD Weather Hotline: 1182',
    mapAriaLabel: 'Interactive satellite cloud map for Bangkok, Pattaya, Koh Samui, Koh Chang, Phuket, Chiang Mai, and Isaan',
    legendThinCloud: 'High cirrus cover',
    legendDenseCloud: 'Dense monsoon cloud deck',
    legendStormCore: 'Heavy rain / storm cell',
    legendMonsoonFlow: 'Northeast monsoon flow',
  },
  ru: {
    sectionKicker: 'Спутник и штормовые предупреждения',
    sectionTitle: 'Интерактивная облачность и оповещения (7 регионов)',
    sourceEditorialLabel: 'Сводка TMD · 31.12.2026',
    sourceLiveLabel: 'Онлайн-данные активны (Open-Meteo / RainViewer)',
    collapseLabel: 'Свернуть',
    expandLabel: 'Открыть спутник и сводку',
    layerCloudsLabel: 'Облака (ИК)',
    layerPrecipLabel: 'Осадки',
    layerWindLabel: 'Ветер и волны',
    playLabel: 'Анимация',
    pauseLabel: 'Пауза',
    timelineLabel: 'Таймлапс спутника',
    liveRefreshLabel: 'Загрузить живой спутник и сводку',
    liveLoadingLabel: 'Загрузка данных…',
    liveConsentHint: 'Внешние живые данные (Open-Meteo и RainViewer) загружаются только по вашему клику.',
    liveErrorLabel: 'Внешний источник временно недоступен — показана актуальная сводка редакции.',
    liveTileBadge: 'Живой ИК-слой активен',
    severityLabels: {
      normal: 'Спокойно',
      advisory: 'Внимание',
      warning: 'Шторм',
      severe: 'Опасно',
    },
    alertsHeading: 'Статус предупреждений (7 регионов)',
    allHubsSummaryLabel: (w, a, c) => `Шторм: ${w} · Внимание: ${a} · Спокойно: ${c}`,
    metricCloud: 'Облачность',
    metricWind: 'Ветер / порывы',
    metricRain: 'Осадки',
    metricWaves: 'Волны',
    metricNoWaves: 'Суша',
    safetyHeading: 'Рекомендации',
    jumpToRubricLabel: (hub) => `К рубрике «${hub}» ↓`,
    tmdHotlineLabel: 'Горячая линия TMD: 1182',
    mapAriaLabel: 'Интерактивная спутниковая карта облачности для Бангкока, Паттайи, Самуи, Ко Чанга, Пхукета, Чиангмая и Исана',
    legendThinCloud: 'Перистые облака',
    legendDenseCloud: 'Плотная муссонная облачность',
    legendStormCore: 'Ливень / грозовой очаг',
    legendMonsoonFlow: 'Поток СВ муссона',
  },
  zh: {
    sectionKicker: '卫星云图与实时强天气预警',
    sectionTitle: '互动卫星云图及七大重点区域预警',
    sourceEditorialLabel: '泰国气象局通报 · 2026年12月31日',
    sourceLiveLabel: '已接入实时数据（Open-Meteo / RainViewer）',
    collapseLabel: '收起',
    expandLabel: '展开卫星云图与预警',
    layerCloudsLabel: '红外云图',
    layerPrecipLabel: '降水雷达',
    layerWindLabel: '风浪流场',
    playLabel: '播放动态',
    pauseLabel: '暂停',
    timelineLabel: '卫星云图时序',
    liveRefreshLabel: '加载实时卫星与预警',
    liveLoadingLabel: '正在获取实时数据…',
    liveConsentHint: '仅在您主动点击后才会连接外部实时气象接口（Open-Meteo 与 RainViewer）。',
    liveErrorLabel: '实时接口暂不可用，当前显示编辑部最新气象局预警。',
    liveTileBadge: '实时红外图层已启用',
    severityLabels: {
      normal: '稳定',
      advisory: '提示',
      warning: '预警',
      severe: '强警报',
    },
    alertsHeading: '七大重点区域预警状态',
    allHubsSummaryLabel: (w, a, c) => `${w} 项预警 · ${a} 项提示 · ${c} 处稳定`,
    metricCloud: '云量',
    metricWind: '风速 / 阵风',
    metricRain: '降水',
    metricWaves: '浪高',
    metricNoWaves: '内陆',
    safetyHeading: '防灾出行建议',
    jumpToRubricLabel: (hub) => `前往${hub}版块 ↓`,
    tmdHotlineLabel: '泰国气象局热线：1182',
    mapAriaLabel: '曼谷、芭堤雅、苏梅岛、象岛、普吉岛、清迈与伊桑地区互动卫星云图',
    legendThinCloud: '高空薄云',
    legendDenseCloud: '致密季风云系',
    legendStormCore: '强降雨 / 雷暴核心',
    legendMonsoonFlow: '东北季风气流',
  },
  fr: {
    sectionKicker: 'Satellite & Alertes Météo',
    sectionTitle: 'Imagerie nuageuse interactive & vigilances (7 régions)',
    sourceEditorialLabel: 'Bulletin météo TMD · 31 déc. 2026',
    sourceLiveLabel: 'Flux en direct actif (Open-Meteo / RainViewer)',
    collapseLabel: 'Masquer',
    expandLabel: 'Ouvrir satellite & alertes',
    layerCloudsLabel: 'Nuages (IR)',
    layerPrecipLabel: 'Précipitations',
    layerWindLabel: 'Vent & Houle',
    playLabel: 'Animer',
    pauseLabel: 'Pause',
    timelineLabel: 'Animation satellite',
    liveRefreshLabel: 'Charger satellite & alertes en direct',
    liveLoadingLabel: 'Chargement en direct…',
    liveConsentHint: 'Les flux météo externes (Open-Meteo & RainViewer) ne se chargent qu’après votre clic.',
    liveErrorLabel: 'Flux en direct indisponible — affichage de la vigilance éditoriale TMD.',
    liveTileBadge: 'Couche IR directe active',
    severityLabels: {
      normal: 'Stable',
      advisory: 'Vigilance',
      warning: 'Alerte',
      severe: 'Critique',
    },
    alertsHeading: 'Vigilances sur les 7 régions majeures',
    allHubsSummaryLabel: (w, a, c) => `${w} alerte${w > 1 ? 's' : ''} · ${a} vigilance${a > 1 ? 's' : ''} · ${c} stable`,
    metricCloud: 'Nébulosité',
    metricWind: 'Vent / Rafales',
    metricRain: 'Pluie',
    metricWaves: 'Hauteur de houle',
    metricNoWaves: 'Intérieur',
    safetyHeading: 'Consignes de sécurité',
    jumpToRubricLabel: (hub) => `Vers la rubrique ${hub} ↓`,
    tmdHotlineLabel: 'Ligne météo TMD : 1182',
    mapAriaLabel: 'Carte satellite interactive pour Bangkok, Pattaya, Koh Samui, Koh Chang, Phuket, Chiang Mai et Isaan',
    legendThinCloud: 'Voile nuageux élevé',
    legendDenseCloud: 'Couverture de mousson dense',
    legendStormCore: 'Forte pluie / cellule orageuse',
    legendMonsoonFlow: 'Flux de mousson NE',
  },
  es: {
    sectionKicker: 'Satélite y Alertas Meteorológicas',
    sectionTitle: 'Imagen satelital interactiva y avisos (7 regiones)',
    sourceEditorialLabel: 'Boletín TMD · 31 dic. 2026',
    sourceLiveLabel: 'Datos en vivo activos (Open-Meteo / RainViewer)',
    collapseLabel: 'Ocultar',
    expandLabel: 'Abrir satélite y alertas',
    layerCloudsLabel: 'Nubes (IR)',
    layerPrecipLabel: 'Precipitación',
    layerWindLabel: 'Viento y Oleaje',
    playLabel: 'Reproducir',
    pauseLabel: 'Pausa',
    timelineLabel: 'Secuencia satelital',
    liveRefreshLabel: 'Cargar satélite y alertas en vivo',
    liveLoadingLabel: 'Cargando datos en vivo…',
    liveConsentHint: 'Los datos externos en vivo (Open-Meteo y RainViewer) solo se cargan tras su clic.',
    liveErrorLabel: 'Servicio en vivo no disponible — se mantiene el aviso oficial de la redacción.',
    liveTileBadge: 'Capa IR en vivo activa',
    severityLabels: {
      normal: 'Estable',
      advisory: 'Aviso',
      warning: 'Alerta',
      severe: 'Grave',
    },
    alertsHeading: 'Estado de alertas en 7 regiones clave',
    allHubsSummaryLabel: (w, a, c) => `${w} alerta${w === 1 ? '' : 's'} · ${a} aviso${a === 1 ? '' : 's'} · ${c} estable`,
    metricCloud: 'Nubosidad',
    metricWind: 'Viento / Rachas',
    metricRain: 'Lluvia',
    metricWaves: 'Oleaje',
    metricNoWaves: 'Interior',
    safetyHeading: 'Recomendación',
    jumpToRubricLabel: (hub) => `Ir a la sección ${hub} ↓`,
    tmdHotlineLabel: 'Línea meteorológica TMD: 1182',
    mapAriaLabel: 'Mapa satelital interactivo de nubes para Bangkok, Pattaya, Koh Samui, Koh Chang, Phuket, Chiang Mai e Isaan',
    legendThinCloud: 'Nubes altas tenues',
    legendDenseCloud: 'Nubosidad densa del monzón',
    legendStormCore: 'Lluvia intensa / tormenta',
    legendMonsoonFlow: 'Flujo del monzón NE',
  },
  it: {
    sectionKicker: 'Satellite e Allerte Meteo',
    sectionTitle: 'Immagini satellitari interattive e avvisi (7 regioni)',
    sourceEditorialLabel: 'Bollettino TMD · 31 dic. 2026',
    sourceLiveLabel: 'Dati in diretta attivi (Open-Meteo / RainViewer)',
    collapseLabel: 'Nascondi',
    expandLabel: 'Apri satellite e allerte',
    layerCloudsLabel: 'Nuvole (IR)',
    layerPrecipLabel: 'Precipitazioni',
    layerWindLabel: 'Vento e Onde',
    playLabel: 'Avvia loop',
    pauseLabel: 'Pausa',
    timelineLabel: 'Sequenza satellitare',
    liveRefreshLabel: 'Carica satellite e allerte in diretta',
    liveLoadingLabel: 'Caricamento dati in diretta…',
    liveConsentHint: 'I flussi meteo esterni (Open-Meteo e RainViewer) si caricano solo dopo il tuo clic.',
    liveErrorLabel: 'Servizio in diretta non disponibile — resta attivo il bollettino TMD della redazione.',
    liveTileBadge: 'Livello IR in diretta attivo',
    severityLabels: {
      normal: 'Stabile',
      advisory: 'Avviso',
      warning: 'Allerta',
      severe: 'Critico',
    },
    alertsHeading: 'Stato allerte nelle 7 regioni chiave',
    allHubsSummaryLabel: (w, a, c) =>
      `${w} allert${w === 1 ? 'a' : 'e'} · ${a} avvis${a === 1 ? 'o' : 'i'} · ${c} stabil${c === 1 ? 'e' : 'i'}`,
    metricCloud: 'Nuvolosità',
    metricWind: 'Vento / Raffiche',
    metricRain: 'Pioggia',
    metricWaves: 'Moto ondoso',
    metricNoWaves: 'Entroterra',
    safetyHeading: 'Raccomandazione',
    jumpToRubricLabel: (hub) => `Vai alla sezione ${hub} ↓`,
    tmdHotlineLabel: 'Linea meteo TMD: 1182',
    mapAriaLabel: 'Mappa satellitare interattiva per Bangkok, Pattaya, Koh Samui, Koh Chang, Phuket, Chiang Mai e Isaan',
    legendThinCloud: 'Nubi alte sottili',
    legendDenseCloud: 'Copertura monsonica densa',
    legendStormCore: 'Pioggia intensa / temporale',
    legendMonsoonFlow: 'Flusso del monsone NE',
  },
};

/**
 * Base cloud & monsoon cells positioned in Thailand's SVG viewBox (0 0 380 560).
 * As time advances across the 6 frames (-3h to +3h), the Northeast Monsoon pushes
 * cloud decks and rain cores steadily southwestward across the Gulf of Thailand.
 */
const BASE_CLOUD_SYSTEMS: readonly {
  id: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rotation: number;
  opacity: number;
  kind: 'thin' | 'dense' | 'storm';
  rainIntensity?: 'light' | 'moderate' | 'heavy';
  driftX: number;
  driftY: number;
}[] = [
  // Active Lower-Gulf monsoon cloud band & Songkhla/Hat Yai shower cells (actual 28 Dec rain)
  {
    id: 'gulf-monsoon-main',
    cx: 198,
    cy: 446,
    rx: 74,
    ry: 38,
    rotation: -18,
    opacity: 0.78,
    kind: 'dense',
    rainIntensity: 'moderate',
    driftX: -9,
    driftY: 4,
  },
  {
    id: 'lower-south-shower-core',
    cx: 186,
    cy: 492,
    rx: 32,
    ry: 22,
    rotation: -12,
    opacity: 0.85,
    kind: 'storm',
    rainIntensity: 'moderate',
    driftX: -7,
    driftY: 3.5,
  },
  // Broken clouds over Koh Samui & central Gulf (mostly dry ashore, windy offshore)
  {
    id: 'samui-broken-deck',
    cx: 170,
    cy: 396,
    rx: 52,
    ry: 28,
    rotation: -20,
    opacity: 0.56,
    kind: 'dense',
    driftX: -8,
    driftY: 3,
  },
  // Dry overcast cloud deck around Koh Chang / Trat (0% rain)
  {
    id: 'koh-chang-band',
    cx: 232,
    cy: 312,
    rx: 46,
    ry: 24,
    rotation: -22,
    opacity: 0.62,
    kind: 'dense',
    driftX: -7,
    driftY: 3,
  },
  // High/mid cloud deck over Phuket & Andaman coast (91% clouds, isolated light shower)
  {
    id: 'andaman-cell-1',
    cx: 98,
    cy: 448,
    rx: 46,
    ry: 26,
    rotation: -10,
    opacity: 0.68,
    kind: 'dense',
    rainIntensity: 'light',
    driftX: -6,
    driftY: 2.5,
  },
  {
    id: 'andaman-cirrus',
    cx: 74,
    cy: 392,
    rx: 48,
    ry: 24,
    rotation: -26,
    opacity: 0.44,
    kind: 'thin',
    driftX: -5,
    driftY: 2,
  },
  // Scattered light clouds near Pattaya / Eastern Seaboard (27% clouds; Bangkok/North/Isaan clear!)
  {
    id: 'pattaya-scattered-veil',
    cx: 188,
    cy: 284,
    rx: 34,
    ry: 15,
    rotation: -16,
    opacity: 0.28,
    kind: 'thin',
    driftX: -5,
    driftY: 2,
  },
];

/**
 * Computes deterministic satellite cloud and precipitation cells for any frame index (0..5).
 */
export function computeCloudCellsForFrame(
  frameIndex: number,
  layer: SatelliteLayerId
): SatelliteCloudCell[] {
  const safeIdx = Math.max(0, Math.min(SATELLITE_TIME_FRAMES.length - 1, Math.round(frameIndex)));
  const deltaStep = safeIdx - 3; // 0 at "Now" (index 3)

  return BASE_CLOUD_SYSTEMS.filter((cell) => {
    if (layer === 'precip') {
      return Boolean(cell.rainIntensity);
    }
    return true;
  }).map((cell) => {
    const pulse = 1 + Math.sin((safeIdx + 1) * 0.9) * 0.05;
    return {
      id: cell.id,
      cx: Math.round((cell.cx + cell.driftX * deltaStep) * 10) / 10,
      cy: Math.round((cell.cy + cell.driftY * deltaStep) * 10) / 10,
      rx: Math.round(cell.rx * pulse * 10) / 10,
      ry: Math.round(cell.ry * pulse * 10) / 10,
      rotation: cell.rotation,
      opacity:
        layer === 'wind'
          ? Math.round(cell.opacity * 0.45 * 100) / 100
          : cell.opacity,
      kind: cell.kind,
      rainIntensity: cell.rainIntensity,
    };
  });
}

export interface LiveWeatherMetricInput {
  rainMm: number;
  windKmh: number;
  gustKmh: number;
  waveM: number | null;
  weatherCode: number;
}

/**
 * Deterministic meteorological alert classifier based on WMO weather codes,
 * rainfall rate (mm/h), wind gusts (km/h), and marine wave height (m).
 */
export function classifyWeatherSeverity(input: LiveWeatherMetricInput): WeatherAlertSeverity {
  const { rainMm, windKmh, gustKmh, waveM, weatherCode } = input;
  const isThunderstorm = weatherCode >= 95;
  const isHeavyRainCode = weatherCode === 65 || weatherCode === 82;
  const isModerateRainCode =
    weatherCode === 63 || weatherCode === 81 || weatherCode === 61 || weatherCode === 80;

  if (
    weatherCode >= 96 ||
    rainMm >= 25 ||
    gustKmh >= 75 ||
    (waveM !== null && waveM >= 3.5)
  ) {
    return 'severe';
  }
  if (
    isThunderstorm ||
    isHeavyRainCode ||
    rainMm >= 10 ||
    gustKmh >= 55 ||
    windKmh >= 40 ||
    (waveM !== null && waveM >= 2.2)
  ) {
    return 'warning';
  }
  if (
    isModerateRainCode ||
    rainMm >= 2.5 ||
    gustKmh >= 38 ||
    windKmh >= 28 ||
    (waveM !== null && waveM >= 1.6)
  ) {
    return 'advisory';
  }
  return 'normal';
}

const SEVERITY_RANK: Record<WeatherAlertSeverity, number> = {
  severe: 3,
  warning: 2,
  advisory: 1,
  normal: 0,
};

export function summarizeAlertCounts(
  severities: readonly WeatherAlertSeverity[]
): { warnings: number; advisories: number; calm: number } {
  let warnings = 0;
  let advisories = 0;
  let calm = 0;
  for (const s of severities) {
    if (s === 'severe' || s === 'warning') warnings += 1;
    else if (s === 'advisory') advisories += 1;
    else calm += 1;
  }
  return { warnings, advisories, calm };
}

export function getDefaultSelectedHubId(): WeatherRadarHubId {
  // Default to the highest-severity hub (Koh Samui) so readers immediately see active warnings
  let best = WEATHER_RADAR_HUBS[0];
  for (const hub of WEATHER_RADAR_HUBS) {
    if (SEVERITY_RANK[hub.defaultSeverity] > SEVERITY_RANK[best.defaultSeverity]) {
      best = hub;
    }
  }
  return best.id;
}

export function buildLocalizedLiveAlertCopy(
  severity: WeatherAlertSeverity,
  input: LiveWeatherMetricInput,
  lang: LangCode
): { title: string; detail: string; safetyTip: string } {
  const rainStr = `${input.rainMm.toFixed(1)} mm/h`;
  const gustStr = `${Math.round(input.gustKmh)} km/h`;
  const waveStr = input.waveM !== null ? `${input.waveM.toFixed(1)} m` : '';

  const copyByLang: Record<
    LangCode,
    Record<WeatherAlertSeverity, { title: string; detail: string; safetyTip: string }>
  > = {
    de: {
      severe: {
        title: 'Akute Unwetterwarnung (Live-Messung)',
        detail: `Starke Gewitter-/Starkregenlage (${rainStr}), Sturmböen bis ${gustStr}${waveStr ? `, Wellen bis ${waveStr}` : ''}.`,
        safetyTip: 'Feste Gebäude aufsuchen, Küsten & Kleinstboote strikt meiden und TMD-Hotline 1182 verfolgen.',
      },
      warning: {
        title: 'Wetter- & Seegangwarnung (Live-Messung)',
        detail: `Kräftiger Niederschlag (${rainStr}) oder starke Böen (${gustStr})${waveStr ? `, Seegang ${waveStr}` : ''}.`,
        safetyTip: 'Ausflugsboote vorab prüfen, rote Strandflaggen beachten und lokale Gewitterzellen meiden.',
      },
      advisory: {
        title: 'Wetterhinweis: Böen / lokale Schauer (Live)',
        detail: `Erhöhte Windböen (${gustStr}) bzw. Schauertätigkeit (${rainStr})${waveStr ? `, Wellen ${waveStr}` : ''}.`,
        safetyTip: 'Regenschutz mitführen und bei Bootsüberfahrten auf auffrischenden Wind achten.',
      },
      normal: {
        title: 'Keine aktive Unwetterwarnung (Live)',
        detail: `Ruhige Wetterlage mit ${rainStr} Niederschlag, Böen bis ${gustStr}${waveStr ? ` und ${waveStr} Wellenhöhe` : ''}.`,
        safetyTip: 'Gute Reise- und Ausflugsbedingungen; auf Sonnenschutz und ausreichend Flüssigkeit achten.',
      },
    },
    th: {
      severe: {
        title: 'เตือนภัยพายุรุนแรง (ข้อมูลสด)',
        detail: `ฝนตกหนักมาก (${rainStr}) ลมกระโชก ${gustStr}${waveStr ? ` คลื่นสูง ${waveStr}` : ''}`,
        safetyTip: 'อยู่ในอาคารที่แข็งแรง งดออกเรือทุกชนิด และติดตามสายด่วนกรมอุตุฯ 1182',
      },
      warning: {
        title: 'เตือนภัยฝนฟ้าคะนองและคลื่นลม (ข้อมูลสด)',
        detail: `ปริมาณฝน ${rainStr} ลมกระโชก ${gustStr}${waveStr ? ` คลื่น ${waveStr}` : ''}`,
        safetyTip: 'หลีกเลี่ยงพื้นที่ฝนฟ้าคะนองและปฏิบัติตามธงเตือนภัยชายหาดอย่างเคร่งครัด',
      },
      advisory: {
        title: 'เฝ้าระวังลมแรงหรือฝนบางแห่ง (ข้อมูลสด)',
        detail: `ลมกระโชก ${gustStr} ปริมาณฝน ${rainStr}${waveStr ? ` คลื่น ${waveStr}` : ''}`,
        safetyTip: 'พกร่มหรือเสื้อกันฝนและตรวจสอบตารางเรือก่อนเดินทาง',
      },
      normal: {
        title: 'ไม่มีคำเตือนพายุในขณะนี้ (ข้อมูลสด)',
        detail: `สภาพอากาศปกติ ฝน ${rainStr} ลมกระโชก ${gustStr}${waveStr ? ` คลื่น ${waveStr}` : ''}`,
        safetyTip: 'เหมาะแก่การเดินทางและท่องเที่ยว ควรป้องกันแดดและดื่มน้ำให้เพียงพอ',
      },
    },
    en: {
      severe: {
        title: 'Severe Storm Warning (Live Feed)',
        detail: `Intense rain/storm conditions (${rainStr}), gusts to ${gustStr}${waveStr ? `, seas ${waveStr}` : ''}.`,
        safetyTip: 'Seek sturdy shelter, keep small boats ashore, and monitor TMD hotline 1182.',
      },
      warning: {
        title: 'Weather & Marine Warning (Live Feed)',
        detail: `Heavy rainfall (${rainStr}) or strong gusts (${gustStr})${waveStr ? `, waves ${waveStr}` : ''}.`,
        safetyTip: 'Confirm boat departures, obey red beach flags, and steer clear of storm cells.',
      },
      advisory: {
        title: 'Weather Advisory: Gusts / Showers (Live)',
        detail: `Brisk gusts (${gustStr}) or passing rain (${rainStr})${waveStr ? `, seas ${waveStr}` : ''}.`,
        safetyTip: 'Carry light rain gear and expect choppy spray on coastal crossings.',
      },
      normal: {
        title: 'No Active Severe Alert (Live)',
        detail: `Calm conditions with ${rainStr} rain, gusts to ${gustStr}${waveStr ? `, waves ${waveStr}` : ''}.`,
        safetyTip: 'Good conditions for travel and beach visits; stay hydrated and use sun protection.',
      },
    },
    ru: {
      severe: {
        title: 'Опасное штормовое предупреждение (онлайн)',
        detail: `Сильный ливень/гроза (${rainStr}), порывы до ${gustStr}${waveStr ? `, волны ${waveStr}` : ''}.`,
        safetyTip: 'Оставайтесь в укрытии, не выходите в море и следите за линией TMD 1182.',
      },
      warning: {
        title: 'Штормовое предупреждение (онлайн)',
        detail: `Осадки ${rainStr}, порывы ветра ${gustStr}${waveStr ? `, волны ${waveStr}` : ''}.`,
        safetyTip: 'Проверяйте расписание катеров, соблюдайте красные флаги на пляжах.',
      },
      advisory: {
        title: 'Погодное внимание: порывы / ливни (онлайн)',
        detail: `Порывы до ${gustStr}, осадки ${rainStr}${waveStr ? `, волны ${waveStr}` : ''}.`,
        safetyTip: 'Возьмите дождевик и учитывайте волнение при морских переправах.',
      },
      normal: {
        title: 'Штормовых предупреждений нет (онлайн)',
        detail: `Спокойная обстановка: осадки ${rainStr}, порывы ${gustStr}${waveStr ? `, волны ${waveStr}` : ''}.`,
        safetyTip: 'Комфортные условия для поездок и отдыха; используйте защиту от солнца.',
      },
    },
    zh: {
      severe: {
        title: '强风暴红色警报（实时）',
        detail: `强降雨/雷暴（${rainStr}），阵风 ${gustStr}${waveStr ? `，浪高 ${waveStr}` : ''}。`,
        safetyTip: '请留在室内安全处，严禁小船出海，并关注泰国气象局热线 1182。',
      },
      warning: {
        title: '强降雨与大风预警（实时）',
        detail: `降水 ${rainStr}，阵风 ${gustStr}${waveStr ? `，浪高 ${waveStr}` : ''}。`,
        safetyTip: '出行前确认船班动态，严格遵守海滩红旗警示并远离雷暴区。',
      },
      advisory: {
        title: '阵风与局部降雨提示（实时）',
        detail: `阵风 ${gustStr}，降水 ${rainStr}${waveStr ? `，浪高 ${waveStr}` : ''}。`,
        safetyTip: '随身携带雨具，乘船出海留意海面阵风。',
      },
      normal: {
        title: '暂无强天气预警（实时）',
        detail: `天气平稳，降水 ${rainStr}，阵风 ${gustStr}${waveStr ? `，浪高 ${waveStr}` : ''}。`,
        safetyTip: '适宜出行观光，请注意防晒并及时补水。',
      },
    },
    fr: {
      severe: {
        title: 'Alerte météo sévère (En direct)',
        detail: `Pluies/orages intenses (${rainStr}), rafales à ${gustStr}${waveStr ? `, houle ${waveStr}` : ''}.`,
        safetyTip: 'Mettez-vous à l’abri, évitez toute sortie en mer et suivez la ligne TMD 1182.',
      },
      warning: {
        title: 'Alerte pluie & houle (En direct)',
        detail: `Précipitations (${rainStr}) ou rafales (${gustStr})${waveStr ? `, houle ${waveStr}` : ''}.`,
        safetyTip: 'Vérifiez les traversées maritimes et respectez strictement les drapeaux rouges.',
      },
      advisory: {
        title: 'Vigilance vent / averses (En direct)',
        detail: `Rafales à ${gustStr}, pluie ${rainStr}${waveStr ? `, houle ${waveStr}` : ''}.`,
        safetyTip: 'Prévoyez un vêtement de pluie et anticipez une mer agitée au large.',
      },
      normal: {
        title: 'Aucune alerte active (En direct)',
        detail: `Conditions calmes : pluie ${rainStr}, rafales ${gustStr}${waveStr ? `, houle ${waveStr}` : ''}.`,
        safetyTip: 'Conditions favorables pour voyager ; pensez à la protection solaire et à l’hydratation.',
      },
    },
    es: {
      severe: {
        title: 'Alerta meteorológica grave (En vivo)',
        detail: `Lluvias/tormentas intensas (${rainStr}), rachas de ${gustStr}${waveStr ? `, olas ${waveStr}` : ''}.`,
        safetyTip: 'Permanezca a cubierto, evite salir en barco y siga la línea TMD 1182.',
      },
      warning: {
        title: 'Alerta de lluvia y oleaje (En vivo)',
        detail: `Lluvia (${rainStr}) o rachas fuertes (${gustStr})${waveStr ? `, oleaje ${waveStr}` : ''}.`,
        safetyTip: 'Confirme los trayectos marítimos y respete las banderas rojas en la playa.',
      },
      advisory: {
        title: 'Aviso por viento / chubascos (En vivo)',
        detail: `Rachas de ${gustStr}, lluvia ${rainStr}${waveStr ? `, oleaje ${waveStr}` : ''}.`,
        safetyTip: 'Lleve impermeable ligero y prevea oleaje en trayectos costeros.',
      },
      normal: {
        title: 'Sin alertas activas (En vivo)',
        detail: `Tiempo estable: lluvia ${rainStr}, rachas ${gustStr}${waveStr ? `, olas ${waveStr}` : ''}.`,
        safetyTip: 'Buenas condiciones para viajar; use protección solar e hidrátese.',
      },
    },
    it: {
      severe: {
        title: 'Allerta meteo grave (In diretta)',
        detail: `Piogge/temporali intensi (${rainStr}), raffiche fino a ${gustStr}${waveStr ? `, onde ${waveStr}` : ''}.`,
        safetyTip: 'Riparatevi al chiuso, evitate uscite in barca e seguite la linea TMD 1182.',
      },
      warning: {
        title: 'Allerta pioggia e mare (In diretta)',
        detail: `Pioggia (${rainStr}) o forti raffiche (${gustStr})${waveStr ? `, onde ${waveStr}` : ''}.`,
        safetyTip: 'Verificate le partenze dei traghetti e rispettate le bandiere rosse in spiaggia.',
      },
      advisory: {
        title: 'Avviso vento / rovesci (In diretta)',
        detail: `Raffiche a ${gustStr}, pioggia ${rainStr}${waveStr ? `, onde ${waveStr}` : ''}.`,
        safetyTip: 'Portate un impermeabile leggero e prevedete mare mosso nelle traversate.',
      },
      normal: {
        title: 'Nessuna allerta attiva (In diretta)',
        detail: `Condizioni stabili: pioggia ${rainStr}, raffiche ${gustStr}${waveStr ? `, onde ${waveStr}` : ''}.`,
        safetyTip: 'Ottime condizioni per viaggiare; usate protezione solare e idratatevi.',
      },
    },
  };

  return copyByLang[lang][severity];
}

/**
 * Builds HTTPS URLs for Open-Meteo Forecast + Marine APIs for all 7 hubs.
 * Includes hourly rain-radar & wind-speed fields (2 days) for the 12-hour Bangkok & Pattaya preview.
 * Invoked strictly after explicit user click / external-media consent.
 */
export function buildOpenMeteoLiveUrls(hubs: readonly WeatherRadarHub[] = WEATHER_RADAR_HUBS): {
  forecastUrl: string;
  marineUrl: string;
  rainViewerApiUrl: string;
} {
  const lats = hubs.map((h) => h.lat.toFixed(4)).join(',');
  const lons = hubs.map((h) => h.lon.toFixed(4)).join(',');
  return {
    forecastUrl: `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,cloud_cover,precipitation,wind_speed_10m,wind_gusts_10m,weather_code&hourly=temperature_2m,precipitation_probability,precipitation,wind_speed_10m,wind_gusts_10m,wind_direction_10m&forecast_days=2&timezone=Asia%2FBangkok`,
    marineUrl: `https://marine-api.open-meteo.com/v1/marine?latitude=${lats}&longitude=${lons}&current=wave_height&timezone=Asia%2FBangkok`,
    rainViewerApiUrl: 'https://api.rainviewer.com/public/weather-maps.json',
  };
}

/**
 * Extracts the precipitation probability for the current Thailand hour from an
 * Open-Meteo response (matching current.time's YYYY-MM-DDTHH prefix instead of midnight index 0).
 */
export function extractCurrentHourRainPct(
  currentTime: string | undefined,
  hourlyTimes: unknown,
  hourlyProbs: unknown,
  fallbackRainMm: number,
  fallbackPct: number
): number {
  if (Array.isArray(hourlyProbs) && hourlyProbs.length > 0) {
    let idx = 0;
    if (typeof currentTime === 'string' && currentTime.length >= 13 && Array.isArray(hourlyTimes)) {
      const hourPrefix = currentTime.slice(0, 13);
      const found = hourlyTimes.findIndex(
        (t) => typeof t === 'string' && t.startsWith(hourPrefix)
      );
      if (found >= 0) idx = found;
    }
    const val = Number(hourlyProbs[idx]);
    if (Number.isFinite(val)) return Math.max(0, Math.min(100, Math.round(val)));
  }
  if (fallbackRainMm > 0.5) {
    return Math.min(95, Math.round(40 + fallbackRainMm * 5));
  }
  return fallbackPct;
}

/**
 * Computes Web-Mercator (z=5) tile URLs covering Thailand from a RainViewer API host + frame path.
 * Thailand (lat 5..21, lon 97..106) falls cleanly inside z=5, x=24..25, y=14..15.
 */
export function buildRainViewerThailandTiles(
  host: string,
  framePath: string,
  kind: 'satellite' | 'radar'
): { key: string; url: string; col: number; row: number }[] {
  const safeHost = host.startsWith('https://') ? host.replace(/\/$/, '') : 'https://tilecache.rainviewer.com';
  const colorScheme = kind === 'radar' ? '2/1_1' : '0/0_0';
  const tiles: { key: string; url: string; col: number; row: number }[] = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      const x = 24 + col;
      const y = 14 + row;
      tiles.push({
        key: `${x}-${y}`,
        url: `${safeHost}${framePath}/256/5/${x}/${y}/${colorScheme}.png`,
        col,
        row,
      });
    }
  }
  return tiles;
}
