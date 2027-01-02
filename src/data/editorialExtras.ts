import type { LangCode } from './types';

/**
 * Central DSGVO-compliant AdSense configuration.
 * Leave `publisherId` empty until your Google AdSense account is approved.
 * Even when populated, AdSense NEVER loads before explicit user consent
 * for "Statistik & Werbung" (`analyticsAds: true`).
 */
export const ADSENSE_CONFIG = {
  publisherId: '', // e.g. 'ca-pub-1234567890123456'
  slots: {
    editionMid: '', // e.g. '1234567890'
    editionBottom: '', // e.g. '2345678901'
    articleMid: '', // e.g. '3456789012'
  },
} as const;

export type AdSlotPlacement = keyof typeof ADSENSE_CONFIG.slots;

export interface LivePreviewLabels {
  toggleToLiveLabel: string;
  toggleToEditorLabel: string;
  bannerBadge: string;
  bannerText: string;
  photosLabel: string;
  videoActiveLabel: string;
  videoEmptyLabel: string;
  backToEditorButton: string;
}

export const LIVE_PREVIEW_LABELS: Record<LangCode, LivePreviewLabels> = {
  de: {
    toggleToLiveLabel: 'Live-Vorschau',
    toggleToEditorLabel: 'Redaktionsmodus',
    bannerBadge: 'Live-Vorschau aktiv',
    bannerText: 'So sehen Leser die fertige Ausgabe auf trindo.de — unbesetzte Platzhalter und Prompts sind ausgeblendet.',
    photosLabel: 'Fotos belegt',
    videoActiveLabel: 'Video eingebettet',
    videoEmptyLabel: 'Kein Video (Karikatur zentriert)',
    backToEditorButton: 'Zurück zum Redaktionsmodus',
  },
  th: {
    toggleToLiveLabel: 'ดูตัวอย่างจริง',
    toggleToEditorLabel: 'โหมดบรรณาธิการ',
    bannerBadge: 'กำลังดูตัวอย่างจริง',
    bannerText: 'มุมมองจริงสำหรับผู้อ่านบน trindo.de — ช่องภาพว่างและพรอมต์ทั้งหมดถูกซ่อนไว้แล้ว',
    photosLabel: 'รูปภาพที่ใส่แล้ว',
    videoActiveLabel: 'ฝังวิดีโอแล้ว',
    videoEmptyLabel: 'ไม่มีวิดีโอ (จัดกึ่งกลางการ์ตูน)',
    backToEditorButton: 'กลับสู่โหมดบรรณาธิการ',
  },
  en: {
    toggleToLiveLabel: 'Live Preview',
    toggleToEditorLabel: 'Editorial Mode',
    bannerBadge: 'Live Preview Active',
    bannerText: 'Exact reader view on trindo.de — empty placeholders and Nano Banana prompts are hidden.',
    photosLabel: 'photos placed',
    videoActiveLabel: 'Video embedded',
    videoEmptyLabel: 'No video (cartoon centered)',
    backToEditorButton: 'Back to Editorial Mode',
  },
  ru: {
    toggleToLiveLabel: 'Живой просмотр',
    toggleToEditorLabel: 'Режим редакции',
    bannerBadge: 'Режим живого просмотра',
    bannerText: 'Именно так выпуск увидят читатели на trindo.de — пустые слоты и промпты скрыты.',
    photosLabel: 'фото загружено',
    videoActiveLabel: 'Видео встроено',
    videoEmptyLabel: 'Без видео (карикатура по центру)',
    backToEditorButton: 'Вернуться в режим редакции',
  },
  zh: {
    toggleToLiveLabel: '实时预览',
    toggleToEditorLabel: '编辑模式',
    bannerBadge: '已开启读者实时预览',
    bannerText: '此视图与 trindo.de 线上发布效果完全一致——所有空白占位框与提示词均已隐藏。',
    photosLabel: '张配图已就绪',
    videoActiveLabel: '已嵌入视频',
    videoEmptyLabel: '无视频（漫画居中）',
    backToEditorButton: '返回编辑模式',
  },
  fr: {
    toggleToLiveLabel: 'Aperçu en direct',
    toggleToEditorLabel: 'Mode rédaction',
    bannerBadge: 'Aperçu en direct actif',
    bannerText: 'Rendu exact pour les lecteurs sur trindo.de — les emplacements vides et prompts sont masqués.',
    photosLabel: 'photos placées',
    videoActiveLabel: 'Vidéo intégrée',
    videoEmptyLabel: 'Pas de vidéo (caricature centrée)',
    backToEditorButton: 'Retour au mode rédaction',
  },
  es: {
    toggleToLiveLabel: 'Vista previa',
    toggleToEditorLabel: 'Modo redacción',
    bannerBadge: 'Vista previa activa',
    bannerText: 'Vista exacta para lectores en trindo.de — los espacios vacíos y prompts están ocultos.',
    photosLabel: 'fotos insertadas',
    videoActiveLabel: 'Vídeo incrustado',
    videoEmptyLabel: 'Sin vídeo (viñeta centrada)',
    backToEditorButton: 'Volver al modo redacción',
  },
  it: {
    toggleToLiveLabel: 'Anteprima live',
    toggleToEditorLabel: 'Modalità redazione',
    bannerBadge: 'Anteprima live attiva',
    bannerText: 'Esatta vista lettore su trindo.de — gli spazi vuoti e i prompt sono nascosti.',
    photosLabel: 'foto inserite',
    videoActiveLabel: 'Video integrato',
    videoEmptyLabel: 'Nessun video (vignetta centrata)',
    backToEditorButton: 'Torna alla modalità redazione',
  },
};

export interface PwaUiLabels {
  installButton: string;
  offlineAppButton: string;
  iosButton: string;
  iosModalTitle: string;
  iosStep1: string;
  iosStep2: string;
  desktopHint: string;
  offlineReadyNote: string;
  closeLabel: string;
  offlineBanner: string;
}

export const PWA_UI_LABELS: Record<LangCode, PwaUiLabels> = {
  de: {
    installButton: 'App installieren',
    offlineAppButton: 'Offline-App',
    iosButton: 'Auf iPhone installieren',
    iosModalTitle: 'THAILAND AKTUELL als App installieren',
    iosStep1: '1. Tippen Sie in Safari unten auf das Teilen-Symbol.',
    iosStep2: '2. Wählen Sie „Zum Home-Bildschirm“ — die Zeitung startet dann im Vollbild und ist offline lesbar.',
    desktopHint: 'Nutzen Sie das Installations-Symbol in der Adresszeile Ihres Browsers, um THAILAND AKTUELL als Offline-App hinzuzufügen.',
    offlineReadyNote: 'Bereits besuchte Ausgaben und Artikel bleiben über den lokalen Service Worker auch ohne Internet lesbar.',
    closeLabel: 'Schließen',
    offlineBanner: 'Offline-Modus — Gespeicherte Ausgabe wird gelesen',
  },
  th: {
    installButton: 'ติดตั้งแอป',
    offlineAppButton: 'แอปออฟไลน์',
    iosButton: 'ติดตั้งบน iOS',
    iosModalTitle: 'ติดตั้ง THAILAND AKTUELL เป็นแอป',
    iosStep1: '1. แตะปุ่ม แชร์ (Share) ในแถบเครื่องมือ Safari',
    iosStep2: '2. เลือก “เพิ่มไปยังหน้าจอโฮม” เพื่อเปิดอ่านแบบเต็มจอและอ่านออฟไลน์ได้',
    desktopHint: 'คลิกไอคอนติดตั้งในแถบที่อยู่ของเบราว์เซอร์เพื่อเพิ่ม THAILAND AKTUELL เป็นแอปออฟไลน์',
    offlineReadyNote: 'ฉบับและบทความที่เคยเปิดอ่านจะถูกบันทึกไว้ในเครื่องเพื่ออ่านต่อได้แม้ไม่มีอินเทอร์เน็ต',
    closeLabel: 'ปิด',
    offlineBanner: 'โหมดออฟไลน์ — กำลังแสดงฉบับที่บันทึกไว้',
  },
  en: {
    installButton: 'Install App',
    offlineAppButton: 'Offline App',
    iosButton: 'Install on iOS',
    iosModalTitle: 'Install THAILAND AKTUELL as an App',
    iosStep1: '1. Tap the Share button in Safari’s toolbar.',
    iosStep2: '2. Tap “Add to Home Screen” to launch full-screen and read cached editions offline.',
    desktopHint: 'Use the install icon in your browser’s address bar to add THAILAND AKTUELL as an offline app.',
    offlineReadyNote: 'Visited editions and articles stay available offline via the local service worker.',
    closeLabel: 'Close',
    offlineBanner: 'Offline Mode — Reading cached edition',
  },
  ru: {
    installButton: 'Установить приложение',
    offlineAppButton: 'Офлайн-приложение',
    iosButton: 'Установить на iOS',
    iosModalTitle: 'Установить THAILAND AKTUELL как приложение',
    iosStep1: '1. Нажмите кнопку «Поделиться» в панели Safari.',
    iosStep2: '2. Выберите «На экран „Домой“», чтобы читать выпуски в полноэкранном режиме и офлайн.',
    desktopHint: 'Нажмите значок установки в адресной строке браузера, чтобы добавить THAILAND AKTUELL для чтения офлайн.',
    offlineReadyNote: 'Открытые выпуски и статьи сохраняются локально и доступны без интернета.',
    closeLabel: 'Закрыть',
    offlineBanner: 'Офлайн-режим — открыт сохранённый выпуск',
  },
  zh: {
    installButton: '安装应用',
    offlineAppButton: '离线应用',
    iosButton: '安装到 iOS',
    iosModalTitle: '将 THAILAND AKTUELL 安装为离线应用',
    iosStep1: '1. 在 Safari 底部工具栏点击“共享”按钮。',
    iosStep2: '2. 选择“添加到主屏幕”，即可全屏打开并离线阅读已浏览的期号。',
    desktopHint: '点击浏览器地址栏中的安装图标，即可将 THAILAND AKTUELL 添加为离线阅读应用。',
    offlineReadyNote: '已浏览的报纸与文章会通过本地 Service Worker 缓存，无网络时仍可阅读。',
    closeLabel: '关闭',
    offlineBanner: '离线模式 — 正在阅读本地缓存内容',
  },
  fr: {
    installButton: 'Installer l’app',
    offlineAppButton: 'App hors ligne',
    iosButton: 'Installer sur iOS',
    iosModalTitle: 'Installer THAILAND AKTUELL en application',
    iosStep1: '1. Touchez le bouton Partager dans la barre Safari.',
    iosStep2: '2. Sélectionnez « Sur l’écran d’accueil » pour lire en plein écran et hors ligne.',
    desktopHint: 'Cliquez sur l’icône d’installation dans la barre d’adresse de votre navigateur pour ajouter l’app hors ligne.',
    offlineReadyNote: 'Les éditions et articles consultés restent lisibles sans connexion grâce au cache local.',
    closeLabel: 'Fermer',
    offlineBanner: 'Mode hors ligne — Lecture de l’édition en cache',
  },
  es: {
    installButton: 'Instalar app',
    offlineAppButton: 'App sin conexión',
    iosButton: 'Instalar en iOS',
    iosModalTitle: 'Instalar THAILAND AKTUELL como aplicación',
    iosStep1: '1. Pulsa el botón Compartir en la barra de Safari.',
    iosStep2: '2. Selecciona «Añadir a pantalla de inicio» para leer a pantalla completa y sin conexión.',
    desktopHint: 'Usa el icono de instalación en la barra de direcciones del navegador para añadir la app sin conexión.',
    offlineReadyNote: 'Las ediciones y artículos visitados quedan guardados localmente para leer sin internet.',
    closeLabel: 'Cerrar',
    offlineBanner: 'Modo sin conexión — Leyendo edición guardada',
  },
  it: {
    installButton: 'Installa app',
    offlineAppButton: 'App offline',
    iosButton: 'Installa su iOS',
    iosModalTitle: 'Installa THAILAND AKTUELL come app',
    iosStep1: '1. Tocca il pulsante Condividi nella barra di Safari.',
    iosStep2: '2. Seleziona «Aggiungi alla schermata Home» per leggere a schermo intero e offline.',
    desktopHint: 'Usa l’icona di installazione nella barra degli indirizzi del browser per aggiungere l’app offline.',
    offlineReadyNote: 'Le edizioni e gli articoli visitati restano disponibili offline tramite il Service Worker locale.',
    closeLabel: 'Chiudi',
    offlineBanner: 'Modalità offline — Lettura dell’edizione salvata',
  },
};

export interface ServiceItem {
  label: string;
  detail: string;
  tel?: string;
}

export interface ThailandServiceData {
  kicker: string;
  heading: string;
  subtitle: string;
  holidaysTitle: string;
  holidays: ServiceItem[];
  visaTitle: string;
  visa: ServiceItem[];
  emergencyTitle: string;
  emergency: ServiceItem[];
  compactToggleLabel: string;
}

export const THAILAND_SERVICE_BOX: Record<LangCode, ThailandServiceData> = {
  de: {
    kicker: 'Service & Praxis',
    heading: 'Thailand-Servicebox: Feiertage, Visa & Notruf',
    subtitle: 'Wichtige Fristen, Behördenhinweise und Notfallnummern für Einwohner, Überwinterer und Reisende.',
    holidaysTitle: 'Kommende Feiertage & Hinweise',
    holidays: [
      { label: '4.–15. Jan. 2027 — Gratis Express-Pass (MFA)', detail: 'Gebührenfreier Same-Day-Express-Pass für Thais (max. 100/Tag landesweit) als Neujahrsgeschenk des Außenministeriums.' },
      { label: '9. Jan. 2027 — Nationaler Kindertag (Wan Dek)', detail: 'Gratis-Aktionen in Museen, Parks & auf Luftwaffenstützpunkten.' },
      { label: '21. Feb. 2027 — Makha Bucha', detail: 'Buddhistischer Feiertag: 24-Stunden-Alkoholverkaufsverbot (ausgenommen Flughäfen).' },
    ],
    visaTitle: 'Visa & Einreise-Fristen',
    visa: [
      { label: 'Visumfreie Einreise (30 Tage)', detail: 'Seit 15. Sept. 2026 wieder auf 30 Tage (nur Tourismus) begrenzt; einmalig um 30 Tage bei der Immigration verlängerbar (1.900 THB). Landgrenze max. 2×/Jahr; Weiterreiseticket & 6 Mon. gültiger Pass nötig.' },
      { label: 'Digitale Einreisekarte (TDAC)', detail: 'Vor dem Abflug online ausfüllen (innerhalb von 72 Stunden vor Ankunft).' },
      { label: '90-Tage-Meldung & TM.30', detail: 'Langzeitgäste melden Aufenthalt alle 90 Tage (15 Tage vorher bis 7 Tage danach); TM.30 binnen 24 Std. nach Einzug.' },
    ],
    emergencyTitle: 'Notruf & Botschaften',
    emergency: [
      { label: 'Touristenpolizei (24/7, mehrsprachig)', detail: '1155', tel: '1155' },
      { label: 'Polizei / Medizinischer Notruf / Feuer', detail: '191 · 1669 · 199', tel: '191' },
      { label: 'Deutsche Botschaft Bangkok', detail: '+66 2 287 9000', tel: '+6622879000' },
      { label: 'Österreichische / Schweizer Botschaft', detail: '+66 2 105 6710 · +66 2 674 6900', tel: '+6621056710' },
    ],
    compactToggleLabel: 'Thailand-Servicebox (Notruf 1155, Visa & Feiertage)',
  },
  th: {
    kicker: 'บริการข้อมูลสำคัญ',
    heading: 'กล่องบริการประเทศไทย: วันหยุด วีซ่า และเบอร์ฉุกเฉิน',
    subtitle: 'สรุปวันหยุดราชการ กฎเกณฑ์วีซ่า และหมายเลขฉุกเฉินสำคัญสำหรับผู้อยู่อาศัยและนักท่องเที่ยว',
    holidaysTitle: 'วันหยุดสำคัญที่กำลังจะมาถึง',
    holidays: [
      { label: '4–15 ม.ค. 2570 — ทำพาสปอร์ตด่วนฟรี (กต.)', detail: 'กรมการกงสุลยกเว้นค่าธรรมเนียมเล่มด่วนวันเดียว (จำกัด 100 เล่ม/วันทั่วประเทศ) เป็นของขวัญปีใหม่' },
      { label: '9 ม.ค. 2570 — วันเด็กแห่งชาติ', detail: 'กิจกรรมฟรีตามพิพิธภัณฑ์ สวนสาธารณะ และหน่วยงานราชการ' },
      { label: '21 ก.พ. 2570 — วันมาฆบูชา', detail: 'วันสำคัญทางศาสนา งดจำหน่ายเครื่องดื่มแอลกอฮอล์ 24 ชม.' },
    ],
    visaTitle: 'วีซ่าและกำหนดรายงานตัว',
    visa: [
      { label: 'ยกเว้นวีซ่าท่องเที่ยว (30 วัน)', detail: 'ปรับกลับเป็น 30 วันตั้งแต่ 15 ก.ย. 2569 (เพื่อการท่องเที่ยวเท่านั้น) ขยายที่ ตม. ได้อีก 30 วัน (1,900 บาท) ด่านบกไม่เกิน 2 ครั้ง/ปี และต้องมีตั๋วเดินทางออกภายใน 30 วัน' },
      { label: 'บัตรขาเข้าดิจิทัล (TDAC)', detail: 'กรอกข้อมูลล่วงหน้าออนไลน์ภายใน 72 ชั่วโมงก่อนเดินทางถึงไทย' },
      { label: 'รายงานตัว 90 วัน และ ตม.30', detail: 'รายงานตัวได้ล่วงหน้า 15 วันถึงหลังครบกำหนด 7 วัน เจ้าบ้านแจ้ง ตม.30 ภายใน 24 ชม.' },
    ],
    emergencyTitle: 'สายด่วนและสถานทูต',
    emergency: [
      { label: 'ตำรวจท่องเที่ยว (24 ชม. หลายภาษา)', detail: '1155', tel: '1155' },
      { label: 'เหตุด่วนเหตุร้าย / กู้ชีพ / ดับเพลิง', detail: '191 · 1669 · 199', tel: '191' },
      { label: 'สถานทูตเยอรมนี กรุงเทพฯ', detail: '+66 2 287 9000', tel: '+6622879000' },
      { label: 'สถานทูตออสเตรีย / สวิตเซอร์แลนด์', detail: '+66 2 105 6710 · +66 2 674 6900', tel: '+6621056710' },
    ],
    compactToggleLabel: 'กล่องบริการไทย (สายด่วน 1155, วีซ่า และวันหยุด)',
  },
  en: {
    kicker: 'Practical Desk',
    heading: 'Thailand Service Box: Holidays, Visas & Emergency Numbers',
    subtitle: 'Key public holidays, immigration reminders, and 24/7 emergency contacts for residents and travellers.',
    holidaysTitle: 'Upcoming Holidays & Civic Dates',
    holidays: [
      { label: '4–15 Jan 2027 — Free Express Passports (MFA)', detail: 'Same-day express passport surcharge waived for Thai citizens (capped at 100/day nationwide).' },
      { label: '9 Jan 2027 — National Children’s Day', detail: 'Free family events at museums, parks, and public venues.' },
      { label: '21 Feb 2027 — Makha Bucha Day', detail: 'Major Buddhist holiday: 24-hour alcohol sales ban nationwide (airports exempt).' },
    ],
    visaTitle: 'Visa & Entry Deadlines',
    visa: [
      { label: '30-Day Visa Exemption (Tourism)', detail: 'Reduced from 60 to 30 days on 15 Sept 2026 (tourism only); extendable once by 30 days at Immigration (1,900 THB). Land borders capped at 2×/year; onward ticket & 6-month passport validity required.' },
      { label: 'Thailand Digital Arrival Card (TDAC)', detail: 'Complete online within 72 hours prior to arrival in Thailand.' },
      { label: '90-Day Reporting & TM.30', detail: 'Long-stay residents report every 90 days (15 days early to 7 days late); TM.30 within 24 hrs.' },
    ],
    emergencyTitle: 'Emergency & Embassies',
    emergency: [
      { label: 'Tourist Police (24/7 multilingual)', detail: '1155', tel: '1155' },
      { label: 'Police / Medical Emergency / Fire', detail: '191 · 1669 · 199', tel: '191' },
      { label: 'German Embassy Bangkok', detail: '+66 2 287 9000', tel: '+6622879000' },
      { label: 'Austrian / Swiss Embassy', detail: '+66 2 105 6710 · +66 2 674 6900', tel: '+6621056710' },
    ],
    compactToggleLabel: 'Thailand Service Box (1155 Hotline, Visas & Holidays)',
  },
  ru: {
    kicker: 'Справочная служба',
    heading: 'Сервисный блок Таиланда: праздники, визы и экстренные номера',
    subtitle: 'Ближайшие государственные праздники, визовые сроки и круглосуточные телефоны помощи.',
    holidaysTitle: 'Ближайшие праздники и акции',
    holidays: [
      { label: '4–15 янв. 2027 — Бесплатный экспресс-паспорт (МИД)', detail: 'Отмена доплаты за срочный загранпаспорт в тот же день (лимит 100 в сутки по стране).' },
      { label: '9 янв. 2027 — Национальный день детей', detail: 'Бесплатные программы в музеях, парках и на базах ВВС.' },
      { label: '21 фев. 2027 — Макха Буча', detail: 'Буддийский праздник: суточный запрет на продажу алкоголя (кроме аэропортов).' },
    ],
    visaTitle: 'Визы и миграционные сроки',
    visa: [
      { label: 'Безвизовый въезд (30 дней)', detail: 'С 15 сент. 2026 года срок снова сокращён до 30 дней (только туризм); разовое продление на 30 дней в иммиграции (1 900 бат). По суше — не более 2 раз в год; требуется обратный билет.' },
      { label: 'Цифровая карта прибытия (TDAC)', detail: 'Заполняется онлайн за 72 часа до прилёта в Таиланд.' },
      { label: '90-дневный отчёт и TM.30', detail: 'Подача за 15 дней до или в течение 7 дней после срока; TM.30 — за 24 часа.' },
    ],
    emergencyTitle: 'Экстренные службы и посольства',
    emergency: [
      { label: 'Туристическая полиция (24/7)', detail: '1155', tel: '1155' },
      { label: 'Полиция / Скорая / Пожарные', detail: '191 · 1669 · 199', tel: '191' },
      { label: 'Посольство Германии в Бангкоке', detail: '+66 2 287 9000', tel: '+6622879000' },
      { label: 'Посольства Австрии / Швейцарии', detail: '+66 2 105 6710 · +66 2 674 6900', tel: '+6621056710' },
    ],
    compactToggleLabel: 'Справка по Таиланду (1155, визы и праздники)',
  },
  zh: {
    kicker: '实用生活服务',
    heading: '泰国实用服务箱：节假日、签证与紧急电话',
    subtitle: '面向常住居民与旅客的近期公共假期、移民局申报提醒及全天候紧急联络方式。',
    holidaysTitle: '近期节假日与惠民提示',
    holidays: [
      { label: '2027年1月4–15日 — 免费加急护照（外交部）', detail: '泰国公民当日取件加急费全免（全国每日限额100本）作为新年惠民礼。' },
      { label: '2027年1月9日 — 泰国儿童节', detail: '博物馆、公园及公共机构推出免费亲子开放活动。' },
      { label: '2027年2月21日 — 万佛节 (Makha Bucha)', detail: '重要佛教节日：全国24小时禁止售酒（国际机场免税店除外）。' },
    ],
    visaTitle: '签证与入境期限',
    visa: [
      { label: '30天免签入境（仅限旅游）', detail: '自2026年9月15日起已回调为最长30天；可在移民局延期一次30天（1,900泰铢）。陆路口岸每年限2次，须备30天内离境机票及6个月以上有效护照。' },
      { label: '电子入境卡 (TDAC)', detail: '请在抵达泰国前72小时内在线填写提交。' },
      { label: '90天报到与 TM.30 住址登记', detail: '长期居留须每90天报到（提前15天至逾期7天内）；入住后24小时内须报备 TM.30。' },
    ],
    emergencyTitle: '紧急热线与使馆电话',
    emergency: [
      { label: '旅游警察（24小时多语种）', detail: '1155', tel: '1155' },
      { label: '报警 / 急救 / 火警', detail: '191 · 1669 · 199', tel: '191' },
      { label: '德国驻曼谷大使馆', detail: '+66 2 287 9000', tel: '+6622879000' },
      { label: '奥地利 / 瑞士驻泰使馆', detail: '+66 2 105 6710 · +66 2 674 6900', tel: '+6621056710' },
    ],
    compactToggleLabel: '泰国实用服务箱（1155热线、签证与假期）',
  },
  fr: {
    kicker: 'Guide pratique',
    heading: 'Boîte pratique Thaïlande : jours fériés, visas et urgences',
    subtitle: 'Dates clés, rappels d’immigration et numéros d’urgence 24h/24 pour résidents et voyageurs.',
    holidaysTitle: 'Prochains jours fériés & services',
    holidays: [
      { label: '4–15 janv. 2027 — Passeport express gratuit (MFA)', detail: 'Supplément express le jour même offert aux citoyens thaïlandais (plafond 100/jour).' },
      { label: '9 janv. 2027 — Journée nationale des enfants', detail: 'Entrées gratuites dans les musées, parcs et sites publics.' },
      { label: '21 fév. 2027 — Makha Bucha', detail: 'Fête bouddhiste : vente d’alcool interdite pendant 24 h (hors aéroports).' },
    ],
    visaTitle: 'Visas & formalités d’entrée',
    visa: [
      { label: 'Exemption de visa (30 jours)', detail: 'Ramenée à 30 jours depuis le 15 sept. 2026 (tourisme uniquement) ; prolongeable une fois de 30 jours à l’immigration (1 900 THB). Frontières terrestres limitées à 2×/an ; billet retour requis.' },
      { label: 'Carte d’arrivée numérique (TDAC)', detail: 'À remplir en ligne dans les 72 heures précédant votre arrivée.' },
      { label: 'Déclaration 90 jours & TM.30', detail: 'Déclaration tous les 90 jours (15 j avant à 7 j après) ; TM.30 sous 24 h.' },
    ],
    emergencyTitle: 'Urgences & ambassades',
    emergency: [
      { label: 'Police touristique (24h/24)', detail: '1155', tel: '1155' },
      { label: 'Police / Samu / Pompiers', detail: '191 · 1669 · 199', tel: '191' },
      { label: 'Ambassade d’Allemagne à Bangkok', detail: '+66 2 287 9000', tel: '+6622879000' },
      { label: 'Ambassades d’Autriche / Suisse', detail: '+66 2 105 6710 · +66 2 674 6900', tel: '+6621056710' },
    ],
    compactToggleLabel: 'Boîte pratique Thaïlande (1155, visas & jours fériés)',
  },
  es: {
    kicker: 'Servicio práctico',
    heading: 'Guía rápida de Tailandia: festivos, visados y emergencias',
    subtitle: 'Festivos nacionales, plazos migratorios y teléfonos de emergencia 24/7 para residentes y viajeros.',
    holidaysTitle: 'Próximos festivos y avisos',
    holidays: [
      { label: '4–15 ene. 2027 — Pasaporte exprés gratis (MFA)', detail: 'Exención de tasa exprés el mismo día para ciudadanos tailandeses (cupo de 100/día).' },
      { label: '9 ene. 2027 — Día Nacional del Niño', detail: 'Entrada gratuita en museos, parques y recintos públicos.' },
      { label: '21 feb. 2027 — Makha Bucha', detail: 'Festividad budista: prohibición de venta de alcohol durante 24 horas.' },
    ],
    visaTitle: 'Visados y plazos de entrada',
    visa: [
      { label: 'Exención de visado (30 días)', detail: 'Reducida de nuevo a 30 días desde el 15 sept. 2026 (solo turismo); ampliable una vez por 30 días en Inmigración (1.900 THB). Fronteras terrestres máx. 2×/año; billete de salida obligatorio.' },
      { label: 'Tarjeta digital de llegada (TDAC)', detail: 'Completar en línea dentro de las 72 horas previas a la llegada.' },
      { label: 'Reporte de 90 días y TM.30', detail: 'Presentar entre 15 días antes y 7 días después; TM.30 en un plazo de 24 horas.' },
    ],
    emergencyTitle: 'Emergencias y embajadas',
    emergency: [
      { label: 'Policía Turística (24/7)', detail: '1155', tel: '1155' },
      { label: 'Policía / Urgencias médicas / Bomberos', detail: '191 · 1669 · 199', tel: '191' },
      { label: 'Embajada de Alemania en Bangkok', detail: '+66 2 287 9000', tel: '+6622879000' },
      { label: 'Embajadas de Austria / Suiza', detail: '+66 2 105 6710 · +66 2 674 6900', tel: '+6621056710' },
    ],
    compactToggleLabel: 'Guía rápida de Tailandia (1155, visados y festivos)',
  },
  it: {
    kicker: 'Servizio pratico',
    heading: 'Sportello Thailandia: festività, visti ed emergenze',
    subtitle: 'Festività nazionali, scadenze di immigrazione e numeri di emergenza 24/7 per residenti e viaggiatori.',
    holidaysTitle: 'Prossime festività e servizi',
    holidays: [
      { label: '4–15 gen. 2027 — Passaporto espresso gratis (MFA)', detail: 'Sovratassa espresso in giornata azzerata per i cittadini thailandesi (tetto 100/giorno).' },
      { label: '9 gen. 2027 — Giornata Nazionale dei Bambini', detail: 'Ingressi gratuiti in musei, parchi e strutture pubbliche.' },
      { label: '21 feb. 2027 — Makha Bucha', detail: 'Festività buddista: divieto di vendita di alcolici per 24 ore (aeroporti esclusi).' },
    ],
    visaTitle: 'Visti e scadenze d’ingresso',
    visa: [
      { label: 'Esenzione dal visto (30 giorni)', detail: 'Riportata a 30 giorni dal 15 sett. 2026 (solo turismo); prorogabile una volta di 30 giorni all’Immigrazione (1.900 THB). Frontiere terrestri max 2×/anno; biglietto di uscita e passaporto valido 6 mesi richiesti.' },
      { label: 'Carta d’arrivo digitale (TDAC)', detail: 'Da compilare online entro le 72 ore precedenti l’arrivo in Thailandia.' },
      { label: 'Notifica dei 90 giorni e TM.30', detail: 'I residenti a lungo termine effettuano la segnalazione ogni 90 giorni (da 15 giorni prima a 7 dopo); TM.30 entro 24 ore.' },
    ],
    emergencyTitle: 'Emergenze e ambasciate',
    emergency: [
      { label: 'Polizia Turistica (24/7 multilingue)', detail: '1155', tel: '1155' },
      { label: 'Polizia / Emergenza medica / Pompieri', detail: '191 · 1669 · 199', tel: '191' },
      { label: 'Ambasciata d’Italia a Bangkok', detail: '+66 2 250 4970', tel: '+6622504970' },
      { label: 'Ambasciate di Germania / Svizzera', detail: '+66 2 287 9000 · +66 2 674 6900', tel: '+6622879000' },
    ],
    compactToggleLabel: 'Sportello Thailandia (1155, visti e festività)',
  },
};

export interface DailyQuizQuestion {
  id: string;
  articleId: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

export interface DailyQuizLocaleData {
  kicker: string;
  heading: string;
  subtitle: string;
  scoreLabel: string;
  answeredLabel: string;
  correctFeedback: string;
  wrongFeedback: string;
  jumpToArticleLabel: string;
  resetButton: string;
  perfectMessage: string;
  goodMessage: string;
  keepReadingMessage: string;
  questions: [DailyQuizQuestion, DailyQuizQuestion, DailyQuizQuestion, DailyQuizQuestion, DailyQuizQuestion];
}

export const DAILY_QUIZ_DATA: Record<LangCode, DailyQuizLocaleData> = {
  de: {
    kicker: 'Tages-Quiz · Ausgabe Nr. 21',
    heading: 'Wie genau haben Sie die Samstags-Ausgabe gelesen?',
    subtitle: 'Fünf kurze Fragen direkt aus Ausgabe Nr. 21 vom 2. Januar 2027 — Ergebnis wird lokal gespeichert.',
    scoreLabel: 'Punktestand',
    answeredLabel: 'beantwortet',
    correctFeedback: 'Richtig!',
    wrongFeedback: 'Knapp daneben.',
    jumpToArticleLabel: 'Zum Artikel',
    resetButton: 'Quiz neu starten',
    perfectMessage: 'Chefredakteurs-Niveau: 5 von 5 Treffern!',
    goodMessage: 'Starke Lektüre — Sie sind für das Rückreise-Wochenende in Thailand top informiert.',
    keepReadingMessage: 'Noch Luft nach oben — die Links führen direkt zu den Hintergründen.',
    questions: [
      {
        id: 'q21-1',
        articleId: 'nat-1',
        prompt: 'Wie viele thailändische Staatsbürger betreut der neue Krisenstab (War Room) des Außenministeriums derzeit in Israel?',
        options: ['Rund 18.000 Thais', 'Über 76.000 Thais', 'Rund 140.000 Thais'],
        correctIndex: 1,
        explanation: 'Der Krisenstab unter Außenminister Sihasak Phuangketkeow überwacht die Lage für über 76.000 Thais in Israel und mehr als 200 im Iran — bislang ohne thailändische Opfer.',
      },
      {
        id: 'q21-2',
        articleId: 'nat-2',
        prompt: 'Wie viele Todesopfer zählte das Straßenverkehrszentrum nach den ersten vier Tagen (29. Dez.–1. Jan.) der „Sieben gefährlichen Tage“?',
        options: ['109 Todesopfer', '165 Todesopfer', '242 Todesopfer'],
        correctIndex: 1,
        explanation: 'In vier Tagen meldeten die Behörden 762 Unfälle (−23,6 %), 710 Verletzte und 165 Todesopfer (−15,4 % gegenüber dem Vorjahr).',
      },
      {
        id: 'q21-3',
        articleId: 'nat-4',
        prompt: 'Auf wie viele gebührenfreie Same-Day-Express-Pässe pro Tag ist das Neujahrsgeschenk des Außenministeriums (4.–15. Januar) landesweit begrenzt?',
        options: ['50 Pässe pro Tag', '100 Pässe pro Tag', '500 Pässe pro Tag'],
        correctIndex: 1,
        explanation: 'Das Konsularamt erlässt die Expressgebühr vom 4. bis 15. Januar 2027 für bis zu 100 Anträge pro Tag landesweit.',
      },
      {
        id: 'q21-4',
        articleId: 'cm-1',
        prompt: 'Wie viele illegale Himmelslaternen hatten Behörden in Chiang Mai bereits vor der ungenehmigten Silvester-Massenaktion in Mae On beschlagnahmt?',
        options: ['220 Laternen', '880 Laternen', '2.400 Laternen'],
        correctIndex: 1,
        explanation: 'Trotz 880 vorab beschlagnahmter Laternen wurden Hunderte gezündet — die Provinz stellte nun vier Anzeigen gegen den Veranstalter.',
      },
      {
        id: 'q21-5',
        articleId: 'isaan-1',
        prompt: 'Um wie viel Prozent erhöhten die Verkehrsbetriebe die zusätzlichen Rückreise-Busse vom Isaan nach Bangkok rund um das Nadelöhr M6/Lam Takhong?',
        options: ['Um 10 %', 'Um 20 %', 'Um 50 %'],
        correctIndex: 1,
        explanation: 'Für die große Rückreisewelle am 2. Januar wurden 20 % zusätzliche Busverbindungen sowie mobile Schnelllader für E-Autos auf den Korridoren aktiviert.',
      },
    ],
  },
  th: {
    kicker: 'ควิซประจำวัน · ฉบับที่ 21',
    heading: 'วันนี้คุณอ่านข่าววันเสาร์ที่ 2 มกราคมละเอียดแค่ไหน?',
    subtitle: '5 คำถามสั้นๆ จากข่าวเด่นฉบับที่ 21 — บันทึกคะแนนไว้ในเบราว์เซอร์ของคุณ',
    scoreLabel: 'คะแนน',
    answeredLabel: 'ตอบแล้ว',
    correctFeedback: 'ถูกต้อง!',
    wrongFeedback: 'ยังไม่ถูกนะ',
    jumpToArticleLabel: 'อ่านบทความ',
    resetButton: 'เริ่มทำควิซใหม่',
    perfectMessage: 'ยอดเยี่ยมระดับบรรณาธิการ! ตอบถูกครบทั้ง 5 ข้อ',
    goodMessage: 'เก่งมาก คุณเกาะติดข่าวรับคลื่นเดินทางกลับเข้ากรุงได้ครบถ้วน',
    keepReadingMessage: 'ลองอ่านรายละเอียดเพิ่มเติมจากลิงก์บทความได้เลย',
    questions: [
      {
        id: 'q21-1',
        articleId: 'nat-1',
        prompt: 'วอร์รูมกระทรวงการต่างประเทศกำลังติดตามดูแลความปลอดภัยคนไทยในอิสราเอลจำนวนประมาณเท่าไร?',
        options: ['ราว 18,000 คน', 'กว่า 76,000 คน', 'ราว 140,000 คน'],
        correctIndex: 1,
        explanation: 'กต. เปิดวอร์รูมดูแลคนไทยกว่า 76,000 คนในอิสราเอล และกว่า 200 คนในอิหร่าน โดยยังไม่มีรายงานคนไทยได้รับบาดเจ็บ',
      },
      {
        id: 'q21-2',
        articleId: 'nat-2',
        prompt: 'สรุปยอดสะสม 4 วันแรกของ “7 วันอันตราย” (29 ธ.ค.–1 ม.ค.) มีผู้เสียชีวิตทั่วประเทศกี่ราย?',
        options: ['109 ราย', '165 ราย', '242 ราย'],
        correctIndex: 1,
        explanation: 'ยอดสะสม 4 วันเกิดอุบัติเหตุ 762 ครั้ง (−23.6%) บาดเจ็บ 710 ราย และเสียชีวิต 165 ราย (−15.4%)',
      },
      {
        id: 'q21-3',
        articleId: 'nat-4',
        prompt: 'ของขวัญปีใหม่ กต. ทำพาสปอร์ตด่วนวันเดียวฟรี (4–15 ม.ค.) จำกัดจำนวนทั่วประเทศวันละกี่เล่ม?',
        options: ['50 เล่มต่อวัน', '100 เล่มต่อวัน', '500 เล่มต่อวัน'],
        correctIndex: 1,
        explanation: 'กรมการกงสุลยกเว้นค่าธรรมเนียมเล่มด่วนวันเดียวจำกัดวันละ 100 เล่มทั่วประเทศระหว่าง 4–15 มกราคม 2027',
      },
      {
        id: 'q21-4',
        articleId: 'cm-1',
        prompt: 'เจ้าหน้าที่เชียงใหม่ตรวจยึดโคมลอยไว้ล่วงหน้ากี่ดวงก่อนเกิดเหตุฝ่าฝืนปล่อยโคมคืนข้ามปีที่แม่ออน?',
        options: ['220 ดวง', '880 ดวง', '2,400 ดวง'],
        correctIndex: 1,
        explanation: 'แม้ตรวจยึดไว้ล่วงหน้าถึง 880 ดวง แต่ยังมีการฝ่าฝืนปล่อยโคมจนจังหวัดแจ้ง 4 ข้อหาดำเนินคดีผู้จัดงาน',
      },
      {
        id: 'q21-5',
        articleId: 'isaan-1',
        prompt: 'หน่วยงานขนส่งเพิ่มเที่ยวรถโดยสารขาเข้ากรุงเทพฯ จากภาคอีสานขึ้นอีกกี่เปอร์เซ็นต์รับคลื่นเดินทางกลับ?',
        options: ['เพิ่ม 10%', 'เพิ่ม 20%', 'เพิ่ม 50%'],
        correctIndex: 1,
        explanation: 'มีการเพิ่มเที่ยวรถเสริมอีก 20% พร้อมจัดจุดชาร์จรถ EV ฉุกเฉินรับมือรถติดหนักบน M6 และมิตรภาพช่วงลำตะคอง',
      },
    ],
  },
  en: {
    kicker: 'Daily Quiz · Issue No. 21',
    heading: 'How Closely Did You Read Saturday’s Edition?',
    subtitle: 'Five quick questions straight from Issue No. 21 (2 January 2027) — saved locally in your browser.',
    scoreLabel: 'Score',
    answeredLabel: 'answered',
    correctFeedback: 'Correct!',
    wrongFeedback: 'Not quite.',
    jumpToArticleLabel: 'Read article',
    resetButton: 'Restart Quiz',
    perfectMessage: 'Editor-in-Chief level: 5 out of 5!',
    goodMessage: 'Sharp reading — you’re fully briefed for Thailand’s return-travel weekend.',
    keepReadingMessage: 'Room to explore — jump straight to the stories below.',
    questions: [
      {
        id: 'q21-1',
        articleId: 'nat-1',
        prompt: 'Roughly how many Thai nationals in Israel is the MFA’s newly activated emergency War Room monitoring?',
        options: ['About 18,000 Thais', 'Over 76,000 Thais', 'About 140,000 Thais'],
        correctIndex: 1,
        explanation: 'Foreign Minister Sihasak Phuangketkeow’s War Room tracks over 76,000 Thais in Israel and 200+ in Iran, with zero Thai casualties reported.',
      },
      {
        id: 'q21-2',
        articleId: 'nat-2',
        prompt: 'How many road fatalities were tallied nationwide across the first four days (29 Dec–1 Jan) of the “Seven Dangerous Days”?',
        options: ['109 deaths', '165 deaths', '242 deaths'],
        correctIndex: 1,
        explanation: 'Four-day totals reached 762 crashes (−23.6% YoY), 710 injuries, and 165 deaths (−15.4%).',
      },
      {
        id: 'q21-3',
        articleId: 'nat-4',
        prompt: 'What is the daily nationwide cap for the MFA’s fee-waived same-day express passports from 4–15 January?',
        options: ['50 passports/day', '100 passports/day', '500 passports/day'],
        correctIndex: 1,
        explanation: 'The Department of Consular Affairs waives the same-day express surcharge for up to 100 applicants per day nationwide.',
      },
      {
        id: 'q21-4',
        articleId: 'cm-1',
        prompt: 'How many sky lanterns had Chiang Mai officials already seized before the unauthorized NYE mass release in Mae On?',
        options: ['220 lanterns', '880 lanterns', '2,400 lanterns'],
        correctIndex: 1,
        explanation: 'Despite seizing 880 lanterns in advance, organizers still went ahead, prompting four formal legal charges.',
      },
      {
        id: 'q21-5',
        articleId: 'isaan-1',
        prompt: 'By what percentage did transport officials expand inbound Bangkok bus capacity to ease M6/Mittraphap return traffic?',
        options: ['By 10%', 'By 20%', 'By 50%'],
        correctIndex: 1,
        explanation: 'Authorities ordered 20% extra inbound buses alongside emergency mobile EV chargers along the Lam Takhong corridor.',
      },
    ],
  },
  ru: {
    kicker: 'Викторина дня · Выпуск № 21',
    heading: 'Насколько внимательно вы читали выпуск от 2 января?',
    subtitle: 'Пять коротких вопросов по материалам выпуска № 21 — результат сохраняется локально.',
    scoreLabel: 'Счёт',
    answeredLabel: 'отвечено',
    correctFeedback: 'Верно!',
    wrongFeedback: 'Не совсем так.',
    jumpToArticleLabel: 'К статье',
    resetButton: 'Пройти заново',
    perfectMessage: 'Уровень главного редактора: 5 из 5!',
    goodMessage: 'Отличный результат — вы в курсе всех ключевых событий субботы.',
    keepReadingMessage: 'Загляните в статьи по ссылкам ниже.',
    questions: [
      {
        id: 'q21-1',
        articleId: 'nat-1',
        prompt: 'Сколько граждан Таиланда в Израиле находится в фокусе кризисного штаба МИД (War Room)?',
        options: ['Около 18 000', 'Более 76 000', 'Около 140 000'],
        correctIndex: 1,
        explanation: 'Штаб МИД отслеживает ситуацию для более чем 76 000 тайцев в Израиле и свыше 200 в Иране; пострадавших среди них нет.',
      },
      {
        id: 'q21-2',
        articleId: 'nat-2',
        prompt: 'Сколько погибших зафиксировано за первые четыре дня (29 дек.–1 янв.) «Семи опасных дней»?',
        options: ['109 погибших', '165 погибших', '242 погибших'],
        correctIndex: 1,
        explanation: 'За четыре дня произошло 762 ДТП (−23,6 %), 710 раненых и 165 погибших (−15,4 %).',
      },
      {
        id: 'q21-3',
        articleId: 'nat-4',
        prompt: 'Каков дневной лимит бесплатных срочных загранпаспортов МИД в акции с 4 по 15 января?',
        options: ['50 паспортов в день', '100 паспортов в день', '500 паспортов в день'],
        correctIndex: 1,
        explanation: 'Консульский департамент отменил доплату за срочное оформление в тот же день с лимитом 100 заявок в сутки по стране.',
      },
      {
        id: 'q21-4',
        articleId: 'cm-1',
        prompt: 'Сколько небесных фонариков власти Чиангмая изъяли ещё до незаконного запуска в Мэон?',
        options: ['220 фонариков', '880 фонариков', '2 400 фонариков'],
        correctIndex: 1,
        explanation: 'Несмотря на изъятие 880 фонариков заранее, организаторы нарушили запрет и получили четыре обвинения.',
      },
      {
        id: 'q21-5',
        articleId: 'isaan-1',
        prompt: 'На сколько процентов увеличено число рейсовых автобусов в Бангкок на фоне пробок на M6 и Миттрапхап?',
        options: ['На 10 %', 'На 20 %', 'На 50 %'],
        correctIndex: 1,
        explanation: 'К волне возвращения 2 января добавили 20 % автобусов и экстренные мобильные зарядки для электромобилей.',
      },
    ],
  },
  zh: {
    kicker: '每日新闻问答 · 第 21 期',
    heading: '1 月 2 日泰国要闻掌握度小测验',
    subtitle: '精选第 21 期 5 道新闻趣味题，答题进度保存在本地浏览器。',
    scoreLabel: '得分',
    answeredLabel: '已作答',
    correctFeedback: '回答正确！',
    wrongFeedback: '差一点。',
    jumpToArticleLabel: '阅读原文',
    resetButton: '重新作答',
    perfectMessage: '总编辑水准：5 题全对！',
    goodMessage: '阅读很细致，返程高峰与全国大事全掌握。',
    keepReadingMessage: '点击下方链接即可快速查看报道细节。',
    questions: [
      {
        id: 'q21-1',
        articleId: 'nat-1',
        prompt: '泰国外交部新启动的中东应急作战室目前重点守护多少名在以色列泰国公民？',
        options: ['约 1.8 万人', '超过 7.6 万人', '约 14 万人'],
        correctIndex: 1,
        explanation: '外交部应急室正密切关注在以色列的 7.6 万余名泰籍人员及在伊朗的 200 余人，目前零伤亡。',
      },
      {
        id: 'q21-2',
        articleId: 'nat-2',
        prompt: '新年“七天危险期”前四日（12 月 29 日–1 月 1 日）全国道路事故累计死亡多少人？',
        options: ['109 人', '165 人', '242 人'],
        correctIndex: 1,
        explanation: '前四日累计发生事故 762 起（同比降 23.6%）、伤 710 人、亡 165 人（同比降 15.4%）。',
      },
      {
        id: 'q21-3',
        articleId: 'nat-4',
        prompt: '1 月 4–15 日外交部免收加急费的“当日护照”新年礼遇，全国每日限额多少本？',
        options: ['每日 50 本', '每日 100 本', '每日 500 本'],
        correctIndex: 1,
        explanation: '领事司在 1 月 4–15 日免除当日加急费，全国每日限额 100 份申请。',
      },
      {
        id: 'q21-4',
        articleId: 'cm-1',
        prompt: '清迈当局在湄安县跨年违规放天灯事件前，已提前查扣了多少盏天灯？',
        options: ['220 盏', '880 盏', '2,400 盏'],
        correctIndex: 1,
        explanation: '尽管提前查扣 880 盏，主办方仍违规放飞，当局现已提出四项正式指控。',
      },
      {
        id: 'q21-5',
        articleId: 'isaan-1',
        prompt: '为应对 M6 与友谊公路返程高峰，交通部门将进京大巴运力增加了多少？',
        options: ['增加 10%', '增加 20%', '增加 50%'],
        correctIndex: 1,
        explanation: '交通部门紧急增开 20% 返曼谷大巴班次，并在走廊沿线部署应急移动 EV 快充车。',
      },
    ],
  },
  fr: {
    kicker: 'Quiz du jour · Édition n° 21',
    heading: 'Avez-vous bien lu l’édition du samedi 2 janvier ?',
    subtitle: 'Cinq questions rapides tirées de l’édition n° 21 — score enregistré localement.',
    scoreLabel: 'Score',
    answeredLabel: 'répondues',
    correctFeedback: 'Exact !',
    wrongFeedback: 'Pas tout à fait.',
    jumpToArticleLabel: 'Lire l’article',
    resetButton: 'Recommencer',
    perfectMessage: 'Niveau rédacteur en chef : 5 sur 5 !',
    goodMessage: 'Belle lecture — vous maîtrisez parfaitement l’actualité du week-end de retour.',
    keepReadingMessage: 'Un détour par les articles ci-dessous s’impose !',
    questions: [
      {
        id: 'q21-1',
        articleId: 'nat-1',
        prompt: 'Combien de ressortissants thaïlandais en Israël sont suivis par la nouvelle cellule de crise (War Room) du MFA ?',
        options: ['Environ 18 000', 'Plus de 76 000', 'Environ 140 000'],
        correctIndex: 1,
        explanation: 'La cellule suit plus de 76 000 Thaïlandais en Israël et plus de 200 en Iran, sans victime thaïlandaise signalée.',
      },
      {
        id: 'q21-2',
        articleId: 'nat-2',
        prompt: 'Combien de décès routiers ont été recensés durant les quatre premiers jours (29 déc.–1er janv.) des « Sept Jours Dangereux » ?',
        options: ['109 décès', '165 décès', '242 décès'],
        correctIndex: 1,
        explanation: 'En quatre jours, les autorités comptent 762 accidents (−23,6 %), 710 blessés et 165 décès (−15,4 %).',
      },
      {
        id: 'q21-3',
        articleId: 'nat-4',
        prompt: 'Quel est le quota quotidien national pour les passeports express gratuits du MFA du 4 au 15 janvier ?',
        options: ['50 passeports/jour', '100 passeports/jour', '500 passeports/jour'],
        correctIndex: 1,
        explanation: 'Le Département des affaires consulaires supprime la surtaxe express dans la limite de 100 demandes par jour.',
      },
      {
        id: 'q21-4',
        articleId: 'cm-1',
        prompt: 'Combien de lanternes célestes avaient déjà été saisies à Chiang Mai avant le lâcher illégal de Mae On ?',
        options: ['220 lanternes', '880 lanternes', '2 400 lanternes'],
        correctIndex: 1,
        explanation: 'Malgré 880 lanternes confisquées en amont, le lâcher non autorisé a eu lieu, entraînant quatre chefs d’accusation.',
      },
      {
        id: 'q21-5',
        articleId: 'isaan-1',
        prompt: 'De quel pourcentage la capacité des bus vers Bangkok a-t-elle été renforcée face aux bouchons M6/Mittraphap ?',
        options: ['De 10 %', 'De 20 %', 'De 50 %'],
        correctIndex: 1,
        explanation: 'Les autorités ont ajouté 20 % de bus supplémentaires ainsi que des bornes rapides mobiles pour véhicules électriques.',
      },
    ],
  },
  es: {
    kicker: 'Test del día · Edición n.º 21',
    heading: '¿Con qué atención has leído la edición del sábado 2 de enero?',
    subtitle: 'Cinco preguntas rápidas de la edición n.º 21 — el resultado se guarda en tu navegador.',
    scoreLabel: 'Puntuación',
    answeredLabel: 'respondidas',
    correctFeedback: '¡Correcto!',
    wrongFeedback: 'Casi.',
    jumpToArticleLabel: 'Ir al artículo',
    resetButton: 'Reiniciar test',
    perfectMessage: '¡Nivel de redactor jefe: 5 de 5!',
    goodMessage: 'Gran lectura: dominas la actualidad de la operación retorno en Tailandia.',
    keepReadingMessage: 'Aún queda margen — los enlaces llevan directo a cada noticia.',
    questions: [
      {
        id: 'q21-1',
        articleId: 'nat-1',
        prompt: '¿A cuántos ciudadanos tailandeses en Israel supervisa la nueva sala de crisis (War Room) de Exteriores?',
        options: ['Unos 18.000', 'Más de 76.000', 'Unos 140.000'],
        correctIndex: 1,
        explanation: 'El MFA vigila la seguridad de más de 76.000 tailandeses en Israel y más de 200 en Irán, sin víctimas reportadas.',
      },
      {
        id: 'q21-2',
        articleId: 'nat-2',
        prompt: '¿Cuántos fallecidos se acumularon en los cuatro primeros días (29 dic.–1 ene.) de los «Siete Días Peligrosos»?',
        options: ['109 fallecidos', '165 fallecidos', '242 fallecidos'],
        correctIndex: 1,
        explanation: 'En cuatro días hubo 762 accidentes (−23,6 %), 710 heridos y 165 muertes (−15,4 % interanual).',
      },
      {
        id: 'q21-3',
        articleId: 'nat-4',
        prompt: '¿Cuál es el cupo diario nacional de pasaportes exprés gratuitos del MFA entre el 4 y el 15 de enero?',
        options: ['50 al día', '100 al día', '500 al día'],
        correctIndex: 1,
        explanation: 'Asuntos Consulares elimina la tasa exprés en el mismo día con un tope de 100 solicitudes diarias en todo el país.',
      },
      {
        id: 'q21-4',
        articleId: 'cm-1',
        prompt: '¿Cuántos farolillos voladores habían incautado ya en Chiang Mai antes del lanzamiento ilegal en Mae On?',
        options: ['220 farolillos', '880 farolillos', '2.400 farolillos'],
        correctIndex: 1,
        explanation: 'Pese a confiscar 880 farolillos previamente, el organizador siguió adelante y afronta ahora cuatro cargos legales.',
      },
      {
        id: 'q21-5',
        articleId: 'isaan-1',
        prompt: '¿En qué porcentaje ampliaron las autoridades los autobuses hacia Bangkok ante los atascos en M6/Mittraphap?',
        options: ['Un 10 %', 'Un 20 %', 'Un 50 %'],
        correctIndex: 1,
        explanation: 'Se activó un 20 % más de autobuses de retorno y cargadores rápidos de emergencia para vehículos eléctricos.',
      },
    ],
  },
  it: {
    kicker: 'Quiz del giorno · Edizione n. 21',
    heading: 'Con quanta attenzione hai letto l’edizione di sabato 2 gennaio?',
    subtitle: 'Cinque domande rapide dall’edizione n. 21 — il punteggio resta salvato localmente nel browser.',
    scoreLabel: 'Punteggio',
    answeredLabel: 'risposte',
    correctFeedback: 'Esatto!',
    wrongFeedback: 'Quasi.',
    jumpToArticleLabel: 'Vai all’articolo',
    resetButton: 'Ricomincia quiz',
    perfectMessage: 'Livello direttore responsabile: 5 su 5!',
    goodMessage: 'Ottima lettura — sei perfettamente aggiornato sul weekend di rientro in Thailandia.',
    keepReadingMessage: 'C’è margine per approfondire — i link portano direttamente agli articoli.',
    questions: [
      {
        id: 'q21-1',
        articleId: 'nat-1',
        prompt: 'Quanti cittadini thailandesi in Israele sono monitorati dalla nuova War Room d’emergenza del Ministero degli Esteri?',
        options: ['Circa 18.000', 'Oltre 76.000', 'Circa 140.000'],
        correctIndex: 1,
        explanation: 'La War Room guidata dal ministro Sihasak segue oltre 76.000 thailandesi in Israele e oltre 200 in Iran, senza vittime.',
      },
      {
        id: 'q21-2',
        articleId: 'nat-2',
        prompt: 'Quante vittime stradali sono state registrate nei primi quattro giorni (29 dic.–1 gen.) dei «Sette giorni pericolosi»?',
        options: ['109 vittime', '165 vittime', '242 vittime'],
        correctIndex: 1,
        explanation: 'Il bilancio su quattro giorni segna 762 incidenti (−23,6 %), 710 feriti e 165 vittime (−15,4 % su base annua).',
      },
      {
        id: 'q21-3',
        articleId: 'nat-4',
        prompt: 'Qual è il tetto giornaliero nazionale per i passaporti espresso gratuiti in giornata del MFA dal 4 al 15 gennaio?',
        options: ['50 al giorno', '100 al giorno', '500 al giorno'],
        correctIndex: 1,
        explanation: 'Il Dipartimento Affari Consolari azzera il supplemento espresso fino a un massimo di 100 richieste al giorno nel Paese.',
      },
      {
        id: 'q21-4',
        articleId: 'cm-1',
        prompt: 'Quante lanterne volanti erano già state sequestrate a Chiang Mai prima del lancio abusivo di Capodanno a Mae On?',
        options: ['220 lanterne', '880 lanterne', '2.400 lanterne'],
        correctIndex: 1,
        explanation: 'Nonostante il sequestro preventivo di 880 lanterne, l’organizzatore ha violato il divieto e affronta quattro capi d’accusa.',
      },
      {
        id: 'q21-5',
        articleId: 'isaan-1',
        prompt: 'Di quale percentuale sono stati potenziati gli autobus verso Bangkok per le code sulla M6/Mittraphap?',
        options: ['Del 10 %', 'Del 20 %', 'Del 50 %'],
        correctIndex: 1,
        explanation: 'Le autorità hanno disposto il 20 % di autobus aggiuntivi e stazioni mobili di ricarica rapida EV lungo la direttrice.',
      },
    ],
  },
};

export interface SubscribeRssCopy {
  kicker: string;
  heading: string;
  body: string;
  rssButtonLabel: string;
  copyRssLabel: string;
  copiedRssLabel: string;
  emailButtonLabel: string;
  emailSubject: string;
  emailBody: string;
  allFeedsLabel: string;
  privacyNote: string;
}

export const SUBSCRIBE_RSS_COPY: Record<LangCode, SubscribeRssCopy> = {
  de: {
    kicker: 'Abo & Feeds',
    heading: 'Keine Ausgabe verpassen — per RSS oder Redaktions-Mail',
    body: 'Abonnieren Sie THAILAND AKTUELL datensparsam und ohne Tracker: direkt im RSS-Reader oder per kurzer E-Mail-Anmeldung an die Redaktion.',
    rssButtonLabel: 'RSS-Feed öffnen',
    copyRssLabel: 'RSS-Link kopieren',
    copiedRssLabel: 'RSS-Link kopiert',
    emailButtonLabel: 'Tagesausgabe per E-Mail anfragen',
    emailSubject: 'THAILAND AKTUELL — E-Mail-Abo (Deutsch)',
    emailBody: 'Hallo Redaktion, bitte informieren Sie mich über neue Ausgaben von THAILAND AKTUELL auf Deutsch.',
    allFeedsLabel: 'Alle 8 RSS-Feeds',
    privacyNote: '100 % datensparsam — kein externer Newsletter-Tracker.',
  },
  th: {
    kicker: 'ติดตามข่าวสาร',
    heading: 'ไม่พลาดทุกฉบับ — ผ่าน RSS หรืออีเมลกองบรรณาธิการ',
    body: 'ติดตาม THAILAND AKTUELL แบบเป็นส่วนตัวไร้ตัวติดตาม ผ่านแอปอ่านข่าว RSS หรือส่งอีเมลถึงกองบรรณาธิการโดยตรง',
    rssButtonLabel: 'เปิดฟีด RSS',
    copyRssLabel: 'คัดลอกลิงก์ RSS',
    copiedRssLabel: 'คัดลอกลิงก์แล้ว',
    emailButtonLabel: 'ขอรับแจ้งเตือนทางอีเมล',
    emailSubject: 'THAILAND AKTUELL — สมัครรับข่าวสารทางอีเมล (ภาษาไทย)',
    emailBody: 'สวัสดีกองบรรณาธิการ กรุณาแจ้งเตือนเมื่อมีฉบับใหม่ของ THAILAND AKTUELL ภาษาไทย',
    allFeedsLabel: 'ฟีด RSS ทั้ง 8 ภาษา',
    privacyNote: 'ไร้ตัวติดตามภายนอก 100%',
  },
  en: {
    kicker: 'Subscribe & Feeds',
    heading: 'Never Miss an Edition — via RSS or Editorial Mail',
    body: 'Follow THAILAND AKTUELL with zero third-party trackers: subscribe directly in any RSS reader or request daily edition alerts by email.',
    rssButtonLabel: 'Open RSS Feed',
    copyRssLabel: 'Copy RSS URL',
    copiedRssLabel: 'RSS URL Copied',
    emailButtonLabel: 'Request Email Alerts',
    emailSubject: 'THAILAND AKTUELL — Daily Edition Alert (English)',
    emailBody: 'Hello editorial desk, please notify me when new English editions of THAILAND AKTUELL are published.',
    allFeedsLabel: 'All 8 RSS Feeds',
    privacyNote: '100% privacy-friendly — no external newsletter trackers.',
  },
  ru: {
    kicker: 'Подписка и RSS',
    heading: 'Не пропустите новый выпуск — через RSS или почту редакции',
    body: 'Читайте THAILAND AKTUELL без сторонних трекеров: добавьте RSS-ленту в любимый ридер или запросите уведомления по e-mail.',
    rssButtonLabel: 'Открыть RSS',
    copyRssLabel: 'Копировать RSS',
    copiedRssLabel: 'Ссылка скопирована',
    emailButtonLabel: 'Запросить рассылку по e-mail',
    emailSubject: 'THAILAND AKTUELL — Подписка на выпуски (Русский)',
    emailBody: 'Здравствуйте! Прошу уведомлять меня о выходе новых выпусков THAILAND AKTUELL на русском языке.',
    allFeedsLabel: 'Все 8 RSS-лент',
    privacyNote: 'Без сторонних трекеров рассылок.',
  },
  zh: {
    kicker: '订阅与 RSS',
    heading: '不错过每一期 — 通过 RSS 或编辑部邮件订阅',
    body: '零第三方追踪订阅 THAILAND AKTUELL：直接添加 RSS 源到阅读器，或发送邮件向编辑部申请新刊提醒。',
    rssButtonLabel: '打开 RSS 订阅源',
    copyRssLabel: '复制 RSS 链接',
    copiedRssLabel: '已复制 RSS 链接',
    emailButtonLabel: '邮件申请每日提醒',
    emailSubject: 'THAILAND AKTUELL — 中文版每日更新提醒',
    emailBody: '编辑部您好，请在 THAILAND AKTUELL 中文版新期发布时通过邮件通知我。',
    allFeedsLabel: '全部 8 种语言 RSS',
    privacyNote: '100% 注重隐私，无外部邮件追踪器。',
  },
  fr: {
    kicker: 'Abonnement & RSS',
    heading: 'Ne manquez aucune édition — via RSS ou e-mail',
    body: 'Suivez THAILAND AKTUELL sans traceurs tiers : abonnez-vous via votre lecteur RSS ou demandez l’alerte par e-mail à la rédaction.',
    rssButtonLabel: 'Ouvrir le flux RSS',
    copyRssLabel: 'Copier le lien RSS',
    copiedRssLabel: 'Lien RSS copié',
    emailButtonLabel: 'Demander l’alerte par e-mail',
    emailSubject: 'THAILAND AKTUELL — Alerte édition quotidienne (Français)',
    emailBody: 'Bonjour la rédaction, merci de m’informer lors de la publication des nouvelles éditions en français.',
    allFeedsLabel: 'Les 8 flux RSS',
    privacyNote: '100 % respectueux de la vie privée, sans traceur externe.',
  },
  es: {
    kicker: 'Suscripción y RSS',
    heading: 'No te pierdas ninguna edición — por RSS o correo editorial',
    body: 'Sigue THAILAND AKTUELL sin rastreadores externos: suscríbete en tu lector RSS o solicita avisos por correo electrónico a la redacción.',
    rssButtonLabel: 'Abrir feed RSS',
    copyRssLabel: 'Copiar enlace RSS',
    copiedRssLabel: 'Enlace RSS copiado',
    emailButtonLabel: 'Solicitar avisos por correo',
    emailSubject: 'THAILAND AKTUELL — Aviso de edición diaria (Español)',
    emailBody: 'Hola redacción, por favor avísenme cuando se publiquen nuevas ediciones en español de THAILAND AKTUELL.',
    allFeedsLabel: 'Los 8 feeds RSS',
    privacyNote: '100 % privado — sin rastreadores externos de boletines.',
  },
  it: {
    kicker: 'Abbonamento e RSS',
    heading: 'Non perdere nessuna edizione — via RSS o e-mail della redazione',
    body: 'Segui THAILAND AKTUELL senza tracker esterni: iscriviti nel tuo lettore RSS oppure richiedi gli avvisi quotidiani via e-mail.',
    rssButtonLabel: 'Apri feed RSS',
    copyRssLabel: 'Copia link RSS',
    copiedRssLabel: 'Link RSS copiato',
    emailButtonLabel: 'Richiedi avvisi via e-mail',
    emailSubject: 'THAILAND AKTUELL — Avviso edizione quotidiana (Italiano)',
    emailBody: 'Gentile redazione, desidero ricevere una notifica all’uscita delle nuove edizioni in italiano di THAILAND AKTUELL.',
    allFeedsLabel: 'Tutti gli 8 feed RSS',
    privacyNote: '100 % rispettoso della privacy — nessun tracker esterno.',
  },
};

export interface AdSenseUiCopy {
  adBadge: string;
  consentBlockedText: string;
  openConsentButton: string;
  awaitingPublisherIdText: string;
  editorSlotLabel: string;
}

export const ADSENSE_UI_COPY: Record<LangCode, AdSenseUiCopy> = {
  de: {
    adBadge: 'Anzeige',
    consentBlockedText: 'Werbeplatz gemäß DSGVO/TDDDG pausiert — erst nach Einwilligung für „Statistik & Werbung“ werden Anzeigen geladen.',
    openConsentButton: 'Cookie-Einstellungen',
    awaitingPublisherIdText: 'DSGVO-Einwilligung aktiv · AdSense-Slot bereit (Publisher-ID in editorialExtras.ts hinterlegen).',
    editorSlotLabel: 'DSGVO-AdSense-Slot',
  },
  th: {
    adBadge: 'โฆษณา',
    consentBlockedText: 'พื้นที่โฆษณาถูกปิดไว้ตามกฎความเป็นส่วนตัว — จะโหลดเฉพาะเมื่อคุณยินยอมหมวด “สถิติและโฆษณา”',
    openConsentButton: 'ตั้งค่าคุกกี้',
    awaitingPublisherIdText: 'ได้รับความยินยอมแล้ว · ช่อง AdSense พร้อมใช้งานเมื่อใส่ Publisher ID',
    editorSlotLabel: 'ช่อง AdSense (DSGVO)',
  },
  en: {
    adBadge: 'Advertisement',
    consentBlockedText: 'Ad slot paused under GDPR/TDDDG — external ads load only after consenting to “Analytics & Advertising”.',
    openConsentButton: 'Cookie Settings',
    awaitingPublisherIdText: 'Consent granted · AdSense slot ready (add your Publisher ID in editorialExtras.ts).',
    editorSlotLabel: 'GDPR AdSense Slot',
  },
  ru: {
    adBadge: 'Реклама',
    consentBlockedText: 'Рекламный блок приостановлен по GDPR — загрузка только после согласия на «Статистику и рекламу».',
    openConsentButton: 'Настройки cookie',
    awaitingPublisherIdText: 'Согласие получено · Слот AdSense готов к подключению Publisher ID.',
    editorSlotLabel: 'GDPR-слот AdSense',
  },
  zh: {
    adBadge: '广告',
    consentBlockedText: '根据隐私合规要求，广告位已暂停——仅在您同意“统计与广告”后加载外部广告。',
    openConsentButton: 'Cookie 设置',
    awaitingPublisherIdText: '已获授权 · AdSense 广告位就绪（配置 Publisher ID 后自动生效）。',
    editorSlotLabel: '合规 AdSense 广告位',
  },
  fr: {
    adBadge: 'Publicité',
    consentBlockedText: 'Emplacement publicitaire en pause (RGPD) — chargé uniquement après consentement pour « Statistiques et publicité ».',
    openConsentButton: 'Paramètres cookies',
    awaitingPublisherIdText: 'Consentement actif · Emplacement AdSense prêt (renseignez l’ID éditeur).',
    editorSlotLabel: 'Emplacement AdSense RGPD',
  },
  es: {
    adBadge: 'Publicidad',
    consentBlockedText: 'Espacio publicitario en pausa (RGPD) — solo se carga tras aceptar «Estadísticas y publicidad».',
    openConsentButton: 'Configuración de cookies',
    awaitingPublisherIdText: 'Consentimiento activo · Espacio AdSense listo para configurar el ID de editor.',
    editorSlotLabel: 'Espacio AdSense RGPD',
  },
  it: {
    adBadge: 'Pubblicità',
    consentBlockedText: 'Spazio pubblicitario in pausa (GDPR) — gli annunci si caricano solo dopo il consenso a «Statistiche e pubblicità».',
    openConsentButton: 'Impostazioni cookie',
    awaitingPublisherIdText: 'Consenso attivo · Spazio AdSense pronto per configurare il Publisher ID.',
    editorSlotLabel: 'Spazio AdSense GDPR',
  },
};
