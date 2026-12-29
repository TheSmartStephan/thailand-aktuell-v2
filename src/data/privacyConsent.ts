import type { LangCode } from './types';

export const CONSENT_STORAGE_KEY = 'thailand_aktuell_consent_v1';
export const CONSENT_SCHEMA_VERSION = 1;

export interface ConsentPreferences {
  version: number;
  necessary: true;
  externalMedia: boolean;
  analyticsAds: boolean;
  updatedAt: string;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function resolveStorage(storage?: StorageLike): StorageLike | null {
  if (storage) return storage;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

export function createConsentChoice(
  mode: 'all' | 'necessary' | 'custom',
  custom?: { externalMedia?: boolean; analyticsAds?: boolean }
): ConsentPreferences {
  const updatedAt = new Date().toISOString();
  if (mode === 'all') {
    return {
      version: CONSENT_SCHEMA_VERSION,
      necessary: true,
      externalMedia: true,
      analyticsAds: true,
      updatedAt,
    };
  }
  if (mode === 'necessary') {
    return {
      version: CONSENT_SCHEMA_VERSION,
      necessary: true,
      externalMedia: false,
      analyticsAds: false,
      updatedAt,
    };
  }
  return {
    version: CONSENT_SCHEMA_VERSION,
    necessary: true,
    externalMedia: Boolean(custom?.externalMedia),
    analyticsAds: Boolean(custom?.analyticsAds),
    updatedAt,
  };
}

export function parseConsentPreferences(raw: string | null): ConsentPreferences | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (!parsed || typeof parsed !== 'object') return null;
    if (parsed.version !== CONSENT_SCHEMA_VERSION) return null;
    if (typeof parsed.externalMedia !== 'boolean' || typeof parsed.analyticsAds !== 'boolean') {
      return null;
    }
    return {
      version: CONSENT_SCHEMA_VERSION,
      necessary: true,
      externalMedia: parsed.externalMedia,
      analyticsAds: parsed.analyticsAds,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function loadConsent(storage?: StorageLike): ConsentPreferences | null {
  const store = resolveStorage(storage);
  if (!store) return null;
  try {
    return parseConsentPreferences(store.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function saveConsent(prefs: ConsentPreferences, storage?: StorageLike): ConsentPreferences {
  const normalized: ConsentPreferences = {
    version: CONSENT_SCHEMA_VERSION,
    necessary: true,
    externalMedia: Boolean(prefs.externalMedia),
    analyticsAds: Boolean(prefs.analyticsAds),
    updatedAt: prefs.updatedAt || new Date().toISOString(),
  };
  const store = resolveStorage(storage);
  if (store) {
    try {
      store.setItem(CONSENT_STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Ignore private-mode storage restrictions
    }
  }
  return normalized;
}

export function hasExternalMediaConsent(prefs: ConsentPreferences | null): boolean {
  return Boolean(prefs?.externalMedia);
}

export function hasAnalyticsAdsConsent(prefs: ConsentPreferences | null): boolean {
  return Boolean(prefs?.analyticsAds);
}

export interface PrivacyClause {
  title: string;
  body: string;
}

export interface PrivacyCopy {
  navLabel: string;
  sectionHeading: string;
  sectionSubtitle: string;
  cookieSettingsButton: string;
  statusLabel: string;
  statusNotSet: string;
  statusNecessaryOnly: string;
  statusAllAccepted: string;
  statusCustom: string;
  clauses: [PrivacyClause, PrivacyClause, PrivacyClause, PrivacyClause, PrivacyClause, PrivacyClause];
  bannerKicker: string;
  bannerTitle: string;
  bannerBody: string;
  acceptAllButton: string;
  necessaryOnlyButton: string;
  settingsButton: string;
  saveSelectionButton: string;
  closeButton: string;
  privacyLinkLabel: string;
  impressumLinkLabel: string;
  modalTitle: string;
  modalIntro: string;
  alwaysActiveLabel: string;
  catNecessaryTitle: string;
  catNecessaryDesc: string;
  catExternalMediaTitle: string;
  catExternalMediaDesc: string;
  catAnalyticsAdsTitle: string;
  catAnalyticsAdsDesc: string;
  videoGateTitle: string;
  videoGateBody: string;
  videoGateAllowButton: string;
}

export const PRIVACY_COPY: Record<LangCode, PrivacyCopy> = {
  de: {
    navLabel: 'Datenschutz',
    sectionHeading: 'Datenschutz, Cookies & Werbung',
    sectionSubtitle: 'Pflichtinformationen gemäß DSGVO (Art. 13) und § 25 TDDDG',
    cookieSettingsButton: 'Cookie-Einstellungen',
    statusLabel: 'Aktuelle Einwilligung',
    statusNotSet: 'Noch nicht gewählt (nur notwendige Funktionen aktiv)',
    statusNecessaryOnly: 'Nur technisch notwendige Funktionen',
    statusAllAccepted: 'Alle Kategorien akzeptiert',
    statusCustom: 'Individuelle Auswahl gespeichert',
    clauses: [
      {
        title: '1. Verantwortlicher',
        body: 'Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der DSGVO ist Stephan Schmidt, Liebigstraße 29, 30163 Hannover, Deutschland, E-Mail: stephan@trindo.de, Tel.: +49 15756867198. Bei Fragen zum Datenschutz oder zur Ausübung Ihrer Rechte genügt eine formlose Nachricht per E-Mail.',
      },
      {
        title: '2. Hosting & Server-Logfiles',
        body: 'Beim Aufruf unserer Ausgaben verarbeitet der Hosting-Anbieter automatisch technisch erforderliche Zugriffsdaten (z. B. IP-Adresse, Datum und Uhrzeit, aufgerufene Datei, Browsertyp). Die Verarbeitung erfolgt gemäß Art. 6 Abs. 1 lit. f DSGVO zur sicheren Auslieferung und Stabilität der Website; eine Zusammenführung mit anderen Datenquellen findet nicht statt.',
      },
      {
        title: '3. Cookies & lokale Speicherung (§ 25 TDDDG)',
        body: 'Wir speichern im Browser (localStorage) ausschließlich Ihre gewählten Cookie-Präferenzen sowie technisch erforderliche Anzeige-Einstellungen (§ 25 Abs. 2 Nr. 2 TDDDG, Art. 6 Abs. 1 lit. f DSGVO). Alle darüber hinausgehenden Cookies oder Speicherzugriffe erfolgen strikt erst nach Ihrer ausdrücklichen Einwilligung gemäß § 25 Abs. 1 TDDDG und Art. 6 Abs. 1 lit. a DSGVO.',
      },
      {
        title: '4. Werbung & Reichweitenmessung',
        body: 'Diese digitale Tageszeitung setzt standardmäßig keine Werbe-Tracker oder Drittanbieter-Analyse-Cookies ein. Sollten künftig Werbenetzwerke, Anzeigenpartner oder statistische Reichweitenmessungen eingebunden werden, werden diese Skripte und Cookies ausschließlich dann geladen, wenn Sie in den Cookie-Einstellungen aktiv der Kategorie „Statistik & Werbung“ zugestimmt haben.',
      },
      {
        title: '5. Externe Medien, Videos & Schriftarten',
        body: 'Eingebettete Videos von Drittanbietern (z. B. YouTube im erweiterten Datenschutzmodus oder Vimeo) werden erst nach Ihrer Einwilligung in die Kategorie „Externe Medien & Videos“ geladen; erst dann wird Ihre IP-Adresse an den jeweiligen Anbieter übermittelt. Alle verwendeten Zeitungsschriften werden vollständig lokal auf unserem eigenen Server bereitgestellt (keine Verbindung zu Google Fonts oder externen Schriftservern); externe Links verlassen unseren Verantwortungsbereich.',
      },
      {
        title: '6. Ihre Rechte & Widerruf',
        body: 'Sie haben jederzeit das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20), Widerspruch (Art. 21) sowie Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 77). Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft über „Cookie-Einstellungen“ widerrufen.',
      },
    ],
    bannerKicker: 'Datenschutz & Cookie-Hinweis',
    bannerTitle: 'Ihre Privatsphäre bei THAILAND AKTUELL',
    bannerBody:
      'Wir verwenden technisch notwendige Speicherfunktionen für den Betrieb dieser Ausgabe. Optionale externe Medien (z. B. YouTube/Vimeo-Videos) sowie künftige Statistik- oder Werbedienste werden nur mit Ihrer ausdrücklichen Einwilligung geladen. Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ ändern oder widerrufen.',
    acceptAllButton: 'Alle akzeptieren',
    necessaryOnlyButton: 'Nur notwendige',
    settingsButton: 'Einstellungen',
    saveSelectionButton: 'Auswahl speichern',
    closeButton: 'Schließen',
    privacyLinkLabel: 'Datenschutz',
    impressumLinkLabel: 'Impressum',
    modalTitle: 'Cookie- & Datenschutzeinstellungen',
    modalIntro:
      'Wählen Sie selbst, welche optionalen Dienste geladen werden dürfen. Ohne Ihre Zustimmung bleiben externe Video-Embeds, Reichweitenmessung und Werbe-Cookies vollständig deaktiviert.',
    alwaysActiveLabel: 'Immer aktiv',
    catNecessaryTitle: 'Technisch notwendig',
    catNecessaryDesc:
      'Speichert Ihre Einwilligungsentscheidung sowie grundlegende Seitenfunktionen. Rechtsgrundlage: § 25 Abs. 2 Nr. 2 TDDDG, Art. 6 Abs. 1 lit. f DSGVO.',
    catExternalMediaTitle: 'Externe Medien & Videos',
    catExternalMediaDesc:
      'Ermöglicht das Laden eingebetteter Videos von Drittanbietern (z. B. YouTube, Vimeo). Dabei können Daten wie Ihre IP-Adresse an den Anbieter übertragen werden.',
    catAnalyticsAdsTitle: 'Statistik & Werbung',
    catAnalyticsAdsDesc:
      'Ermöglicht optionale anonyme Reichweitenmessung sowie künftig eingebundene Werbeanzeigen und Partner-Cookies. Standardmäßig deaktiviert.',
    videoGateTitle: 'Externes Video aus Datenschutzgründen blockiert',
    videoGateBody:
      'Beim Laden dieses Videos wird eine Verbindung zum externen Anbieter (YouTube/Vimeo) hergestellt und Ihre IP-Adresse übertragen.',
    videoGateAllowButton: 'Externe Medien erlauben & Video laden',
  },
  en: {
    navLabel: 'Privacy',
    sectionHeading: 'Privacy Policy, Cookies & Advertising',
    sectionSubtitle: 'Mandatory disclosures under GDPR (Art. 13) and German TDDDG (§ 25)',
    cookieSettingsButton: 'Cookie Settings',
    statusLabel: 'Current consent',
    statusNotSet: 'Not set yet (essential functions only)',
    statusNecessaryOnly: 'Essential functions only',
    statusAllAccepted: 'All categories accepted',
    statusCustom: 'Custom selection saved',
    clauses: [
      {
        title: '1. Data Controller',
        body: 'The controller responsible for data processing on this website under the GDPR is Stephan Schmidt, Liebigstraße 29, 30163 Hannover, Germany, email: stephan@trindo.de, phone: +49 15756867198. For privacy inquiries or to exercise your rights, an informal email is sufficient.',
      },
      {
        title: '2. Hosting & Server Log Files',
        body: 'When you access our editions, the hosting provider automatically processes technically necessary connection data (such as IP address, timestamp, requested resource, and browser type) under Art. 6(1)(f) GDPR to ensure reliable delivery and security. Log data is not combined with other profiles.',
      },
      {
        title: '3. Cookies & Local Storage (§ 25 TDDDG)',
        body: 'We store only your consent choice and strictly necessary display settings in browser storage (§ 25(2) No. 2 TDDDG, Art. 6(1)(f) GDPR). Any non-essential cookies or storage access are activated strictly after your explicit opt-in consent under § 25(1) TDDDG and Art. 6(1)(a) GDPR.',
      },
      {
        title: '4. Advertising & Audience Analytics',
        body: 'By default, this digital newspaper does not load third-party ad trackers or analytics cookies. If advertising networks, sponsored ad partners, or audience measurement tools are integrated in the future, they will only be loaded if you actively enable the “Analytics & Advertising” category.',
      },
      {
        title: '5. External Media, Videos & Web Fonts',
        body: 'Embedded third-party videos (e.g., YouTube privacy-enhanced mode or Vimeo) remain blocked until you consent to “External Media & Videos”; only then is your IP address transmitted to the provider. All editorial web fonts are self-hosted locally on our own server with zero connections to Google Fonts or external font CDNs; external links are outside our control.',
      },
      {
        title: '6. Your Rights & Withdrawal',
        body: 'You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction (Art. 18), data portability (Art. 20), objection (Art. 21), and the right to lodge a complaint with a supervisory authority (Art. 77). You may withdraw or adjust consent at any time via “Cookie Settings”.',
      },
    ],
    bannerKicker: 'Privacy & Cookie Notice',
    bannerTitle: 'Your Privacy at THAILAND AKTUELL',
    bannerBody:
      'We use strictly necessary storage to operate this edition. Optional external media (such as YouTube/Vimeo videos) and any future analytics or advertising services are loaded only with your explicit consent. You can change or withdraw your choice at any time via “Cookie Settings”.',
    acceptAllButton: 'Accept all',
    necessaryOnlyButton: 'Essential only',
    settingsButton: 'Settings',
    saveSelectionButton: 'Save selection',
    closeButton: 'Close',
    privacyLinkLabel: 'Privacy Policy',
    impressumLinkLabel: 'Legal Notice',
    modalTitle: 'Cookie & Privacy Settings',
    modalIntro:
      'Choose which optional services may be loaded. Without your consent, external video embeds, analytics, and advertising cookies remain completely disabled.',
    alwaysActiveLabel: 'Always active',
    catNecessaryTitle: 'Strictly necessary',
    catNecessaryDesc:
      'Stores your consent choice and essential page functionality. Legal basis: § 25(2) No. 2 TDDDG, Art. 6(1)(f) GDPR.',
    catExternalMediaTitle: 'External media & videos',
    catExternalMediaDesc:
      'Allows loading embedded third-party videos (e.g., YouTube, Vimeo). Loading transmits technical data such as your IP address to the provider.',
    catAnalyticsAdsTitle: 'Analytics & advertising',
    catAnalyticsAdsDesc:
      'Allows optional audience measurement and future advertising partners or ad cookies. Disabled by default.',
    videoGateTitle: 'External video blocked for your privacy',
    videoGateBody:
      'Loading this video connects to an external provider (YouTube/Vimeo) and transmits your IP address.',
    videoGateAllowButton: 'Allow external media & load video',
  },
  th: {
    navLabel: 'ความเป็นส่วนตัว',
    sectionHeading: 'นโยบายความเป็นส่วนตัว คุกกี้ และโฆษณา',
    sectionSubtitle: 'ข้อมูลตามข้อกำหนด GDPR (มาตรา 13) และกฎหมาย TDDDG (§ 25)',
    cookieSettingsButton: 'ตั้งค่าคุกกี้',
    statusLabel: 'สถานะความยินยอมปัจจุบัน',
    statusNotSet: 'ยังไม่ได้เลือก (เปิดใช้เฉพาะส่วนที่จำเป็น)',
    statusNecessaryOnly: 'เฉพาะส่วนที่จำเป็นทางเทคนิค',
    statusAllAccepted: 'ยอมรับทุกหมวดหมู่แล้ว',
    statusCustom: 'บันทึกการตั้งค่าแบบกำหนดเองแล้ว',
    clauses: [
      {
        title: '1. ผู้ควบคุมข้อมูลส่วนบุคคล',
        body: 'ผู้รับผิดชอบการประมวลผลข้อมูลบนเว็บไซต์นี้ตามมาตรฐาน GDPR คือ Stephan Schmidt, Liebigstraße 29, 30163 Hannover, Germany อีเมล: stephan@trindo.de โทร.: +49 15756867198 หากมีข้อสงสัยหรือต้องการใช้สิทธิสามารถติดต่อทางอีเมลได้ตลอดเวลา',
      },
      {
        title: '2. โฮสติ้งและบันทึกการเข้าใช้งาน (Server Logfiles)',
        body: 'เมื่อเปิดอ่านหนังสือพิมพ์ออนไลน์ ผู้ให้บริการโฮสติ้งจะบันทึกข้อมูลทางเทคนิคที่จำเป็นโดยอัตโนมัติ (เช่น หมายเลข IP วันเวลา ไฟล์ที่เรียกดู และเบราว์เซอร์) เพื่อความเสถียรและความปลอดภัยของระบบตามมาตรา 6(1)(f) GDPR โดยไม่นำไปเชื่อมโยงกับข้อมูลอื่น',
      },
      {
        title: '3. คุกกี้และการจัดเก็บข้อมูลในเบราว์เซอร์',
        body: 'เราจัดเก็บเฉพาะการตั้งค่าความยินยอมและข้อมูลที่จำเป็นต่อการแสดงผลในเบราว์เซอร์ (localStorage) สำหรับคุกกี้หรือบริการเสริมอื่น ๆ จะทำงานเฉพาะเมื่อท่านให้ความยินยอมอย่างชัดแจ้งก่อนเท่านั้น',
      },
      {
        title: '4. โฆษณาและการวัดสถิติผู้เข้าชม',
        body: 'โดยค่าเริ่มต้น หนังสือพิมพ์ฉบับนี้ไม่โหลดตัวติดตามโฆษณาหรือคุกกี้วิเคราะห์ของบุคคลที่สาม หากมีการเพิ่มเครือข่ายโฆษณาหรือการวัดสถิติในอนาคต ระบบจะทำงานเฉพาะเมื่อท่านกดอนุญาตในหมวด “สถิติและโฆษณา” เท่านั้น',
      },
      {
        title: '5. สื่อภายนอก วิดีโอ และฟอนต์',
        body: 'วิดีโอฝังจากภายนอก (เช่น YouTube หรือ Vimeo) จะถูกปิดกั้นไว้จนกว่าท่านจะอนุญาตในหมวด “สื่อภายนอกและวิดีโอ” เพื่อป้องกันการส่งหมายเลข IP โดยไม่ตั้งใจ ส่วนลิงก์ภายนอกอยู่นอกเหนือความรับผิดชอบของเรา',
      },
      {
        title: '6. สิทธิของท่านและการเพิกถอนความยินยอม',
        body: 'ท่านมีสิทธิขอเข้าถึง แก้ไข ลบ จำกัดการประมวลผล โอนย้าย คัดค้าน และร้องเรียนต่อหน่วยงานคุ้มครองข้อมูลตาม GDPR รวมถึงสามารถเปลี่ยนหรือเพิกถอนความยินยอมได้ทุกเมื่อผ่านปุ่ม “ตั้งค่าคุกกี้”',
      },
    ],
    bannerKicker: 'ประกาศความเป็นส่วนตัวและคุกกี้',
    bannerTitle: 'ความเป็นส่วนตัวของท่านใน THAILAND AKTUELL',
    bannerBody:
      'เราใช้การจัดเก็บข้อมูลที่จำเป็นทางเทคนิคสำหรับการทำงานของหน้าเว็บ ส่วนสื่อภายนอก (เช่น วิดีโอ YouTube/Vimeo) ตลอดจนสถิติหรือโฆษณาในอนาคตจะโหลดเฉพาะเมื่อท่านให้ความยินยอมเท่านั้น ท่านสามารถเปลี่ยนการตั้งค่าได้ทุกเมื่อ',
    acceptAllButton: 'ยอมรับทั้งหมด',
    necessaryOnlyButton: 'เฉพาะที่จำเป็น',
    settingsButton: 'ตั้งค่า',
    saveSelectionButton: 'บันทึกการเลือก',
    closeButton: 'ปิด',
    privacyLinkLabel: 'ความเป็นส่วนตัว',
    impressumLinkLabel: 'ข้อมูลทางกฎหมาย',
    modalTitle: 'การตั้งค่าคุกกี้และความเป็นส่วนตัว',
    modalIntro:
      'เลือกหมวดหมู่บริการเสริมที่ท่านต้องการอนุญาต หากไม่อนุญาต วิดีโอภายนอก สถิติ และคุกกี้โฆษณาจะถูกปิดไว้ทั้งหมด',
    alwaysActiveLabel: 'เปิดใช้งานเสมอ',
    catNecessaryTitle: 'จำเป็นทางเทคนิค',
    catNecessaryDesc: 'บันทึกการเลือกความยินยอมและฟังก์ชันพื้นฐานของหน้าเว็บ ไม่สามารถปิดได้',
    catExternalMediaTitle: 'สื่อภายนอกและวิดีโอ',
    catExternalMediaDesc: 'อนุญาตให้โหลดวิดีโอฝังจากผู้ให้บริการภายนอก (เช่น YouTube, Vimeo) ซึ่งจะส่งหมายเลข IP ไปยังผู้ให้บริการ',
    catAnalyticsAdsTitle: 'สถิติและโฆษณา',
    catAnalyticsAdsDesc: 'อนุญาตการวัดสถิติผู้เข้าชมและโฆษณาที่อาจเพิ่มในอนาคต โดยค่าเริ่มต้นจะปิดอยู่',
    videoGateTitle: 'วิดีโอภายนอกถูกบล็อกเพื่อความเป็นส่วนตัว',
    videoGateBody: 'การโหลดวิดีโอนี้จะเชื่อมต่อไปยังผู้ให้บริการภายนอก (YouTube/Vimeo) และส่งหมายเลข IP ของท่าน',
    videoGateAllowButton: 'อนุญาตสื่อภายนอกและโหลดวิดีโอ',
  },
  ru: {
    navLabel: 'Конфиденциальность',
    sectionHeading: 'Конфиденциальность, cookies и реклама',
    sectionSubtitle: 'Обязательные сведения в соответствии с GDPR (ст. 13) и § 25 TDDDG',
    cookieSettingsButton: 'Настройки cookie',
    statusLabel: 'Текущее согласие',
    statusNotSet: 'Не выбрано (активны только необходимые функции)',
    statusNecessaryOnly: 'Только технически необходимые функции',
    statusAllAccepted: 'Все категории приняты',
    statusCustom: 'Сохранены индивидуальные настройки',
    clauses: [
      {
        title: '1. Ответственное лицо',
        body: 'Ответственным за обработку данных на этом сайте в соответствии с GDPR является Stephan Schmidt, Liebigstraße 29, 30163 Hannover, Германия, эл. почта: stephan@trindo.de, тел.: +49 15756867198. По любым вопросам конфиденциальности достаточно написать на этот адрес.',
      },
      {
        title: '2. Хостинг и журналы сервера',
        body: 'При открытии страниц хостинг-провайдер автоматически обрабатывает технически необходимые данные доступа (IP-адрес, дата и время, запрошенный файл, тип браузера) на основании ст. 6(1)(f) GDPR для стабильной и безопасной работы сайта без объединения с иными профилями.',
      },
      {
        title: '3. Файлы cookie и локальное хранилище',
        body: 'В браузере (localStorage) сохраняются только ваш выбор согласия и технически необходимые настройки отображения (§ 25 абз. 2 № 2 TDDDG). Любые необязательные cookie активируются строго после вашего явного согласия.',
      },
      {
        title: '4. Реклама и статистика посещаемости',
        body: 'По умолчанию газета не использует рекламные трекеры и стороннюю аналитику. Если в будущем будут подключены рекламные сети или сервисы статистики, они будут загружаться только при вашем активном согласии в категории «Статистика и реклама».',
      },
      {
        title: '5. Внешние медиа, видео и шрифты',
        body: 'Встроенные видео сторонних платформ (YouTube, Vimeo) блокируются до получения вашего согласия на категорию «Внешние медиа и видео», чтобы предотвратить передачу IP-адреса без разрешения. За содержание внешних ссылок мы ответственности не несём.',
      },
      {
        title: '6. Ваши права и отзыв согласия',
        body: 'Вы имеете право на доступ, исправление, удаление, ограничение обработки, переносимость данных, возражение и жалобу в надзорный орган согласно GDPR. Вы можете изменить или отозвать согласие в любой момент через «Настройки cookie».',
      },
    ],
    bannerKicker: 'Конфиденциальность и cookies',
    bannerTitle: 'Ваша конфиденциальность в THAILAND AKTUELL',
    bannerBody:
      'Мы используем технически необходимое хранилище для работы издания. Внешние видео (YouTube/Vimeo), а также возможная статистика и реклама загружаются только с вашего явного согласия. Вы можете изменить выбор в любое время в разделе «Настройки cookie».',
    acceptAllButton: 'Принять все',
    necessaryOnlyButton: 'Только необходимые',
    settingsButton: 'Настройки',
    saveSelectionButton: 'Сохранить выбор',
    closeButton: 'Закрыть',
    privacyLinkLabel: 'Конфиденциальность',
    impressumLinkLabel: 'Импрессум',
    modalTitle: 'Настройки cookie и конфиденциальности',
    modalIntro:
      'Выберите, какие дополнительные сервисы разрешено загружать. Без вашего согласия внешние видео, аналитика и рекламные cookie полностью отключены.',
    alwaysActiveLabel: 'Всегда активно',
    catNecessaryTitle: 'Технически необходимые',
    catNecessaryDesc: 'Сохраняет ваш выбор согласия и обеспечивает базовую работу издания.',
    catExternalMediaTitle: 'Внешние медиа и видео',
    catExternalMediaDesc: 'Позволяет загружать встроенные видео YouTube и Vimeo (при этом провайдеру передаётся ваш IP-адрес).',
    catAnalyticsAdsTitle: 'Статистика и реклама',
    catAnalyticsAdsDesc: 'Разрешает дополнительную статистику посещаемости и будущие рекламные блоки. По умолчанию отключено.',
    videoGateTitle: 'Внешнее видео заблокировано в целях приватности',
    videoGateBody: 'При загрузке видео устанавливается соединение с YouTube/Vimeo и передаётся ваш IP-адрес.',
    videoGateAllowButton: 'Разрешить внешние медиа и загрузить видео',
  },
  zh: {
    navLabel: '隐私政策',
    sectionHeading: '隐私声明、Cookie 与广告说明',
    sectionSubtitle: '依据欧盟 GDPR 第 13 条及德国 TDDDG 第 25 条之法定告知',
    cookieSettingsButton: 'Cookie 设置',
    statusLabel: '当前同意状态',
    statusNotSet: '尚未选择（仅启用必要功能）',
    statusNecessaryOnly: '仅技术必要功能',
    statusAllAccepted: '已接受全部类别',
    statusCustom: '已保存自定义选择',
    clauses: [
      {
        title: '1. 数据控制者',
        body: '依据 GDPR，本网站数据处理负责人为 Stephan Schmidt，地址：Liebigstraße 29, 30163 Hannover, Germany，电子邮箱：stephan@trindo.de，电话：+49 15756867198。如有隐私问题或行使权利，可随时发邮件联系。',
      },
      {
        title: '2. 托管与服务器日志',
        body: '访问本报各期内容时，托管服务商会自动处理必要的技术访问信息（如 IP 地址、访问时间、请求路径与浏览器类型），法律依据为 GDPR 第 6 条第 1 款 f 项，仅用于保障网站安全稳定运行，不与其他数据合并。',
      },
      {
        title: '3. Cookie 与本地存储（TDDDG § 25）',
        body: '浏览器本地存储（localStorage）仅保存您的同意选择与基本显示设置。任何非必要 Cookie 或第三方脚本均须在您明确点击同意后方可启用。',
      },
      {
        title: '4. 广告与统计分析说明',
        body: '本数字日报默认不加载任何第三方广告追踪器或统计 Cookie。若未来接入广告合作伙伴或访问统计服务，也仅在您于 Cookie 设置中主动开启“统计与广告”类别后才会加载。',
      },
      {
        title: '5. 外部媒体、视频与字体',
        body: '第三方嵌入视频（如 YouTube 或 Vimeo）在您同意“外部媒体与视频”前均处于拦截状态；同意后才会向对应平台传输您的 IP 地址。外部链接内容由对应网站自行负责。',
      },
      {
        title: '6. 您的权利与撤回同意',
        body: '依据 GDPR，您依法享有知情权、更正权、删除权、限制处理权、数据可携权、反对权及向监管机构申诉权。您可随时通过页脚“Cookie 设置”修改或撤回已作出的同意。',
      },
    ],
    bannerKicker: '隐私与 Cookie 提示',
    bannerTitle: '您在 THAILAND AKTUELL 的隐私保护',
    bannerBody:
      '我们使用技术必需的存储功能保障页面运行。外部视频（如 YouTube/Vimeo）以及未来可能接入的统计或广告服务仅在获得您的明确同意后才会加载。您可随时通过“Cookie 设置”更改或撤回。',
    acceptAllButton: '全部接受',
    necessaryOnlyButton: '仅必要项',
    settingsButton: '设置',
    saveSelectionButton: '保存选择',
    closeButton: '关闭',
    privacyLinkLabel: '隐私政策',
    impressumLinkLabel: '法律声明',
    modalTitle: 'Cookie 与隐私设置',
    modalIntro: '您可自主选择允许加载的可选服务。未经同意，外部视频嵌入、统计分析与广告 Cookie 将保持完全关闭。',
    alwaysActiveLabel: '始终启用',
    catNecessaryTitle: '技术必要项',
    catNecessaryDesc: '用于保存您的同意状态及本报基本页面功能。',
    catExternalMediaTitle: '外部媒体与视频',
    catExternalMediaDesc: '允许加载 YouTube、Vimeo 等第三方嵌入视频（加载时会向该平台传输您的 IP 地址）。',
    catAnalyticsAdsTitle: '统计与广告',
    catAnalyticsAdsDesc: '允许可选的访问统计及未来可能展示的广告合作伙伴 Cookie。默认关闭。',
    videoGateTitle: '出于隐私保护已拦截外部视频',
    videoGateBody: '加载该视频将连接至外部平台（YouTube/Vimeo）并传输您的 IP 地址。',
    videoGateAllowButton: '允许外部媒体并加载视频',
  },
  fr: {
    navLabel: 'Confidentialité',
    sectionHeading: 'Confidentialité, cookies et publicité',
    sectionSubtitle: 'Informations obligatoires selon le RGPD (art. 13) et le § 25 TDDDG',
    cookieSettingsButton: 'Paramètres des cookies',
    statusLabel: 'Consentement actuel',
    statusNotSet: 'Non défini (fonctions essentielles uniquement)',
    statusNecessaryOnly: 'Fonctions strictement nécessaires uniquement',
    statusAllAccepted: 'Toutes les catégories acceptées',
    statusCustom: 'Sélection personnalisée enregistrée',
    clauses: [
      {
        title: '1. Responsable du traitement',
        body: 'Le responsable du traitement au sens du RGPD est Stephan Schmidt, Liebigstraße 29, 30163 Hannover, Allemagne, e-mail : stephan@trindo.de, tél. : +49 15756867198. Pour toute question relative à la protection des données, un simple e-mail suffit.',
      },
      {
        title: '2. Hébergement et journaux serveur',
        body: 'Lors de la consultation de nos éditions, l’hébergeur traite automatiquement les données techniques nécessaires (adresse IP, date et heure, page demandée, navigateur) sur la base de l’art. 6(1)(f) RGPD afin d’assurer la sécurité et la stabilité du site.',
      },
      {
        title: '3. Cookies et stockage local (§ 25 TDDDG)',
        body: 'Nous enregistrons localement (localStorage) uniquement votre choix de consentement et les préférences techniques indispensables. Tout cookie non essentiel n’est activé qu’après votre consentement explicite.',
      },
      {
        title: '4. Publicité et mesure d’audience',
        body: 'Par défaut, ce quotidien numérique ne charge aucun traceur publicitaire ni cookie d’analyse tiers. Si des régies publicitaires ou outils de mesure d’audience sont ajoutés ultérieurement, ils ne seront chargés qu’avec votre accord exprès dans la catégorie « Statistiques et publicité ».',
      },
      {
        title: '5. Médias externes, vidéos et polices',
        body: 'Les vidéos intégrées (YouTube, Vimeo) restent bloquées tant que vous n’avez pas autorisé la catégorie « Médias externes et vidéos », évitant toute transmission non souhaitée de votre adresse IP. Les liens externes relèvent de la responsabilité de leurs éditeurs.',
      },
      {
        title: '6. Vos droits et retrait du consentement',
        body: 'Vous disposez des droits d’accès, de rectification, d’effacement, de limitation, de portabilité, d’opposition et de réclamation auprès d’une autorité de contrôle (RGPD). Vous pouvez modifier ou retirer votre consentement à tout moment via « Paramètres des cookies ».',
      },
    ],
    bannerKicker: 'Confidentialité et cookies',
    bannerTitle: 'Votre vie privée sur THAILAND AKTUELL',
    bannerBody:
      'Nous utilisons uniquement le stockage strictement nécessaire au fonctionnement de cette édition. Les médias externes (vidéos YouTube/Vimeo) ainsi que d’éventuels services de statistiques ou de publicité ne sont chargés qu’avec votre consentement explicite.',
    acceptAllButton: 'Tout accepter',
    necessaryOnlyButton: 'Essentiels uniquement',
    settingsButton: 'Paramètres',
    saveSelectionButton: 'Enregistrer le choix',
    closeButton: 'Fermer',
    privacyLinkLabel: 'Confidentialité',
    impressumLinkLabel: 'Mentions légales',
    modalTitle: 'Paramètres de cookies et confidentialité',
    modalIntro:
      'Choisissez les services optionnels autorisés. Sans votre consentement, les vidéos externes, la mesure d’audience et les cookies publicitaires restent désactivés.',
    alwaysActiveLabel: 'Toujours actif',
    catNecessaryTitle: 'Strictement nécessaires',
    catNecessaryDesc: 'Enregistre votre choix de consentement et assure le bon fonctionnement de base du journal.',
    catExternalMediaTitle: 'Médias externes et vidéos',
    catExternalMediaDesc: 'Autorise le chargement des vidéos YouTube/Vimeo (transmission de votre adresse IP au fournisseur).',
    catAnalyticsAdsTitle: 'Statistiques et publicité',
    catAnalyticsAdsDesc: 'Autorise la mesure d’audience optionnelle et de futurs partenaires publicitaires. Désactivé par défaut.',
    videoGateTitle: 'Vidéo externe bloquée pour protéger votre vie privée',
    videoGateBody: 'Le chargement de cette vidéo établit une connexion avec YouTube/Vimeo et transmet votre adresse IP.',
    videoGateAllowButton: 'Autoriser les médias externes et charger la vidéo',
  },
  es: {
    navLabel: 'Privacidad',
    sectionHeading: 'Privacidad, cookies y publicidad',
    sectionSubtitle: 'Información obligatoria conforme al RGPD (art. 13) y § 25 TDDDG',
    cookieSettingsButton: 'Configuración de cookies',
    statusLabel: 'Consentimiento actual',
    statusNotSet: 'Sin configurar (solo funciones esenciales)',
    statusNecessaryOnly: 'Solo funciones técnicamente necesarias',
    statusAllAccepted: 'Todas las categorías aceptadas',
    statusCustom: 'Selección personalizada guardada',
    clauses: [
      {
        title: '1. Responsable del tratamiento',
        body: 'El responsable del tratamiento de datos en este sitio web según el RGPD es Stephan Schmidt, Liebigstraße 29, 30163 Hannover, Alemania, correo electrónico: stephan@trindo.de, tel.: +49 15756867198. Para cualquier consulta o ejercicio de derechos basta con escribir un correo.',
      },
      {
        title: '2. Alojamiento y registros del servidor',
        body: 'Al acceder a nuestras ediciones, el proveedor de alojamiento procesa automáticamente datos técnicos necesarios (dirección IP, fecha y hora, archivo solicitado y navegador) conforme al art. 6(1)(f) RGPD para garantizar la seguridad y estabilidad del servicio.',
      },
      {
        title: '3. Cookies y almacenamiento local (§ 25 TDDDG)',
        body: 'Solo almacenamos en el navegador (localStorage) su preferencia de consentimiento y ajustes técnicos esenciales. Cualquier cookie no esencial se activa únicamente tras su consentimiento expreso.',
      },
      {
        title: '4. Publicidad y medición de audiencia',
        body: 'Por defecto, este diario digital no carga rastreadores publicitarios ni cookies analíticas de terceros. Si en el futuro se integran redes publicitarias o análisis de audiencia, solo se cargarán si usted activa expresamente la categoría «Estadísticas y publicidad».',
      },
      {
        title: '5. Medios externos, vídeos y tipografías',
        body: 'Los vídeos incrustados de terceros (YouTube, Vimeo) permanecen bloqueados hasta que autorice «Medios externos y vídeos», evitando el envío involuntario de su dirección IP. Los enlaces externos están fuera de nuestra responsabilidad.',
      },
      {
        title: '6. Sus derechos y revocación',
        body: 'Tiene derecho de acceso, rectificación, supresión, limitación, portabilidad, oposición y reclamación ante una autoridad de control conforme al RGPD. Puede cambiar o revocar su consentimiento en cualquier momento en «Configuración de cookies».',
      },
    ],
    bannerKicker: 'Aviso de privacidad y cookies',
    bannerTitle: 'Su privacidad en THAILAND AKTUELL',
    bannerBody:
      'Utilizamos almacenamiento estrictamente necesario para el funcionamiento de esta edición. Los medios externos (vídeos de YouTube/Vimeo) y posibles servicios futuros de estadísticas o publicidad solo se cargan con su consentimiento expreso.',
    acceptAllButton: 'Aceptar todo',
    necessaryOnlyButton: 'Solo necesarias',
    settingsButton: 'Configurar',
    saveSelectionButton: 'Guardar selección',
    closeButton: 'Cerrar',
    privacyLinkLabel: 'Privacidad',
    impressumLinkLabel: 'Aviso legal',
    modalTitle: 'Configuración de cookies y privacidad',
    modalIntro:
      'Elija qué servicios opcionales pueden cargarse. Sin su consentimiento, los vídeos externos, las estadísticas y las cookies publicitarias permanecen desactivados.',
    alwaysActiveLabel: 'Siempre activo',
    catNecessaryTitle: 'Técnicamente necesarias',
    catNecessaryDesc: 'Guarda su decisión de consentimiento y permite las funciones básicas del periódico.',
    catExternalMediaTitle: 'Medios externos y vídeos',
    catExternalMediaDesc: 'Permite cargar vídeos incrustados de YouTube o Vimeo (transmite su dirección IP al proveedor).',
    catAnalyticsAdsTitle: 'Estadísticas y publicidad',
    catAnalyticsAdsDesc: 'Permite medición de audiencia opcional y futuros socios publicitarios. Desactivado por defecto.',
    videoGateTitle: 'Vídeo externo bloqueado por privacidad',
    videoGateBody: 'Al cargar este vídeo se establece conexión con YouTube/Vimeo y se transmite su dirección IP.',
    videoGateAllowButton: 'Permitir medios externos y cargar vídeo',
  },
  it: {
    navLabel: 'Privacy',
    sectionHeading: 'Informativa privacy, cookie e pubblicità',
    sectionSubtitle: 'Informazioni obbligatorie ai sensi del GDPR (art. 13) e del § 25 TDDDG',
    cookieSettingsButton: 'Impostazioni cookie',
    statusLabel: 'Consenso attuale',
    statusNotSet: 'Non ancora impostato (solo funzioni essenziali attive)',
    statusNecessaryOnly: 'Solo funzioni tecnicamente necessarie',
    statusAllAccepted: 'Tutte le categorie accettate',
    statusCustom: 'Selezione personalizzata salvata',
    clauses: [
      {
        title: '1. Titolare del trattamento',
        body: 'Il titolare del trattamento dei dati su questo sito web ai sensi del GDPR è Stephan Schmidt, Liebigstraße 29, 30163 Hannover, Germania, e-mail: stephan@trindo.de, tel.: +49 15756867198. Per domande sulla privacy o per esercitare i propri diritti è sufficiente un messaggio via e-mail.',
      },
      {
        title: '2. Hosting e file di log del server',
        body: 'Durante la consultazione delle nostre edizioni, il fornitore di hosting elabora automaticamente i dati tecnici di accesso necessari (es. indirizzo IP, data e ora, file richiesto, tipo di browser) ai sensi dell’art. 6 par. 1 lett. f GDPR per garantire sicurezza e stabilità del sito, senza incrociarli con altri profili.',
      },
      {
        title: '3. Cookie e archiviazione locale (§ 25 TDDDG)',
        body: 'Nel browser (localStorage) salviamo esclusivamente la scelta di consenso ai cookie e le impostazioni tecniche indispensabili di visualizzazione (§ 25 par. 2 n. 2 TDDDG, art. 6 par. 1 lett. f GDPR). Eventuali cookie o archivi non essenziali vengono attivati solo previo consenso esplicito.',
      },
      {
        title: '4. Pubblicità e misurazione dell’audience',
        body: 'Per impostazione predefinita questo quotidiano digitale non carica tracker pubblicitari né cookie di analisi di terze parti. Qualora in futuro vengano integrati circuiti pubblicitari o strumenti statistici, questi saranno caricati esclusivamente dopo l’attivazione esplicita della categoria «Statistiche e pubblicità».',
      },
      {
        title: '5. Media esterni, video e caratteri tipografici',
        body: 'I video incorporati di terze parti (es. YouTube in modalità privacy avanzata o Vimeo) restano bloccati fino al consenso nella categoria «Media esterni e video»; solo allora il tuo indirizzo IP viene trasmesso al fornitore. Tutti i font editoriali sono ospitati localmente sul nostro server (nessuna connessione a Google Fonts); i link esterni esulano dalla nostra responsabilità.',
      },
      {
        title: '6. I tuoi diritti e revoca del consenso',
        body: 'Ai sensi del GDPR hai diritto di accesso (art. 15), rettifica (art. 16), cancellazione (art. 17), limitazione (art. 18), portabilità (art. 20), opposizione (art. 21) e reclamo a un’autorità di controllo (art. 77). Puoi modificare o revocare il consenso in qualsiasi momento tramite «Impostazioni cookie».',
      },
    ],
    bannerKicker: 'Informativa privacy e cookie',
    bannerTitle: 'La tua privacy su THAILAND AKTUELL',
    bannerBody:
      'Utilizziamo esclusivamente funzioni di archiviazione tecnicamente necessarie al funzionamento di questa edizione. I media esterni opzionali (es. video YouTube/Vimeo) e gli eventuali servizi futuri di statistica o pubblicità vengono caricati solo con il tuo consenso esplicito. Puoi cambiare o revocare la scelta in ogni momento tramite «Impostazioni cookie».',
    acceptAllButton: 'Accetta tutto',
    necessaryOnlyButton: 'Solo necessari',
    settingsButton: 'Impostazioni',
    saveSelectionButton: 'Salva selezione',
    closeButton: 'Chiudi',
    privacyLinkLabel: 'Privacy',
    impressumLinkLabel: 'Note legali',
    modalTitle: 'Impostazioni cookie e privacy',
    modalIntro:
      'Scegli quali servizi opzionali autorizzare. Senza il tuo consenso, i video esterni incorporati, le statistiche e i cookie pubblicitari restano completamente disattivati.',
    alwaysActiveLabel: 'Sempre attivo',
    catNecessaryTitle: 'Tecnicamente necessari',
    catNecessaryDesc:
      'Salva la tua scelta di consenso e garantisce le funzioni essenziali del giornale. Base giuridica: § 25 par. 2 n. 2 TDDDG, art. 6 par. 1 lett. f GDPR.',
    catExternalMediaTitle: 'Media esterni e video',
    catExternalMediaDesc:
      'Consente il caricamento di video incorporati di terze parti (es. YouTube, Vimeo), con trasmissione di dati tecnici come il tuo indirizzo IP al fornitore.',
    catAnalyticsAdsTitle: 'Statistiche e pubblicità',
    catAnalyticsAdsDesc:
      'Consente la misurazione anonima opzionale dell’audience ed eventuali futuri partner pubblicitari. Disattivato per impostazione predefinita.',
    videoGateTitle: 'Video esterno bloccato per tutelare la tua privacy',
    videoGateBody:
      'Caricando questo video verrà stabilita una connessione con il fornitore esterno (YouTube/Vimeo) e trasmesso il tuo indirizzo IP.',
    videoGateAllowButton: 'Consenti media esterni e carica video',
  },
};
