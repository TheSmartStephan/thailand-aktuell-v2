import type { LangCode } from '../data/types';
import {
  addUtcDays,
  diffUtcDays,
  parseUtcIsoDate,
} from './visaCalculator';

export const TDAC_OFFICIAL_URL = 'https://tdac.immigration.go.th';
export const TDAC_OFFICIAL_HOST = 'tdac.immigration.go.th';
export const TDAC_WINDOW_DAYS_BEFORE = 3; // 72 hours / 3 calendar days prior to arrival
export const DEFAULT_TDAC_REFERENCE_DATE = '2027-01-02';

export type TdacWindowStatus = 'too_early' | 'open_now' | 'arrival_today' | 'past';

export interface TdacWindowResult {
  arrivalIsoDate: string;
  windowStartIsoDate: string;
  referenceIsoDate: string;
  daysUntilWindowOpens: number;
  daysUntilArrival: number;
  status: TdacWindowStatus;
}

export type TdacTravelerType =
  | 'tourist_visa_exempt'
  | 'visa_holder_expat'
  | 'family_with_children'
  | 'airside_transit'
  | 'thai_national'
  | 'border_pass';

export const TDAC_TRAVELER_TYPES: readonly TdacTravelerType[] = [
  'tourist_visa_exempt',
  'visa_holder_expat',
  'family_with_children',
  'airside_transit',
  'thai_national',
  'border_pass',
] as const;

export interface TdacRequirementVerdict {
  travelerType: TdacTravelerType;
  required: boolean;
  groupSubmissionNote: boolean;
}

/**
 * Computes the exact 72-hour (3-day) pre-arrival TDAC submission window for a planned Thailand arrival date.
 */
export function calculateTdacWindow(
  arrivalIsoDate: string,
  referenceIsoDate: string = DEFAULT_TDAC_REFERENCE_DATE
): TdacWindowResult | null {
  if (!parseUtcIsoDate(arrivalIsoDate) || !parseUtcIsoDate(referenceIsoDate)) {
    return null;
  }

  const windowStartIsoDate = addUtcDays(arrivalIsoDate, -TDAC_WINDOW_DAYS_BEFORE)!;
  const daysUntilWindowOpens = diffUtcDays(referenceIsoDate, windowStartIsoDate)!;
  const daysUntilArrival = diffUtcDays(referenceIsoDate, arrivalIsoDate)!;

  let status: TdacWindowStatus;
  if (daysUntilArrival < 0) {
    status = 'past';
  } else if (daysUntilArrival === 0) {
    status = 'arrival_today';
  } else if (daysUntilWindowOpens > 0) {
    status = 'too_early';
  } else {
    status = 'open_now';
  }

  return {
    arrivalIsoDate,
    windowStartIsoDate,
    referenceIsoDate,
    daysUntilWindowOpens,
    daysUntilArrival,
    status,
  };
}

/**
 * Evaluates whether a traveler category requires submitting the Thailand Digital Arrival Card (TDAC).
 */
export function checkTdacRequirement(travelerType: TdacTravelerType): TdacRequirementVerdict {
  switch (travelerType) {
    case 'tourist_visa_exempt':
    case 'visa_holder_expat':
      return { travelerType, required: true, groupSubmissionNote: false };
    case 'family_with_children':
      return { travelerType, required: true, groupSubmissionNote: true };
    case 'airside_transit':
    case 'thai_national':
    case 'border_pass':
      return { travelerType, required: false, groupSubmissionNote: false };
  }
}

export interface TdacStepItem {
  num: string;
  title: string;
  detail: string;
}

export interface TdacGuideLabels {
  heading: string;
  subtitle: string;
  freeBadge: string;
  portalLabel: string;
  portalButton: string;
  scamWarning: string;
  replacesTm6Note: string;
  stepsHeading: string;
  steps: [TdacStepItem, TdacStepItem, TdacStepItem, TdacStepItem];
  toolsHeading: string;
  calcHeading: string;
  arrivalDateLabel: string;
  windowOpensLabel: string;
  arrivalLabel: string;
  statusLabels: Record<TdacWindowStatus, string>;
  statusHints: {
    tooEarly: (days: number) => string;
    openNow: (daysUntilArrival: number) => string;
    arrivalToday: string;
    past: string;
  };
  invalidDateError: string;
  checkerHeading: string;
  travelerTypeLabel: string;
  requiredBadge: string;
  exemptBadge: string;
  travelerOptions: Record<TdacTravelerType, string>;
  travelerVerdicts: Record<TdacTravelerType, string>;
  checklistHeading: string;
  checklist: string[];
  disclaimer: string;
}

export const TDAC_GUIDE_LABELS: Record<LangCode, TdacGuideLabels> = {
  de: {
    heading: 'Einreise nach Thailand: Digitale Einreisekarte (TDAC)',
    subtitle: 'Pflichtverfahren vor der Ankunft — ersetzt die alte TM.6-Papierkarte auf dem Luft-, Land- und Seeweg.',
    freeBadge: '100 % KOSTENLOS · OFFIZIELLES PORTAL',
    portalLabel: 'Offizielle Regierungsadresse der thailändischen Immigration:',
    portalButton: 'tdac.immigration.go.th öffnen ↗',
    scamWarning:
      'Achtung vor kostenpflichtigen Fake-Seiten: Die TDAC ist bei der thailändischen Einwanderungsbehörde vollständig gratis. Geben Sie niemals Kreditkartendaten auf Drittanbieter-Portalen ein.',
    replacesTm6Note:
      'Wichtig: Die TDAC ist eine digitale Einreisemeldung und kein Visum — Visumpflicht, 30-Tage-Regel und Passgültigkeit (mind. 6 Monate empfohlen) gelten unabhängig weiter.',
    stepsHeading: 'Einreiseverfahren in 4 Schritten',
    steps: [
      {
        num: '01',
        title: 'Unterlagen bereitlegen',
        detail:
          'Reisepass (Daten-Seite für MRZ-Scan), Flug- bzw. Transportnummer, erste Unterkunftsadresse in Thailand (Hotel/Condo inkl. Provinz & Bezirk) sowie Angaben zur Weiter- oder Rückreise bereithalten.',
      },
      {
        num: '02',
        title: '72-Stunden-Fenster nutzen',
        detail:
          'Die TDAC frühestens 3 Tage (72 Stunden) vor dem Ankunftsdatum auf tdac.immigration.go.th ausfüllen — frühere Eingaben werden vom System abgewiesen. Familien können Gruppen bis 10 Personen gemeinsam anmelden.',
      },
      {
        num: '03',
        title: 'Formular & Gesundheitsangaben prüfen',
        detail:
          'Passdaten per Scanner oder manuell eintragen, Reisedaten, Unterkunft und die kurze Gesundheits- bzw. 14-Tage-Reisehistorie ergänzen. Passnummer und Ankunftsdatum vor dem Absenden doppelt prüfen.',
      },
      {
        num: '04',
        title: 'QR-Code sichern & entspannt einreisen',
        detail:
          'Bestätigung mit QR-Code per E-Mail abrufen, als Screenshot offline auf dem Handy speichern oder ausdrucken. Änderungen sind vor Ankunft online möglich; bei Vergessen stehen an Flughäfen wie BKK, DMK, HKT und CNX Kiosk-Terminals bereit.',
      },
    ],
    toolsHeading: 'Interaktiver Fristen- & Pflicht-Check',
    calcHeading: '72-Stunden-Zeitfenster berechnen',
    arrivalDateLabel: 'Geplantes Ankunftsdatum in Thailand',
    windowOpensLabel: 'Früheste TDAC-Eingabe (72 Std. vorher)',
    arrivalLabel: 'Spätestens vor Grenzkontrolle',
    statusLabels: {
      too_early: 'Noch zu früh',
      open_now: 'Fenster geöffnet',
      arrival_today: 'Ankunft heute',
      past: 'Datum liegt zurück',
    },
    statusHints: {
      tooEarly: (days) => `Das 72-Std.-Fenster öffnet in ${days} ${days === 1 ? 'Tag' : 'Tagen'}.`,
      openNow: (days) => `Jetzt direkt online ausfüllen (Ankunft in ${days} ${days === 1 ? 'Tag' : 'Tagen'}).`,
      arrivalToday: 'Heute noch vor der Passkontrolle online oder am Flughafen-Kiosk abschicken.',
      past: 'Bitte ein aktuelles oder künftiges Ankunftsdatum wählen.',
    },
    invalidDateError: 'Bitte ein gültiges Ankunftsdatum (JJJJ-MM-TT) wählen.',
    checkerHeading: 'Brauche ich die TDAC? Schnell-Check',
    travelerTypeLabel: 'Reisestatus auswählen',
    requiredBadge: 'TDAC PFLICHT',
    exemptBadge: 'BEFREIT (KEINE TDAC)',
    travelerOptions: {
      tourist_visa_exempt: 'Tourist · Visumfreie Einreise (30 Tage)',
      visa_holder_expat: 'Visum / Expat (TR, Non-O/B/ED, DTV, LTR, Elite, Re-Entry)',
      family_with_children: 'Familie mit Kindern / Babys (unter 12 Jahren)',
      airside_transit: 'Flughafen-Transit (ohne Passkontrolle / Airside)',
      thai_national: 'Thailändische Staatsbürger (Thai-Pass)',
      border_pass: 'Lokaler Border Pass / aktive Flug- oder Schiffscrew',
    },
    travelerVerdicts: {
      tourist_visa_exempt:
        'Pflicht: Auch bei visumfreier Einreise muss die TDAC innerhalb von 72 Stunden vor der Ankunft online übermittelt werden.',
      visa_holder_expat:
        'Pflicht: Es gibt keine Ausnahme nach Visakategorie — auch Inhaber von Non-Immigrant-, DTV-, LTR-, Elite-Visa oder Re-Entry Permits benötigen die TDAC.',
      family_with_children:
        'Pflicht für jedes Kind (auch Säuglinge): Eltern oder Begleitpersonen können über die Gruppenfunktion bis zu 10 Reisende gemeinsam anmelden.',
      airside_transit:
        'Befreit — aber nur, wenn Sie im internationalen Transitbereich bleiben. Müssen Sie Gepäck abholen, den Flughafen wechseln oder einreisen, ist die TDAC Pflicht.',
      thai_national:
        'Befreit: Wer mit gültigem thailändischem Reisepass einreist, benötigt keine TDAC.',
      border_pass:
        'Befreit: Reisende mit lokalem Grenzübertrittsschein (Border Pass) sowie im Dienst befindliche Flug- und Schiffsbesatzungen sind ausgenommen.',
    },
    checklistHeading: 'Kompakte Checkliste für Abflug & Passkontrolle',
    checklist: [
      'Reisepass gültig (mind. 6 Monate empfohlen) — Passnummer exakt wie in der TDAC-Bestätigung.',
      'TDAC-QR-Code als Offline-Screenshot auf dem Smartphone (oder als Ausdruck) griffbereit halten.',
      'Erste Hotel- oder Wohnadresse in Thailand samt Provinz für Formular & mögliche Rückfragen notieren.',
      'Bei visumfreier Einreise: Nachweis über Weiter-/Rückflugticket sowie ausreichende Reisekasse bereithalten.',
      'Falls vergessen: Kostenlose TDAC-Kioske stehen vor der Passkontrolle an Suvarnabhumi, Don Mueang, Phuket & Chiang Mai.',
    ],
    disclaimer:
      'Redaktionelle Service-Übersicht (Stand: 2. Januar 2027). Maßgeblich sind stets die aktuellen Vorgaben des Immigration Bureau unter tdac.immigration.go.th.',
  },
  th: {
    heading: 'ขั้นตอนเข้าประเทศไทย: บัตรขาเข้าดิจิทัล (TDAC)',
    subtitle: 'แบบฟอร์มออนไลน์ภาคบังคับก่อนเดินทางถึง — แทนที่ใบ ตม.6 แบบกระดาษทั้งทางอากาศ บก และน้ำ',
    freeBadge: 'ฟรี 100% · เว็บไซต์ทางการเท่านั้น',
    portalLabel: 'เว็บไซต์ทางการของสำนักงานตรวจคนเข้าเมือง:',
    portalButton: 'เปิด tdac.immigration.go.th ↗',
    scamWarning:
      'ระวังเว็บไซต์ปลอมเรียกเก็บค่าธรรมเนียม: การลงทะเบียน TDAC กับ ตม. ฟรีทุกขั้นตอน ห้ามกรอกข้อมูลบัตรเครดิตในเว็บตัวแทนที่ไม่ใช่ทางการ',
    replacesTm6Note:
      'หมายเหตุสำคัญ: TDAC เป็นการแจ้งข้อมูลขาเข้าดิจิทัล ไม่ใช่วีซ่า — เงื่อนไขวีซ่า อายุพาสปอร์ต และสิทธิ์พำนักยังคงมีผลตามเดิม',
    stepsHeading: '4 ขั้นตอนกรอก TDAC ก่อนเข้าประเทศ',
    steps: [
      {
        num: '01',
        title: 'เตรียมเอกสารให้พร้อม',
        detail:
          'เตรียมหนังสือเดินทาง หมายเลขเที่ยวบินหรือพาหนะ ที่อยู่โรงแรมหรือที่พักแห่งแรกในไทย (จังหวัดและอำเภอ/เขต) และข้อมูลการเดินทางกลับ',
      },
      {
        num: '02',
        title: 'ลงทะเบียนล่วงหน้าไม่เกิน 72 ชั่วโมง',
        detail:
          'กรอกข้อมูลผ่าน tdac.immigration.go.th ภายใน 3 วัน (72 ชม.) ก่อนวันเดินทางถึง ระบบไม่รับการกรอกล่วงหน้านานกว่านั้น และรองรับการกรอกแบบกลุ่มสูงสุด 10 คน',
      },
      {
        num: '03',
        title: 'ตรวจสอบข้อมูลและแบบคัดกรองสุขภาพ',
        detail:
          'สแกน MRZ หรือพิมพ์ข้อมูลหนังสือเดินทาง รายละเอียดเที่ยวบิน ที่พัก และประวัติการเดินทาง 14 วันล่าสุด ตรวจเลขพาสปอร์ตและวันถึงให้ถูกต้องก่อนกดส่ง',
      },
      {
        num: '04',
        title: 'บันทึก QR Code และผ่าน ตม.',
        detail:
          'เซฟ QR Code จากอีเมลเป็นภาพหน้าจอไว้ในมือถือ (เปิดดูออฟไลน์ได้) หรือพิมพ์ติดตัว หากข้อมูลเปลี่ยนสามารถแก้ไขออนไลน์ก่อนถึง หรือใช้ตู้คีออสก์ที่สนามบินได้',
      },
    ],
    toolsHeading: 'เครื่องมือเช็กช่วงเวลาและสิทธิ์การยื่น TDAC',
    calcHeading: 'คำนวณวันเปิดระบบ 72 ชั่วโมง',
    arrivalDateLabel: 'วันกำหนดเดินทางถึงประเทศไทย',
    windowOpensLabel: 'เริ่มกรอก TDAC ได้ตั้งแต่ (ก่อน 72 ชม.)',
    arrivalLabel: 'ยื่นก่อนผ่านด่านตรวจคนเข้าเมือง',
    statusLabels: {
      too_early: 'ยังไม่ถึงเวลาเปิดระบบ',
      open_now: 'เปิดให้กรอกได้แล้ว',
      arrival_today: 'เดินทางถึงวันนี้',
      past: 'วันที่ผ่านมาแล้ว',
    },
    statusHints: {
      tooEarly: (days) => `ระบบจะเปิดให้กรอกในอีก ${days} วัน`,
      openNow: (days) => `กรอกออนไลน์ได้ทันที (เหลืออีก ${days} วันถึงวันเดินทาง)`,
      arrivalToday: 'ควรกรอกออนไลน์ให้เสร็จก่อนเข้าแถว ตม. หรือใช้ตู้คีออสก์ที่สนามบิน',
      past: 'โปรดเลือกวันเดินทางถึงที่เป็นปัจจุบันหรือในอนาคต',
    },
    invalidDateError: 'โปรดระบุวันที่ให้ถูกต้อง (YYYY-MM-DD)',
    checkerHeading: 'ตรวจสอบว่าต้องกรอก TDAC หรือไม่',
    travelerTypeLabel: 'เลือกประเภทผู้เดินทาง',
    requiredBadge: 'ต้องกรอก TDAC',
    exemptBadge: 'ได้รับการยกเว้น',
    travelerOptions: {
      tourist_visa_exempt: 'นักท่องเที่ยวต่างชาติ · ยกเว้นวีซ่า (30 วัน)',
      visa_holder_expat: 'ผู้ถือวีซ่า / ชาวต่างชาติพำนัก (TR, Non-O/B/ED, DTV, LTR, Elite, Re-Entry)',
      family_with_children: 'ครอบครัวพร้อมเด็ก / ทารก (อายุต่ำกว่า 12 ปี)',
      airside_transit: 'ผู้โดยสารต่อเครื่องในเขตทรานซิต (ไม่ผ่าน ตม.)',
      thai_national: 'ผู้ถือหนังสือเดินทางไทย',
      border_pass: 'บัตรผ่านแดนท้องถิ่น (Border Pass) / ลูกเรือปฏิบัติหน้าที่',
    },
    travelerVerdicts: {
      tourist_visa_exempt: 'ต้องกรอก: นักท่องเที่ยวต่างชาติทุกคนแม้เข้าแบบยกเว้นวีซ่าต้องลงทะเบียน TDAC ภายใน 72 ชม. ก่อนถึง',
      visa_holder_expat: 'ต้องกรอก: ไม่มีการยกเว้นตามประเภทวีซ่า ทั้ง Non-Immigrant, DTV, LTR, Elite และ Re-Entry Permit ต้องยื่นทุกคน',
      family_with_children: 'ต้องกรอกทุกคนรวมถึงทารก: ผู้ปกครองสามารถยื่นแบบกลุ่มได้สูงสุด 10 คนในครั้งเดียว',
      airside_transit: 'ยกเว้นเฉพาะกรณีต่อเครื่องในเขตปลอดอากรโดยไม่ผ่าน ตม. หากต้องรับกระเป๋าหรือเปลี่ยนสนามบินต้องกรอก TDAC',
      thai_national: 'ได้รับการยกเว้น: คนไทยที่เดินทางเข้าประเทศด้วยหนังสือเดินทางไทยไม่ต้องกรอก TDAC',
      border_pass: 'ได้รับการยกเว้น: ผู้ใช้บัตรผ่านแดนชั่วคราวตามแนวชายแดนและลูกเรือที่ปฏิบัติหน้าที่ได้รับการยกเว้น',
    },
    checklistHeading: 'เช็กลิสต์ก่อนขึ้นเครื่องและด่าน ตม.',
    checklist: [
      'ตรวจสอบอายุหนังสือเดินทางและเช็กให้เลขพาสปอร์ตตรงกับเอกสารยืนยัน TDAC ทุกตัวอักษร',
      'บันทึก QR Code เป็นรูปภาพออฟไลน์ในโทรศัพท์ไว้แสดงทันทีแม้ไม่มีสัญญาณอินเทอร์เน็ต',
      'เตรียมที่อยู่โรงแรมหรือที่พักแห่งแรกในไทยพร้อมจังหวัด/อำเภอให้ครบถ้วน',
      'เตรียมตั๋วขากลับและหลักฐานค่าใช้จ่ายตามเกณฑ์เมื่อเข้าแบบยกเว้นวีซ่า',
      'หากลืมกรอก สามารถใช้จุดบริการคีออสก์ TDAC ฟรีที่สนามบินสุวรรณภูมิ ดอนเมือง ภูเก็ต และเชียงใหม่',
    ],
    disclaimer:
      'สรุปข้อมูลบริการโดยกองบรรณาธิการ (อัปเดต 2 ม.ค. 2027) โปรดยึดประกาศล่าสุดของสำนักงานตรวจคนเข้าเมืองที่ tdac.immigration.go.th เป็นสำคัญ',
  },
  en: {
    heading: 'Entering Thailand: Digital Arrival Card (TDAC)',
    subtitle: 'Mandatory pre-arrival online declaration replacing the paper TM.6 card across air, land, and sea borders.',
    freeBadge: '100% FREE · OFFICIAL PORTAL ONLY',
    portalLabel: 'Official Royal Thai Immigration Bureau portal:',
    portalButton: 'Open tdac.immigration.go.th ↗',
    scamWarning:
      'Beware of paid look-alike websites: TDAC submission is 100% free on the official Immigration Bureau portal. Never pay third-party sites to file it.',
    replacesTm6Note:
      'Important: TDAC is an electronic arrival declaration, not a visa — visa rules, the 30-day exemption limit, and passport validity (6 months recommended) still apply.',
    stepsHeading: 'Entry Procedure in 4 Steps',
    steps: [
      {
        num: '01',
        title: 'Prepare Your Travel Details',
        detail:
          'Keep your passport (for MRZ scan or manual entry), flight or transport number, first Thailand accommodation address (hotel/condo with province & district), and onward travel info ready.',
      },
      {
        num: '02',
        title: 'Respect the 72-Hour Window',
        detail:
          'Submit online at tdac.immigration.go.th within 3 days (72 hours) before your arrival date — earlier submissions are not accepted. Families can submit group forms for up to 10 travelers.',
      },
      {
        num: '03',
        title: 'Complete & Double-Check Form',
        detail:
          'Fill in passport details, arrival routing, accommodation address, and the brief 14-day travel/health declaration. Verify your passport number and arrival date carefully before submitting.',
      },
      {
        num: '04',
        title: 'Save Your QR Code & Clear Border',
        detail:
          'Download or screenshot the confirmation QR code for offline access (or print a copy). Details can be edited online before arrival; free airport kiosks at BKK, DMK, HKT, and CNX serve as backup.',
      },
    ],
    toolsHeading: 'Interactive 72-Hour Window & Eligibility Check',
    calcHeading: '72-Hour TDAC Submission Window',
    arrivalDateLabel: 'Planned Arrival Date in Thailand',
    windowOpensLabel: 'Earliest TDAC Filing (72h Prior)',
    arrivalLabel: 'Submit Before Border Control',
    statusLabels: {
      too_early: 'Too early to file',
      open_now: 'Submission window open',
      arrival_today: 'Arriving today',
      past: 'Date is in the past',
    },
    statusHints: {
      tooEarly: (days) => `Your 72-hour window opens in ${days} ${days === 1 ? 'day' : 'days'}.`,
      openNow: (days) => `You can submit online right now (${days} ${days === 1 ? 'day' : 'days'} until arrival).`,
      arrivalToday: 'Submit online before reaching Immigration or use a free airport TDAC kiosk.',
      past: 'Select today or a future arrival date to calculate your filing window.',
    },
    invalidDateError: 'Please choose a valid arrival date (YYYY-MM-DD).',
    checkerHeading: 'Do I Need a TDAC? Quick Check',
    travelerTypeLabel: 'Select Traveler Category',
    requiredBadge: 'TDAC REQUIRED',
    exemptBadge: 'EXEMPT (NO TDAC)',
    travelerOptions: {
      tourist_visa_exempt: 'Tourist · Visa-Exempt Entry (30 Days)',
      visa_holder_expat: 'Visa Holder / Expat (TR, Non-O/B/ED, DTV, LTR, Elite, Re-Entry)',
      family_with_children: 'Family with Children / Infants (Under 12)',
      airside_transit: 'Airport Transit (Airside Only, No Immigration)',
      thai_national: 'Thai National (Entering on Thai Passport)',
      border_pass: 'Local Border Pass / Operating Air or Sea Crew',
    },
    travelerVerdicts: {
      tourist_visa_exempt:
        'Required: Every visa-exempt traveler must submit a TDAC within 72 hours prior to arriving in Thailand.',
      visa_holder_expat:
        'Required: There are no visa-class exemptions — holders of Tourist, Non-Immigrant, DTV, LTR, Privilege/Elite visas, and Re-Entry Permits all need a TDAC.',
      family_with_children:
        'Required for every child including infants: Parents or guardians may file a group application for up to 10 travelers together.',
      airside_transit:
        'Exempt — strictly if you remain airside without clearing Immigration. If you collect bags, switch airports, or leave the transit zone, a TDAC is mandatory.',
      thai_national:
        'Exempt: Thai citizens entering Thailand on a valid Thai passport do not submit a TDAC.',
      border_pass:
        'Exempt: Eligible local Border Pass entrants and on-duty operating airline or marine crew are exempt.',
    },
    checklistHeading: 'Pre-Flight & Border Control Checklist',
    checklist: [
      'Passport valid (6+ months recommended) with number matching your TDAC confirmation exactly.',
      'Save your TDAC QR code as an offline phone screenshot or printed page before boarding.',
      'Keep your first hotel/condo address in Thailand (including province & district) handy.',
      'Visa-exempt visitors: carry proof of onward/return travel and adequate funds if requested.',
      'Forgot to file? Free self-service TDAC kiosks are available before Immigration at BKK, DMK, HKT & CNX.',
    ],
    disclaimer:
      'Editorial service guide (as of 2 January 2027). Official rules are governed solely by the Thai Immigration Bureau at tdac.immigration.go.th.',
  },
  ru: {
    heading: 'Въезд в Таиланд: Цифровая карта прибытия (TDAC)',
    subtitle: 'Обязательная онлайн-декларация до прилёта — заменяет бумажную форму TM.6 на воздушных, наземных и морских границах.',
    freeBadge: '100 % БЕСПЛАТНО · ОФИЦИАЛЬНЫЙ ПОРТАЛ',
    portalLabel: 'Официальный портал Иммиграционного бюро Таиланда:',
    portalButton: 'Открыть tdac.immigration.go.th ↗',
    scamWarning:
      'Остерегайтесь платных сайтов-подделок: оформление TDAC полностью бесплатно. Никогда не вводите данные банковской карты на сторонних ресурсах.',
    replacesTm6Note:
      'Важно: TDAC — это электронная миграционная карта, а не виза. Визовые правила, лимит безвизового въезда и требования к сроку действия паспорта сохраняются.',
    stepsHeading: 'Процедура въезда за 4 шага',
    steps: [
      {
        num: '01',
        title: 'Подготовьте данные',
        detail:
          'Приготовьте загранпаспорт, номер рейса или транспорта, адрес первого отеля/жилья в Таиланде (провинция и район) и данные обратного билета.',
      },
      {
        num: '02',
        title: 'Соблюдайте правило 72 часов',
        detail:
          'Подайте анкету на tdac.immigration.go.th не ранее чем за 3 дня (72 часа) до даты прибытия. Семьи и группы могут оформить до 10 человек вместе.',
      },
      {
        num: '03',
        title: 'Заполните и проверьте анкету',
        detail:
          'Внесите паспортные данные (сканер MRZ или вручную), маршрут, адрес проживания и краткую декларацию о поездках за 14 дней. Внимательно проверьте номер паспорта и дату прилёта.',
      },
      {
        num: '04',
        title: 'Сохраните QR-код для контроля',
        detail:
          'Сохраните QR-код из письма в виде скриншота на телефоне (без интернета) или распечатайте. Данные можно изменить онлайн до прилёта; в аэропортах BKK, DMK, HKT и CNX есть киоски.',
      },
    ],
    toolsHeading: 'Калькулятор 72 часов и проверка необходимости TDAC',
    calcHeading: 'Расчёт окна подачи за 72 часа',
    arrivalDateLabel: 'Планируемая дата прилёта в Таиланд',
    windowOpensLabel: 'Самая ранняя подача (за 72 часа)',
    arrivalLabel: 'Подать до паспортного контроля',
    statusLabels: {
      too_early: 'Пока слишком рано',
      open_now: 'Окно подачи открыто',
      arrival_today: 'Прибытие сегодня',
      past: 'Дата уже прошла',
    },
    statusHints: {
      tooEarly: (days) => `Окно 72 часов откроется через ${days} дн.`,
      openNow: (days) => `Можно подавать прямо сейчас (до прилёта ${days} дн.).`,
      arrivalToday: 'Отправьте форму онлайн до паспортного контроля или в киоске аэропорта.',
      past: 'Выберите сегодняшнюю или будущую дату прибытия.',
    },
    invalidDateError: 'Укажите корректную дату прибытия (ГГГГ-ММ-ДД).',
    checkerHeading: 'Нужна ли мне карта TDAC?',
    travelerTypeLabel: 'Выберите категорию путешественника',
    requiredBadge: 'TDAC ОБЯЗАТЕЛЬНА',
    exemptBadge: 'НЕ ТРЕБУЕТСЯ',
    travelerOptions: {
      tourist_visa_exempt: 'Турист · Безвизовый въезд (30 дней)',
      visa_holder_expat: 'Обладатель визы / экспат (TR, Non-O/B/ED, DTV, LTR, Elite, Re-Entry)',
      family_with_children: 'Семья с детьми / младенцами (до 12 лет)',
      airside_transit: 'Транзит в аэропорту (без выхода через границу)',
      thai_national: 'Гражданин Таиланда (тайский паспорт)',
      border_pass: 'Пограничный пропуск (Border Pass) / экипаж при исполнении',
    },
    travelerVerdicts: {
      tourist_visa_exempt: 'Обязательно: даже при безвизовом въезде TDAC необходимо подать за 72 часа до прилёта.',
      visa_holder_expat: 'Обязательно: исключений по типам виз нет — владельцы Non-Immigrant, DTV, LTR, Elite и Re-Entry Permit также подают TDAC.',
      family_with_children: 'Обязательно для каждого ребёнка, включая младенцев: родители могут подать групповую заявку до 10 человек.',
      airside_transit: 'Не требуется только при транзите без прохождения паспортного контроля. Если нужно получить багаж или сменить аэропорт — TDAC обязательна.',
      thai_national: 'Не требуется: граждане Таиланда с тайским паспортом освобождены от TDAC.',
      border_pass: 'Не требуется: освобождены владельцы локальных пограничных пропусков и действующие экипажи.',
    },
    checklistHeading: 'Чек-лист перед вылетом и на границе',
    checklist: [
      'Паспорт (рекомендуется срок действия от 6 месяцев) с точным совпадением номера в TDAC.',
      'Сделайте офлайн-скриншот QR-кода на телефон или возьмите распечатку.',
      'Подготовьте точный адрес первого отеля или кондо в Таиланде (провинция и район).',
      'При безвизовом въезде держите под рукой обратный билет и подтверждение средств.',
      'Если забыли оформить заранее: перед контролем в BKK, DMK, HKT и CNX работают бесплатные киоски TDAC.',
    ],
    disclaimer:
      'Редакционная памятка (по состоянию на 2 января 2027 г.). Официальные правила публикуются на tdac.immigration.go.th.',
  },
  zh: {
    heading: '泰国入境流程：数字入境卡（TDAC）指南',
    subtitle: '抵达泰国前必须在线填报的电子入境卡——全面取代航空、陆路及水路旧版 TM.6 纸质卡。',
    freeBadge: '100% 免费 · 仅限官方入口',
    portalLabel: '泰国移民局唯一官方申报网址：',
    portalButton: '前往 tdac.immigration.go.th ↗',
    scamWarning:
      '谨防收费仿冒网站：泰国移民局 TDAC 申报完全免费，切勿在任何第三方代办网站支付费用或填写信用卡信息。',
    replacesTm6Note:
      '重要提示：TDAC 仅为电子入境信息申报，并非签证；免签停留天数、各类签证规定及护照有效期（建议满6个月）均照常适用。',
    stepsHeading: '入境申报 4 步流程',
    steps: [
      {
        num: '01',
        title: '提前备齐资料',
        detail:
          '准备好护照信息页（支持扫描 MRZ 码）、航班号或交通方式、泰国首站住宿地址（含府与区）以及返程或续程机票信息。',
      },
      {
        num: '02',
        title: '把握抵达前 72 小时窗口',
        detail:
          '须在抵达日期前 3 天（72 小时）内登录 tdac.immigration.go.th 填报，过早提交系统不予受理。家庭出行支持最多 10 人团体申报。',
      },
      {
        num: '03',
        title: '填写并核对健康申报',
        detail:
          '录入护照信息、行程、住宿地址及近 14 天旅居健康声明。提交前务必仔细核对护照号与抵达日期，避免通关延误。',
      },
      {
        num: '04',
        title: '保存二维码顺利通关',
        detail:
          '查收确认邮件并将二维码截图离线保存于手机（或打印携带）。抵达前可在线修改信息；若未提前填写，可在 BKK、DMK、HKT、CNX 机场自助机补填。',
      },
    ],
    toolsHeading: '72 小时填报窗口与适用人群自查',
    calcHeading: '72 小时填报时间计算',
    arrivalDateLabel: '计划抵达泰国日期',
    windowOpensLabel: '最早可填报日期（提前 72 小时）',
    arrivalLabel: '须于边检通关前提交',
    statusLabels: {
      too_early: '尚未开放填报',
      open_now: '当前已可填报',
      arrival_today: '今日抵达',
      past: '日期已过',
    },
    statusHints: {
      tooEarly: (days) => `距离开放 72 小时填报窗口还有 ${days} 天。`,
      openNow: (days) => `现在即可在线填报（距抵达还有 ${days} 天）。`,
      arrivalToday: '请在排队过边检前在线提交，或使用机场免费 TDAC 自助终端。',
      past: '请选择今天或未来的计划抵达日期。',
    },
    invalidDateError: '请输入有效的抵达日期（YYYY-MM-DD）。',
    checkerHeading: '我需要填报 TDAC 吗？快速判断',
    travelerTypeLabel: '选择旅客身份',
    requiredBadge: '必须填报 TDAC',
    exemptBadge: '免于填报',
    travelerOptions: {
      tourist_visa_exempt: '外籍游客 · 免签入境（30 天）',
      visa_holder_expat: '各类签证 / 长期居留（TR、Non-O/B/ED、DTV、LTR、精英签、回头签）',
      family_with_children: '携儿童或婴幼儿同行（12 岁以下）',
      airside_transit: '机场国际中转（不入境、不出隔离区）',
      thai_national: '泰国籍旅客（持泰国护照）',
      border_pass: '边境通行证（Border Pass）/ 执勤机组船员',
    },
    travelerVerdicts: {
      tourist_visa_exempt: '必须填报：即使享受免签入境政策，也须在抵达前 72 小时内完成 TDAC 线上提交。',
      visa_holder_expat: '必须填报：不按签证类别豁免——旅游签、非移民签、DTV、LTR、精英签及回头签持有人均须填报。',
      family_with_children: '所有儿童及婴幼儿均须填报：家长可通过团体功能一次为最多 10 名同行人提交。',
      airside_transit: '仅限留在国际隔离区且不经过边检的中转旅客免填；如需提取行李、更换机场或入境住宿则必须填报。',
      thai_national: '免于填报：持有效泰国护照入境的泰国公民无需填写 TDAC。',
      border_pass: '免于填报：持陆路边境通行证旅客及当班执勤航空/海运乘务人员可免填。',
    },
    checklistHeading: '登机与边检精简核对清单',
    checklist: [
      '确认护照有效期（建议 6 个月以上），且护照号码与 TDAC 确认单完全一致。',
      '将 TDAC 二维码保存为手机离线截图或纸质打印件，防止落地无网。',
      '备妥泰国首晚酒店或住所完整地址（含府/市名称）。',
      '免签入境旅客建议备好离境机票订单与相应旅费证明以备抽查。',
      '如忘记提前填报，素万那普、廊曼、普吉与清迈机场入境大厅均设有免费 TDAC 自助机。',
    ],
    disclaimer:
      '编辑部实用说明（截至 2027 年 1 月 2 日）。具体政策以泰国移民局 tdac.immigration.go.th 最新公告为准。',
  },
  fr: {
    heading: 'Entrée en Thaïlande : Carte d’arrivée numérique (TDAC)',
    subtitle: 'Déclaration en ligne obligatoire avant l’arrivée — remplace la carte papier TM.6 par air, terre et mer.',
    freeBadge: '100 % GRATUIT · PORTAIL OFFICIEL',
    portalLabel: 'Site officiel de l’Immigration thaïlandaise :',
    portalButton: 'Ouvrir tdac.immigration.go.th ↗',
    scamWarning:
      'Attention aux sites payants frauduleux : la TDAC est entièrement gratuite sur le portail officiel. Ne saisissez jamais votre carte bancaire sur un site tiers.',
    replacesTm6Note:
      'Important : la TDAC est une déclaration d’entrée numérique et non un visa — les règles de visa, la limite d’exemption et la validité du passeport (6 mois recommandés) restent applicables.',
    stepsHeading: 'Procédure d’entrée en 4 étapes',
    steps: [
      {
        num: '01',
        title: 'Préparer les informations',
        detail:
          'Gardez à portée de main votre passeport, numéro de vol/transport, première adresse d’hébergement en Thaïlande (province et district) ainsi que les infos de vol retour.',
      },
      {
        num: '02',
        title: 'Respecter la fenêtre de 72 heures',
        detail:
          'Soumettez le formulaire sur tdac.immigration.go.th au plus tôt 3 jours (72 h) avant votre arrivée. Les familles peuvent enregistrer un groupe jusqu’à 10 voyageurs.',
      },
      {
        num: '03',
        title: 'Remplir et relire la déclaration',
        detail:
          'Saisissez les données passeport (scan MRZ ou manuel), le vol, l’hébergement et la brève déclaration sanitaire (14 derniers jours). Vérifiez soigneusement le numéro de passeport.',
      },
      {
        num: '04',
        title: 'Enregistrer le QR code et passer la frontière',
        detail:
          'Conservez le QR code reçu par e-mail en capture hors ligne sur téléphone ou imprimé. Modification en ligne possible avant arrivée ; bornes gratuites disponibles à BKK, DMK, HKT et CNX.',
      },
    ],
    toolsHeading: 'Calculateur 72 h & vérification d’obligation',
    calcHeading: 'Calculer la fenêtre des 72 heures',
    arrivalDateLabel: 'Date d’arrivée prévue en Thaïlande',
    windowOpensLabel: 'Ouverture du dépôt TDAC (72 h avant)',
    arrivalLabel: 'À soumettre avant le contrôle',
    statusLabels: {
      too_early: 'Trop tôt pour déposer',
      open_now: 'Fenêtre ouverte',
      arrival_today: 'Arrivée aujourd’hui',
      past: 'Date passée',
    },
    statusHints: {
      tooEarly: (days) => `La fenêtre de 72 h ouvrira dans ${days} ${days === 1 ? 'jour' : 'jours'}.`,
      openNow: (days) => `Vous pouvez remplir la TDAC dès maintenant (arrivée dans ${days} ${days === 1 ? 'jour' : 'jours'}).`,
      arrivalToday: 'Soumettez en ligne avant le passage à l’immigration ou via une borne gratuite à l’aéroport.',
      past: 'Choisissez aujourd’hui ou une date d’arrivée future.',
    },
    invalidDateError: 'Veuillez saisir une date d’arrivée valide (AAAA-MM-JJ).',
    checkerHeading: 'Ai-je besoin de la TDAC ? Vérification',
    travelerTypeLabel: 'Choisir votre situation',
    requiredBadge: 'TDAC OBLIGATOIRE',
    exemptBadge: 'EXEMPTÉ (SANS TDAC)',
    travelerOptions: {
      tourist_visa_exempt: 'Touriste · Exemption de visa (30 jours)',
      visa_holder_expat: 'Titulaire de visa / Expat (TR, Non-O/B/ED, DTV, LTR, Elite, Re-Entry)',
      family_with_children: 'Famille avec enfants / bébés (moins de 12 ans)',
      airside_transit: 'Transit aéroportuaire (zone internationale sans immigration)',
      thai_national: 'Ressortissant thaïlandais (passeport thaï)',
      border_pass: 'Border Pass local / équipage aérien ou maritime en service',
    },
    travelerVerdicts: {
      tourist_visa_exempt: 'Obligatoire : même sans visa, chaque voyageur doit remplir la TDAC dans les 72 h précédant l’arrivée.',
      visa_holder_expat: 'Obligatoire : aucune exemption selon le type de visa — TR, Non-Immigrant, DTV, LTR, Elite et Re-Entry Permit sont tous concernés.',
      family_with_children: 'Obligatoire pour chaque enfant (bébés inclus) : dépôt groupé possible jusqu’à 10 personnes par famille.',
      airside_transit: 'Exempté uniquement si vous restez en zone de transit sans passer l’immigration. En cas de récupération bagages ou changement d’aéroport, la TDAC est exigée.',
      thai_national: 'Exempté : les citoyens thaïlandais entrant avec un passeport thaïlandais ne remplissent pas la TDAC.',
      border_pass: 'Exempté : les titulaires d’un Border Pass frontalier et les équipages en service sont dispensés.',
    },
    checklistHeading: 'Liste de contrôle avant le vol et à l’arrivée',
    checklist: [
      'Passeport valide (6 mois recommandés) avec numéro strictement identique à la TDAC.',
      'Enregistrez le QR code TDAC en capture d’écran hors ligne (ou imprimé).',
      'Gardez l’adresse exacte du premier hôtel ou logement en Thaïlande (province et district).',
      'En exemption de visa : billet de sortie et justificatif de fonds prêts en cas de contrôle.',
      'En cas d’oubli : bornes TDAC gratuites avant le contrôle à Suvarnabhumi, Don Mueang, Phuket et Chiang Mai.',
    ],
    disclaimer:
      'Guide pratique rédactionnel (au 2 janvier 2027). Les règles officielles de l’Immigration Bureau sur tdac.immigration.go.th font foi.',
  },
  es: {
    heading: 'Entrada a Tailandia: Tarjeta Digital de Llegada (TDAC)',
    subtitle: 'Declaración en línea obligatoria antes de viajar — sustituye la antigua tarjeta en papel TM.6 por aire, tierra y mar.',
    freeBadge: '100 % GRATIS · PORTAL OFICIAL',
    portalLabel: 'Portal oficial de Inmigración de Tailandia:',
    portalButton: 'Abrir tdac.immigration.go.th ↗',
    scamWarning:
      'Cuidado con webs de pago falsas: el trámite de la TDAC es 100 % gratuito en el portal oficial. Nunca pague ni introduzca datos bancarios en sitios de terceros.',
    replacesTm6Note:
      'Importante: la TDAC es una declaración digital de entrada, no un visado — siguen vigentes las normas de visado, el límite de exención y la validez del pasaporte (6 meses recomendados).',
    stepsHeading: 'Procedimiento de entrada en 4 pasos',
    steps: [
      {
        num: '01',
        title: 'Reunir los datos del viaje',
        detail:
          'Tenga a mano su pasaporte, número de vuelo o transporte, primera dirección de alojamiento en Tailandia (provincia y distrito) y datos del billete de salida.',
      },
      {
        num: '02',
        title: 'Cumplir la ventana de 72 horas',
        detail:
          'Rellene la TDAC en tdac.immigration.go.th dentro de los 3 días (72 horas) previos a la fecha de llegada. Las familias pueden enviar formularios grupales de hasta 10 viajeros.',
      },
      {
        num: '03',
        title: 'Completar y revisar el formulario',
        detail:
          'Introduzca datos del pasaporte (escaneo MRZ o manual), transporte, alojamiento y la breve declaración sanitaria de los últimos 14 días. Revise bien el número de pasaporte.',
      },
      {
        num: '04',
        title: 'Guardar el código QR y entrar',
        detail:
          'Guarde el código QR recibido por correo como captura sin conexión en el móvil o impreso. Se puede editar en línea antes de llegar; hay quioscos gratuitos en BKK, DMK, HKT y CNX.',
      },
    ],
    toolsHeading: 'Calculadora de 72 horas y consulta rápida',
    calcHeading: 'Calcular ventana de 72 horas',
    arrivalDateLabel: 'Fecha prevista de llegada a Tailandia',
    windowOpensLabel: 'Apertura de registro TDAC (72 h antes)',
    arrivalLabel: 'Enviar antes del control fronterizo',
    statusLabels: {
      too_early: 'Aún es pronto',
      open_now: 'Ventana abierta',
      arrival_today: 'Llegada hoy',
      past: 'Fecha pasada',
    },
    statusHints: {
      tooEarly: (days) => `La ventana de 72 horas abrirá en ${days} ${days === 1 ? 'día' : 'días'}.`,
      openNow: (days) => `Ya puede enviarla en línea (llegada en ${days} ${days === 1 ? 'día' : 'días'}).`,
      arrivalToday: 'Envíela en línea antes de pasar Inmigración o use un quiosco gratuito del aeropuerto.',
      past: 'Seleccione hoy o una fecha futura de llegada.',
    },
    invalidDateError: 'Introduzca una fecha de llegada válida (AAAA-MM-DD).',
    checkerHeading: '¿Necesito la TDAC? Comprobación rápida',
    travelerTypeLabel: 'Seleccione su situación',
    requiredBadge: 'TDAC OBLIGATORIA',
    exemptBadge: 'EXENTO (SIN TDAC)',
    travelerOptions: {
      tourist_visa_exempt: 'Turista · Entrada sin visado (30 días)',
      visa_holder_expat: 'Titular de visado / Expat (TR, Non-O/B/ED, DTV, LTR, Elite, Re-Entry)',
      family_with_children: 'Familia con niños / bebés (menores de 12 años)',
      airside_transit: 'Tránsito aeroportuario (sin pasar Inmigración)',
      thai_national: 'Ciudadano tailandés (pasaporte tailandés)',
      border_pass: 'Border Pass fronterizo / tripulación en servicio',
    },
    travelerVerdicts: {
      tourist_visa_exempt: 'Obligatoria: incluso sin visado, todo viajero debe enviar la TDAC en las 72 horas previas a su llegada.',
      visa_holder_expat: 'Obligatoria: no hay exenciones por tipo de visado — titulares de TR, Non-Immigrant, DTV, LTR, Elite y Re-Entry Permit deben completarla.',
      family_with_children: 'Obligatoria para cada menor incluidos bebés: padres o tutores pueden registrar grupos de hasta 10 personas.',
      airside_transit: 'Exento únicamente si permanece en zona internacional sin pasar control migratorio. Si recoge equipaje o cambia de aeropuerto, sí requiere TDAC.',
      thai_national: 'Exento: los ciudadanos tailandeses con pasaporte tailandés no necesitan TDAC.',
      border_pass: 'Exento: viajeros con Border Pass local y tripulaciones aéreas o marítimas en servicio están exentos.',
    },
    checklistHeading: 'Lista práctica antes del vuelo y en frontera',
    checklist: [
      'Pasaporte válido (6 meses recomendados) con número idéntico al de su confirmación TDAC.',
      'Guarde el código QR de la TDAC como captura sin conexión en el móvil o impreso.',
      'Lleve anotada la dirección de su primer hotel o vivienda en Tailandia (provincia y distrito).',
      'En entrada sin visado: tenga listo el billete de salida y justificante de fondos si se solicita.',
      'Si lo olvidó: dispone de quioscos TDAC gratuitos antes de Inmigración en BKK, DMK, HKT y CNX.',
    ],
    disclaimer:
      'Guía práctica editorial (actualizada el 2 de enero de 2027). Las normas vinculantes se publican en tdac.immigration.go.th.',
  },
  it: {
    heading: 'Ingresso in Thailandia: Carta d’arrivo digitale (TDAC)',
    subtitle: 'Dichiarazione online obbligatoria prima della partenza — sostituisce il vecchio modulo cartaceo TM.6 via aria, terra e mare.',
    freeBadge: '100% GRATUITA · PORTALE UFFICIALE',
    portalLabel: 'Portale ufficiale dell’Immigrazione thailandese:',
    portalButton: 'Apri tdac.immigration.go.th ↗',
    scamWarning:
      'Attenzione ai siti a pagamento fasulli: la TDAC è interamente gratuita sul portale ufficiale. Non inserire mai dati di carte di credito su siti di terzi.',
    replacesTm6Note:
      'Importante: la TDAC è una dichiarazione digitale d’ingresso e non un visto — restano valide le norme su visti, esenzione 30 giorni e validità del passaporto (6 mesi consigliati).',
    stepsHeading: 'Procedura d’ingresso in 4 passaggi',
    steps: [
      {
        num: '01',
        title: 'Preparare i dati di viaggio',
        detail:
          'Tenere pronti passaporto, numero del volo o trasporto, primo indirizzo di alloggio in Thailandia (provincia e distretto) e dettagli del volo di rientro.',
      },
      {
        num: '02',
        title: 'Rispettare la finestra delle 72 ore',
        detail:
          'Compilare la TDAC su tdac.immigration.go.th entro 3 giorni (72 ore) prima della data di arrivo. Le famiglie possono inviare una registrazione di gruppo fino a 10 persone.',
      },
      {
        num: '03',
        title: 'Compilare e controllare il modulo',
        detail:
          'Inserire dati del passaporto (scansione MRZ o manuale), viaggio, alloggio e la breve dichiarazione sanitaria degli ultimi 14 giorni. Ricontrollare numero di passaporto e data.',
      },
      {
        num: '04',
        title: 'Salvare il codice QR e passare la frontiera',
        detail:
          'Salvare il QR code ricevuto via e-mail come screenshot offline sul telefono o stamparlo. Modificabile online prima dell’arrivo; chioschi gratuiti disponibili a BKK, DMK, HKT e CNX.',
      },
    ],
    toolsHeading: 'Calcolatore 72 ore e verifica rapida',
    calcHeading: 'Calcola la finestra di 72 ore',
    arrivalDateLabel: 'Data prevista di arrivo in Thailandia',
    windowOpensLabel: 'Apertura invio TDAC (72 ore prima)',
    arrivalLabel: 'Inviare prima del controllo passaporti',
    statusLabels: {
      too_early: 'Troppo presto per inviare',
      open_now: 'Finestra aperta',
      arrival_today: 'Arrivo oggi',
      past: 'Data passata',
    },
    statusHints: {
      tooEarly: (days) => `La finestra di 72 ore aprirà tra ${days} ${days === 1 ? 'giorno' : 'giorni'}.`,
      openNow: (days) => `Puoi inviarla online adesso (arrivo tra ${days} ${days === 1 ? 'giorno' : 'giorni'}).`,
      arrivalToday: 'Inviala online prima dell’Immigrazione oppure usa un chiosco TDAC gratuito in aeroporto.',
      past: 'Seleziona la data di oggi o un arrivo futuro.',
    },
    invalidDateError: 'Inserisci una data di arrivo valida (AAAA-MM-GG).',
    checkerHeading: 'Mi serve la TDAC? Verifica rapida',
    travelerTypeLabel: 'Seleziona categoria di viaggiatore',
    requiredBadge: 'TDAC OBBLIGATORIA',
    exemptBadge: 'ESENTE (NO TDAC)',
    travelerOptions: {
      tourist_visa_exempt: 'Turista · Ingresso senza visto (30 giorni)',
      visa_holder_expat: 'Titolare di visto / Expat (TR, Non-O/B/ED, DTV, LTR, Elite, Re-Entry)',
      family_with_children: 'Famiglia con bambini / neonati (under 12)',
      airside_transit: 'Transito aeroportuale (area sterile senza Immigrazione)',
      thai_national: 'Cittadino thailandese (passaporto thai)',
      border_pass: 'Border Pass locale / equipaggio aereo o marittimo in servizio',
    },
    travelerVerdicts: {
      tourist_visa_exempt: 'Obbligatoria: anche in ingresso senza visto occorre inviare la TDAC entro 72 ore prima dell’arrivo.',
      visa_holder_expat: 'Obbligatoria: nessuna esenzione per tipo di visto — anche titolari di TR, Non-Immigrant, DTV, LTR, Elite e Re-Entry Permit devono compilarla.',
      family_with_children: 'Obbligatoria per ogni minore inclusi i neonati: i genitori possono inviare una domanda di gruppo fino a 10 viaggiatori.',
      airside_transit: 'Esente solo se resti in area transiti senza passare l’Immigrazione. Se ritiri bagagli o cambi aeroporto la TDAC è obbligatoria.',
      thai_national: 'Esente: chi entra con passaporto thailandese valido non compila la TDAC.',
      border_pass: 'Esente: viaggiatori con Border Pass locale ed equipaggi di volo o navali in servizio sono esentati.',
    },
    checklistHeading: 'Checklist rapida per volo e controllo frontiera',
    checklist: [
      'Passaporto valido (consigliati 6+ mesi) con numero esattamente identico alla conferma TDAC.',
      'Salva il QR code TDAC come screenshot offline sul telefono o stampa una copia cartacea.',
      'Tieni a portata di mano l’indirizzo del primo hotel o alloggio in Thailandia (provincia e distretto).',
      'Ingresso senza visto: porta biglietto di ritorno/proseguimento e prova di fondi se richiesti.',
      'In caso di dimenticanza: chioschi TDAC gratuiti prima dei controlli a BKK, DMK, HKT e CNX.',
    ],
    disclaimer:
      'Guida editoriale pratica (aggiornata al 2 gennaio 2027). Fanno fede esclusivamente le disposizioni su tdac.immigration.go.th.',
  },
};
