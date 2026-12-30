/**
 * Zentrale Medien-Konfiguration für alle 8 statischen HTML-Ausgaben von THAILAND AKTUELL.
 *
 * EINMALIG EINTRAGEN — ÜBERALL ANZEIGEN:
 * 1. Speichern Sie Ihre Nano-Banana-3-Bilder im Ordner /img/ (z. B. img/photo_nat_cremation.jpg).
 * 2. Tragen Sie hier den relativen Dateipfad einmalig ein.
 * 3. Sobald ein Bildpfad gesetzt ist, verschwindet der Bild-Prompt automatisch und das Foto
 *    erscheint gleichzeitig in allen 8 Sprachausgaben (DE, TH, EN, RU, ZH, FR, ES, IT).
 */
window.THAILAND_AKTUELL_MEDIA = {
  images: {
    photo_nat_cremation: "img/photo_nat_cremation.jpg", // z. B. "img/photo_nat_cremation.jpg"
    photo_nat_tourism_fee: "img/photo_nat_tourism_fee.jpg", // z. B. "img/photo_nat_tourism_fee.jpg"
    photo_nat_3: "img/photo_nat_3.jpg", // z. B. "img/photo_nat_3.jpg"
    photo_nat_4: "img/photo_nat_4.jpg", // z. B. "img/photo_nat_4.jpg"
    photo_nat_5: "img/photo_nat_5.jpg", // z. B. "img/photo_nat_5.jpg"
    photo_bkk_rattanakosin: "img/photo_bkk_rattanakosin.jpg", // z. B. "img/photo_bkk_rattanakosin.jpg"
    photo_bkk_ferry: "img/photo_bkk_ferry.jpg", // z. B. "img/photo_bkk_ferry.jpg"
    photo_bkk_3: "img/photo_bkk_3.jpg", // z. B. "img/photo_bkk_3.jpg"
    photo_bkk_4: "img/photo_bkk_4.jpg", // z. B. "img/photo_bkk_4.jpg"
    photo_bkk_5: "img/photo_bkk_5.jpg", // z. B. "img/photo_bkk_5.jpg"
    photo_pty_tomorrowland: "img/photo_pty_tomorrowland.jpg", // z. B. "img/photo_pty_tomorrowland.jpg"
    photo_pty_2: "img/photo_pty_2.jpg", // z. B. "img/photo_pty_2.jpg"
    photo_pty_3: "img/photo_pty_3.jpg", // z. B. "img/photo_pty_3.jpg"
    photo_pty_4: "img/photo_pty_4.jpg", // z. B. "img/photo_pty_4.jpg"
    photo_pty_5: "img/photo_pty_5.jpg", // z. B. "img/photo_pty_5.jpg"
    photo_samui_pier: "img/photo_samui_pier.jpg", // z. B. "img/photo_samui_pier.jpg"
    photo_samui_2: "img/photo_samui_2.jpg", // z. B. "img/photo_samui_2.jpg"
    photo_samui_3: "img/photo_samui_3.jpg", // z. B. "img/photo_samui_3.jpg"
    photo_samui_4: "", // z. B. "img/photo_samui_4.jpg"
    photo_samui_5: "", // z. B. "img/photo_samui_5.jpg"
    photo_chang_bay: "img/photo_chang_bay.jpg", // z. B. "img/photo_chang_bay.jpg"
    photo_chang_2: "img/photo_chang_2.jpg", // z. B. "img/photo_chang_2.jpg"
    photo_chang_3: "", // z. B. "img/photo_chang_3.jpg"
    photo_chang_4: "", // z. B. "img/photo_chang_4.jpg"
    photo_chang_5: "img/photo_chang_5.jpg", // z. B. "img/photo_chang_5.jpg"
    photo_phuket_traffic: "img/photo_phuket_traffic.jpg", // z. B. "img/photo_phuket_traffic.jpg"
    photo_phuket_2: "img/photo_phuket_2.jpg", // z. B. "img/photo_phuket_2.jpg"
    photo_phuket_3: "", // z. B. "img/photo_phuket_3.jpg"
    photo_phuket_4: "", // z. B. "img/photo_phuket_4.jpg"
    photo_phuket_5: "img/photo_phuket_5.jpg", // z. B. "img/photo_phuket_5.jpg"
    photo_cm_doitung: "img/photo_cm_doitung.jpg", // z. B. "img/photo_cm_doitung.jpg"
    photo_cm_2: "img/photo_cm_2.jpg", // z. B. "img/photo_cm_2.jpg"
    photo_cm_3: "", // z. B. "img/photo_cm_3.jpg"
    photo_cm_4: "", // z. B. "img/photo_cm_4.jpg"
    photo_cm_5: "img/photo_cm_5.jpg", // z. B. "img/photo_cm_5.jpg"
    photo_isaan_expo: "img/photo_isaan_expo.jpg", // z. B. "img/photo_isaan_expo.jpg"
    photo_isaan_2: "img/photo_isaan_2.jpg", // z. B. "img/photo_isaan_2.jpg"
    photo_isaan_3: "", // z. B. "img/photo_isaan_3.jpg"
    photo_isaan_4: "", // z. B. "img/photo_isaan_4.jpg"
    photo_isaan_5: "img/photo_isaan_5.jpg", // z. B. "img/photo_isaan_5.jpg"
  },
  // Video-Link für die Rubrik THAILAND ÜBERREGIONAL (YouTube, Vimeo oder MP4-Datei)
  videoUrl: "img/video_ueberregional.mp4",
  // Redaktionelle Eilmeldungen & Unwetter-Ticker-Konfiguration für alle 8 Sprachausgaben
  breakingTicker: /* BREAKING_TICKER_JSON_START */ {"enabled":true,"includeWeatherAlerts":true,"speedSeconds":44,"items":[{"id":"brk-18-seven-days","kind":"breaking","severity":"urgent","timestamp":"08:30 ICT","targetAnchor":"#article-nat-1","enabled":true,"texts":{"de":"Tag 2 der „Sieben gefährlichen Tage“: 40.000 Polizisten & 50-mg-Null-Toleranz-Kontrollen – Gegenfahrspuren auf dem Mittraphap Highway aktiv","th":"วันที่ 2 “7 วันอันตราย”: ตำรวจ 40,000 นายคุมเข้มทั่วไทย เป่าแอลกอฮอล์เกิน 50 มก. จับทันที – เปิดช่องทางพิเศษถนนมิตรภาพรับคลื่นกลับบ้าน","en":"Day 2 of “Seven Dangerous Days”: 40,000 police enforce 50 mg/100 ml zero-tolerance DUI checks as reversible lanes open on Mittraphap Highway","ru":"День 2 «Семи опасных дней»: 40 000 полицейских проверяют водителей на порог 50 мг/100 мл — на трассе Миттрапхап открыты реверсивные полосы","zh":"“七天危险期”第2天：4万警力全线严查50毫克酒驾红线，友谊公路开启潮汐车道疏导返乡车潮","fr":"2e jour des « Sept Jours Dangereux » : 40 000 policiers appliquent la tolérance zéro (50 mg/100 ml) et voies réversibles sur Mittraphap","es":"Día 2 de los «Siete Días Peligrosos»: 40.000 policías aplican tolerancia cero (50 mg/100 ml) y carriles reversibles en Mittraphap","it":"Giorno 2 dei «Sette giorni pericolosi»: 40.000 agenti per controlli tolleranza zero (50 mg/100 ml) e corsie reversibili sulla Mittraphap"}},{"id":"brk-18-fire-fuel","kind":"breaking","severity":"warning","timestamp":"07:50 ICT","targetAnchor":"#article-nat-2","enabled":true,"texts":{"de":"Brandschutz-Alarm für Silvester-Venues & ab heute 1 Baht/Liter Spritrabatt bei PTT & Bangchak – SET-Index legt auf 1.487,15 Punkte zu","th":"นายกฯ อนุทินสั่งตรวจเข้มอัคคีภัยเวทีเคานต์ดาวน์ทั่วประเทศ – วันนี้ ปตท.–บางจากลดน้ำมันลิตรละ 1 บาท, ดัชนี SET แตะ 1,487.15 จุด","en":"PM Anutin orders nationwide NYE fire-safety sweep as PTT & Bangchak -1 baht/L fuel cut takes effect 30 Dec; SET edges up to 1,487.15","ru":"Премьер Анутин усилил пожарный контроль площадок к Новому году; с 30.12 топливо PTT и Bangchak дешевле на 1 бат/л, SET — 1 487,15","zh":"总理阿努廷下令彻查跨年会场消防隐患，PTT与Bangchak今起每升直降1泰铢，SET指数升至1,487.15点","fr":"Alerte incendie sur les lieux du Réveillon et baisse de 1 baht/L chez PTT & Bangchak dès le 30 déc. — l’indice SET grimpe à 1 487,15 pts","es":"Alerta antiincendios en locales de Nochevieja y rebaja de 1 baht/L en PTT y Bangchak desde el 30 dic.; el SET sube a 1.487,15 puntos","it":"Allerta antincendio nei locali di Capodanno e taglio di 1 baht/L da PTT e Bangchak dal 30 dic.; l’indice SET sale a 1.487,15 punti"}},{"id":"brk-18-korat-officer","kind":"breaking","severity":"info","timestamp":"09:45 ICT","targetAnchor":"#article-isaan-1","enabled":true,"texts":{"de":"Vom Ampel-Verkäufer zum Offizier: Korats berühmter „Donut-Junge“ rührt ganz Thailand – und UNESCO adelt „Chud Thai“ als Kulturerbe","th":"เรื่องราวสุดประทับใจส่งท้ายปี: “น้องขายโดนัท” แยกไฟแดงโคราชสู่เกียรติยศนายทหารบก – พร้อมยินดี “ชุดไทย” ขึ้นทะเบียนมรดกยูเนสโก","en":"From traffic-light vendor to Royal Thai Army officer: Korat’s viral “doughnut boy” moves Thailand — plus UNESCO inscribes Chud Thai","ru":"От продавца пончиков у светофора до офицера тайской армии: история из Кората тронула страну, а ЮНЕСКО признала костюм «Чут Тхай»","zh":"年度暖心励志：呵叻“红绿灯甜甜圈男孩”荣升泰国陆军军官，联合国教科文组织同期将“泰装”列入非遗","fr":"De vendeur de beignets au feu rouge à officier de l’armée royale : le « garçon aux donuts » de Korat émeut la Thaïlande — et l’UNESCO consacre le Chud Thai","es":"De vendedor de dónuts en un semáforo a oficial del Ejército Real: la historia viral de Korat emociona a Tailandia y la UNESCO consagra el Chud Thai","it":"Da venditore di ciambelle al semaforo a ufficiale dell’Esercito Reale: la storia di Korat commuove la Thailandia e l’UNESCO consacra il Chud Thai"}}]} /* BREAKING_TICKER_JSON_END */,
};
