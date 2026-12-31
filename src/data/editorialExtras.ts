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
    kicker: 'Tages-Quiz · Ausgabe Nr. 19',
    heading: 'Wie genau haben Sie heute gelesen?',
    subtitle: 'Fünf kurze Fragen direkt aus der heutigen Silvester-Ausgabe — Ergebnis wird lokal im Browser gespeichert.',
    scoreLabel: 'Punktestand',
    answeredLabel: 'beantwortet',
    correctFeedback: 'Richtig!',
    wrongFeedback: 'Knapp daneben.',
    jumpToArticleLabel: 'Zum Artikel',
    resetButton: 'Quiz neu starten',
    perfectMessage: 'Chefredakteurs-Niveau: 5 von 5 Treffern!',
    goodMessage: 'Starke Lektüre — Sie sind bestens für den Jahreswechsel in Thailand informiert.',
    keepReadingMessage: 'Noch Luft nach oben — die Links führen direkt zu den Hintergründen.',
    questions: [
      {
        id: 'q19-1',
        articleId: 'bkk-1',
        prompt: 'Wie viele der 50 Bezirke Bangkoks lagen am Silvestermorgen über dem PM2,5-Grenzwert von 37,5 µg/m³?',
        options: ['18 Bezirke', '35 Bezirke', 'Alle 50 Bezirke'],
        correctIndex: 2,
        explanation: 'Am 31. Dezember um 07:00 Uhr überschritten sämtliche 50 Bezirke Bangkoks den Grenzwert; Pathum Wan erreichte sogar 75,3 µg/m³ (rote Zone).',
      },
      {
        id: 'q19-2',
        articleId: 'bkk-2',
        prompt: 'Um wie viel Uhr fahren die letzten Anschlusszüge des BTS Skytrain an der Station Siam in der Silvesternacht ab?',
        options: ['Um 00:30 Uhr', 'Um 02:45 Uhr', 'Um 04:30 Uhr'],
        correctIndex: 1,
        explanation: 'BTS und MRT verlängern den Betrieb bis nach 2 Uhr morgens; die letzten Umsteigezüge ab Siam starten um 02:45 Uhr.',
      },
      {
        id: 'q19-3',
        articleId: 'nat-1',
        prompt: 'Wie viele Todesopfer zählte das DDPM in den ersten beiden Tagen (29.–30. Dez.) der „Sieben gefährlichen Tage“?',
        options: ['18 Todesopfer', '60 Todesopfer', '145 Todesopfer'],
        correctIndex: 1,
        explanation: 'In den ersten 48 Stunden meldete das DDPM 341 Unfälle, 333 Verletzte und 60 Tote – weniger als im Vorjahr, aber weiter mit hohem Motorrad-Anteil.',
      },
      {
        id: 'q19-4',
        articleId: 'chang-1',
        prompt: 'Wie viele der fünf Autofähren am Pier Ao Thammachat nach Koh Chang fielen wegen Wartung aus und sorgten für 1,5 km Stau?',
        options: ['1 von 5 Fähren', '2 von 5 Fähren', '4 von 5 Fähren'],
        correctIndex: 1,
        explanation: 'Zwei der fünf Fähren mussten außerplanmäßig in die Wartung, weshalb nur drei Schiffe den Silvester-Ansturm nach Koh Chang bewältigten.',
      },
      {
        id: 'q19-5',
        articleId: 'isaan-2',
        prompt: 'Welche stolze Summe kam beim Öffnen des riesigen Jahres-Sparschweins eines Familienvaters in Korat zum Vorschein?',
        options: ['120.000 Baht', '550.000 Baht', 'Über 1,22 Millionen Baht'],
        correctIndex: 2,
        explanation: 'Das ganze Jahr 2026 über fütterte der Mann in Nakhon Ratchasima sein Paul-Frank-Riesenschwein und holte am Ende über 1,22 Millionen Baht für seine Kinder heraus.',
      },
    ],
  },
  th: {
    kicker: 'ควิซประจำวัน · ฉบับที่ 19',
    heading: 'วันนี้คุณอ่านข่าวส่งท้ายปีละเอียดแค่ไหน?',
    subtitle: '5 คำถามสั้นๆ จากข่าวเด่นในฉบับวันสิ้นปี บันทึกคะแนนไว้ในเบราว์เซอร์ของคุณ',
    scoreLabel: 'คะแนน',
    answeredLabel: 'ตอบแล้ว',
    correctFeedback: 'ถูกต้อง!',
    wrongFeedback: 'ยังไม่ถูกนะ',
    jumpToArticleLabel: 'อ่านบทความ',
    resetButton: 'เริ่มทำควิซใหม่',
    perfectMessage: 'ยอดเยี่ยมระดับบรรณาธิการ! ตอบถูกครบทั้ง 5 ข้อ',
    goodMessage: 'เก่งมาก คุณอัปเดตข่าวส่งท้ายปีของประเทศไทยได้ครบถ้วน',
    keepReadingMessage: 'ลองอ่านรายละเอียดเพิ่มเติมจากลิงก์บทความได้เลย',
    questions: [
      {
        id: 'q19-1',
        articleId: 'bkk-1',
        prompt: 'เช้าวันที่ 31 ธันวาคม มีกี่เขตในกรุงเทพฯ ที่ค่าฝุ่น PM2.5 เกินมาตรฐาน 37.5 มคก./ลบ.ม.?',
        options: ['18 เขต', '35 เขต', 'ครบทั้ง 50 เขต'],
        correctIndex: 2,
        explanation: 'เวลา 07.00 น. วันที่ 31 ธ.ค. กรุงเทพฯ เกินมาตรฐานครบทั้ง 50 เขต โดยเขตปทุมวันพุ่งสู่โซนสีแดงที่ 75.3 มคก./ลบ.ม.',
      },
      {
        id: 'q19-2',
        articleId: 'bkk-2',
        prompt: 'รถไฟฟ้า BTS ขบวนเชื่อมต่อเที่ยวสุดท้ายในคืนเคานต์ดาวน์ออกจากสถานีสยามเวลากี่โมง?',
        options: ['00.30 น.', '02.45 น.', '04.30 น.'],
        correctIndex: 1,
        explanation: 'BTS และ MRT ขยายเวลาให้บริการข้ามคืน โดยขบวนเชื่อมต่อสุดท้ายออกจากสถานีสยามเวลา 02.45 น.',
      },
      {
        id: 'q19-3',
        articleId: 'nat-1',
        prompt: 'สรุป 2 วันแรกของ “7 วันอันตราย” (29–30 ธ.ค.) ปภ. รายงานผู้เสียชีวิตสะสมกี่ราย?',
        options: ['18 ราย', '60 ราย', '145 ราย'],
        correctIndex: 1,
        explanation: 'สองวันแรกเกิดอุบัติเหตุ 341 ครั้ง บาดเจ็บ 333 ราย และเสียชีวิต 60 ราย ลดลงจากปีก่อนแต่มอเตอร์ไซค์ยังเป็นกลุ่มเสี่ยงสูงสุด',
      },
      {
        id: 'q19-4',
        articleId: 'chang-1',
        prompt: 'ที่ท่าเรืออ่าวธรรมชาติ จ.ตราด เรือเฟอร์รี่ข้ามไปเกาะช้างจาก 5 ลำต้องเข้าซ่อมบำรุงกะทันหันกี่ลำจนรถติดยาว 1.5 กม.?',
        options: ['1 ลำจาก 5 ลำ', '2 ลำจาก 5 ลำ', '4 ลำจาก 5 ลำ'],
        correctIndex: 1,
        explanation: 'เรือ 2 ลำต้องเข้าซ่อมบำรุงกะทันหัน ทำให้เหลือเรือให้บริการเพียง 3 ลำในช่วงพีคส่งท้ายปี',
      },
      {
        id: 'q19-5',
        articleId: 'isaan-2',
        prompt: 'คุณพ่อชาวโคราชที่ทุบกระปุกออมสินยักษ์หลังหยอดเก็บมาตลอดปี 2026 ได้เงินสะสมรวมเท่าไร?',
        options: ['120,000 บาท', '550,000 บาท', 'กว่า 1.22 ล้านบาท'],
        correctIndex: 2,
        explanation: 'คลิปไวรัลจากนครราชสีมาเผยยอดเงินออมทะลุ 1.22 ล้านบาทจากการหยอดกระปุกพอลแฟรงก์ยักษ์ตลอดปีเพื่ออนาคตลูกๆ',
      },
    ],
  },
  en: {
    kicker: 'Daily Quiz · Issue No. 19',
    heading: 'How Closely Did You Read Today’s NYE Edition?',
    subtitle: 'Five quick questions straight from today’s stories — your score is saved locally in your browser.',
    scoreLabel: 'Score',
    answeredLabel: 'answered',
    correctFeedback: 'Correct!',
    wrongFeedback: 'Not quite.',
    jumpToArticleLabel: 'Read article',
    resetButton: 'Restart Quiz',
    perfectMessage: 'Editor-in-Chief level: 5 out of 5!',
    goodMessage: 'Sharp reading — you’re thoroughly briefed for New Year’s Eve in Thailand.',
    keepReadingMessage: 'Room to explore — jump straight to the stories below.',
    questions: [
      {
        id: 'q19-1',
        articleId: 'bkk-1',
        prompt: 'How many of Bangkok’s 50 districts exceeded the 37.5 µg/m³ PM2.5 safety threshold on New Year’s Eve morning?',
        options: ['18 districts', '35 districts', 'All 50 districts'],
        correctIndex: 2,
        explanation: 'At 07:00 on 31 December, every single one of Bangkok’s 50 districts breached the safe limit, with Pathum Wan hitting the red zone at 75.3 µg/m³.',
      },
      {
        id: 'q19-2',
        articleId: 'bkk-2',
        prompt: 'What time do the final connecting BTS Skytrain services depart Siam Station on New Year’s Eve night?',
        options: ['00:30 AM', '02:45 AM', '04:30 AM'],
        correctIndex: 1,
        explanation: 'Bangkok’s BTS and MRT networks extend service past 2:00 AM, with final connecting BTS trains departing Siam at 02:45 AM.',
      },
      {
        id: 'q19-3',
        articleId: 'nat-1',
        prompt: 'How many road fatalities did Thailand’s DDPM report across the first two days (29–30 Dec) of the “Seven Dangerous Days”?',
        options: ['18 deaths', '60 deaths', '145 deaths'],
        correctIndex: 1,
        explanation: 'DDPM logged 341 crashes, 333 injuries, and 60 fatalities across the first two days — down year-on-year, with motorcycles accounting for 70.8% of crashes.',
      },
      {
        id: 'q19-4',
        articleId: 'chang-1',
        prompt: 'How many of the five Koh Chang car ferries at Ao Thammachat Pier went into maintenance, sparking a 1.5-km queue?',
        options: ['1 of 5 ferries', '2 of 5 ferries', '4 of 5 ferries'],
        correctIndex: 1,
        explanation: 'Unscheduled maintenance sidelined 2 of the 5 ferries, leaving only 3 vessels to handle the holiday rush to Koh Chang.',
      },
      {
        id: 'q19-5',
        articleId: 'isaan-2',
        prompt: 'How much did a father in Nakhon Ratchasima (Korat) pull out after cracking open his giant 2026 piggy bank?',
        options: ['120,000 baht', '550,000 baht', 'Over 1.22 million baht'],
        correctIndex: 2,
        explanation: 'The viral Korat video showed over 1.22 million baht saved throughout 2026 inside a giant Paul Frank piggy bank for his children’s future.',
      },
    ],
  },
  ru: {
    kicker: 'Викторина дня · Выпуск № 19',
    heading: 'Насколько внимательно вы читали новогодний выпуск?',
    subtitle: 'Пять коротких вопросов по материалам сегодняшнего номера — результат сохраняется локально.',
    scoreLabel: 'Счёт',
    answeredLabel: 'отвечено',
    correctFeedback: 'Верно!',
    wrongFeedback: 'Не совсем так.',
    jumpToArticleLabel: 'К статье',
    resetButton: 'Пройти заново',
    perfectMessage: 'Уровень главного редактора: 5 из 5!',
    goodMessage: 'Отличный результат — вы полностью в курсе событий кануна Нового года.',
    keepReadingMessage: 'Есть повод заглянуть в статьи по ссылкам ниже.',
    questions: [
      {
        id: 'q19-1',
        articleId: 'bkk-1',
        prompt: 'Сколько из 50 районов Бангкока превысили порог PM2.5 (37,5 мкг/м³) утром 31 декабря?',
        options: ['18 районов', '35 районов', 'Все 50 районов'],
        correctIndex: 2,
        explanation: 'В 07:00 утра 31 декабря превышение зафиксировано во всех 50 районах Бангкока, а Патхумван вышел в красную зону (75,3 мкг/м³).',
      },
      {
        id: 'q19-2',
        articleId: 'bkk-2',
        prompt: 'Во сколько отправляются последние стыковочные поезда BTS Skytrain со станции Siam в новогоднюю ночь?',
        options: ['В 00:30', 'В 02:45', 'В 04:30'],
        correctIndex: 1,
        explanation: 'BTS и MRT продлили работу после 02:00 ночи; последние стыковочные составы BTS уходят с Siam в 02:45.',
      },
      {
        id: 'q19-3',
        articleId: 'nat-1',
        prompt: 'Сколько погибших зафиксировал DDPM за первые два дня (29–30 дек.) «Семи опасных дней»?',
        options: ['18 погибших', '60 погибших', '145 погибших'],
        correctIndex: 1,
        explanation: 'За первые 48 часов отмечено 341 ДТП, 333 раненых и 60 погибших — ниже прошлогоднего уровня, но доля мотоциклов достигла 70,8%.',
      },
      {
        id: 'q19-4',
        articleId: 'chang-1',
        prompt: 'Сколько из пяти автомобильных паромов на Ко Чанг у пирса Ао Тхаммачат ушли на техобслуживание, вызвав пробку в 1,5 км?',
        options: ['1 из 5 паромов', '2 из 5 паромов', '4 из 5 паромов'],
        correctIndex: 1,
        explanation: 'Два из пяти паромов вывели на срочный ремонт, оставив на праздничной линии всего три судна.',
      },
      {
        id: 'q19-5',
        articleId: 'isaan-2',
        prompt: 'Какую сумму накопил отец из Кората, разбив гигантскую копилку в конце 2026 года?',
        options: ['120 000 бат', '550 000 бат', 'Более 1,22 млн бат'],
        correctIndex: 2,
        explanation: 'Житель Накхонратчасимы весь 2026 год откладывал деньги в огромную копилку и собрал свыше 1,22 млн бат на будущее детей.',
      },
    ],
  },
  zh: {
    kicker: '每日新闻问答 · 第 19 期',
    heading: '今日跨年要闻掌握度小测验',
    subtitle: '精选本期 5 道新闻趣味题，答题进度自动保存在本地浏览器。',
    scoreLabel: '得分',
    answeredLabel: '已作答',
    correctFeedback: '回答正确！',
    wrongFeedback: '差一点。',
    jumpToArticleLabel: '阅读原文',
    resetButton: '重新作答',
    perfectMessage: '总编辑水准：5 题全对！',
    goodMessage: '阅读非常仔细，泰国跨年动态尽在掌握。',
    keepReadingMessage: '不妨点击下方链接回看相关报道细节。',
    questions: [
      {
        id: 'q19-1',
        articleId: 'bkk-1',
        prompt: '12 月 31 日清晨，曼谷 50 个行政区中有多少个区的 PM2.5 浓度超过了 37.5 微克/立方米安全标准？',
        options: ['18 个区', '35 个区', '全部 50 个区'],
        correctIndex: 2,
        explanation: '31 日早 7 点曼谷全部 50 区均超标，其中市中心巴吞旺区飙升至 75.3 微克/立方米红色警戒级。',
      },
      {
        id: 'q19-2',
        articleId: 'bkk-2',
        prompt: '跨年夜曼谷 BTS 轻轨在暹罗站（Siam）发出的末班换乘列车是几点？',
        options: ['凌晨 00:30', '凌晨 02:45', '凌晨 04:30'],
        correctIndex: 1,
        explanation: '曼谷 BTS 与 MRT 跨年夜均延长至凌晨 2 点以后，BTS 暹罗站末班换乘列车于凌晨 02:45 发车。',
      },
      {
        id: 'q19-3',
        articleId: 'nat-1',
        prompt: '泰国“七天危险期”前两天（12 月 29–30 日），防灾减灾厅统计的道路事故死亡人数是多少？',
        options: ['18 人', '60 人', '145 人'],
        correctIndex: 1,
        explanation: '前两日累计发生事故 341 起、伤 333 人、亡 60 人，较去年有所下降，但摩托车事故占比仍高达 70.8%。',
      },
      {
        id: 'q19-4',
        articleId: 'chang-1',
        prompt: '桐艾府奥探玛查码头前往象岛的 5 艘汽车渡轮中，有几艘因突发检修停运导致 1.5 公里长队？',
        options: ['5 艘中的 1 艘', '5 艘中的 2 艘', '5 艘中的 4 艘'],
        correctIndex: 1,
        explanation: '两艘渡轮突发检修，仅剩 3 艘船应对假期高峰，造成码头前排起 1.5 公里车龙。',
      },
      {
        id: 'q19-5',
        articleId: 'isaan-2',
        prompt: '呵叻府一位父亲砸开存满 2026 年一整年的巨型存钱罐，一共取出多少钱？',
        options: ['12 万泰铢', '55 万泰铢', '超过 122 万泰铢'],
        correctIndex: 2,
        explanation: '这段走红视频记录了他全年坚持存钱，最终在年底清点出逾 122 万泰铢作为孩子的教育储蓄。',
      },
    ],
  },
  fr: {
    kicker: 'Quiz du jour · Édition n° 19',
    heading: 'Avez-vous bien lu l’édition du Réveillon ?',
    subtitle: 'Cinq questions rapides tirées des articles du jour — score enregistré localement.',
    scoreLabel: 'Score',
    answeredLabel: 'répondues',
    correctFeedback: 'Exact !',
    wrongFeedback: 'Pas tout à fait.',
    jumpToArticleLabel: 'Lire l’article',
    resetButton: 'Recommencer',
    perfectMessage: 'Niveau rédacteur en chef : 5 sur 5 !',
    goodMessage: 'Belle lecture — vous maîtrisez toute l’actualité du Réveillon en Thaïlande.',
    keepReadingMessage: 'Un détour par les articles ci-dessous s’impose !',
    questions: [
      {
        id: 'q19-1',
        articleId: 'bkk-1',
        prompt: 'Combien des 50 districts de Bangkok dépassaient le seuil PM2,5 de 37,5 µg/m³ le matin du 31 décembre ?',
        options: ['18 districts', '35 districts', 'Les 50 districts'],
        correctIndex: 2,
        explanation: 'À 7 h le 31 décembre, les 50 districts de Bangkok dépassaient la norme, avec un pic en zone rouge à Pathum Wan (75,3 µg/m³).',
      },
      {
        id: 'q19-2',
        articleId: 'bkk-2',
        prompt: 'À quelle heure partent les derniers trains BTS de correspondance depuis la station Siam la nuit de la Saint-Sylvestre ?',
        options: ['À 00 h 30', 'À 02 h 45', 'À 04 h 30'],
        correctIndex: 1,
        explanation: 'Le BTS et le MRT prolongent leur service après 2 h du matin, avec les ultimes correspondances BTS à Siam à 02 h 45.',
      },
      {
        id: 'q19-3',
        articleId: 'nat-1',
        prompt: 'Combien de décès le DDPM a-t-il recensés sur les deux premiers jours (29–30 déc.) des « Sept Jours Dangereux » ?',
        options: ['18 décès', '60 décès', '145 décès'],
        correctIndex: 1,
        explanation: 'Le bilan des 48 premières heures fait état de 341 accidents, 333 blessés et 60 morts, en recul par rapport à l’an dernier.',
      },
      {
        id: 'q19-4',
        articleId: 'chang-1',
        prompt: 'Combien des cinq ferries d’Ao Thammachat vers Koh Chang ont dû passer en maintenance, créant 1,5 km de bouchon ?',
        options: ['1 ferry sur 5', '2 ferries sur 5', '4 ferries sur 5'],
        correctIndex: 1,
        explanation: 'Deux des cinq ferries sont entrés en maintenance imprévue, ne laissant que trois navires pour absorber l’affluence.',
      },
      {
        id: 'q19-5',
        articleId: 'isaan-2',
        prompt: 'Quelle somme un père de Korat a-t-il découverte en cassant sa tirelire géante remplie tout au long de 2026 ?',
        options: ['120 000 bahts', '550 000 bahts', 'Plus de 1,22 million de bahts'],
        correctIndex: 2,
        explanation: 'Sa vidéo virale a révélé plus de 1,22 million de bahts économisés jour après jour pour l’avenir de ses enfants.',
      },
    ],
  },
  es: {
    kicker: 'Test del día · Edición n.º 19',
    heading: '¿Con qué atención has leído la edición de Nochevieja?',
    subtitle: 'Cinco preguntas rápidas sobre las noticias de hoy — el resultado se guarda en tu navegador.',
    scoreLabel: 'Puntuación',
    answeredLabel: 'respondidas',
    correctFeedback: '¡Correcto!',
    wrongFeedback: 'Casi.',
    jumpToArticleLabel: 'Ir al artículo',
    resetButton: 'Reiniciar test',
    perfectMessage: '¡Nivel de redactor jefe: 5 de 5!',
    goodMessage: 'Gran lectura: estás perfectamente al día para recibir 2027 en Tailandia.',
    keepReadingMessage: 'Aún queda margen — los enlaces llevan directo a cada noticia.',
    questions: [
      {
        id: 'q19-1',
        articleId: 'bkk-1',
        prompt: '¿Cuántos de los 50 distritos de Bangkok superaron el límite de 37,5 µg/m³ de PM2,5 la mañana del 31 de diciembre?',
        options: ['18 distritos', '35 distritos', 'Los 50 distritos'],
        correctIndex: 2,
        explanation: 'A las 07:00 del 31 de diciembre, los 50 distritos de Bangkok rebasaron el umbral seguro, con Pathum Wan en zona roja (75,3 µg/m³).',
      },
      {
        id: 'q19-2',
        articleId: 'bkk-2',
        prompt: '¿A qué hora salen los últimos trenes de enlace del BTS Skytrain desde la estación Siam en Nochevieja?',
        options: ['A las 00:30', 'A las 02:45', 'A las 04:30'],
        correctIndex: 1,
        explanation: 'BTS y MRT amplían su servicio pasada la 02:00, con las últimas conexiones del BTS partiendo de Siam a las 02:45.',
      },
      {
        id: 'q19-3',
        articleId: 'nat-1',
        prompt: '¿Cuántos fallecidos registró el DDPM en los dos primeros días (29–30 dic.) de los «Siete Días Peligrosos»?',
        options: ['18 fallecidos', '60 fallecidos', '145 fallecidos'],
        correctIndex: 1,
        explanation: 'En las primeras 48 horas hubo 341 accidentes, 333 heridos y 60 fallecidos, menos que el año pasado pero con un 70,8 % de motos implicadas.',
      },
      {
        id: 'q19-4',
        articleId: 'chang-1',
        prompt: '¿Cuántos de los cinco ferris de Ao Thammachat hacia Koh Chang entraron en mantenimiento causando 1,5 km de cola?',
        options: ['1 de 5 ferris', '2 de 5 ferris', '4 de 5 ferris'],
        correctIndex: 1,
        explanation: 'Dos de los cinco ferris requirieron mantenimiento imprevisto, dejando solo tres barcos para la avalancha festiva.',
      },
      {
        id: 'q19-5',
        articleId: 'isaan-2',
        prompt: '¿Cuánto dinero encontró un padre de Korat al abrir su gigantesca hucha tras ahorrar durante todo 2026?',
        options: ['120.000 bahts', '550.000 bahts', 'Más de 1,22 millones de bahts'],
        correctIndex: 2,
        explanation: 'El vídeo viral de Nakhon Ratchasima reveló más de 1,22 millones de bahts ahorrados a diario para el futuro de sus hijos.',
      },
    ],
  },
  it: {
    kicker: 'Quiz del giorno · Edizione n. 19',
    heading: 'Con quanta attenzione hai letto l’edizione di San Silvestro?',
    subtitle: 'Cinque domande rapide tratte dagli articoli di oggi — il punteggio resta salvato localmente nel browser.',
    scoreLabel: 'Punteggio',
    answeredLabel: 'risposte',
    correctFeedback: 'Esatto!',
    wrongFeedback: 'Quasi.',
    jumpToArticleLabel: 'Vai all’articolo',
    resetButton: 'Ricomincia quiz',
    perfectMessage: 'Livello direttore responsabile: 5 su 5!',
    goodMessage: 'Ottima lettura — sei perfettamente aggiornato per il Capodanno in Thailandia.',
    keepReadingMessage: 'C’è margine per approfondire — i link portano direttamente agli articoli.',
    questions: [
      {
        id: 'q19-1',
        articleId: 'bkk-1',
        prompt: 'Quanti dei 50 distretti di Bangkok hanno superato la soglia PM2,5 di 37,5 µg/m³ la mattina del 31 dicembre?',
        options: ['18 distretti', '35 distretti', 'Tutti i 50 distretti'],
        correctIndex: 2,
        explanation: 'Alle 07:00 del 31 dicembre tutti i 50 distretti di Bangkok superavano la soglia di sicurezza, con Pathum Wan in zona rossa a 75,3 µg/m³.',
      },
      {
        id: 'q19-2',
        articleId: 'bkk-2',
        prompt: 'A che ora partono gli ultimi treni di coincidenza BTS dalla stazione Siam nella notte di San Silvestro?',
        options: ['Alle 00:30', 'Alle 02:45', 'Alle 04:30'],
        correctIndex: 1,
        explanation: 'BTS e MRT estendono l’orario oltre le 02:00, con le ultime coincidenze BTS in partenza da Siam alle 02:45.',
      },
      {
        id: 'q19-3',
        articleId: 'nat-1',
        prompt: 'Quante vittime ha registrato il DDPM nei primi due giorni (29–30 dic.) dei «Sette giorni pericolosi»?',
        options: ['18 vittime', '60 vittime', '145 vittime'],
        correctIndex: 1,
        explanation: 'Nelle prime 48 ore il DDPM ha contato 341 incidenti, 333 feriti e 60 decessi, in calo rispetto allo scorso anno ma con il 70,8% di moto.',
      },
      {
        id: 'q19-4',
        articleId: 'chang-1',
        prompt: 'Quanti dei cinque traghetti di Ao Thammachat per Koh Chang sono finiti in manutenzione causando 1,5 km di coda?',
        options: ['1 su 5 traghetti', '2 su 5 traghetti', '4 su 5 traghetti'],
        correctIndex: 1,
        explanation: 'Due traghetti su cinque sono stati fermati per manutenzione imprevista, lasciando solo tre navi a smaltire il traffico festivo.',
      },
      {
        id: 'q19-5',
        articleId: 'isaan-2',
        prompt: 'Quanto ha trovato un padre di Korat rompendo il gigantesco salvadanaio riempito per tutto il 2026?',
        options: ['120.000 baht', '550.000 baht', 'Oltre 1,22 milioni di baht'],
        correctIndex: 2,
        explanation: 'Il video virale da Nakhon Ratchasima ha mostrato oltre 1,22 milioni di baht risparmiati durante l’anno per il futuro dei figli.',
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
