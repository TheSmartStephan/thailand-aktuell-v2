/**
 * Zentrale Medien-Konfiguration für alle 7 statischen HTML-Ausgaben von THAILAND AKTUELL.
 *
 * EINMALIG EINTRAGEN — ÜBERALL ANZEIGEN:
 * 1. Speichern Sie Ihre Nano-Banana-3-Bilder im Ordner /img/ (z. B. img/photo_nat_cremation.jpg).
 * 2. Tragen Sie hier den relativen Dateipfad einmalig ein.
 * 3. Sobald ein Bildpfad gesetzt ist, verschwindet der Bild-Prompt automatisch und das Foto
 *    erscheint gleichzeitig in allen 7 Sprachausgaben (DE, TH, EN, RU, ZH, FR, ES).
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
    photo_samui_3: "", // z. B. "img/photo_samui_3.jpg"
    photo_samui_4: "", // z. B. "img/photo_samui_4.jpg"
    photo_samui_5: "", // z. B. "img/photo_samui_5.jpg"
    photo_chang_bay: "img/photo_chang_bay.jpg", // z. B. "img/photo_chang_bay.jpg"
    photo_chang_2: "img/photo_chang_2.jpg", // z. B. "img/photo_chang_2.jpg"
    photo_chang_3: "img/photo_chang_3.jpg", // z. B. "img/photo_chang_3.jpg"
    photo_chang_4: "img/photo_chang_4.jpg", // z. B. "img/photo_chang_4.jpg"
    photo_chang_5: "img/photo_chang_5.jpg", // z. B. "img/photo_chang_5.jpg"
    photo_phuket_traffic: "img/photo_phuket_traffic.jpg", // z. B. "img/photo_phuket_traffic.jpg"
    photo_phuket_2: "img/photo_phuket_2.jpg", // z. B. "img/photo_phuket_2.jpg"
    photo_phuket_3: "img/photo_phuket_3.jpg", // z. B. "img/photo_phuket_3.jpg"
    photo_phuket_4: "img/photo_phuket_4.jpg", // z. B. "img/photo_phuket_4.jpg"
    photo_phuket_5: "", // z. B. "img/photo_phuket_5.jpg"
    photo_cm_doitung: "img/photo_cm_doitung.jpg", // z. B. "img/photo_cm_doitung.jpg"
    photo_cm_2: "", // z. B. "img/photo_cm_2.jpg"
    photo_cm_3: "", // z. B. "img/photo_cm_3.jpg"
    photo_cm_4: "", // z. B. "img/photo_cm_4.jpg"
    photo_cm_5: "", // z. B. "img/photo_cm_5.jpg"
    photo_isaan_expo: "img/photo_isaan_expo.jpg", // z. B. "img/photo_isaan_expo.jpg"
    photo_isaan_2: "", // z. B. "img/photo_isaan_2.jpg"
    photo_isaan_3: "img/photo_isaan_3.jpg", // z. B. "img/photo_isaan_3.jpg"
    photo_isaan_4: "", // z. B. "img/photo_isaan_4.jpg"
    photo_isaan_5: "", // z. B. "img/photo_isaan_5.jpg"
  },
  // Video-Link für die Rubrik THAILAND ÜBERREGIONAL (YouTube, Vimeo oder MP4-Datei)
  videoUrl: "img/video_ueberregional.mp4",
  // Redaktionelle Eilmeldungen & Unwetter-Ticker-Konfiguration für alle 7 Sprachausgaben
  breakingTicker: /* BREAKING_TICKER_JSON_START */ {"enabled":true,"includeWeatherAlerts":true,"speedSeconds":44,"items":[{"id":"brk-senate-25","kind":"breaking","severity":"urgent","timestamp":"18:10 ICT","targetAnchor":"#nat-1","enabled":true,"texts":{"de":"Oberster Gerichtshof suspendiert 25 Senatoren wegen Absprache-Verdachts bei der Senatswahl 2024","th":"ศาลฎีกามีคำสั่งหยุดปฏิบัติหน้าที่ 25 สว. ปมข้อกล่าวหาฮั้วเลือก สว. ปี 2567","en":"Supreme Court suspends 25 senators pending ruling over 2024 Senate election collusion petitions","ru":"Верховный суд Таиланда отстранил 25 сенаторов на время дела о сговоре на выборах 2024 года","zh":"泰国最高法院就2024年参议院选举串通指控暂停25名参议员职务","fr":"La Cour suprême suspend 25 sénateurs dans l’affaire de collusion présumée au scrutin de 2024","es":"El Tribunal Supremo suspende a 25 senadores por presunta colusión en las elecciones de 2024"}},{"id":"brk-ptt-fuel","kind":"breaking","severity":"info","timestamp":"17:05 ICT","targetAnchor":"#nat-4","enabled":true,"texts":{"de":"Neujahrs-Entlastung: PTT und Bangchak senken Spritpreise landesweit um 1 Baht pro Liter","th":"ของขวัญปีใหม่: ปตท. และบางจากปรับลดราคาน้ำมันทั่วประเทศ 1 บาทต่อลิตร","en":"New Year travel relief: PTT and Bangchak cut retail fuel prices nationwide by 1 baht per litre","ru":"Новогодняя скидка: PTT и Bangchak снижают цены на топливо по всему Таиланду на 1 бат за литр","zh":"新年出行减负：PTT与Bangchak全泰油价每升下调1泰铢","fr":"Cadeau de Nouvel An : PTT et Bangchak baissent les carburants de 1 baht par litre","es":"Alivio de Año Nuevo: PTT y Bangchak rebajan 1 baht por litro el combustible en todo el país"}},{"id":"brk-bkk-holiday","kind":"breaking","severity":"info","timestamp":"16:40 ICT","targetAnchor":"#bkk-2","enabled":true,"texts":{"de":"Reisewelle zum Jahreswechsel: Kostenlose Autobahnen M6, M7 und M81 sowie verstärkter BTS-Takt","th":"เดินทางปีใหม่: เปิดวิ่งฟรีมอเตอร์เวย์ M6, M7, M81 พร้อมเสริมความถี่รถไฟฟ้า BTS","en":"Year-end exodus: Toll-free M6, M7 and M81 motorways active alongside extended Bangkok transit","ru":"Новогодний трафик: бесплатный проезд по трассам M6, M7 и M81 и усиленный график BTS","zh":"跨年返乡高峰：M6、M7、M81高速公路免费通行，曼谷BTS加密班次","fr":"Départs du Nouvel An : gratuité sur les autoroutes M6, M7 et M81 et fréquences BTS renforcées","es":"Éxodo de Fin de Año: autopistas M6, M7 y M81 gratuitas y mayor frecuencia del BTS en Bangkok"}}]} /* BREAKING_TICKER_JSON_END */,
};
