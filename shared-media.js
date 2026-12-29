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
    photo_samui_4: "img/photo_samui_4.jpg", // z. B. "img/photo_samui_4.jpg"
    photo_samui_5: "", // z. B. "img/photo_samui_5.jpg"
    photo_chang_bay: "img/photo_chang_bay.jpg", // z. B. "img/photo_chang_bay.jpg"
    photo_chang_2: "img/photo_chang_2.jpg", // z. B. "img/photo_chang_2.jpg"
    photo_chang_3: "", // z. B. "img/photo_chang_3.jpg"
    photo_chang_4: "", // z. B. "img/photo_chang_4.jpg"
    photo_chang_5: "", // z. B. "img/photo_chang_5.jpg"
    photo_phuket_traffic: "img/photo_phuket_traffic.jpg", // z. B. "img/photo_phuket_traffic.jpg"
    photo_phuket_2: "img/photo_phuket_2.jpg", // z. B. "img/photo_phuket_2.jpg"
    photo_phuket_3: "", // z. B. "img/photo_phuket_3.jpg"
    photo_phuket_4: "", // z. B. "img/photo_phuket_4.jpg"
    photo_phuket_5: "", // z. B. "img/photo_phuket_5.jpg"
    photo_cm_doitung: "img/photo_cm_doitung.jpg", // z. B. "img/photo_cm_doitung.jpg"
    photo_cm_2: "img/photo_cm_2.jpg", // z. B. "img/photo_cm_2.jpg"
    photo_cm_3: "", // z. B. "img/photo_cm_3.jpg"
    photo_cm_4: "", // z. B. "img/photo_cm_4.jpg"
    photo_cm_5: "", // z. B. "img/photo_cm_5.jpg"
    photo_isaan_expo: "img/photo_isaan_expo.jpg", // z. B. "img/photo_isaan_expo.jpg"
    photo_isaan_2: "img/photo_isaan_2.jpg", // z. B. "img/photo_isaan_2.jpg"
    photo_isaan_3: "img/photo_isaan_3.jpg", // z. B. "img/photo_isaan_3.jpg"
    photo_isaan_4: "img/photo_isaan_4.jpg", // z. B. "img/photo_isaan_4.jpg"
    photo_isaan_5: "img/photo_isaan_5.jpg", // z. B. "img/photo_isaan_5.jpg"
  },
  // Video-Link für die Rubrik THAILAND ÜBERREGIONAL (YouTube, Vimeo oder MP4-Datei)
  videoUrl: "img/video_ueberregional.mp4",
  // Redaktionelle Eilmeldungen & Unwetter-Ticker-Konfiguration für alle 8 Sprachausgaben
  breakingTicker: /* BREAKING_TICKER_JSON_START */ {"enabled":true,"includeWeatherAlerts":true,"speedSeconds":44,"items":[{"id":"brk-17-seven-days","kind":"breaking","severity":"urgent","timestamp":"08:15 ICT","targetAnchor":"#article-nat-1","enabled":true,"texts":{"de":"Start der „Sieben gefährlichen Tage“ (29.12.–4.1.): DDPM auf Hochalarm – bis 2 Jahre Haft für Wiederholungs-Alkoholsünder & Cell-Broadcast-Warnungen","th":"เริ่มแล้ว “7 วันอันตราย” (29 ธ.ค.–4 ม.ค.): ปภ. คุมเข้มทั่วไทย เมาแล้วขับซ้ำโทษคุกสูงสุด 2 ปี พร้อมแจ้งเตือน Cell Broadcast","en":"“Seven Dangerous Days” begin (29 Dec–4 Jan): DDPM on high alert with up to 2 years’ jail for repeat DUI and live Cell Broadcast warnings","ru":"Стартовали «Семь опасных дней» (29.12–4.01): DDPM в полной готовности — до 2 лет тюрьмы за повторное пьяное вождение и оповещения Cell Broadcast","zh":"“七天危险期”今日启动（12月29日至1月4日）：防灾厅高度戒备，累犯酒驾最高判2年并启用小区广播预警","fr":"Début des « Sept jours dangereux » (29 déc.–4 janv.) : DDPM en alerte maximale, jusqu’à 2 ans de prison pour récidive d’alcoolémie","es":"Arrancan los «Siete días peligrosos» (29 dic.–4 ene.): DDPM en alerta máxima con hasta 2 años de cárcel por alcoholemia reincidente","it":"Al via i «Sette giorni pericolosi» (29 dic.–4 gen.): DDPM in massima allerta, fino a 2 anni di carcere per guida in stato di ebbrezza recidiva e avvisi Cell Broadcast"}},{"id":"brk-17-samui-bus","kind":"breaking","severity":"warning","timestamp":"07:40 ICT","targetAnchor":"#article-samui-1","enabled":true,"texts":{"de":"Surat Thani: Doppeldecker-Touristenbus (45 Gäste Richtung Koh Samui) kommt auf Highway 41 von Fahrbahn ab – 11 Ausländer leicht verletzt","th":"สุราษฎร์ธานี: รถทัวร์สองชั้นบรรทุกนักท่องเที่ยว 45 คน มุ่งหน้าสมุยเสียหลักตกถนนสาย 41 อ.ท่าฉาง ต่างชาติเจ็บเล็กน้อย 11 ราย","en":"Surat Thani: Double-decker tour bus with 45 passengers bound for Koh Samui veers off Highway 41 in Tha Chang — 11 foreigners treated for minor injuries","ru":"Сураттхани: двухэтажный автобус с 45 туристами по пути на Самуи съехал с трассы 41 в Тхачанге — 11 иностранцев получили лёгкие травмы","zh":"素叻他尼：载有45名赴苏梅岛游客的双层巴士在41号公路偏离路面，11名外籍游客受轻伤送医","fr":"Surat Thani : un bus touristique à impériale (45 passagers vers Koh Samui) quitte la Highway 41 à Tha Chang — 11 étrangers légèrement blessés","es":"Surat Thani: un autobús turístico de dos pisos con 45 viajeros rumbo a Koh Samui se sale de la Highway 41 — 11 extranjeros con heridas leves","it":"Surat Thani: autobus turistico a due piani con 45 passeggeri diretti a Koh Samui esce di strada sulla Highway 41 — 11 stranieri feriti lievemente"}},{"id":"brk-17-set-rally","kind":"breaking","severity":"info","timestamp":"10:30 ICT","targetAnchor":"#article-nat-2","enabled":true,"texts":{"de":"Jahresend-Rallye in Bangkok: SET-Index springt um +1,06 % auf 1.484,52 Punkte – ab 30.12. senken PTT & Bangchak Sprit um 1 Baht/Liter","th":"ตลาดหุ้นไทยส่งท้ายปีคึกคัก: ดัชนี SET พุ่ง +1.06% แตะ 1,484.52 จุด ขณะที่ ปตท.–บางจากลดน้ำมันลิตรละ 1 บาทเริ่มพรุ่งนี้","en":"Bangkok year-end rally: SET Index jumps +1.06% to 1,484.52 as PTT & Bangchak cut nationwide fuel prices by 1 baht/litre from 30 Dec","ru":"Предновогоднее ралли в Бангкоке: индекс SET вырос на +1,06 % до 1 484,52 пункта, с 30.12 топливо PTT и Bangchak дешевле на 1 бат/л","zh":"曼谷股市年末反弹：SET指数大涨1.06%至1,484.52点，PTT与Bangchak明起全泰油价每升直降1泰铢","fr":"Rallye de fin d’année à Bangkok : l’indice SET bondit de +1,06 % à 1 484,52 pts tandis que les carburants baissent de 1 baht/l dès demain","es":"Repunte de fin de año en Bangkok: el índice SET sube +1,06 % hasta 1.484,52 puntos y mañana baja 1 baht/l el combustible","it":"Rally di fine anno a Bangkok: l’indice SET balza del +1,06 % a 1.484,52 punti e da domani PTT e Bangchak tagliano i carburanti di 1 baht/l"}}]} /* BREAKING_TICKER_JSON_END */,
};
