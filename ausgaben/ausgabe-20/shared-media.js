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
    photo_samui_4: "img/photo_samui_4.jpg", // z. B. "img/photo_samui_4.jpg"
    photo_samui_5: "", // z. B. "img/photo_samui_5.jpg"
    photo_chang_bay: "img/photo_chang_bay.jpg", // z. B. "img/photo_chang_bay.jpg"
    photo_chang_2: "img/photo_chang_2.jpg", // z. B. "img/photo_chang_2.jpg"
    photo_chang_3: "", // z. B. "img/photo_chang_3.jpg"
    photo_chang_4: "img/photo_chang_4.jpg", // z. B. "img/photo_chang_4.jpg"
    photo_chang_5: "", // z. B. "img/photo_chang_5.jpg"
    photo_phuket_traffic: "img/photo_phuket_traffic.jpg", // z. B. "img/photo_phuket_traffic.jpg"
    photo_phuket_2: "img/photo_phuket_2.jpg", // z. B. "img/photo_phuket_2.jpg"
    photo_phuket_3: "", // z. B. "img/photo_phuket_3.jpg"
    photo_phuket_4: "img/photo_phuket_4.jpg", // z. B. "img/photo_phuket_4.jpg"
    photo_phuket_5: "", // z. B. "img/photo_phuket_5.jpg"
    photo_cm_doitung: "img/photo_cm_doitung.jpg", // z. B. "img/photo_cm_doitung.jpg"
    photo_cm_2: "img/photo_cm_2.jpg", // z. B. "img/photo_cm_2.jpg"
    photo_cm_3: "", // z. B. "img/photo_cm_3.jpg"
    photo_cm_4: "img/photo_cm_4.jpg", // z. B. "img/photo_cm_4.jpg"
    photo_cm_5: "", // z. B. "img/photo_cm_5.jpg"
    photo_isaan_expo: "img/photo_isaan_expo.jpg", // z. B. "img/photo_isaan_expo.jpg"
    photo_isaan_2: "img/photo_isaan_2.jpg", // z. B. "img/photo_isaan_2.jpg"
    photo_isaan_3: "", // z. B. "img/photo_isaan_3.jpg"
    photo_isaan_4: "", // z. B. "img/photo_isaan_4.jpg"
    photo_isaan_5: "", // z. B. "img/photo_isaan_5.jpg"
  },
  // Video-Link für die Rubrik THAILAND ÜBERREGIONAL (YouTube, Vimeo oder MP4-Datei)
  videoUrl: "img/video_ueberregional.mp4",
  // Redaktionelle Eilmeldungen & Unwetter-Ticker-Konfiguration für alle 8 Sprachausgaben
  breakingTicker: /* BREAKING_TICKER_JSON_START */ {"enabled":false,"includeWeatherAlerts":true,"speedSeconds":44,"items":[{"id":"brk-20-seven-days-day3","kind":"breaking","severity":"urgent","timestamp":"08:30 ICT","targetAnchor":"#article-nat-2","enabled":true,"texts":{"de":"„Sieben gefährliche Tage“ – Dreitagesbilanz (29.–31.12.): 532 Unfälle, 502 Verletzte und 109 Tote landesweit – Polizei verschärft Kontrollen zur Rückreisewelle","th":"สรุป 3 วัน “7 วันอันตราย” (29–31 ธ.ค.): เกิดอุบัติเหตุ 532 ครั้ง บาดเจ็บ 502 ราย เสียชีวิต 109 ราย – ตำรวจคุมเข้มความเร็วและเมาแล้วขับรับคลื่นเดินทางกลับ","en":"“Seven Dangerous Days” 3-day toll (29–31 Dec): 532 road crashes, 502 injured, and 109 deaths nationwide — police step up highway checks ahead of return rush","ru":"Итоги 3 дней «Семи опасных дней» (29–31 дек.): 532 ДТП, 502 раненых и 109 погибших по стране — полиция усилила контроль перед волной возвращений","zh":"“七天危险期”前三日统计（12月29–31日）：全国事故532起、伤502人、亡109人——警方在返程高峰前强化路检","fr":"Bilan 3 jours des « Sept Jours Dangereux » (29–31 déc.) : 532 accidents, 502 blessés et 109 morts — contrôles renforcés avant la vague des retours","es":"Balance de 3 días de los «Siete Días Peligrosos» (29–31 dic.): 532 accidentes, 502 heridos y 109 fallecidos — controles reforzados antes del retorno","it":"Bilancio di 3 giorni dei «Sette giorni pericolosi» (29–31 dic.): 532 incidenti, 502 feriti e 109 vittime — controlli rafforzati per i rientri"}},{"id":"brk-20-phuket-karon","kind":"breaking","severity":"warning","timestamp":"07:45 ICT","targetAnchor":"#article-phuket-1","enabled":true,"texts":{"de":"Feuerwerks-Tragödie am Karon Beach auf Phuket: 35-jähriger Thailänder stirbt durch fehlgezündeten Großfeuerwerkskörper, eine weitere Person schwer verletzt","th":"สลดหาดกะรน ภูเก็ต: พลุขนาดใหญ่ระเบิดผิดพลาดคืนเคาท์ดาวน์ คร่าชีวิตชายไทยวัย 35 ปีทันที และบาดเจ็บสาหัสอีก 1 ราย","en":"Karon Beach firework tragedy in Phuket: 35-year-old Thai man killed and another critically injured after celebratory firework malfunctions at midnight","ru":"Трагедия с фейерверком на пляже Карон (Пхукет): 35-летний таец погиб, ещё один человек тяжело ранен в новогоднюю ночь","zh":"普吉岛卡伦海滩跨年烟花悲剧：大型烟花故障爆炸致一名35岁泰国男子当场身亡、另一人重伤","fr":"Drame pyrotechnique à Karon Beach (Phuket) : un Thaïlandais de 35 ans tué et une autre personne grièvement blessée à minuit","es":"Tragedia pirotécnica en Karon Beach (Phuket): muere un tailandés de 35 años y otra persona resulta herida grave en la celebración de medianoche","it":"Tragedia pirotecnica a Karon Beach (Phuket): morto un thailandese di 35 anni e un altro ferito gravemente a mezzanotte"}},{"id":"brk-20-new-laws","kind":"breaking","severity":"info","timestamp":"09:15 ICT","targetAnchor":"#article-nat-3","enabled":true,"texts":{"de":"Neue Gesetze ab 1. Januar 2027: E-Auto-Importsteuer steigt auf bis zu 35 %, digitales Cannabis-Exportportal startet – ab 2. Januar kündigt TMD Kälteschub (−2 bis −4 °C) an","th":"กฎหมายใหม่มีผล 1 ม.ค. 2027: ภาษีสรรพสามิต EV นำเข้าพุ่งสูงสุด 35% เปิดระบบส่งออกกัญชาดิจิทัล – กรมอุตุฯ เตือน 2–5 ม.ค. อุณหภูมิลดฮวบ 2–4 °C","en":"New Jan 1, 2027 rules: Imported EV excise tax rises up to 35% and digital cannabis export portal launches — TMD alerts for 2–4 °C cold surge from Jan 2","ru":"Новые законы с 1 января 2027: акциз на импортные электромобили вырос до 35 %, запущен цифровой портал экспорта каннабиса — со 2 января похолодание на 2–4 °C","zh":"2027年1月1日新规生效：进口电动车消费税最高涨至35%、医疗大麻数字出口平台上线；气象局预警1月2日起降温2–4 °C","fr":"Nouvelles lois au 1er janvier 2027 : taxe sur les véhicules électriques importés jusqu’à 35 %, portail numérique cannabis — vague fraîche (−2 à −4 °C) dès le 2 janv.","es":"Nuevas normas del 1 de enero de 2027: el impuesto a vehículos eléctricos importados sube al 35 % y arranca el portal digital de cannabis — frente frío desde el 2 ene.","it":"Nuove norme dal 1° gennaio 2027: accisa sulle auto elettriche importate fino al 35 % e portale digitale cannabis — ondata fresca (−2/4 °C) dal 2 gen."}}]} /* BREAKING_TICKER_JSON_END */,
};
