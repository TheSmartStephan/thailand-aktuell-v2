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
      { label: '31. Dez. / 1. Jan. — Silvester & Neujahr', detail: 'Landesweite Bank- & Behördenfeiertage; erhöhtes Reiseaufkommen auf Autobahnen.' },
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
      { label: '31 ธ.ค. / 1 ม.ค. — วันสิ้นปีและวันขึ้นปีใหม่', detail: 'วันหยุดราชการและธนาคารทั่วประเทศ การจราจรขาออกหนาแน่น' },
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
    holidaysTitle: 'Upcoming Holidays & Alcohol Rules',
    holidays: [
      { label: '31 Dec / 1 Jan — New Year’s Eve & Day', detail: 'Nationwide bank and government holidays; heavy highway traffic.' },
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
    holidaysTitle: 'Ближайшие праздники и ограничения',
    holidays: [
      { label: '31 дек. / 1 янв. — Новый год', detail: 'Выходные в банках и госучреждениях, интенсивный трафик на трассах.' },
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
    holidaysTitle: '近期节假日与禁酒提示',
    holidays: [
      { label: '12月31日 / 1月1日 — 跨年与元旦', detail: '全国银行及政府机关放假，高速返乡与出游车流密集。' },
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
    holidaysTitle: 'Prochains jours fériés & alcool',
    holidays: [
      { label: '31 déc. / 1er janv. — Nouvel An', detail: 'Banques et administrations fermées ; trafic dense sur les grands axes.' },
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
    holidaysTitle: 'Próximos festivos y normas',
    holidays: [
      { label: '31 dic. / 1 ene. — Año Nuevo', detail: 'Festivo bancario y oficial en todo el país; fuerte tráfico en autopistas.' },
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
    kicker: 'Tages-Quiz · Ausgabe Nr. 14',
    heading: 'Wie genau haben Sie heute gelesen?',
    subtitle: 'Fünf kurze Fragen direkt aus der heutigen Ausgabe — Ergebnis wird lokal im Browser gespeichert.',
    scoreLabel: 'Punktestand',
    answeredLabel: 'beantwortet',
    correctFeedback: 'Richtig!',
    wrongFeedback: 'Knapp daneben.',
    jumpToArticleLabel: 'Zum Artikel',
    resetButton: 'Quiz neu starten',
    perfectMessage: 'Chefredakteurs-Niveau: 5 von 5 Treffern!',
    goodMessage: 'Starke Lektüre — Sie sind bestens über Thailand informiert.',
    keepReadingMessage: 'Noch Luft nach oben — die Links führen direkt zu den Hintergründen.',
    questions: [
      {
        id: 'q14-1',
        articleId: 'bkk-1',
        prompt: 'Auf welchen 24-Stunden-Schnitt sank der PM2.5-Wert in Bangkok am Morgen des 26. Dezember?',
        options: ['18,4 µg/m³', '32,2 µg/m³', '48,3 µg/m³'],
        correctIndex: 1,
        explanation: 'Dank stärkerem Nordostwind fiel der Schnitt von 37,5 auf 32,2 µg/m³; nur drei Bezirke lagen noch im orangenen Bereich.',
      },
      {
        id: 'q14-2',
        articleId: 'bkk-2',
        prompt: 'Wie viele KI-Kameras setzt ICONSIAM beim Sicherheitskonzept für das Silvesterfeuerwerk ein?',
        options: ['80 KI-Kameras', '240 KI-Kameras', '600 KI-Kameras'],
        correctIndex: 1,
        explanation: 'Neben 510 Sicherheitskräften überwachen 240 KI-Kameras das 1.400 Meter lange Klebreis-Feuerwerk am Chao Phraya.',
      },
      {
        id: 'q14-3',
        articleId: 'nat-2',
        prompt: 'Bei welchem Satz bleibt Thailands Mehrwertsteuer laut Finanzministerium auch 2027 verankert?',
        options: ['5 Prozent', '7 Prozent', '10 Prozent'],
        correctIndex: 1,
        explanation: 'Starke Einnahmen zum Jahresende erlauben es der Regierung, die Mehrwertsteuer stabil bei 7 Prozent zu halten.',
      },
      {
        id: 'q14-4',
        articleId: 'phuket-1',
        prompt: 'Wie viele Passagiere erwartet der Flughafen Phuket zwischen dem 25. Dezember und 3. Januar?',
        options: ['228.000 Passagiere', '628.000 Passagiere', '1,2 Millionen Passagiere'],
        correctIndex: 1,
        explanation: 'Mit rund 62.800 Reisenden täglich rechnet der Flughafen mit über 628.000 Passagieren in zehn Tagen.',
      },
      {
        id: 'q14-5',
        articleId: 'cm-2',
        prompt: 'Welchen Platz belegte Chiang Mais Chang Moi Road im „Time Out“-Ranking der coolsten Straßen der Welt?',
        options: ['Platz 5', 'Platz 15', 'Platz 32'],
        correctIndex: 1,
        explanation: 'Time Out kürte die historische Chang Moi Road zur 15.-coolsten Straße der Welt 2026.',
      },
    ],
  },
  th: {
    kicker: 'ควิซประจำวัน · ฉบับที่ 14',
    heading: 'วันนี้คุณอ่านข่าวละเอียดแค่ไหน?',
    subtitle: '5 คำถามสั้นๆ จากข่าวเด่นในฉบับวันนี้ บันทึกคะแนนไว้ในเบราว์เซอร์ของคุณ',
    scoreLabel: 'คะแนน',
    answeredLabel: 'ตอบแล้ว',
    correctFeedback: 'ถูกต้อง!',
    wrongFeedback: 'ยังไม่ถูกนะ',
    jumpToArticleLabel: 'อ่านบทความ',
    resetButton: 'เริ่มทำควิซใหม่',
    perfectMessage: 'ยอดเยี่ยมระดับบรรณาธิการ! ตอบถูกครบทั้ง 5 ข้อ',
    goodMessage: 'เก่งมาก คุณติดตามข่าวสารประเทศไทยได้อย่างแม่นยำ',
    keepReadingMessage: 'ลองอ่านรายละเอียดเพิ่มเติมจากลิงก์บทความได้เลย',
    questions: [
      {
        id: 'q14-1',
        articleId: 'bkk-1',
        prompt: 'ค่าฝุ่น PM2.5 เฉลี่ย 24 ชั่วโมงของกรุงเทพฯ เช้าวันที่ 26 ธันวาคม ลดลงมาอยู่ที่ระดับใด?',
        options: ['18.4 มคก./ลบ.ม.', '32.2 มคก./ลบ.ม.', '48.3 มคก./ลบ.ม.'],
        correctIndex: 1,
        explanation: 'ลมหนาวตะวันออกเฉียงเหนือช่วยพัดฝุ่นให้ค่าเฉลี่ยลดลงเหลือ 32.2 มคก./ลบ.ม. เหลือเพียง 3 เขตที่เกินมาตรฐาน',
      },
      {
        id: 'q14-2',
        articleId: 'bkk-2',
        prompt: 'ไอคอนสยามติดตั้งกล้อง AI กี่ตัวเพื่อดูแลความปลอดภัยในงานพลุคืนส่งท้ายปีเก่า?',
        options: ['80 ตัว', '240 ตัว', '600 ตัว'],
        correctIndex: 1,
        explanation: 'มีการใช้กล้อง AI 240 ตัวร่วมกับเจ้าหน้าที่ 510 นายดูแลการจุดพลุข้าวเหนียวรักษ์โลกยาว 1,400 เมตร',
      },
      {
        id: 'q14-3',
        articleId: 'nat-2',
        prompt: 'กระทรวงการคลังยืนยันคงอัตราภาษีมูลค่าเพิ่ม (VAT) ปี 2570 ไว้ที่กี่เปอร์เซ็นต์?',
        options: ['5%', '7%', '10%'],
        correctIndex: 1,
        explanation: 'รายได้จัดเก็บปลายปีที่แข็งแกร่งทำให้รัฐบาลคงอัตรา VAT ไว้ที่ 7% ต่อไป',
      },
      {
        id: 'q14-4',
        articleId: 'phuket-1',
        prompt: 'สนามบินภูเก็ตคาดว่าจะมีผู้โดยสารกี่คนช่วงวันที่ 25 ธันวาคม – 3 มกราคม?',
        options: ['228,000 คน', '628,000 คน', '1.2 ล้านคน'],
        correctIndex: 1,
        explanation: 'เฉลี่ยวันละราว 62,800 คน รวมกว่า 628,000 คนตลอดช่วงเทศกาล 10 วัน',
      },
      {
        id: 'q14-5',
        articleId: 'cm-2',
        prompt: 'ถนนช้างม่อย จังหวัดเชียงใหม่ ติดอันดับที่เท่าไรของถนนที่เจ๋งที่สุดในโลกโดย Time Out?',
        options: ['อันดับ 5', 'อันดับ 15', 'อันดับ 32'],
        correctIndex: 1,
        explanation: 'นิตยสาร Time Out จัดให้ถนนช้างม่อยติดอันดับ 15 ของโลกประจำปี 2026',
      },
    ],
  },
  en: {
    kicker: 'Daily Quiz · Issue No. 14',
    heading: 'How Closely Did You Read Today’s Edition?',
    subtitle: 'Five quick questions straight from today’s stories — your score is saved locally in your browser.',
    scoreLabel: 'Score',
    answeredLabel: 'answered',
    correctFeedback: 'Correct!',
    wrongFeedback: 'Not quite.',
    jumpToArticleLabel: 'Read article',
    resetButton: 'Restart Quiz',
    perfectMessage: 'Editor-in-Chief level: 5 out of 5!',
    goodMessage: 'Sharp reading — you’re thoroughly briefed on Thailand today.',
    keepReadingMessage: 'Room to explore — jump straight to the stories below.',
    questions: [
      {
        id: 'q14-1',
        articleId: 'bkk-1',
        prompt: 'What level did Bangkok’s 24-hour average PM2.5 reading fall to on the morning of December 26?',
        options: ['18.4 µg/m³', '32.2 µg/m³', '48.3 µg/m³'],
        correctIndex: 1,
        explanation: 'Stronger seasonal winds lowered the average to 32.2 µg/m³, leaving only three districts above the limit.',
      },
      {
        id: 'q14-2',
        articleId: 'bkk-2',
        prompt: 'How many AI cameras is ICONSIAM deploying for its New Year’s Eve sticky-rice fireworks show?',
        options: ['80 cameras', '240 cameras', '600 cameras'],
        correctIndex: 1,
        explanation: 'Alongside 510 guards, 240 AI cameras monitor crowds for the 1,400-meter eco-friendly display.',
      },
      {
        id: 'q14-3',
        articleId: 'nat-2',
        prompt: 'At what rate will Thailand keep its Value-Added Tax (VAT) heading into 2027?',
        options: ['5 percent', '7 percent', '10 percent'],
        correctIndex: 1,
        explanation: 'Strong year-end tax collections allowed the Finance Ministry to lock VAT at 7 percent.',
      },
      {
        id: 'q14-4',
        articleId: 'phuket-1',
        prompt: 'How many passengers is Phuket International Airport projecting between Dec 25 and Jan 3?',
        options: ['228,000', '628,000', '1.2 million'],
        correctIndex: 1,
        explanation: 'With around 62,800 travelers per day, Phuket Airport expects more than 628,000 passengers over ten days.',
      },
      {
        id: 'q14-5',
        articleId: 'cm-2',
        prompt: 'What rank did Chiang Mai’s Chang Moi Road earn on Time Out’s coolest streets in the world list?',
        options: ['No. 5', 'No. 15', 'No. 32'],
        correctIndex: 1,
        explanation: 'Time Out ranked Chang Moi Road 15th worldwide for its mix of heritage shophouses and creative cafes.',
      },
    ],
  },
  ru: {
    kicker: 'Викторина дня · Выпуск № 14',
    heading: 'Насколько внимательно вы читали выпуск?',
    subtitle: 'Пять коротких вопросов по материалам сегодняшнего номера — результат сохраняется локально.',
    scoreLabel: 'Счёт',
    answeredLabel: 'отвечено',
    correctFeedback: 'Верно!',
    wrongFeedback: 'Не совсем так.',
    jumpToArticleLabel: 'К статье',
    resetButton: 'Пройти заново',
    perfectMessage: 'Уровень главного редактора: 5 из 5!',
    goodMessage: 'Отличный результат — вы в курсе главных событий Таиланда.',
    keepReadingMessage: 'Есть повод заглянуть в статьи по ссылкам ниже.',
    questions: [
      {
        id: 'q14-1',
        articleId: 'bkk-1',
        prompt: 'До какого уровня снизился суточный показатель PM2.5 в Бангкоке утром 26 декабря?',
        options: ['18,4 мкг/м³', '32,2 мкг/м³', '48,3 мкг/м³'],
        correctIndex: 1,
        explanation: 'Свежий северо-восточный ветер опустил средний показатель до 32,2 мкг/м³, превышение осталось лишь в трёх районах.',
      },
      {
        id: 'q14-2',
        articleId: 'bkk-2',
        prompt: 'Сколько камер с ИИ задействует ICONSIAM на новогоднем фейерверке из клейкого риса?',
        options: ['80 камер', '240 камер', '600 камер'],
        correctIndex: 1,
        explanation: 'Вместе с 510 охранниками 240 ИИ-камер следят за безопасностью шоу длиной 1 400 метров.',
      },
      {
        id: 'q14-3',
        articleId: 'nat-2',
        prompt: 'На каком уровне Минфин Таиланда сохранит ставку НДС в 2027 году?',
        options: ['5 %', '7 %', '10 %'],
        correctIndex: 1,
        explanation: 'Уверенные сборы в конце года позволили зафиксировать НДС на уровне 7 %.',
      },
      {
        id: 'q14-4',
        articleId: 'phuket-1',
        prompt: 'Сколько пассажиров ожидает аэропорт Пхукета с 25 декабря по 3 января?',
        options: ['228 000 человек', '628 000 человек', '1,2 млн человек'],
        correctIndex: 1,
        explanation: 'При потоке около 62 800 человек в сутки аэропорт ждёт более 628 000 пассажиров за десять дней.',
      },
      {
        id: 'q14-5',
        articleId: 'cm-2',
        prompt: 'Какое место заняла улица Chang Moi в Чиангмае в рейтинге Time Out самых крутых улиц мира?',
        options: ['5-е место', '15-е место', '32-е место'],
        correctIndex: 1,
        explanation: 'Time Out поставил историческую Chang Moi Road на 15-е место в мире за сочетание наследия и креативных кафе.',
      },
    ],
  },
  zh: {
    kicker: '每日新闻问答 · 第 14 期',
    heading: '今日要闻掌握度小测验',
    subtitle: '精选本期 5 道新闻趣味题，答题进度自动保存在本地浏览器。',
    scoreLabel: '得分',
    answeredLabel: '已作答',
    correctFeedback: '回答正确！',
    wrongFeedback: '差一点。',
    jumpToArticleLabel: '阅读原文',
    resetButton: '重新作答',
    perfectMessage: '总编辑水准：5 题全对！',
    goodMessage: '阅读非常仔细，泰国今日动态尽在掌握。',
    keepReadingMessage: '不妨点击下方链接回看相关报道细节。',
    questions: [
      {
        id: 'q14-1',
        articleId: 'bkk-1',
        prompt: '12 月 26 日清晨曼谷 24 小时平均 PM2.5 浓度降至多少？',
        options: ['18.4 微克/立方米', '32.2 微克/立方米', '48.3 微克/立方米'],
        correctIndex: 1,
        explanation: '东北季风增强令均值降至 32.2 微克/立方米，仅剩三个区仍超标。',
      },
      {
        id: 'q14-2',
        articleId: 'bkk-2',
        prompt: '曼谷 ICONSIAM 为跨年糯米环保烟花演练部署了多少台 AI 摄像头？',
        options: ['80 台', '240 台', '600 台'],
        correctIndex: 1,
        explanation: '除了 510 名安保人员外，240 台 AI 摄像头将护航 1,400 米长的环保烟花秀。',
      },
      {
        id: 'q14-3',
        articleId: 'nat-2',
        prompt: '泰国财政部确认 2027 年增值税（VAT）将继续维持在多少？',
        options: ['5%', '7%', '10%'],
        correctIndex: 1,
        explanation: '年底财政收入表现稳健，使政府得以将增值税锁定在 7%。',
      },
      {
        id: 'q14-4',
        articleId: 'phuket-1',
        prompt: '普吉国际机场预计 12 月 25 日至 1 月 3 日期间迎来多少名旅客？',
        options: ['22.8 万人次', '62.8 万人次', '120 万人次'],
        correctIndex: 1,
        explanation: '日均约 6.28 万人次，十天总客流预计突破 62.8 万人次。',
      },
      {
        id: 'q14-5',
        articleId: 'cm-2',
        prompt: '清迈昌莫路（Chang Moi Road）在 Time Out 全球最酷街道榜中名列第几？',
        options: ['第 5 名', '第 15 名', '第 32 名'],
        correctIndex: 1,
        explanation: 'Time Out 将百年老街与创意咖啡馆融合的昌莫路评为全球第 15 名。',
      },
    ],
  },
  fr: {
    kicker: 'Quiz du jour · Édition n° 14',
    heading: 'Avez-vous bien lu l’édition d’aujourd’hui ?',
    subtitle: 'Cinq questions rapides tirées des articles du jour — score enregistré localement.',
    scoreLabel: 'Score',
    answeredLabel: 'répondues',
    correctFeedback: 'Exact !',
    wrongFeedback: 'Pas tout à fait.',
    jumpToArticleLabel: 'Lire l’article',
    resetButton: 'Recommencer',
    perfectMessage: 'Niveau rédacteur en chef : 5 sur 5 !',
    goodMessage: 'Belle lecture — vous maîtrisez l’actualité thaïlandaise du jour.',
    keepReadingMessage: 'Un détour par les articles ci-dessous s’impose !',
    questions: [
      {
        id: 'q14-1',
        articleId: 'bkk-1',
        prompt: 'À quel niveau la moyenne PM2.5 sur 24 h à Bangkok est-elle tombée le 26 décembre au matin ?',
        options: ['18,4 µg/m³', '32,2 µg/m³', '48,3 µg/m³'],
        correctIndex: 1,
        explanation: 'Grâce au vent de nord-est, la moyenne est redescendue à 32,2 µg/m³ avec seulement trois districts en zone orange.',
      },
      {
        id: 'q14-2',
        articleId: 'bkk-2',
        prompt: 'Combien de caméras IA ICONSIAM déploie-t-il pour son feu d’artifice écologique au riz gluant ?',
        options: ['80 caméras', '240 caméras', '600 caméras'],
        correctIndex: 1,
        explanation: 'En plus de 510 agents de sécurité, 240 caméras IA surveillent le spectacle de 1 400 mètres.',
      },
      {
        id: 'q14-3',
        articleId: 'nat-2',
        prompt: 'À quel taux la Thaïlande maintient-elle sa TVA en 2027 ?',
        options: ['5 %', '7 %', '10 %'],
        correctIndex: 1,
        explanation: 'Des recettes fiscales solides permettent au ministère des Finances de geler la TVA à 7 %.',
      },
      {
        id: 'q14-4',
        articleId: 'phuket-1',
        prompt: 'Combien de passagers l’aéroport de Phuket attend-il entre le 25 décembre et le 3 janvier ?',
        options: ['228 000', '628 000', '1,2 million'],
        correctIndex: 1,
        explanation: 'Avec environ 62 800 voyageurs par jour, le trafic dépassera les 628 000 passagers en dix jours.',
      },
      {
        id: 'q14-5',
        articleId: 'cm-2',
        prompt: 'Quelle place occupe Chang Moi Road à Chiang Mai au classement Time Out des rues les plus cool ?',
        options: ['5e place', '15e place', '32e place'],
        correctIndex: 1,
        explanation: 'Time Out a classé Chang Moi Road au 15e rang mondial pour 2026.',
      },
    ],
  },
  es: {
    kicker: 'Test del día · Edición n.º 14',
    heading: '¿Con qué atención has leído la edición de hoy?',
    subtitle: 'Cinco preguntas rápidas sobre las noticias de hoy — el resultado se guarda en tu navegador.',
    scoreLabel: 'Puntuación',
    answeredLabel: 'respondidas',
    correctFeedback: '¡Correcto!',
    wrongFeedback: 'Casi.',
    jumpToArticleLabel: 'Ir al artículo',
    resetButton: 'Reiniciar test',
    perfectMessage: '¡Nivel de redactor jefe: 5 de 5!',
    goodMessage: 'Gran lectura: estás perfectamente al día sobre Tailandia.',
    keepReadingMessage: 'Aún queda margen — los enlaces llevan directo a cada noticia.',
    questions: [
      {
        id: 'q14-1',
        articleId: 'bkk-1',
        prompt: '¿A qué nivel bajó el promedio diario de PM2.5 en Bangkok la mañana del 26 de diciembre?',
        options: ['18,4 µg/m³', '32,2 µg/m³', '48,3 µg/m³'],
        correctIndex: 1,
        explanation: 'El viento fresco del noreste redujo la media a 32,2 µg/m³, dejando solo tres distritos por encima del límite.',
      },
      {
        id: 'q14-2',
        articleId: 'bkk-2',
        prompt: '¿Cuántas cámaras con IA despliega ICONSIAM para sus fuegos artificiales de arroz glutinoso?',
        options: ['80 cámaras', '240 cámaras', '600 cámaras'],
        correctIndex: 1,
        explanation: 'Junto a 510 guardias, 240 cámaras con IA supervisan el espectáculo ecológico de 1.400 metros.',
      },
      {
        id: 'q14-3',
        articleId: 'nat-2',
        prompt: '¿En qué porcentaje mantendrá Tailandia su impuesto IVA de cara a 2027?',
        options: ['5 por ciento', '7 por ciento', '10 por ciento'],
        correctIndex: 1,
        explanation: 'La sólida recaudación de fin de año permite al Ministerio de Finanzas fijar el IVA en el 7 por ciento.',
      },
      {
        id: 'q14-4',
        articleId: 'phuket-1',
        prompt: '¿Cuántos pasajeros proyecta el aeropuerto de Phuket entre el 25 de diciembre y el 3 de enero?',
        options: ['228.000 pasajeros', '628.000 pasajeros', '1,2 millones'],
        correctIndex: 1,
        explanation: 'Con unos 62.800 viajeros diarios, superará los 628.000 pasajeros en diez días.',
      },
      {
        id: 'q14-5',
        articleId: 'cm-2',
        prompt: '¿Qué puesto ocupó la calle Chang Moi de Chiang Mai en la lista de Time Out de las calles más geniales?',
        options: ['Puesto 5', 'Puesto 15', 'Puesto 32'],
        correctIndex: 1,
        explanation: 'Time Out situó Chang Moi Road en el puesto 15 mundial por su fusión de historia y cafés creativos.',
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
    allFeedsLabel: 'Alle 7 RSS-Feeds',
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
    allFeedsLabel: 'ฟีด RSS ทั้ง 7 ภาษา',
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
    allFeedsLabel: 'All 7 RSS Feeds',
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
    allFeedsLabel: 'Все 7 RSS-лент',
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
    allFeedsLabel: '全部 7 种语言 RSS',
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
    allFeedsLabel: 'Les 7 flux RSS',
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
    allFeedsLabel: 'Los 7 feeds RSS',
    privacyNote: '100 % privado — sin rastreadores externos de boletines.',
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
};
