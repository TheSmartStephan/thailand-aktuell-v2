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
    photo_samui_3: "", // z. B. "img/photo_samui_3.jpg"
    photo_samui_4: "", // z. B. "img/photo_samui_4.jpg"
    photo_samui_5: "img/photo_samui_5.jpg", // z. B. "img/photo_samui_5.jpg"
    photo_chang_bay: "img/photo_chang_bay.jpg", // z. B. "img/photo_chang_bay.jpg"
    photo_chang_2: "img/photo_chang_2.jpg", // z. B. "img/photo_chang_2.jpg"
    photo_chang_3: "img/photo_chang_3.jpg", // z. B. "img/photo_chang_3.jpg"
    photo_chang_4: "", // z. B. "img/photo_chang_4.jpg"
    photo_chang_5: "", // z. B. "img/photo_chang_5.jpg"
    photo_phuket_traffic: "img/photo_phuket_traffic.jpg", // z. B. "img/photo_phuket_traffic.jpg"
    photo_phuket_2: "img/photo_phuket_2.jpg", // z. B. "img/photo_phuket_2.jpg"
    photo_phuket_3: "img/photo_phuket_3.jpg", // z. B. "img/photo_phuket_3.jpg"
    photo_phuket_4: "", // z. B. "img/photo_phuket_4.jpg"
    photo_phuket_5: "", // z. B. "img/photo_phuket_5.jpg"
    photo_cm_doitung: "img/photo_cm_doitung.jpg", // z. B. "img/photo_cm_doitung.jpg"
    photo_cm_2: "img/photo_cm_2.jpg", // z. B. "img/photo_cm_2.jpg"
    photo_cm_3: "", // z. B. "img/photo_cm_3.jpg"
    photo_cm_4: "", // z. B. "img/photo_cm_4.jpg"
    photo_cm_5: "", // z. B. "img/photo_cm_5.jpg"
    photo_isaan_expo: "img/photo_isaan_expo.jpg", // z. B. "img/photo_isaan_expo.jpg"
    photo_isaan_2: "img/photo_isaan_2.jpg", // z. B. "img/photo_isaan_2.jpg"
    photo_isaan_3: "", // z. B. "img/photo_isaan_3.jpg"
    photo_isaan_4: "", // z. B. "img/photo_isaan_4.jpg"
    photo_isaan_5: "img/photo_isaan_5.jpg", // z. B. "img/photo_isaan_5.jpg"
  },
  // Video-Link für die Rubrik THAILAND ÜBERREGIONAL (YouTube, Vimeo oder MP4-Datei)
  videoUrl: "img/video_ueberregional.mp4",
  // Redaktionelle Eilmeldungen & Unwetter-Ticker-Konfiguration für alle 8 Sprachausgaben
  breakingTicker: /* BREAKING_TICKER_JSON_START */ {"enabled":false,"includeWeatherAlerts":true,"speedSeconds":44,"items":[{"id":"brk-21-mfa-warroom","kind":"breaking","severity":"urgent","timestamp":"08:15 ICT","targetAnchor":"#article-nat-1","enabled":true,"texts":{"de":"Nahost-Eskalation: Thailands Außenministerium aktiviert „War Room“ für über 76.000 Thais in Israel und Iran – bisher keine thailändischen Opfer, einzelne Flugstreichungen ab Bangkok","th":"ตะวันออกกลางตึงเครียด: กระทรวงการต่างประเทศตั้ง “วอร์รูม” ติดตามคนไทยกว่า 76,000 คนในอิสราเอลและอิหร่าน ยังไม่มีรายงานผู้บาดเจ็บ เที่ยวบินบางสายการบินปรับตาราง","en":"Middle East escalation: Thailand’s Foreign Ministry activates emergency war room for 76,000+ Thais in Israel and Iran — no Thai casualties reported; select flights disrupted","ru":"Эскалация на Ближнем Востоке: МИД Таиланда открыл оперативный штаб для 76 000+ граждан в Израиле и Иране — пострадавших среди тайцев нет, часть рейсов отменена","zh":"中东局势升级：泰国外交部启动应急指挥室追踪以色列及伊朗7.6万余名泰籍公民，暂无泰籍伤亡，部分中东航线受影响","fr":"Escalade au Moyen-Orient : Bangkok active une cellule de crise pour plus de 76 000 Thaïlandais en Israël et en Iran — aucune victime thaïlandaise signalée","es":"Escalada en Oriente Medio: Tailandia activa una sala de crisis para más de 76.000 ciudadanos en Israel e Irán — sin víctimas tailandesas, vuelos afectados","it":"Escalation in Medio Oriente: il ministero degli Esteri attiva la sala crisi per oltre 76.000 thailandesi in Israele e Iran — nessuna vittima, alcuni voli cancellati"}},{"id":"brk-21-seven-days-day4","kind":"breaking","severity":"warning","timestamp":"08:45 ICT","targetAnchor":"#article-nat-2","enabled":true,"texts":{"de":"„Sieben gefährliche Tage“ – Viertagesbilanz (29.12.–01.01.): 762 Unfälle (−23,6 %), 710 Verletzte, 165 Tote – Rückreise-Stau auf M6 und Mittraphap","th":"สรุป 4 วัน “7 วันอันตราย” (29 ธ.ค.–1 ม.ค.): อุบัติเหตุ 762 ครั้ง (−23.6%) บาดเจ็บ 710 เสียชีวิต 165 ราย – รถขากลับแน่น M6 และมิตรภาพ","en":"“Seven Dangerous Days” 4-day toll (29 Dec–1 Jan): 762 crashes (−23.6%), 710 injured, 165 deaths — heavy Jan 2 return gridlock on M6 & Mittraphap","ru":"Итоги 4 дней «Семи опасных дней» (29 дек.–1 янв.): 762 ДТП (−23,6 %), 710 раненых, 165 погибших — пробки на M6 и Миттрапхап","zh":"“七天危险期”四日统计（12月29日–1月1日）：事故762起（降23.6%）、伤710人、亡165人——M6与友谊公路返程拥堵","fr":"Bilan 4 jours des « Sept Jours Dangereux » (29 déc.–1er janv.) : 762 accidents (−23,6 %), 710 blessés, 165 morts — bouchons sur M6 et Mittraphap","es":"Balance de 4 días de los «Siete Días Peligrosos» (29 dic.–1 ene.): 762 accidentes (−23,6 %), 710 heridos, 165 fallecidos — atascos en M6 y Mittraphap","it":"Bilancio di 4 giorni dei «Sette giorni pericolosi» (29 dic.–1° gen.): 762 incidenti (−23,6 %), 710 feriti, 165 vittime — code su M6 e Mittraphap"}},{"id":"brk-21-cold-surge-gulf","kind":"breaking","severity":"info","timestamp":"09:10 ICT","targetAnchor":"#article-nat-5","enabled":true,"texts":{"de":"Kaltfront erreicht Thailand: −2 bis −4 °C im Isaan, frischer Wind klärt Bangkoks Luft, rote Flaggen in Pattaya & 95 % Regenwarnung für Koh Samui","th":"ลมหนาวแผ่ถึงไทยแล้ว: อีสานลดฮวบ 2–4 °C ลมแรงช่วยไล่ฝุ่น กทม. พัทยาปักธงแดงคลื่นแรง และสมุยเตือนฝน 95%","en":"Cold surge arrives: Isaan drops 2–4 °C, brisk winds clear Bangkok smog, Pattaya raises red sea flags, and Koh Samui faces 95% monsoon rain","ru":"Холодный фронт пришёл в Таиланд: в Исане −2…−4 °C, ветер очистил Бангкок, в Паттайе красные флаги, на Самуи ливни (95 %)","zh":"冷锋抵达泰国：伊桑骤降2–4 °C、清风吹散曼谷雾霾、芭堤雅挂海况红旗、苏梅岛发布95%降雨预警","fr":"Vague fraîche sur la Thaïlande : −2 à −4 °C en Isaan, air purifié à Bangkok, drapeaux rouges à Pattaya et alerte pluie (95 %) à Koh Samui","es":"Llega el frente frío: Isaan baja 2–4 °C, el viento despeja Bangkok, banderas rojas en Pattaya y alerta de lluvia (95 %) en Koh Samui","it":"Arriva il fronte freddo: Isaan a −2/-4 °C, vento pulisce Bangkok, bandiere rosse a Pattaya e allerta pioggia (95 %) a Koh Samui"}}]} /* BREAKING_TICKER_JSON_END */,
};
