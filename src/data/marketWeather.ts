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
 * Stand: 24. Dezember 2026 (Ausgabe Nr. 12).
 */
export const THAI_MARKET_DATA: ThaiMarketSnapshot = {
  asOfDate: '24.12.2026',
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
      },
      value: '1.459,25',
      change: '+4,59 / +0,32 %',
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
      },
      value: '994,10',
      change: '+1,70 / +0,17 %',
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
      },
      value: '36,35 ฿',
      change: '-0,25 %',
      direction: 'down',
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
      },
      value: '34,01 ฿',
      change: '-0,21 %',
      direction: 'down',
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
      },
      value: '39,35 ฿',
      change: '-0,13 %',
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
      },
      value: '43,42 ฿',
      change: '-0,30 %',
      direction: 'down',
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
      },
      value: '5,08 ฿',
      change: '0,00 %',
      direction: 'flat',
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
      },
      value: '0,41 ฿',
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
      },
      value: '58.550 ฿',
      change: '-1.550 ฿',
      direction: 'down',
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
      },
      value: '3.656,80 $',
      change: '+2,07 %',
      direction: 'up',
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
      },
      value: '90,15 $',
      change: '-3,17 %',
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
      },
      value: '38,19 ฿/L',
      change: 'unv.',
      direction: 'flat',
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
      },
      value: '37,82 ฿/L',
      change: 'unv.',
      direction: 'flat',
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
      },
      value: '29,60 ฿/L',
      change: 'unv.',
      direction: 'flat',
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
      },
      value: '38,64 ฿/L',
      change: 'unv.',
      direction: 'flat',
    },
  ],
};
