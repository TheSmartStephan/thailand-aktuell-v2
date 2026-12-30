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
  it: {
    kicker: 'Servizio pratico',
    heading: 'Sportello Thailandia: festività, visti ed emergenze',
    subtitle: 'Festività nazionali, scadenze di immigrazione e numeri di emergenza 24/7 per residenti e viaggiatori.',
    holidaysTitle: 'Prossime festività e regole',
    holidays: [
      { label: '31 dic. / 1 gen. — San Silvestro e Capodanno', detail: 'Festività bancarie e pubbliche in tutto il Paese; traffico intenso sulle arterie principali.' },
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
    kicker: 'Tages-Quiz · Ausgabe Nr. 18',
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
        id: 'q18-1',
        articleId: 'nat-1',
        prompt: 'Wie viele Polizisten sind an Tag 2 der „Sieben gefährlichen Tage“ landesweit auf Thailands Straßen im Einsatz?',
        options: ['10.000 Beamte', '40.000 Beamte', '90.000 Beamte'],
        correctIndex: 1,
        explanation: 'Rund 40.000 Polizeikräfte kontrollieren landesweit Promillegrenzen (50 mg/100 ml), Tempo, Helmpflicht und Lenkzeiten.',
      },
      {
        id: 'q18-2',
        articleId: 'nat-2',
        prompt: 'Um wie viel haben PTT und Bangchak ab dem 30. Dezember die Benzin- und Dieselpreise pro Liter gesenkt?',
        options: ['Um 0,25 Baht', 'Um 1 Baht', 'Um 3 Baht'],
        correctIndex: 1,
        explanation: 'Pünktlich zum 30. Dezember greift der landesweite Neujahrs-Rabatt von 1 Baht pro Liter an den Zapfsäulen.',
      },
      {
        id: 'q18-3',
        articleId: 'pty-2',
        prompt: 'Wie lang ist der neu eröffnete Fischerpier von Naklua im Norden Pattayas?',
        options: ['120 Meter', '390 Meter', '950 Meter'],
        correctIndex: 1,
        explanation: 'Der frisch modernisierte, 390 Meter lange Naklua Fishing Pier erleichtert Fischern das Anlanden und lockt Sonnenuntergangs-Flanierer an.',
      },
      {
        id: 'q18-4',
        articleId: 'nat-5',
        prompt: 'Welches thailändische Kulturgut hat die UNESCO neu in die Liste des Immateriellen Kulturerbes aufgenommen?',
        options: ['Die Tracht „Chud Thai“', 'Das klassische Tuk-Tuk', 'Die Longtail-Boote'],
        correctIndex: 0,
        explanation: 'Die UNESCO hat das traditionelle thailändische Nationalgewand „Chud Thai“ samt seiner handgewebten Seidenkunst geadelt.',
      },
      {
        id: 'q18-5',
        articleId: 'isaan-1',
        prompt: 'Welchen beruflichen Meilenstein hat Korats berühmter „Ampel-Donut-Junge“ zum Jahresende erreicht?',
        options: ['Linienpilot', 'Offizier der Königlich Thailändischen Armee', 'Provinzgouverneur'],
        correctIndex: 1,
        explanation: 'Der einst beim Donut-Verkauf an einer Ampel in Korat viral gegangene junge Mann wurde als Offizier in die thailändische Armee aufgenommen.',
      },
    ],
  },
  th: {
    kicker: 'ควิซประจำวัน · ฉบับที่ 18',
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
        id: 'q18-1',
        articleId: 'nat-1',
        prompt: 'ในวันที่ 2 ของ “7 วันอันตราย” สำนักงานตำรวจแห่งชาติระดมกำลังตำรวจกี่นายดูแลความปลอดภัยทั่วไทย?',
        options: ['10,000 นาย', '40,000 นาย', '90,000 นาย'],
        correctIndex: 1,
        explanation: 'กำลังตำรวจกว่า 40,000 นายตั้งด่านตรวจวัดแอลกอฮอล์เกิน 50 มก. และกวดขันวินัยจราจรทั่วประเทศ',
      },
      {
        id: 'q18-2',
        articleId: 'nat-2',
        prompt: 'ตั้งแต่วันที่ 30 ธันวาคม ปตท. และบางจากปรับลดราคาน้ำมันเบนซินและดีเซลลงลิตรละกี่บาท?',
        options: ['0.25 บาท', '1 บาท', '3 บาท'],
        correctIndex: 1,
        explanation: 'ปตท. และบางจากมอบของขวัญปีใหม่ลดราคาน้ำมันลิตรละ 1 บาท มีผลตั้งแต่วันที่ 30 ธันวาคมเป็นต้นไป',
      },
      {
        id: 'q18-3',
        articleId: 'pty-2',
        prompt: 'สะพานปลานาเกลือโฉมใหม่ทางตอนเหนือของพัทยามีความยาวยื่นลงทะเลกี่เมตร?',
        options: ['120 เมตร', '390 เมตร', '950 เมตร'],
        correctIndex: 1,
        explanation: 'สะพานปลานาเกลือความยาว 390 เมตรเปิดใช้งานอย่างเป็นทางการ รองรับทั้งเรือประมงพื้นบ้านและนักท่องเที่ยวชมพระอาทิตย์ตก',
      },
      {
        id: 'q18-4',
        articleId: 'nat-5',
        prompt: 'มรดกทางวัฒนธรรมใดของไทยที่เพิ่งได้รับการขึ้นทะเบียนจากยูเนสโก (UNESCO) ล่าสุด?',
        options: ['ชุดไทย (Chud Thai)', 'รถตุ๊กตุ๊ก', 'เรือหางยาว'],
        correctIndex: 0,
        explanation: 'ยูเนสโกยกย่อง “ชุดไทย” และภูมิปัญญาผ้าทอไทยขึ้นทะเบียนเป็นมรดกวัฒนธรรมที่จับต้องไม่ได้ของมนุษยชาติ',
      },
      {
        id: 'q18-5',
        articleId: 'isaan-1',
        prompt: '“น้องขายโดนัท” แยกไฟแดงโคราชที่เคยโด่งดังในโซเชียล ก้าวสู่ความสำเร็จในตำแหน่งใดช่วงสิ้นปีนี้?',
        options: ['นักบินพาณิชย์', 'นายทหารกองทัพบกไทย', 'ผู้ว่าราชการจังหวัด'],
        correctIndex: 1,
        explanation: 'อดีตเด็กชายขายโดนัทสู้ชีวิตที่โคราชสามารถสานฝันสำเร็จ ได้ประดับยศเป็นนายทหารแห่งกองทัพบกไทยอย่างภาคภูมิใจ',
      },
    ],
  },
  en: {
    kicker: 'Daily Quiz · Issue No. 18',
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
        id: 'q18-1',
        articleId: 'nat-1',
        prompt: 'How many police officers are deployed nationwide on Day 2 of Thailand’s “Seven Dangerous Days”?',
        options: ['10,000 officers', '40,000 officers', '90,000 officers'],
        correctIndex: 1,
        explanation: 'Roughly 40,000 Royal Thai Police officers are staffing checkpoints nationwide enforcing the 50 mg/100 ml alcohol limit.',
      },
      {
        id: 'q18-2',
        articleId: 'nat-2',
        prompt: 'By how much did PTT and Bangchak cut petrol and diesel prices per litre starting 30 December?',
        options: ['0.25 baht', '1 baht', '3 baht'],
        correctIndex: 1,
        explanation: 'The nationwide 1-baht-per-litre New Year fuel discount took effect on 30 December across PTT and Bangchak forecourts.',
      },
      {
        id: 'q18-3',
        articleId: 'pty-2',
        prompt: 'How long is Pattaya’s newly opened Naklua Fishing Pier?',
        options: ['120 metres', '390 metres', '950 metres'],
        correctIndex: 1,
        explanation: 'The newly upgraded 390-metre Naklua Fishing Pier serves local fishing boats and sunset strollers alike.',
      },
      {
        id: 'q18-4',
        articleId: 'nat-5',
        prompt: 'Which Thai cultural treasure was newly inscribed by UNESCO as Intangible Cultural Heritage?',
        options: ['Chud Thai (traditional costume)', 'Classic Tuk-Tuks', 'Wooden longtail boats'],
        correctIndex: 0,
        explanation: 'UNESCO inscribed Chud Thai — Thailand’s traditional national dress and handwoven silk heritage — onto its Intangible Cultural Heritage list.',
      },
      {
        id: 'q18-5',
        articleId: 'isaan-1',
        prompt: 'What milestone commission did Korat’s viral “traffic-light doughnut boy” just achieve?',
        options: ['Commercial airline pilot', 'Royal Thai Army officer', 'Provincial governor'],
        correctIndex: 1,
        explanation: 'The young man once famed for selling doughnuts at a Korat intersection has been commissioned as a Royal Thai Army officer.',
      },
    ],
  },
  ru: {
    kicker: 'Викторина дня · Выпуск № 18',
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
        id: 'q18-1',
        articleId: 'nat-1',
        prompt: 'Сколько полицейских задействовано по всему Таиланду во второй день «Семи опасных дней»?',
        options: ['10 000 человек', '40 000 человек', '90 000 человек'],
        correctIndex: 1,
        explanation: 'Около 40 000 сотрудников полиции дежурят на постах, контролируя порог 50 мг/100 мл и скоростной режим.',
      },
      {
        id: 'q18-2',
        articleId: 'nat-2',
        prompt: 'На сколько батов за литр PTT и Bangchak снизили цены на бензин и дизель с 30 декабря?',
        options: ['На 0,25 бата', 'На 1 бат', 'На 3 бата'],
        correctIndex: 1,
        explanation: 'С 30 декабря на заправках PTT и Bangchak действует новогодняя скидка 1 бат с каждого литра топлива.',
      },
      {
        id: 'q18-3',
        articleId: 'pty-2',
        prompt: 'Какова длина недавно открытого рыбацкого пирса Наклуа на севере Паттайи?',
        options: ['120 метров', '390 метров', '950 метров'],
        correctIndex: 1,
        explanation: 'Обновленный 390-метровый пирс Наклуа служит и рыбакам со свежим уловом, и любителям вечерних прогулок.',
      },
      {
        id: 'q18-4',
        articleId: 'nat-5',
        prompt: 'Какое культурное достояние Таиланда ЮНЕСКО внесла в список нематериального наследия?',
        options: ['Национальный костюм «Чут Тхай»', 'Классический тук-тук', 'Длиннохвостые лодки'],
        correctIndex: 0,
        explanation: 'ЮНЕСКО признала традиционный тайский костюм «Чут Тхай» и искусство ручного ткачества частью всемирного наследия.',
      },
      {
        id: 'q18-5',
        articleId: 'isaan-1',
        prompt: 'Кем стал знаменитый «мальчик с пончиками» у светофора из Кората в конце 2026 года?',
        options: ['Пилотом авиалиний', 'Офицером Королевской армии Таиланда', 'Губернатором провинции'],
        correctIndex: 1,
        explanation: 'Юноша, прославившийся продажей пончиков ради учебы, получил офицерское звание в Королевской армии Таиланда.',
      },
    ],
  },
  zh: {
    kicker: '每日新闻问答 · 第 18 期',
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
        id: 'q18-1',
        articleId: 'nat-1',
        prompt: '在“七天危险期”第二天，泰国全国共部署了多少名警力守护返乡道路安全？',
        options: ['1 万名', '4 万名', '9 万名'],
        correctIndex: 1,
        explanation: '约 4 万名警员在全国各检查站值守，严查 50 毫克酒驾红线与超速违规。',
      },
      {
        id: 'q18-2',
        articleId: 'nat-2',
        prompt: '自 12 月 30 日起，PTT 与 Bangchak 将全泰汽油和柴油价格每升下调了多少？',
        options: ['0.25 泰铢', '1 泰铢', '3 泰铢'],
        correctIndex: 1,
        explanation: '12 月 30 日起，PTT 与 Bangchak 兑现新年惠民承诺，全线油价每升直降 1 泰铢。',
      },
      {
        id: 'q18-3',
        articleId: 'pty-2',
        prompt: '芭堤雅北区全新启用的纳歌渔人码头（Naklua Fishing Pier）全长多少米？',
        options: ['120 米', '390 米', '950 米'],
        correctIndex: 1,
        explanation: '全长 390 米的纳歌新渔人码头兼具渔船卸货与观海赏落日功能，成为北芭堤雅新地标。',
      },
      {
        id: 'q18-4',
        articleId: 'nat-5',
        prompt: '联合国教科文组织（UNESCO）最新将泰国哪项传统瑰宝列入非物质文化遗产名录？',
        options: ['泰国传统服饰“泰装”（Chud Thai）', '经典突突车', '木质长尾船'],
        correctIndex: 0,
        explanation: 'UNESCO 正式将泰国传统民族服饰“Chud Thai”及其手工织绣工艺列入人类非物质文化遗产。',
      },
      {
        id: 'q18-5',
        articleId: 'isaan-1',
        prompt: '曾在呵叻红绿灯路口卖甜甜圈走红全泰的少年，年末实现了哪项人生梦想？',
        options: ['成为民航机长', '荣升泰国皇家陆军军官', '当选府尹'],
        correctIndex: 1,
        explanation: '这位励志少年凭借多年刻苦求学，正式获授衔成为泰国皇家陆军军官，感动全泰。',
      },
    ],
  },
  fr: {
    kicker: 'Quiz du jour · Édition n° 18',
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
        id: 'q18-1',
        articleId: 'nat-1',
        prompt: 'Combien de policiers sont déployés dans tout le pays au 2e jour des « Sept Jours Dangereux » ?',
        options: ['10 000 agents', '40 000 agents', '90 000 agents'],
        correctIndex: 1,
        explanation: 'Quelque 40 000 policiers veillent sur les routes avec tolérance zéro au-delà de 50 mg/100 ml d’alcool.',
      },
      {
        id: 'q18-2',
        articleId: 'nat-2',
        prompt: 'De combien PTT et Bangchak ont-ils réduit le prix du litre de carburant dès le 30 décembre ?',
        options: ['0,25 baht', '1 baht', '3 bahts'],
        correctIndex: 1,
        explanation: 'La remise festive de 1 baht par litre sur l’essence et le diesel est entrée en vigueur le 30 décembre.',
      },
      {
        id: 'q18-3',
        articleId: 'pty-2',
        prompt: 'Quelle est la longueur de la nouvelle jetée de pêche de Naklua au nord de Pattaya ?',
        options: ['120 mètres', '390 mètres', '950 mètres'],
        correctIndex: 1,
        explanation: 'Longue de 390 mètres, la jetée modernisée de Naklua sert autant aux pêcheurs qu’aux promeneurs au coucher du soleil.',
      },
      {
        id: 'q18-4',
        articleId: 'nat-5',
        prompt: 'Quel trésor culturel thaïlandais l’UNESCO vient-elle d’inscrire au patrimoine immatériel ?',
        options: ['Le costume traditionnel « Chud Thai »', 'Le tuk-tuk', 'Les barques longtail'],
        correctIndex: 0,
        explanation: 'L’UNESCO a inscrit le costume traditionnel « Chud Thai » et son savoir-faire textile au patrimoine culturel immatériel.',
      },
      {
        id: 'q18-5',
        articleId: 'isaan-1',
        prompt: 'Quel titre prestigieux le célèbre « garçon aux donuts » des feux rouges de Korat vient-il d’obtenir ?',
        options: ['Pilote de ligne', 'Officier de l’Armée royale thaïlandaise', 'Gouverneur provincial'],
        correctIndex: 1,
        explanation: 'L’ancien jeune vendeur de beignets de Korat a été nommé officier de l’Armée royale thaïlandaise.',
      },
    ],
  },
  es: {
    kicker: 'Test del día · Edición n.º 18',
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
        id: 'q18-1',
        articleId: 'nat-1',
        prompt: '¿Cuántos policías están desplegados en todo el país en el día 2 de los «Siete Días Peligrosos»?',
        options: ['10.000 agentes', '40.000 agentes', '90.000 agentes'],
        correctIndex: 1,
        explanation: 'Cerca de 40.000 policías controlan carreteras y pruebas de alcoholemia (límite 50 mg/100 ml) durante el éxodo festivo.',
      },
      {
        id: 'q18-2',
        articleId: 'nat-2',
        prompt: '¿Cuánto bajaron PTT y Bangchak el precio por litro de gasolina y diésel desde el 30 de diciembre?',
        options: ['0,25 bahts', '1 baht', '3 bahts'],
        correctIndex: 1,
        explanation: 'El descuento nacional de Año Nuevo de 1 baht por litro entró en vigor el 30 de diciembre.',
      },
      {
        id: 'q18-3',
        articleId: 'pty-2',
        prompt: '¿Qué longitud tiene el recién inaugurado muelle pesquero de Naklua en el norte de Pattaya?',
        options: ['120 metros', '390 metros', '950 metros'],
        correctIndex: 1,
        explanation: 'El renovado muelle de Naklua mide 390 metros y combina faena pesquera con paseos al atardecer.',
      },
      {
        id: 'q18-4',
        articleId: 'nat-5',
        prompt: '¿Qué tesoro cultural tailandés acaba de inscribir la UNESCO como Patrimonio Cultural Inmaterial?',
        options: ['El traje tradicional «Chud Thai»', 'El clásico tuk-tuk', 'Las barcas longtail'],
        correctIndex: 0,
        explanation: 'La UNESCO reconoció el atuendo tradicional «Chud Thai» y su arte textil artesanal como patrimonio de la humanidad.',
      },
      {
        id: 'q18-5',
        articleId: 'isaan-1',
        prompt: '¿Qué gran meta profesional acaba de alcanzar el célebre «chico de los dónuts» de Korat?',
        options: ['Piloto comercial', 'Oficial del Ejército Real de Tailandia', 'Gobernador provincial'],
        correctIndex: 1,
        explanation: 'El joven que vendía dónuts en un semáforo de Korat logró graduarse y recibir despacho de oficial del Ejército Real.',
      },
    ],
  },
  it: {
    kicker: 'Quiz del giorno · Edizione n. 18',
    heading: 'Con quanta attenzione hai letto l’edizione di oggi?',
    subtitle: 'Cinque domande rapide tratte dagli articoli di oggi — il punteggio resta salvato localmente nel browser.',
    scoreLabel: 'Punteggio',
    answeredLabel: 'risposte',
    correctFeedback: 'Esatto!',
    wrongFeedback: 'Quasi.',
    jumpToArticleLabel: 'Vai all’articolo',
    resetButton: 'Ricomincia quiz',
    perfectMessage: 'Livello direttore responsabile: 5 su 5!',
    goodMessage: 'Ottima lettura — sei perfettamente aggiornato sulla Thailandia.',
    keepReadingMessage: 'C’è margine per approfondire — i link portano direttamente agli articoli.',
    questions: [
      {
        id: 'q18-1',
        articleId: 'nat-1',
        prompt: 'Quanti agenti di polizia sono schierati in tutto il Paese nel giorno 2 dei «Sette giorni pericolosi»?',
        options: ['10.000 agenti', '40.000 agenti', '90.000 agenti'],
        correctIndex: 1,
        explanation: 'Circa 40.000 poliziotti presidiano strade e posti di blocco con tolleranza zero oltre il limite di 50 mg/100 ml.',
      },
      {
        id: 'q18-2',
        articleId: 'nat-2',
        prompt: 'Di quanto hanno tagliato PTT e Bangchak il prezzo al litro di benzina e diesel dal 30 dicembre?',
        options: ['0,25 baht', '1 baht', '3 baht'],
        correctIndex: 1,
        explanation: 'Dal 30 dicembre è attivo lo sconto festivo nazionale di 1 baht al litro presso le stazioni PTT e Bangchak.',
      },
      {
        id: 'q18-3',
        articleId: 'pty-2',
        prompt: 'Quanto è lungo il nuovo molo peschereccio di Naklua inaugurato a nord di Pattaya?',
        options: ['120 metri', '390 metri', '950 metri'],
        correctIndex: 1,
        explanation: 'Il nuovo Naklua Fishing Pier si estende per 390 metri sul golfo al servizio di pescatori locali e visitatori al tramonto.',
      },
      {
        id: 'q18-4',
        articleId: 'nat-5',
        prompt: 'Quale tesoro culturale thailandese l’UNESCO ha appena iscritto nel Patrimonio Culturale Immateriale?',
        options: ['L’abito tradizionale «Chud Thai»', 'Il classico tuk-tuk', 'Le barche longtail'],
        correctIndex: 0,
        explanation: 'L’UNESCO ha celebrato il costume nazionale «Chud Thai» e la sua maestria tessile come patrimonio dell’umanità.',
      },
      {
        id: 'q18-5',
        articleId: 'isaan-1',
        prompt: 'Quale traguardo ha appena raggiunto il celebre «ragazzo delle ciambelle» di Korat?',
        options: ['Pilota di linea', 'Ufficiale dell’Esercito Reale Thailandese', 'Governatore provinciale'],
        correctIndex: 1,
        explanation: 'Il giovane divenuto virale vendendo ciambelle a un semaforo di Korat è stato nominato ufficiale dell’Esercito Reale.',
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
