import type { LangCode } from '../data/types';

export type VisaCalcMode = 'visa_exempt_30' | 'tm47_90day' | 'tourist_tr_60';

export type DeadlineUrgency = 'ok' | 'soon' | 'urgent' | 'overdue';

export interface VisaDeadlineResult {
  mode: VisaCalcMode;
  startIsoDate: string;
  referenceIsoDate: string;
  primaryDueIsoDate: string;
  daysUntilPrimary: number;
  urgency: DeadlineUrgency;
  windowStartIsoDate: string;
  windowEndIsoDate: string;
  extendedMaxIsoDate: string | null;
}

export interface VisaCalcUiCopy {
  heading: string;
  subtitle: string;
  modeLabel: string;
  dateLabelEntry: string;
  dateLabelReport: string;
  modes: Record<VisaCalcMode, string>;
  primaryDueLabels: Record<VisaCalcMode, string>;
  windowLabels: Record<VisaCalcMode, string>;
  extensionLabels: Record<'visa_exempt_30' | 'tourist_tr_60', string>;
  daysLeftLabel: (days: number) => string;
  dueTodayLabel: string;
  overdueLabel: (days: number) => string;
  statusLabels: Record<DeadlineUrgency, string>;
  disclaimer: string;
  invalidDateError: string;
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const LOCALE_MAP: Record<LangCode, string> = {
  de: 'de-DE',
  th: 'th-TH',
  en: 'en-GB',
  ru: 'ru-RU',
  zh: 'zh-CN',
  fr: 'fr-FR',
  es: 'es-ES',
  it: 'it-IT',
};

export const DEFAULT_VISA_REFERENCE_DATE = '2026-12-29';

export const VISA_CALC_LABELS: Record<LangCode, VisaCalcUiCopy> = {
  de: {
    heading: 'Interaktiver 90-Tage- & Visum-Fristenrechner',
    subtitle: 'Einreise- oder letztes TM.47-Meldedatum wählen — Fristen werden sofort berechnet',
    modeLabel: 'Aufenthaltsart',
    dateLabelEntry: 'Einreisedatum (Tag 1)',
    dateLabelReport: 'Einreise / letzte TM.47-Meldung',
    modes: {
      visa_exempt_30: '30 Tage visumfrei (+30 Tage Verlängerung)',
      tm47_90day: '90-Tage-Meldung (TM.47)',
      tourist_tr_60: 'Touristenvisum TR (60 + 30 Tage)',
    },
    primaryDueLabels: {
      visa_exempt_30: 'Späteste Ausreise / Verlängerung (Tag 30)',
      tm47_90day: 'Fälligkeit 90-Tage-Meldung (TM.47)',
      tourist_tr_60: 'Ende TR-Erstaufenthalt (Tag 60)',
    },
    windowLabels: {
      visa_exempt_30: 'Empfohlenes Antragsfenster Immigration',
      tm47_90day: 'Meldefenster (−15 bis +7 Tage vor Ort)',
      tourist_tr_60: 'Empfohlenes Verlängerungsfenster',
    },
    extensionLabels: {
      visa_exempt_30: 'Mit +30-Tage-Verlängerung (1.900 ฿, max. Tag 60)',
      tourist_tr_60: 'Mit +30-Tage-Verlängerung (1.900 ฿, max. Tag 90)',
    },
    daysLeftLabel: (d) => `noch ${d} ${d === 1 ? 'Tag' : 'Tage'}`,
    dueTodayLabel: 'Heute fällig',
    overdueLabel: (d) => `${d} ${d === 1 ? 'Tag' : 'Tage'} überschritten`,
    statusLabels: {
      ok: 'Im Zeitplan',
      soon: 'Bald fällig',
      urgent: 'Dringend',
      overdue: 'Überfällig',
    },
    disclaimer: 'Richtwert (Einreisetag zählt als Tag 1). Maßgeblich bleibt stets der Stempel der Thai Immigration im Reisepass.',
    invalidDateError: 'Bitte ein gültiges Datum im Format JJJJ-MM-TT wählen.',
  },
  th: {
    heading: 'เครื่องคำนวณวันครบกำหนดวีซ่าและรายงานตัว 90 วัน',
    subtitle: 'เลือกวันเดินทางเข้าไทยหรือวันรายงานตัว TM.47 ล่าสุด เพื่อคำนวณกำหนดส่งทันที',
    modeLabel: 'ประเภทการพำนัก',
    dateLabelEntry: 'วันที่เดินทางเข้าไทย (นับเป็นวันที่ 1)',
    dateLabelReport: 'วันเข้าไทย / รายงานตัว TM.47 ล่าสุด',
    modes: {
      visa_exempt_30: 'ยกเว้นวีซ่า 30 วัน (ต่อเพิ่มได้ 30 วัน)',
      tm47_90day: 'รายงานตัว 90 วัน (ตม.47)',
      tourist_tr_60: 'วีซ่าท่องเที่ยว TR (60 + 30 วัน)',
    },
    primaryDueLabels: {
      visa_exempt_30: 'วันครบกำหนดพำนัก 30 วัน',
      tm47_90day: 'วันครบกำหนดรายงานตัว 90 วัน',
      tourist_tr_60: 'วันสิ้นสุดวีซ่า TR รอบแรก (60 วัน)',
    },
    windowLabels: {
      visa_exempt_30: 'ช่วงแนะนำยื่นขออยู่ต่อที่ ตม.',
      tm47_90day: 'ช่วงยื่น ตม.47 (ก่อน 15 วัน ถึงหลัง 7 วัน)',
      tourist_tr_60: 'ช่วงแนะนำยื่นต่ออายุวีซ่า',
    },
    extensionLabels: {
      visa_exempt_30: 'หากยื่นต่ออายุ 30 วัน (1,900 บาท · สูงสุดวันที่ 60)',
      tourist_tr_60: 'หากยื่นต่ออายุ 30 วัน (1,900 บาท · สูงสุดวันที่ 90)',
    },
    daysLeftLabel: (d) => `เหลืออีก ${d} วัน`,
    dueTodayLabel: 'ครบกำหนดวันนี้',
    overdueLabel: (d) => `เกินกำหนด ${d} วัน`,
    statusLabels: {
      ok: 'ยังมีเวลา',
      soon: 'ใกล้ครบกำหนด',
      urgent: 'เร่งด่วน',
      overdue: 'เกินกำหนด',
    },
    disclaimer: 'เป็นการคำนวณเบื้องต้น (นับวันเข้าประเทศเป็นวันที่ 1) โปรดยึดวันที่ตามตราประทับ ตม. ในหนังสือเดินทางเป็นหลัก',
    invalidDateError: 'โปรดเลือกวันที่ที่ถูกต้อง',
  },
  en: {
    heading: 'Interactive 90-Day & Visa Deadline Calculator',
    subtitle: 'Pick your entry date or last TM.47 report date to calculate exact Immigration deadlines',
    modeLabel: 'Stay type',
    dateLabelEntry: 'Arrival date (Day 1)',
    dateLabelReport: 'Arrival / last TM.47 report date',
    modes: {
      visa_exempt_30: '30-Day Visa-Exempt (+30-Day Extension)',
      tm47_90day: '90-Day Address Report (TM.47)',
      tourist_tr_60: 'Tourist Visa TR (60 + 30 Days)',
    },
    primaryDueLabels: {
      visa_exempt_30: 'Latest exit or extension due (Day 30)',
      tm47_90day: '90-Day TM.47 report due date',
      tourist_tr_60: 'Initial TR stay expires (Day 60)',
    },
    windowLabels: {
      visa_exempt_30: 'Recommended Immigration apply window',
      tm47_90day: 'In-person window (−15 to +7 days)',
      tourist_tr_60: 'Recommended extension window',
    },
    extensionLabels: {
      visa_exempt_30: 'With +30-day extension (1,900 ฿, max Day 60)',
      tourist_tr_60: 'With +30-day extension (1,900 ฿, max Day 90)',
    },
    daysLeftLabel: (d) => `${d} ${d === 1 ? 'day' : 'days'} left`,
    dueTodayLabel: 'Due today',
    overdueLabel: (d) => `${d} ${d === 1 ? 'day' : 'days'} overdue`,
    statusLabels: {
      ok: 'On track',
      soon: 'Coming up',
      urgent: 'Urgent',
      overdue: 'Overdue',
    },
    disclaimer: 'Guidance only (arrival counts as Day 1). Always verify the exact stamp date in your passport.',
    invalidDateError: 'Please choose a valid YYYY-MM-DD date.',
  },
  ru: {
    heading: 'Калькулятор сроков визы и 90-дневного отчёта (TM.47)',
    subtitle: 'Выберите дату въезда или последнего отчёта TM.47 для расчёта сроков',
    modeLabel: 'Тип пребывания',
    dateLabelEntry: 'Дата въезда (день 1)',
    dateLabelReport: 'Въезд / последний отчёт TM.47',
    modes: {
      visa_exempt_30: 'Безвиз 30 дней (+30 дней продление)',
      tm47_90day: '90-дневный отчёт (TM.47)',
      tourist_tr_60: 'Туристическая виза TR (60 + 30 дней)',
    },
    primaryDueLabels: {
      visa_exempt_30: 'Крайний срок выезда / продления (30-й день)',
      tm47_90day: 'Дата подачи отчёта TM.47 (90-й день)',
      tourist_tr_60: 'Окончание первого срока TR (60-й день)',
    },
    windowLabels: {
      visa_exempt_30: 'Рекомендуемое окно подачи в Иммиграцию',
      tm47_90day: 'Окно подачи (−15 до +7 дней лично)',
      tourist_tr_60: 'Рекомендуемое окно продления',
    },
    extensionLabels: {
      visa_exempt_30: 'С продлением +30 дней (1 900 ฿, до 60-го дня)',
      tourist_tr_60: 'С продлением +30 дней (1 900 ฿, до 90-го дня)',
    },
    daysLeftLabel: (d) => `осталось ${d} дн.`,
    dueTodayLabel: 'Срок сегодня',
    overdueLabel: (d) => `просрочено на ${d} дн.`,
    statusLabels: {
      ok: 'В запасе',
      soon: 'Скоро срок',
      urgent: 'Срочно',
      overdue: 'Просрочено',
    },
    disclaimer: 'Справочный расчёт (день въезда считается 1-м днём). Всегда проверяйте штамп в паспорте.',
    invalidDateError: 'Выберите корректную дату.',
  },
  zh: {
    heading: '互动 90 天报到与签证期限计算器',
    subtitle: '选择入境日期或上次 TM.47 报到日期，即时计算移民局截止时间',
    modeLabel: '停留类型',
    dateLabelEntry: '入境日期（第 1 天）',
    dateLabelReport: '入境 / 上次 TM.47 报到日期',
    modes: {
      visa_exempt_30: '30 天免签（可续签 30 天）',
      tm47_90day: '90 天住址报到（TM.47）',
      tourist_tr_60: '旅游签证 TR（60 + 30 天）',
    },
    primaryDueLabels: {
      visa_exempt_30: '30 天免签截止 / 续签日',
      tm47_90day: '90 天 TM.47 报到截止日',
      tourist_tr_60: 'TR 签证首期截止日（第 60 天）',
    },
    windowLabels: {
      visa_exempt_30: '建议前往移民局办理续签窗口',
      tm47_90day: '报到窗口（提前 15 天至延后 7 天）',
      tourist_tr_60: '建议办理续签窗口',
    },
    extensionLabels: {
      visa_exempt_30: '续签 +30 天后最晚停留日（1,900 泰铢，第 60 天）',
      tourist_tr_60: '续签 +30 天后最晚停留日（1,900 泰铢，第 90 天）',
    },
    daysLeftLabel: (d) => `剩余 ${d} 天`,
    dueTodayLabel: '今日到期',
    overdueLabel: (d) => `已逾期 ${d} 天`,
    statusLabels: {
      ok: '时间充裕',
      soon: '即将到期',
      urgent: '紧急提醒',
      overdue: '已逾期',
    },
    disclaimer: '仅供参考（入境当日计为第 1 天），实际日期请以护照入境章为准。',
    invalidDateError: '请选择有效日期。',
  },
  fr: {
    heading: 'Calculateur de visa et déclaration des 90 jours (TM.47)',
    subtitle: 'Saisissez votre date d’entrée ou dernier TM.47 pour calculer vos échéances',
    modeLabel: 'Type de séjour',
    dateLabelEntry: 'Date d’entrée (Jour 1)',
    dateLabelReport: 'Entrée / dernier TM.47',
    modes: {
      visa_exempt_30: 'Exemption 30 jours (+30 j prolongation)',
      tm47_90day: 'Déclaration des 90 jours (TM.47)',
      tourist_tr_60: 'Visa touriste TR (60 + 30 jours)',
    },
    primaryDueLabels: {
      visa_exempt_30: 'Sortie ou prolongation limite (Jour 30)',
      tm47_90day: 'Échéance déclaration TM.47 (Jour 90)',
      tourist_tr_60: 'Fin du séjour TR initial (Jour 60)',
    },
    windowLabels: {
      visa_exempt_30: 'Fenêtre conseillée à l’Immigration',
      tm47_90day: 'Fenêtre de dépôt (−15 à +7 jours sur place)',
      tourist_tr_60: 'Fenêtre conseillée de prolongation',
    },
    extensionLabels: {
      visa_exempt_30: 'Avec prolongation +30 j (1 900 ฿, max Jour 60)',
      tourist_tr_60: 'Avec prolongation +30 j (1 900 ฿, max Jour 90)',
    },
    daysLeftLabel: (d) => `${d} ${d === 1 ? 'jour' : 'jours'} restants`,
    dueTodayLabel: 'Échéance aujourd’hui',
    overdueLabel: (d) => `dépassé de ${d} j`,
    statusLabels: {
      ok: 'Dans les temps',
      soon: 'Bientôt dû',
      urgent: 'Urgent',
      overdue: 'Dépassé',
    },
    disclaimer: 'Calcul indicatif (le jour d’entrée compte comme Jour 1). Vérifiez toujours le tampon du passeport.',
    invalidDateError: 'Veuillez choisir une date valide.',
  },
  es: {
    heading: 'Calculadora de visado y reporte de 90 días (TM.47)',
    subtitle: 'Elige tu fecha de entrada o último TM.47 para calcular los plazos exactos',
    modeLabel: 'Tipo de estancia',
    dateLabelEntry: 'Fecha de entrada (Día 1)',
    dateLabelReport: 'Entrada / último reporte TM.47',
    modes: {
      visa_exempt_30: 'Exento 30 días (+30 días prórroga)',
      tm47_90day: 'Reporte de 90 días (TM.47)',
      tourist_tr_60: 'Visado turista TR (60 + 30 días)',
    },
    primaryDueLabels: {
      visa_exempt_30: 'Salida o prórroga límite (Día 30)',
      tm47_90day: 'Vencimiento reporte TM.47 (Día 90)',
      tourist_tr_60: 'Fin estancia inicial TR (Día 60)',
    },
    windowLabels: {
      visa_exempt_30: 'Ventana recomendada en Inmigración',
      tm47_90day: 'Ventana de reporte (−15 a +7 días presencial)',
      tourist_tr_60: 'Ventana recomendada de prórroga',
    },
    extensionLabels: {
      visa_exempt_30: 'Con prórroga de +30 días (1.900 ฿, máx. Día 60)',
      tourist_tr_60: 'Con prórroga de +30 días (1.900 ฿, máx. Día 90)',
    },
    daysLeftLabel: (d) => `faltan ${d} ${d === 1 ? 'día' : 'días'}`,
    dueTodayLabel: 'Vence hoy',
    overdueLabel: (d) => `vencido hace ${d} d`,
    statusLabels: {
      ok: 'A tiempo',
      soon: 'Próximo',
      urgent: 'Urgente',
      overdue: 'Vencido',
    },
    disclaimer: 'Cálculo orientativo (el día de entrada cuenta como Día 1). Verifica siempre el sello de tu pasaporte.',
    invalidDateError: 'Selecciona una fecha válida.',
  },
  it: {
    heading: 'Calcolatore scadenze visto e notifica 90 giorni (TM.47)',
    subtitle: 'Scegli la data di ingresso o l’ultima notifica TM.47 per calcolare subito le scadenze',
    modeLabel: 'Tipo di soggiorno',
    dateLabelEntry: 'Data di ingresso (Giorno 1)',
    dateLabelReport: 'Ingresso / ultima notifica TM.47',
    modes: {
      visa_exempt_30: 'Esente da visto 30 giorni (+30 gg proroga)',
      tm47_90day: 'Notifica dei 90 giorni (TM.47)',
      tourist_tr_60: 'Visto turistico TR (60 + 30 giorni)',
    },
    primaryDueLabels: {
      visa_exempt_30: 'Uscita o proroga limite (Giorno 30)',
      tm47_90day: 'Scadenza notifica TM.47 (Giorno 90)',
      tourist_tr_60: 'Fine soggiorno iniziale TR (Giorno 60)',
    },
    windowLabels: {
      visa_exempt_30: 'Finestra consigliata all’Immigrazione',
      tm47_90day: 'Finestra di presentazione (−15 a +7 gg di persona)',
      tourist_tr_60: 'Finestra consigliata per la proroga',
    },
    extensionLabels: {
      visa_exempt_30: 'Con proroga +30 gg (1.900 ฿, max Giorno 60)',
      tourist_tr_60: 'Con proroga +30 gg (1.900 ฿, max Giorno 90)',
    },
    daysLeftLabel: (d) => `mancano ${d} ${d === 1 ? 'giorno' : 'giorni'}`,
    dueTodayLabel: 'Scade oggi',
    overdueLabel: (d) => `scaduto da ${d} ${d === 1 ? 'giorno' : 'giorni'}`,
    statusLabels: {
      ok: 'In tempo',
      soon: 'In scadenza',
      urgent: 'Urgente',
      overdue: 'Scaduto',
    },
    disclaimer: 'Calcolo indicativo (il giorno d’ingresso conta come Giorno 1). Fa sempre fede il timbro sul passaporto.',
    invalidDateError: 'Seleziona una data valida.',
  },
};

export function parseUtcIsoDate(iso: string): Date | null {
  if (!ISO_DATE_RE.test(iso)) return null;
  const [yStr, mStr, dStr] = iso.split('-');
  const y = Number(yStr);
  const m = Number(mStr);
  const d = Number(dStr);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    Number.isNaN(dt.getTime()) ||
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

export function formatUtcIsoDate(dt: Date): string {
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addUtcDays(iso: string, deltaDays: number): string | null {
  const dt = parseUtcIsoDate(iso);
  if (!dt) return null;
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  return formatUtcIsoDate(dt);
}

export function diffUtcDays(fromIso: string, toIso: string): number | null {
  const fromDt = parseUtcIsoDate(fromIso);
  const toDt = parseUtcIsoDate(toIso);
  if (!fromDt || !toDt) return null;
  const msPerDay = 86_400_000;
  return Math.round((toDt.getTime() - fromDt.getTime()) / msPerDay);
}

export function formatLocalizedIsoDate(iso: string, lang: LangCode): string {
  const dt = parseUtcIsoDate(iso);
  if (!dt) return iso;
  return new Intl.DateTimeFormat(LOCALE_MAP[lang], {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

export function calculateThailandStayDeadlines(
  startIsoDate: string,
  mode: VisaCalcMode,
  referenceIsoDate: string = DEFAULT_VISA_REFERENCE_DATE
): VisaDeadlineResult | null {
  const startDt = parseUtcIsoDate(startIsoDate);
  const refDt = parseUtcIsoDate(referenceIsoDate);
  if (!startDt || !refDt) return null;

  let primaryDueIsoDate: string;
  let windowStartIsoDate: string;
  let windowEndIsoDate: string;
  let extendedMaxIsoDate: string | null = null;

  if (mode === 'tm47_90day') {
    // Arrival / last report counts as Day 1 -> Day 90 is +89 days
    primaryDueIsoDate = addUtcDays(startIsoDate, 89)!;
    windowStartIsoDate = addUtcDays(primaryDueIsoDate, -15)!;
    windowEndIsoDate = addUtcDays(primaryDueIsoDate, 7)!;
  } else if (mode === 'visa_exempt_30') {
    // 30-day visa-exempt stay (entry = Day 1 -> Day 30 is +29 days), +30-day extension -> Day 60 (+59 days)
    primaryDueIsoDate = addUtcDays(startIsoDate, 29)!;
    windowStartIsoDate = addUtcDays(primaryDueIsoDate, -10)!;
    windowEndIsoDate = addUtcDays(primaryDueIsoDate, -2)!;
    extendedMaxIsoDate = addUtcDays(startIsoDate, 59)!;
  } else {
    // 60-day Tourist Visa TR (entry = Day 1 -> Day 60 is +59 days), +30-day extension -> Day 90 (+89 days)
    primaryDueIsoDate = addUtcDays(startIsoDate, 59)!;
    windowStartIsoDate = addUtcDays(primaryDueIsoDate, -14)!;
    windowEndIsoDate = addUtcDays(primaryDueIsoDate, -2)!;
    extendedMaxIsoDate = addUtcDays(startIsoDate, 89)!;
  }

  const daysUntilPrimary = diffUtcDays(referenceIsoDate, primaryDueIsoDate)!;
  let urgency: DeadlineUrgency = 'ok';
  if (daysUntilPrimary < 0) urgency = 'overdue';
  else if (daysUntilPrimary <= 7) urgency = 'urgent';
  else if (daysUntilPrimary <= 15) urgency = 'soon';

  return {
    mode,
    startIsoDate,
    referenceIsoDate,
    primaryDueIsoDate,
    daysUntilPrimary,
    urgency,
    windowStartIsoDate,
    windowEndIsoDate,
    extendedMaxIsoDate,
  };
}
