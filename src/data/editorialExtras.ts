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
    kicker: 'Tages-Quiz · Ausgabe Nr. 20',
    heading: 'Wie genau haben Sie heute gelesen?',
    subtitle: 'Fünf kurze Fragen direkt aus der heutigen Neujahrs-Ausgabe — Ergebnis wird lokal im Browser gespeichert.',
    scoreLabel: 'Punktestand',
    answeredLabel: 'beantwortet',
    correctFeedback: 'Richtig!',
    wrongFeedback: 'Knapp daneben.',
    jumpToArticleLabel: 'Zum Artikel',
    resetButton: 'Quiz neu starten',
    perfectMessage: 'Chefredakteurs-Niveau: 5 von 5 Treffern!',
    goodMessage: 'Starke Lektüre — Sie starten top informiert ins Jahr 2027 in Thailand.',
    keepReadingMessage: 'Noch Luft nach oben — die Links führen direkt zu den Hintergründen.',
    questions: [
      {
        id: 'q20-1',
        articleId: 'nat-2',
        prompt: 'Wie viele Todesopfer zählte das Straßenverkehrszentrum in den ersten drei Tagen (29.–31. Dez.) der „Sieben gefährlichen Tage“?',
        options: ['60 Todesopfer', '109 Todesopfer', '215 Todesopfer'],
        correctIndex: 1,
        explanation: 'In den ersten drei Tagen meldeten die Behörden 532 Verkehrsunfälle, 502 Verletzte und 109 Todesopfer landesweit.',
      },
      {
        id: 'q20-2',
        articleId: 'nat-3',
        prompt: 'Auf bis zu wie viel Prozent steigt ab dem 1. Januar 2027 die Verbrauchssteuer für bestimmte importierte Elektroautos in Thailand?',
        options: ['Bis zu 15 %', 'Bis zu 25 %', 'Bis zu 35 %'],
        correctIndex: 2,
        explanation: 'Um die lokale E-Auto-Fertigung anzukurbeln, klettert die Verbrauchssteuer für bestimmte E-Importe ab 1. Januar von 10–15 % auf bis zu 35 %.',
      },
      {
        id: 'q20-3',
        articleId: 'bkk-1',
        prompt: 'Wie viele synchronisierte Drohnen erleuchteten beim „Golden Dawn“-Countdown den Nachthimmel über dem Wat Arun?',
        options: ['300 Drohnen', '1.000 Drohnen', '2.500 Drohnen'],
        correctIndex: 1,
        explanation: '1.000 synchronisierte Drohnen, Tempel-Projektionsmapping und ein siebenminütiges Feuerwerk prägten das TAT-Spektakel am Wat Arun.',
      },
      {
        id: 'q20-4',
        articleId: 'cm-1',
        prompt: 'Wie viele Neujahrsgäste und Einnahmen verzeichnete Chiang Mai rund um Altstadt, One Nimman und Think Park?',
        options: ['80.000 Gäste & 500 Mio. Baht', '250.000 Gäste & 2 Mrd. Baht', '600.000 Gäste & 5 Mrd. Baht'],
        correctIndex: 1,
        explanation: 'Chiang Mai begrüßte rund 250.000 Neujahrsbesucher und setzte rund 2 Milliarden Baht um.',
      },
      {
        id: 'q20-5',
        articleId: 'isaan-1',
        prompt: 'Bis zu welchem Jahr verteidigt Thailands Sportbehörde SAT die MotoGP-Finanzierung am Chang International Circuit in Buriram?',
        options: ['Bis 2028', 'Bis 2031', 'Bis 2035'],
        correctIndex: 1,
        explanation: 'Die SAT verteidigt das Buriram-MotoGP-Budget bis 2031 und verweist auf hohe regionale Wirtschafts- und Tourismuseffekte im Isaan.',
      },
    ],
  },
  th: {
    kicker: 'ควิซประจำวัน · ฉบับที่ 20',
    heading: 'วันนี้คุณอ่านข่าวรับปีใหม่ 2027 ละเอียดแค่ไหน?',
    subtitle: '5 คำถามสั้นๆ จากข่าวเด่นในฉบับวันขึ้นปีใหม่ บันทึกคะแนนไว้ในเบราว์เซอร์ของคุณ',
    scoreLabel: 'คะแนน',
    answeredLabel: 'ตอบแล้ว',
    correctFeedback: 'ถูกต้อง!',
    wrongFeedback: 'ยังไม่ถูกนะ',
    jumpToArticleLabel: 'อ่านบทความ',
    resetButton: 'เริ่มทำควิซใหม่',
    perfectMessage: 'ยอดเยี่ยมระดับบรรณาธิการ! ตอบถูกครบทั้ง 5 ข้อ',
    goodMessage: 'เก่งมาก คุณเริ่มต้นปี 2027 ด้วยข้อมูลข่าวสารที่ครบถ้วน',
    keepReadingMessage: 'ลองอ่านรายละเอียดเพิ่มเติมจากลิงก์บทความได้เลย',
    questions: [
      {
        id: 'q20-1',
        articleId: 'nat-2',
        prompt: 'สรุป 3 วันแรกของ “7 วันอันตราย” (29–31 ธ.ค.) ศูนย์อำนวยการความปลอดภัยทางถนนรายงานผู้เสียชีวิตสะสมกี่ราย?',
        options: ['60 ราย', '109 ราย', '215 ราย'],
        correctIndex: 1,
        explanation: 'ช่วง 3 วันแรกเกิดอุบัติเหตุสะสม 532 ครั้ง บาดเจ็บ 502 ราย และเสียชีวิต 109 รายทั่วประเทศ',
      },
      {
        id: 'q20-2',
        articleId: 'nat-3',
        prompt: 'ตั้งแต่วันที่ 1 มกราคม 2027 ภาษีสรรพสามิตรถยนต์ไฟฟ้า (EV) นำเข้าบางกลุ่มปรับขึ้นสูงสุดถึงกี่เปอร์เซ็นต์?',
        options: ['สูงสุด 15%', 'สูงสุด 25%', 'สูงสุด 35%'],
        correctIndex: 2,
        explanation: 'อัตราภาษีสรรพสามิตรถ EV นำเข้าบางกลุ่มขยับจาก 10–15% ขึ้นสูงสุด 35% เพื่อส่งเสริมการผลิตในประเทศ',
      },
      {
        id: 'q20-3',
        articleId: 'bkk-1',
        prompt: 'งานเคาท์ดาวน์ “The Golden Dawn” เหนือวัดอรุณใช้โดรนแปรอักษรจำนวนกี่ลำ?',
        options: ['300 ลำ', '1,000 ลำ', '2,500 ลำ'],
        correctIndex: 1,
        explanation: 'การแสดงไฮไลต์ของ ททท. ที่วัดอรุณใช้โดรน 1,000 ลำ พร้อมโปรเจกชันแมปปิงและพลุ 7 นาทีเหนือเจ้าพระยา',
      },
      {
        id: 'q20-4',
        articleId: 'cm-1',
        prompt: 'จังหวัดเชียงใหม่ต้อนรับนักท่องเที่ยวช่วงปีใหม่และสร้างรายได้สะพัดประมาณเท่าไร?',
        options: ['80,000 คน / 500 ล้านบาท', '250,000 คน / 2,000 ล้านบาท', '600,000 คน / 5,000 ล้านบาท'],
        correctIndex: 1,
        explanation: 'เชียงใหม่ต้อนรับนักท่องเที่ยวราว 250,000 คน สร้างเม็ดเงินสะพัดกว่า 2,000 ล้านบาททั่วย่านเมืองเก่าและนิมมาน',
      },
      {
        id: 'q20-5',
        articleId: 'isaan-1',
        prompt: 'การกีฬาแห่งประเทศไทย (กกท.) ยืนยันความคุ้มค่าในการสนับสนุนงบจัดการแข่งขัน MotoGP ที่บุรีรัมย์จนถึงปีใด?',
        options: ['ถึงปี 2028', 'ถึงปี 2031', 'ถึงปี 2035'],
        correctIndex: 1,
        explanation: 'กกท. ปกป้องงบประมาณ MotoGP ที่สนามช้าง อินเตอร์เนชั่นแนล เซอร์กิต ถึงปี 2031 โดยชี้ผลตอบแทนทางเศรษฐกิจสูงต่ออีสาน',
      },
    ],
  },
  en: {
    kicker: 'Daily Quiz · Issue No. 20',
    heading: 'How Closely Did You Read Today’s New Year’s Day Edition?',
    subtitle: 'Five quick questions straight from today’s stories — your score is saved locally in your browser.',
    scoreLabel: 'Score',
    answeredLabel: 'answered',
    correctFeedback: 'Correct!',
    wrongFeedback: 'Not quite.',
    jumpToArticleLabel: 'Read article',
    resetButton: 'Restart Quiz',
    perfectMessage: 'Editor-in-Chief level: 5 out of 5!',
    goodMessage: 'Sharp reading — you’re starting 2027 thoroughly briefed on Thailand.',
    keepReadingMessage: 'Room to explore — jump straight to the stories below.',
    questions: [
      {
        id: 'q20-1',
        articleId: 'nat-2',
        prompt: 'How many road fatalities were recorded nationwide across the first three days (29–31 Dec) of the “Seven Dangerous Days”?',
        options: ['60 deaths', '109 deaths', '215 deaths'],
        correctIndex: 1,
        explanation: 'Across the first three holiday days, Thailand logged 532 road crashes, 502 injuries, and 109 fatalities.',
      },
      {
        id: 'q20-2',
        articleId: 'nat-3',
        prompt: 'Up to what percentage does Thailand’s excise tax on certain imported EVs climb starting 1 January 2027?',
        options: ['Up to 15%', 'Up to 25%', 'Up to 35%'],
        correctIndex: 2,
        explanation: 'Excise taxes on certain imported EVs jump from 10–15% up to 35% on 1 January to encourage local EV manufacturing.',
      },
      {
        id: 'q20-3',
        articleId: 'bkk-1',
        prompt: 'How many synchronized drones illuminated the sky above Wat Arun during TAT’s “The Golden Dawn” Countdown 2027?',
        options: ['300 drones', '1,000 drones', '2,500 drones'],
        correctIndex: 1,
        explanation: '1,000 synchronized drones joined temple spire projection mapping and a seven-minute fireworks show over the Chao Phraya.',
      },
      {
        id: 'q20-4',
        articleId: 'cm-1',
        prompt: 'How many New Year visitors and how much tourism revenue did Chiang Mai attract across Old City, One Nimman, and Think Park?',
        options: ['80,000 visitors & 500M baht', '250,000 visitors & 2B baht', '600,000 visitors & 5B baht'],
        correctIndex: 1,
        explanation: 'Chiang Mai welcomed roughly 250,000 New Year visitors generating around 2 billion baht in holiday spending.',
      },
      {
        id: 'q20-5',
        articleId: 'isaan-1',
        prompt: 'Through what year is the Sports Authority of Thailand defending MotoGP hosting budgets at Buriram’s Chang International Circuit?',
        options: ['Through 2028', 'Through 2031', 'Through 2035'],
        correctIndex: 1,
        explanation: 'SAT defended funding for Buriram’s MotoGP hosting through 2031, pointing to major tourism and economic dividends in Isaan.',
      },
    ],
  },
  ru: {
    kicker: 'Викторина дня · Выпуск № 20',
    heading: 'Насколько внимательно вы читали новогодний выпуск от 1 января?',
    subtitle: 'Пять коротких вопросов по материалам сегодняшнего номера — результат сохраняется локально.',
    scoreLabel: 'Счёт',
    answeredLabel: 'отвечено',
    correctFeedback: 'Верно!',
    wrongFeedback: 'Не совсем так.',
    jumpToArticleLabel: 'К статье',
    resetButton: 'Пройти заново',
    perfectMessage: 'Уровень главного редактора: 5 из 5!',
    goodMessage: 'Отличный результат — вы уверенно входите в 2027 год в курсе всех новостей.',
    keepReadingMessage: 'Есть повод заглянуть в статьи по ссылкам ниже.',
    questions: [
      {
        id: 'q20-1',
        articleId: 'nat-2',
        prompt: 'Сколько погибших зафиксировано за первые три дня (29–31 дек.) «Семи опасных дней» по стране?',
        options: ['60 погибших', '109 погибших', '215 погибших'],
        correctIndex: 1,
        explanation: 'За первые три дня произошло 532 ДТП, 502 человека ранены и 109 погибли.',
      },
      {
        id: 'q20-2',
        articleId: 'nat-3',
        prompt: 'До какого максимума вырос акциз на ряд импортных электромобилей в Таиланде с 1 января 2027 года?',
        options: ['До 15 %', 'До 25 %', 'До 35 %'],
        correctIndex: 2,
        explanation: 'Ставка поднялась с 10–15 % до 35 %, чтобы стимулировать локальную сборку электромобилей.',
      },
      {
        id: 'q20-3',
        articleId: 'bkk-1',
        prompt: 'Сколько синхронных дронов поднялось над храмом Ват Арун в шоу «The Golden Dawn»?',
        options: ['300 дронов', '1 000 дронов', '2 500 дронов'],
        correctIndex: 1,
        explanation: '1 000 дронов, проекция на шпиль храма и семиминутный салют стали гвоздём программы TAT.',
      },
      {
        id: 'q20-4',
        articleId: 'cm-1',
        prompt: 'Сколько туристов и какой доход принесли новогодние праздники Чиангмаю?',
        options: ['80 тыс. и 500 млн бат', '250 тыс. и 2 млрд бат', '600 тыс. и 5 млрд бат'],
        correctIndex: 1,
        explanation: 'Чиангмай принял около 250 000 гостей, обеспечив оборот порядка 2 млрд бат.',
      },
      {
        id: 'q20-5',
        articleId: 'isaan-1',
        prompt: 'До какого года Спорткомитет Таиланда (SAT) защищает бюджет проведения MotoGP в Бурираме?',
        options: ['До 2028 года', 'До 2031 года', 'До 2035 года'],
        correctIndex: 1,
        explanation: 'SAT отстаивает финансирование этапа MotoGP в Бурираме до 2031 года благодаря высоким доходам для Исана.',
      },
    ],
  },
  zh: {
    kicker: '每日新闻问答 · 第 20 期',
    heading: '2027 元旦要闻掌握度小测验',
    subtitle: '精选本期 5 道新闻趣味题，答题进度自动保存在本地浏览器。',
    scoreLabel: '得分',
    answeredLabel: '已作答',
    correctFeedback: '回答正确！',
    wrongFeedback: '差一点。',
    jumpToArticleLabel: '阅读原文',
    resetButton: '重新作答',
    perfectMessage: '总编辑水准：5 题全对！',
    goodMessage: '阅读非常仔细，2027 泰国新年动态尽在掌握。',
    keepReadingMessage: '不妨点击下方链接回看相关报道细节。',
    questions: [
      {
        id: 'q20-1',
        articleId: 'nat-2',
        prompt: '泰国“七天危险期”前三日（12 月 29–31 日）全国道路事故累计死亡多少人？',
        options: ['60 人', '109 人', '215 人'],
        correctIndex: 1,
        explanation: '前三日累计发生道路事故 532 起、受伤 502 人、死亡 109 人。',
      },
      {
        id: 'q20-2',
        articleId: 'nat-3',
        prompt: '自 2027 年 1 月 1 日起，泰国部分进口电动车的消费税最高上调至多少？',
        options: ['最高 15%', '最高 25%', '最高 35%'],
        correctIndex: 2,
        explanation: '部分进口 EV 消费税从 10–15% 提高至最高 35%，以推动本土电动车制造。',
      },
      {
        id: 'q20-3',
        articleId: 'bkk-1',
        prompt: '曼谷郑王庙“金色黎明”2027 跨年盛典出动了多少架同步无人机？',
        options: ['300 架', '1,000 架', '2,500 架'],
        correctIndex: 1,
        explanation: '1,000 架同步无人机搭配佛塔光影秀与 7 分钟烟花点亮湄南河夜空。',
      },
      {
        id: 'q20-4',
        articleId: 'cm-1',
        prompt: '清迈在元旦假期迎来多少游客并创下约多少旅游收入？',
        options: ['8 万人与 5 亿泰铢', '25 万人与 20 亿泰铢', '60 万人与 50 亿泰铢'],
        correctIndex: 1,
        explanation: '清迈古城与宁曼路一带接待约 25 万名游客，带动约 20 亿泰铢消费。',
      },
      {
        id: 'q20-5',
        articleId: 'isaan-1',
        prompt: '泰国体育局（SAT）力挺武里南府承办 MotoGP 赛事预算直至哪一年？',
        options: ['2028 年', '2031 年', '2035 年'],
        correctIndex: 1,
        explanation: 'SAT 强调武里南 MotoGP 预算延续至 2031 年将为东北地区带来可观经济回报。',
      },
    ],
  },
  fr: {
    kicker: 'Quiz du jour · Édition n° 20',
    heading: 'Avez-vous bien lu l’édition du 1er janvier 2027 ?',
    subtitle: 'Cinq questions rapides tirées des articles du jour — score enregistré localement.',
    scoreLabel: 'Score',
    answeredLabel: 'répondues',
    correctFeedback: 'Exact !',
    wrongFeedback: 'Pas tout à fait.',
    jumpToArticleLabel: 'Lire l’article',
    resetButton: 'Recommencer',
    perfectMessage: 'Niveau rédacteur en chef : 5 sur 5 !',
    goodMessage: 'Belle lecture — vous démarrez 2027 parfaitement informé sur la Thaïlande.',
    keepReadingMessage: 'Un détour par les articles ci-dessous s’impose !',
    questions: [
      {
        id: 'q20-1',
        articleId: 'nat-2',
        prompt: 'Combien de décès routiers ont été recensés durant les trois premiers jours (29–31 déc.) des « Sept Jours Dangereux » ?',
        options: ['60 décès', '109 décès', '215 décès'],
        correctIndex: 1,
        explanation: 'Sur les trois premiers jours, les autorités ont compté 532 accidents, 502 blessés et 109 décès dans le pays.',
      },
      {
        id: 'q20-2',
        articleId: 'nat-3',
        prompt: 'Jusqu’à quel taux grimpe au 1er janvier 2027 la taxe d’accise sur certains véhicules électriques importés ?',
        options: ['Jusqu’à 15 %', 'Jusqu’à 25 %', 'Jusqu’à 35 %'],
        correctIndex: 2,
        explanation: 'La taxe passe de 10–15 % à 35 % maximum pour encourager la production locale de véhicules électriques.',
      },
      {
        id: 'q20-3',
        articleId: 'bkk-1',
        prompt: 'Combien de drones synchronisés ont illuminé le Wat Arun lors du spectacle « The Golden Dawn » ?',
        options: ['300 drones', '1 000 drones', '2 500 drones'],
        correctIndex: 1,
        explanation: '1 000 drones synchronisés, du mapping sur la flèche du temple et sept minutes de feu d’artifice ont marqué minuit.',
      },
      {
        id: 'q20-4',
        articleId: 'cm-1',
        prompt: 'Combien de visiteurs et de recettes Chiang Mai a-t-elle enregistrés pour les fêtes du Nouvel An ?',
        options: ['80 000 visiteurs et 500 M฿', '250 000 visiteurs et 2 Md฿', '600 000 visiteurs et 5 Md฿'],
        correctIndex: 1,
        explanation: 'Chiang Mai a attiré 250 000 visiteurs et généré environ 2 milliards de bahts de recettes.',
      },
      {
        id: 'q20-5',
        articleId: 'isaan-1',
        prompt: 'Jusqu’en quelle année la SAT défend-elle le budget d’accueil du MotoGP à Buriram ?',
        options: ['Jusqu’en 2028', 'Jusqu’en 2031', 'Jusqu’en 2035'],
        correctIndex: 1,
        explanation: 'La SAT défend le financement du MotoGP de Buriram jusqu’en 2031 au nom des retombées économiques en Isaan.',
      },
    ],
  },
  es: {
    kicker: 'Test del día · Edición n.º 20',
    heading: '¿Con qué atención has leído la edición de Año Nuevo 2027?',
    subtitle: 'Cinco preguntas rápidas sobre las noticias de hoy — el resultado se guarda en tu navegador.',
    scoreLabel: 'Puntuación',
    answeredLabel: 'respondidas',
    correctFeedback: '¡Correcto!',
    wrongFeedback: 'Casi.',
    jumpToArticleLabel: 'Ir al artículo',
    resetButton: 'Reiniciar test',
    perfectMessage: '¡Nivel de redactor jefe: 5 de 5!',
    goodMessage: 'Gran lectura: estrenas 2027 al día de toda la actualidad de Tailandia.',
    keepReadingMessage: 'Aún queda margen — los enlaces llevan directo a cada noticia.',
    questions: [
      {
        id: 'q20-1',
        articleId: 'nat-2',
        prompt: '¿Cuántos fallecidos se registraron en los tres primeros días (29–31 dic.) de los «Siete Días Peligrosos»?',
        options: ['60 fallecidos', '109 fallecidos', '215 fallecidos'],
        correctIndex: 1,
        explanation: 'En los tres primeros días se contabilizaron 532 accidentes, 502 heridos y 109 muertes en todo el país.',
      },
      {
        id: 'q20-2',
        articleId: 'nat-3',
        prompt: '¿Hasta qué porcentaje sube el 1 de enero de 2027 el impuesto especial a ciertos coches eléctricos importados?',
        options: ['Hasta el 15 %', 'Hasta el 25 %', 'Hasta el 35 %'],
        correctIndex: 2,
        explanation: 'El gravamen pasa del 10–15 % hasta el 35 % para impulsar la fabricación local de vehículos eléctricos.',
      },
      {
        id: 'q20-3',
        articleId: 'bkk-1',
        prompt: '¿Cuántos drones sincronizados iluminaron el cielo sobre Wat Arun en el espectáculo «The Golden Dawn»?',
        options: ['300 drones', '1.000 drones', '2.500 drones'],
        correctIndex: 1,
        explanation: '1.000 drones sincronizados, proyección sobre el templo y siete minutos de fuegos artificiales celebraron 2027.',
      },
      {
        id: 'q20-4',
        articleId: 'cm-1',
        prompt: '¿Cuántos visitantes e ingresos dejó el Año Nuevo en Chiang Mai?',
        options: ['80.000 y 500 M฿', '250.000 y 2.000 M฿', '600.000 y 5.000 M฿'],
        correctIndex: 1,
        explanation: 'Chiang Mai atrajo a unos 250.000 visitantes con unos 2.000 millones de bahts en ingresos turísticos.',
      },
      {
        id: 'q20-5',
        articleId: 'isaan-1',
        prompt: '¿Hasta qué año defiende la Autoridad Deportiva (SAT) el presupuesto del MotoGP en Buriram?',
        options: ['Hasta 2028', 'Hasta 2031', 'Hasta 2035'],
        correctIndex: 1,
        explanation: 'La SAT respalda la financiación del MotoGP en el circuito de Buriram hasta 2031 por su retorno económico regional.',
      },
    ],
  },
  it: {
    kicker: 'Quiz del giorno · Edizione n. 20',
    heading: 'Con quanta attenzione hai letto l’edizione di Capodanno 2027?',
    subtitle: 'Cinque domande rapide tratte dagli articoli di oggi — il punteggio resta salvato localmente nel browser.',
    scoreLabel: 'Punteggio',
    answeredLabel: 'risposte',
    correctFeedback: 'Esatto!',
    wrongFeedback: 'Quasi.',
    jumpToArticleLabel: 'Vai all’articolo',
    resetButton: 'Ricomincia quiz',
    perfectMessage: 'Livello direttore responsabile: 5 su 5!',
    goodMessage: 'Ottima lettura — inizi il 2027 perfettamente aggiornato sulla Thailandia.',
    keepReadingMessage: 'C’è margine per approfondire — i link portano direttamente agli articoli.',
    questions: [
      {
        id: 'q20-1',
        articleId: 'nat-2',
        prompt: 'Quante vittime stradali sono state registrate nei primi tre giorni (29–31 dic.) dei «Sette giorni pericolosi»?',
        options: ['60 vittime', '109 vittime', '215 vittime'],
        correctIndex: 1,
        explanation: 'Nei primi tre giorni si sono contati 532 incidenti, 502 feriti e 109 vittime in tutto il regno.',
      },
      {
        id: 'q20-2',
        articleId: 'nat-3',
        prompt: 'Fino a quale aliquota sale dal 1° gennaio 2027 l’accisa su alcune auto elettriche importate in Thailandia?',
        options: ['Fino al 15 %', 'Fino al 25 %', 'Fino al 35 %'],
        correctIndex: 2,
        explanation: 'L’imposta sale dal 10–15 % fino al 35 % per incoraggiare la produzione locale di veicoli elettrici.',
      },
      {
        id: 'q20-3',
        articleId: 'bkk-1',
        prompt: 'Quanti droni sincronizzati hanno illuminato il cielo sopra Wat Arun per lo show «The Golden Dawn»?',
        options: ['300 droni', '1.000 droni', '2.500 droni'],
        correctIndex: 1,
        explanation: '1.000 droni sincronizzati, proiezioni sulla guglia e 7 minuti di fuochi hanno salutato il 2027 sul Chao Phraya.',
      },
      {
        id: 'q20-4',
        articleId: 'cm-1',
        prompt: 'Quanti visitatori e ricavi ha registrato Chiang Mai durante le celebrazioni di Capodanno?',
        options: ['80.000 e 500 mln ฿', '250.000 e 2 mld ฿', '600.000 e 5 mld ฿'],
        correctIndex: 1,
        explanation: 'Chiang Mai ha accolto circa 250.000 visitatori generando circa 2 miliardi di baht di indotto.',
      },
      {
        id: 'q20-5',
        articleId: 'isaan-1',
        prompt: 'Fino a quale anno l’Autorità sportiva thailandese (SAT) difende il budget MotoGP a Buriram?',
        options: ['Fino al 2028', 'Fino al 2031', 'Fino al 2035'],
        correctIndex: 1,
        explanation: 'La SAT difende il finanziamento del MotoGP al Chang International Circuit fino al 2031 citando l’alto ritorno economico.',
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
