import type { LangCode } from './types';

export interface MarketRow {
  symbol: string;
  label: string;
  labels?: Partial<Record<LangCode, string>>;
  value: string;
  change: string;
  direction: 'up' | 'down' | 'flat';
}

export interface ThaiMarketSnapshot {
  asOfDate: string;
  stocks: MarketRow[];
  fx: MarketRow[];
  commodities: MarketRow[];
  fuel: MarketRow[];
}

export function getLocalizedMarketLabel(row: MarketRow, lang: LangCode): string {
  return row.labels?.[lang] ?? row.label;
}

/**
 * Tagesaktuelle Richtwerte für Börse (SET), Wechselkurse (Bank of Thailand / Markt),
 * Gold (GTA / Spot) sowie Kraftstoffe in Bangkok (PTT / EPPO).
 * Stand: 29. Dezember 2026 (Ausgabe Nr. 17).
 */
export const THAI_MARKET_DATA: ThaiMarketSnapshot = {
  asOfDate: '29.12.2026',
  stocks: [
    {
      symbol: 'SET',
      label: 'SET Index Bangkok',
      labels: {
        de: 'SET Index Bangkok',
        th: 'ดัชนี SET กรุงเทพฯ',
        en: 'SET Index Bangkok',
        ru: 'Индекс SET Бангкок',
        zh: '曼谷 SET 综合指数',
        fr: 'Indice SET Bangkok',
        es: 'Índice SET Bangkok',
        it: 'Indice SET Bangkok',
      },
      value: '1.484,52',
      change: '+15,58 / +1,06 %',
      direction: 'up',
    },
    {
      symbol: 'SET50',
      label: 'SET50 Blue Chips',
      labels: {
        de: 'SET50 Blue Chips',
        th: 'ดัชนี SET50 หุ้นใหญ่',
        en: 'SET50 Blue Chips',
        ru: 'SET50 Голубые фишки',
        zh: 'SET50 蓝筹指数',
        fr: 'SET50 Valeurs vedettes',
        es: 'SET50 Grandes valores',
        it: 'SET50 Blue Chip',
      },
      value: '1.008,42',
      change: '+10,38 / +1,04 %',
      direction: 'up',
    },
  ],
  fx: [
    {
      symbol: 'EUR/THB',
      label: 'Euro',
      labels: {
        de: 'Euro',
        th: 'ยูโร',
        en: 'Euro',
        ru: 'Евро',
        zh: '欧元',
        fr: 'Euro',
        es: 'Euro',
        it: 'Euro',
      },
      value: '36,69 ฿',
      change: '+0,96 %',
      direction: 'up',
    },
    {
      symbol: 'USD/THB',
      label: 'US-Dollar',
      labels: {
        de: 'US-Dollar',
        th: 'ดอลลาร์สหรัฐ',
        en: 'US Dollar',
        ru: 'Доллар США',
        zh: '美元',
        fr: 'Dollar américain',
        es: 'Dólar estadounidense',
        it: 'Dollaro USA',
      },
      value: '34,19 ฿',
      change: '+0,32 %',
      direction: 'up',
    },
    {
      symbol: 'CHF/THB',
      label: 'Schweizer Franken',
      labels: {
        de: 'Schweizer Franken',
        th: 'ฟรังก์สวิส',
        en: 'Swiss Franc',
        ru: 'Швейцарский франк',
        zh: '瑞士法郎',
        fr: 'Franc suisse',
        es: 'Franco suizo',
        it: 'Franco svizzero',
      },
      value: '39,40 ฿',
      change: '-0,15 %',
      direction: 'down',
    },
    {
      symbol: 'GBP/THB',
      label: 'Britisches Pfund',
      labels: {
        de: 'Britisches Pfund',
        th: 'ปอนด์สเตอร์ลิง',
        en: 'British Pound',
        ru: 'Британский фунт',
        zh: '英镑',
        fr: 'Livre sterling',
        es: 'Libra esterlina',
        it: 'Sterlina britannica',
      },
      value: '43,54 ฿',
      change: '+0,07 %',
      direction: 'up',
    },
    {
      symbol: 'CNY/THB',
      label: 'Chinesischer Yuan',
      labels: {
        de: 'Chinesischer Yuan',
        th: 'หยวนจีน',
        en: 'Chinese Yuan',
        ru: 'Китайский юань',
        zh: '人民币',
        fr: 'Yuan chinois',
        es: 'Yuan chino',
        it: 'Yuan cinese',
      },
      value: '5,11 ฿',
      change: '+0,20 %',
      direction: 'up',
    },
    {
      symbol: 'RUB/THB',
      label: 'Russischer Rubel',
      labels: {
        de: 'Russischer Rubel',
        th: 'รูเบิลรัสเซีย',
        en: 'Russian Ruble',
        ru: 'Российский рубль',
        zh: '俄罗斯卢布',
        fr: 'Rouble russe',
        es: 'Rublo ruso',
        it: 'Rublo russo',
      },
      value: '0,42 ฿',
      change: '0,00 %',
      direction: 'flat',
    },
  ],
  commodities: [
    {
      symbol: 'AU-TH',
      label: 'Goldbarren 96,5 % (1 Baht)',
      labels: {
        de: 'Goldbarren 96,5 % (1 Baht)',
        th: 'ทองคำแท่ง 96.5% (1 บาท)',
        en: 'Thai Gold Bar 96.5% (1 Baht)',
        ru: 'Золото Таиланда 96,5 % (1 бат)',
        zh: '泰国 96.5% 金条（1 铢重）',
        fr: 'Or thaïlandais 96,5 % (1 baht)',
        es: 'Oro tailandés 96,5 % (1 baht)',
        it: 'Oro thailandese 96,5 % (1 baht)',
      },
      value: '60.400 ฿',
      change: '+0,42 %',
      direction: 'up',
    },
    {
      symbol: 'XAU',
      label: 'Gold Spot (Feinunze)',
      labels: {
        de: 'Gold Spot (Feinunze)',
        th: 'ทองคำตลาดโลก (ออนซ์)',
        en: 'Gold Spot (oz)',
        ru: 'Золото спот (унция)',
        zh: '国际现货黄金（盎司）',
        fr: 'Or au comptant (once)',
        es: 'Oro al contado (onza)',
        it: 'Oro spot (oncia)',
      },
      value: '3.612,50 $',
      change: '-0,66 %',
      direction: 'down',
    },
    {
      symbol: 'BRENT',
      label: 'Rohöl Brent (Barrel)',
      labels: {
        de: 'Rohöl Brent (Barrel)',
        th: 'น้ำมันดิบเบรนท์ (บาร์เรล)',
        en: 'Brent Crude (bbl)',
        ru: 'Нефть Brent (баррель)',
        zh: '布伦特原油（桶）',
        fr: 'Pétrole Brent (baril)',
        es: 'Crudo Brent (barril)',
        it: 'Greggio Brent (barile)',
      },
      value: '90,82 $',
      change: '-0,09 %',
      direction: 'down',
    },
  ],
  fuel: [
    {
      symbol: 'G95',
      label: 'Gasohol 95 (PTT)',
      labels: {
        de: 'Gasohol 95 (PTT)',
        th: 'แก๊สโซฮอล์ 95 (ปตท.)',
        en: 'Gasohol 95 (PTT)',
        ru: 'Газохол 95 (PTT)',
        zh: '乙醇汽油 95（PTT）',
        fr: 'Gasohol 95 (PTT)',
        es: 'Gasohol 95 (PTT)',
        it: 'Gasohol 95 (PTT)',
      },
      value: '38,19 ฿/L',
      change: '-1 ฿ ab 30.12.',
      direction: 'down',
    },
    {
      symbol: 'G91',
      label: 'Gasohol 91 (PTT)',
      labels: {
        de: 'Gasohol 91 (PTT)',
        th: 'แก๊สโซฮอล์ 91 (ปตท.)',
        en: 'Gasohol 91 (PTT)',
        ru: 'Газохол 91 (PTT)',
        zh: '乙醇汽油 91（PTT）',
        fr: 'Gasohol 91 (PTT)',
        es: 'Gasohol 91 (PTT)',
        it: 'Gasohol 91 (PTT)',
      },
      value: '37,82 ฿/L',
      change: '-1 ฿ ab 30.12.',
      direction: 'down',
    },
    {
      symbol: 'E20',
      label: 'Gasohol E20 (PTT)',
      labels: {
        de: 'Gasohol E20 (PTT)',
        th: 'แก๊สโซฮอล์ E20 (ปตท.)',
        en: 'Gasohol E20 (PTT)',
        ru: 'Газохол E20 (PTT)',
        zh: '乙醇汽油 E20（PTT）',
        fr: 'Gasohol E20 (PTT)',
        es: 'Gasohol E20 (PTT)',
        it: 'Gasohol E20 (PTT)',
      },
      value: '29,60 ฿/L',
      change: '-1 ฿ ab 30.12.',
      direction: 'down',
    },
    {
      symbol: 'B7',
      label: 'Diesel B7 (PTT)',
      labels: {
        de: 'Diesel B7 (PTT)',
        th: 'ดีเซล B7 (ปตท.)',
        en: 'Diesel B7 (PTT)',
        ru: 'Дизель B7 (PTT)',
        zh: '柴油 B7（PTT）',
        fr: 'Diesel B7 (PTT)',
        es: 'Diésel B7 (PTT)',
        it: 'Diesel B7 (PTT)',
      },
      value: '38,64 ฿/L',
      change: '-1 ฿ ab 30.12.',
      direction: 'down',
    },
  ],
};
