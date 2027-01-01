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
    photo_samui_5: "img/photo_samui_5.jpg", // z. B. "img/photo_samui_5.jpg"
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
    photo_isaan_2: "", // z. B. "img/photo_isaan_2.jpg"
    photo_isaan_3: "", // z. B. "img/photo_isaan_3.jpg"
    photo_isaan_4: "", // z. B. "img/photo_isaan_4.jpg"
    photo_isaan_5: "", // z. B. "img/photo_isaan_5.jpg"
  },
  // Video-Link für die Rubrik THAILAND ÜBERREGIONAL (YouTube, Vimeo oder MP4-Datei)
  videoUrl: "img/video_ueberregional.mp4",
  // Redaktionelle Eilmeldungen & Unwetter-Ticker-Konfiguration für alle 8 Sprachausgaben
  breakingTicker: /* BREAKING_TICKER_JSON_START */ {"enabled":false,"includeWeatherAlerts":true,"speedSeconds":44,"items":[{"id":"brk-19-pm25-bkk","kind":"breaking","severity":"urgent","timestamp":"07:00 ICT","targetAnchor":"#article-bkk-1","enabled":true,"texts":{"de":"Smog-Alarm am Silvestermorgen: Alle 50 Bezirke Bangkoks über PM2,5-Grenzwert (Schnitt 58,6 µg/m³, Pathum Wan 75,3 µg/m³) – BMA empfiehlt N95-Masken beim Countdown","th":"เตือนภัยฝุ่นพิษเช้าวันสิ้นปี: กทม. ครบทั้ง 50 เขตค่า PM2.5 เกินมาตรฐาน (เฉลี่ย 58.6 มคก./ลบ.ม. ปทุมวันพุ่ง 75.3 สีแดง) – กทม. แนะสวมหน้ากาก N95 เที่ยวเคานต์ดาวน์","en":"NYE smog alert: All 50 Bangkok districts exceed safe PM2.5 limit (58.6 µg/m³ avg, Pathum Wan red zone at 75.3 µg/m³) — BMA urges N95 masks for outdoor countdowns","ru":"Смог утром 31 декабря: во всех 50 районах Бангкока превышен порог PM2.5 (среднее 58,6 мкг/м³, Патхумван — 75,3 мкг/м³); власти советуют маски N95 на празднике","zh":"跨年晨间雾霾警报：曼谷全部50区PM2.5超标（均值58.6微克/立方米，巴吞旺达75.3红色警戒）——市政府呼吁跨年佩戴N95口罩","fr":"Alerte smog du Réveillon : les 50 districts de Bangkok dépassent le seuil PM2,5 (moy. 58,6 µg/m³, Pathum Wan en zone rouge à 75,3) — masques N95 conseillés","es":"Alerta por smog en Nochevieja: los 50 distritos de Bangkok superan el límite PM2,5 (media 58,6 µg/m³, Pathum Wan en zona roja con 75,3) — se recomiendan mascarillas N95","it":"Allerta smog a San Silvestro: tutti i 50 distretti di Bangkok oltre la soglia PM2,5 (media 58,6 µg/m³, Pathum Wan in zona rossa a 75,3) — consigliate mascherine N95"}},{"id":"brk-19-seven-days","kind":"breaking","severity":"warning","timestamp":"09:15 ICT","targetAnchor":"#article-nat-1","enabled":true,"texts":{"de":"„Sieben gefährliche Tage“ – Zweitagesbilanz (29.–30.12.): 341 Unfälle, 333 Verletzte, 60 Tote – BTS, MRT & 74 Buslinien fahren in Bangkok bis 02:45 Uhr","th":"สรุป 2 วัน “7 วันอันตราย” (29–30 ธ.ค.): เกิดอุบัติเหตุ 341 ครั้ง บาดเจ็บ 333 ราย เสียชีวิต 60 ราย – BTS, MRT และรถเมล์ ขสมก. 74 สายขยายเวลาถึง 02.45 น.","en":"“Seven Dangerous Days” 2-day toll (29–30 Dec): 341 crashes, 333 injured, 60 dead — Bangkok BTS, MRT & 74 BMTA bus routes extended until 02:00–02:45 AM","ru":"Итоги 2 дней «Семи опасных дней» (29–30 дек.): 341 ДТП, 333 раненых, 60 погибших — BTS, MRT и 74 автобуса Бангкока продлены до 02:45","zh":"“七天危险期”前两日统计（12月29-30日）：事故341起、伤333人、亡60人；曼谷BTS、MRT及74路公交延长运营至凌晨2:45","fr":"Bilan 2 jours des « Sept Jours Dangereux » (29–30 déc.) : 341 accidents, 333 blessés, 60 morts — BTS, MRT et 74 lignes de bus prolongés jusqu’à 2h45 à Bangkok","es":"Balance de 2 días de los «Siete Días Peligrosos» (29–30 dic.): 341 accidentes, 333 heridos y 60 fallecidos — BTS, MRT y 74 líneas de bus amplían hasta las 02:45 en Bangkok","it":"Bilancio di 2 giorni dei «Sette giorni pericolosi» (29–30 dic.): 341 incidenti, 333 feriti e 60 vittime — BTS, MRT e 74 linee bus estesi fino alle 02:45 a Bangkok"}},{"id":"brk-19-phuket-mahan","kind":"breaking","severity":"info","timestamp":"10:30 ICT","targetAnchor":"#article-phuket-1","enabled":true,"texts":{"de":"Diplomatisches Tauziehen in Phuket: Nach Annullierung eines Mahan-Air-Flugs nach Teheran gerät Thailand zwischen US-Sanktionsdruck und iranische Entschädigungsforderungen","th":"ปมการทูตภูเก็ต: ยกเลิกเที่ยวบิน Mahan Air ภูเก็ต–เตหะราน ทำผู้โดยสารเกือบ 300 คนตกค้าง ท่ามกลางแรงกดดันมาตรการคว่ำบาตรสหรัฐฯ และข้อเรียกร้องจากอิหร่าน","en":"Phuket diplomatic row: Grounded Mahan Air Phuket–Tehran flight strands nearly 300 passengers amid US IRGC sanctions pressure and Iranian compensation demands","ru":"Дипломатический спор на Пхукете: отмена рейса Mahan Air в Тегеран оставила почти 300 пассажиров на острове между давлением США и требованиями Ирана","zh":"普吉外交风波：马汉航空飞往德黑兰航班取消致近300名旅客滞留，泰国面临美方制裁施压与伊朗索赔要求","fr":"Tensions diplomatiques à Phuket : l’annulation d’un vol Mahan Air vers Téhéran bloque près de 300 passagers entre sanctions américaines et demandes iraniennes","es":"Pulso diplomático en Phuket: la cancelación de un vuelo de Mahan Air a Teherán deja varados a casi 300 pasajeros entre sanciones de EE. UU. y reclamos de Irán","it":"Caso diplomatico a Phuket: cancellato un volo Mahan Air per Teheran con quasi 300 passeggeri bloccati, tra pressioni USA sulle sanzioni e richieste iraniane"}}]} /* BREAKING_TICKER_JSON_END */,
};
