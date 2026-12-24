import type { NewspaperEdition } from '../types';

export const EDITION_DE: NewspaperEdition = {
  lang: 'de',
  metaTitle: 'THAILAND AKTUELL — Ausgabe Nr. 12 · Donnerstag, 24. Dezember 2026',
  metaDescription:
    'THAILAND AKTUELL, Ausgabe Nr. 12 vom 24. Dezember 2026 — Chefredakteur: Stephan Schmidt. Unabhängige deutschsprachige digitale Tageszeitung für Thailand.',
  ui: {
    mastheadTitle: 'THAILAND AKTUELL',
    mastheadSubtitle: 'UNABHÄNGIGE DIGITALE TAGESZEITUNG FÜR DAS KÖNIGREICH',
    issueLine: 'Ausgabe Nr. 12 · 1. Jahrgang',
    editorInChiefLine: 'Chefredakteur: Stephan Schmidt',
    dateLine: 'Donnerstag, 24. Dezember 2026 · Bangkok / Hannover',
    regionsBar: 'ÜBERREGIONAL · BANGKOK · PATTAYA · KOH SAMUI · KOH CHANG · PHUKET · CHIANG MAI · ISAAN',
    languageBarLabel: 'Sprachausgabe wählen',
    printPdfButton: 'Drucken / PDF',
    exportHtmlButton: 'HTML speichern',
    exportAllButton: 'Alle 7 HTML-Dateien',
    marketsHeading: 'Börse, Devisen & Rohstoffe',
    marketsSubheading: 'Richtwerte Bangkok · Stand 24.12.2026 (SET, BOT, GTA, EPPO)',
    stockSectionLabel: 'Thailändische Börse',
    fxSectionLabel: 'Wechselkurse (Baht)',
    commoditiesSectionLabel: 'Gold & Rohöl',
    fuelSectionLabel: 'Kraftstoffe (Bangkok)',
    frontWeatherHeading: 'Wetter in Thailand',
    frontWeatherSubheading: 'Übersicht der klassischen Regionen · 24.–26. Dezember 2026',
    forecastLabel: '3-Tage-Vorhersage',
    cartoonHeading: 'Karikatur des Tages',
    cartoonTitle: '„18 Grad: Daunenjacke raus, Eistee rein!“ — Thailands liebste Winter-Kältewelle',
    cartoonCaption:
      'Während am Doi Inthanon bei minus einem Grad echter Raureif glitzert und ab dem 27. Dezember die nächste Kaltluftfront droht, läuft in Chiang Mai das vertraute Dezember-Schauspiel: Einheimische greifen bei 18 Grad beherzt zu Daunenparka, Pudelmütze und Eistee – daneben grübelt der europäische Gast in kurzen Hosen.',
    aiGeneratedCredit: 'KI-generierte Abbildung',
    photoPlaceholderBadge: 'Bild-Platzhalter · Nano Banana 3',
    nanoBananaPromptLabel: 'Englischer Bild-Prompt für Nano Banana 3:',
    copyPromptLabel: 'Prompt kopieren',
    copiedPromptLabel: 'Kopiert',
    insertPhotoLabel: 'Foto einfügen',
    replacePhotoLabel: 'Ersetzen',
    removePhotoLabel: 'Entfernen',
    masterSyncHint: 'Einmal in der deutschen Ausgabe eingefügt – erscheint automatisch in allen 7 Sprachausgaben.',
    goToGermanMasterLabel: 'In deutscher Ausgabe einfügen',
    photoModalTitle: 'Redaktionsfoto einfügen (alle 7 Ausgaben)',
    photoModalUploadTab: 'Bilddatei hochladen',
    photoModalUrlTab: 'Bild-URL einfügen',
    photoModalUrlPlaceholder: 'https://... oder /images/mein-foto.jpg',
    photoModalSave: 'Übernehmen & Prompt ausblenden',
    photoModalCancel: 'Abbrechen',
    photoModalHint:
      'Sobald Sie das Bild übernehmen, verschwindet der Nano-Banana-3-Prompt und das Foto erscheint sofort in allen sieben Sprachausgaben.',
    videoHeading: 'Video-Reportage der Redaktion',
    videoPlaceholderTitle: 'Platzhalter für eingebettetes Video (Thailand Überregional)',
    videoPlaceholderDesc:
      'Fügen Sie hier eine YouTube-, Vimeo- oder MP4-URL ein, um einen tagesaktuellen Videobeitrag zur Ausgabe Nr. 12 direkt in der überregionalen Rubrik anzuzeigen.',
    videoCaption:
      'Redaktioneller Video-Einblick zur Festnahme von „Gun Jompalang“, Bangkoks Feinstaub-Alarm zu Heiligabend und dem zweiten Raureif auf dem Doi Inthanon.',
    videoInsertButton: 'Video-URL einbinden',
    videoRemoveButton: 'Video entfernen',
    videoUrlPlaceholder: 'https://www.youtube.com/watch?v=... oder https://.../video.mp4',
    impressumHeading: 'Impressum & Rechtliche Hinweise',
    impressumAiNotice:
      'Die Beiträge auf dieser Seite werden mithilfe künstlicher Intelligenz erstellt und vor der Veröffentlichung redaktionell geprüft.',
    impressumLegalIntro: 'Angaben gemäß § 5 DDG und inhaltlich verantwortlich gemäß § 18 Abs. 2 MStV:',
    impressumResponsibleLabel: 'Chefredaktion & Herausgeber',
    impressumContactLabel: 'Kontakt',
    impressumDisclaimerTitle: 'Haftungsausschluss & Quellenhinweis',
    impressumDisclaimerText:
      'Alle Meldungen werden tagesaktuell aus öffentlich zugänglichen thailändischen und internationalen Nachrichtenquellen recherchiert, eigenständig zusammengefasst und vor Veröffentlichung redaktionell geprüft. Für Kursangaben, Wechselkurse, Kraftstoffpreise und Wetterprognosen wird trotz größter Sorgfalt keine Gewähr übernommen. Externe Verlinkungen liegen außerhalb unseres Verantwortungsbereichs.',
    impressumCopyrightTitle: 'Urheberrecht & Bildkennzeichnung',
    impressumCopyrightText:
      'Die eigenständig verfassten Texte und das Layout unterliegen dem Urheberrecht. Sämtliche redaktionellen Illustrationen und KI-generierten Abbildungen sind in der jeweiligen Bildunterschrift unaufdringlich als KI-generiert gekennzeichnet.',
    backToTopLabel: 'Nach oben',
    editionsLinkedNote:
      'Ausgabe Nr. 12 · Verknüpfte HTML-Ausgaben: de.html · th.html · en.html · ru.html · zh.html · fr.html · es.html',
  },
  frontWeatherCities: [
    { city: 'Bangkok', highC: 33, lowC: 23, conditionKey: 'partly-cloudy', conditionText: 'Morgennebel, PM2.5 in 23 Bezirken' },
    { city: 'Pattaya', highC: 31, lowC: 23, conditionKey: 'sun', conditionText: 'Sonnig, klare Weihnachtsluft' },
    { city: 'Hua Hin', highC: 30, lowC: 22, conditionKey: 'partly-cloudy', conditionText: 'Windig, überwiegend freundlich' },
    { city: 'Phuket', highC: 32, lowC: 25, conditionKey: 'partly-cloudy', conditionText: 'Heiter, vereinzelte Schauer' },
    { city: 'Krabi', highC: 32, lowC: 24, conditionKey: 'sun', conditionText: 'Sonnig-warm, ruhige See' },
    { city: 'Koh Samui', highC: 27, lowC: 24, conditionKey: 'rain', conditionText: 'Monsun-Schauer, Wellen 2–3 m' },
    { city: 'Koh Chang', highC: 31, lowC: 23, conditionKey: 'sun', conditionText: 'Sonnig, frische Ostbrise' },
    { city: 'Hat Yai', highC: 29, lowC: 23, conditionKey: 'rain', conditionText: 'Kräftige Schauer, 6 Südprovinzen' },
    { city: 'Chiang Mai', highC: 29, lowC: 16, conditionKey: 'cool-clear', conditionText: 'Kühl, −1 °C Raureif am Doi Inthanon' },
    { city: 'Chiang Rai', highC: 27, lowC: 13, conditionKey: 'cool-clear', conditionText: 'Klar & frostig auf den Gipfeln' },
    { city: 'Isaan (Korat)', highC: 28, lowC: 15, conditionKey: 'cool-clear', conditionText: 'Frisch, ab 27.12. minus 3–7 °C' },
    { city: 'Khon Kaen', highC: 28, lowC: 14, conditionKey: 'cool-clear', conditionText: 'Trocken-kühl, Kältefront naht' },
  ],
  rubrics: [
    // =========================================================================
    // 1. THAILAND ÜBERREGIONAL
    // =========================================================================
    {
      id: 'ueberregional',
      title: 'THAILAND ÜBERREGIONAL',
      subtitle: 'Justiz, Handel, Wirtschaft, Sicherheit und Feiertags-Wetter',
      editionPage: 'Seite 1–2',
      includeVideoPlaceholder: true,
      weather: {
        regionKey: 'national',
        regionName: 'Landesweiter Trend (TMD)',
        currentC: 31,
        summary:
          'Das Thailändische Meteorologische Amt (TMD) meldet an Heiligabend eine kurze Atempause mit leichtem Morgennebel in Zentralthailand und Gewitterschauern in sechs Südprovinzen. Ab dem 27. bis 30. Dezember drückt jedoch eine kräftige chinesische Kaltluftfront die Temperaturen im Isaan um drei bis sieben Grad und im Norden sowie um Bangkok um zwei bis fünf Grad nach unten.',
        days: [
          { dayLabel: 'Do 24.12.', conditionKey: 'partly-cloudy', conditionText: 'Morgennebel, im Süden Schauer', highC: 31, lowC: 16, rainPct: 20 },
          { dayLabel: 'Fr 25.12.', conditionKey: 'sun', conditionText: 'Freundlicher 1. Weihnachtstag', highC: 31, lowC: 15, rainPct: 15 },
          { dayLabel: 'Sa 26.12.', conditionKey: 'cool-clear', conditionText: 'Auffrischender Wind vor Kältefront', highC: 30, lowC: 14, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'nat-1',
          kicker: 'Justiz & Medien-Eklat',
          headline: '46 Millionen Baht eingefroren: DSI und CIB nehmen Star-Influencer „Gun Jompalang“ in Bangkok fest',
          subheadline:
            'Sonderermittler schlagen im Stadtteil Pinklao zu – dem landesweit bekannten Spenden-Aktivisten drohen Anklagen wegen Betrugs, Geldwäsche und Computerkriminalität',
          location: 'Bangkok',
          byline: 'Von unserer Politik- und Justizredaktion',
          spanTwoColumns: true,
          photoSlotId: 'photo_nat_cremation',
          photoCaption: 'Schwerer Schlag gegen einen Social-Media-Star: Beamte von DSI und Central Investigation Bureau prüfen Geldströme in Millionenhöhe.',
          pullQuote:
            '„Wer jahrelang vor laufender Kamera Moral predigt, schaut plötzlich sehr still, wenn der Kontostand von 46 Millionen Baht unter gerichtlichem Siegel liegt.“',
          paragraphs: [
            'Kurz vor Heiligabend hat ein prominenter Polizeizugriff die thailändische Öffentlichkeit aus der Feiertagsruhe gerissen. Beamte des Department of Special Investigation (DSI) und des Central Investigation Bureau (CIB) nahmen im Bangkoker Stadtteil Pinklao den landesweit bekannten Social-Media-Influencer und Spenden-Aktivisten Kanthas Pongpaiboonwet, besser bekannt als „Gun Jompalang“, fest. Wie The Nation und die Bangkok Post berichten, ging der Verhaftung das Einfrieren von rund 46 Millionen Baht auf verknüpften Bankkonten voraus. Auf dem Haftbefehl stehen schwerwiegende Vorwürfe, darunter gewerbsmäßiger Betrug gegenüber der Öffentlichkeit, Geldwäsche sowie Verstöße gegen das thailändische Computerkriminalitätsgesetz.',
            'Über Jahre hatte sich der reichweitenstarke Internet-Helfer als unerschrockener Kämpfer für Betrugsopfer, Benachteiligte und spektakuläre Hilfsaktionen inszeniert – meist flankiert von Livestreams, blitzenden Smartphones und dankbaren Spendenaufrufen. Gerade weil Millionen Follower seine Kampagnen mit kleineren und größeren Überweisungen unterstützten, trifft die aktuelle Wende einen empfindlichen Nerv im Königreich. Die Sonderermittler werten nun detaillierte Buchungslisten, Überweisungswege und digitale Kommunikationsdaten aus, um zu klären, welche Gelder tatsächlich Bedürftigen zugutekamen und welche Summen möglicherweise versickerten oder zweckentfremdet wurden. Weitere Zeugen aus dem Umfeld seiner Initiativen sollen bereits zwischen den Feiertagen vorgeladen werden.',
            'In sozialen Netzwerken sorgt der Fall längst für erhitzte Grundsatzdebatten über das unregulierte Geschäft mit Online-Spendenkonten. Verbraucherschützer fordern seit Monaten verbindliche Transparenzregeln für private Hilfsfonds, die per QR-Code binnen Stunden Millionenbeträge einsammeln, ohne jemals eine unabhängige Prüfung vorlegen zu müssen. Für den festgenommenen Aktivisten gilt selbstverständlich die Unschuldsvermutung bis zu einem rechtskräftigen Urteil. Doch die Zeiten, in denen ein charismatisches Handyvideo als Ersatz für eine saubere Kassenprüfung durchging, dürften in Thailand vorerst vorbei sein.',
          ],
        },
        {
          id: 'nat-2',
          kicker: 'Außenhandel & Konjunktur',
          headline: 'Gegenwind für Washingtons Zölle: Thailand fordert bis 5. Januar Ausnahmen für sieben Produktgruppen',
          subheadline:
            'Handelsministerin Suphajee Suthumpun weist US-Überkapazitäts-Vorwürfe zurück, während die Zentralbank den Leitzins bei 1,00 Prozent hält und auf 2,4 Prozent Wachstum setzt',
          location: 'Bangkok',
          byline: 'Von unserer Wirtschaftsredaktion',
          photoSlotId: 'photo_nat_tourism_fee',
          photoCaption: 'Export-Nervosität zum Jahresende: Bangkoks Handelsstrategen ringen mit Washington um gezielte Zollausnahmen für zentrale Warengruppen.',
          paragraphs: [
            'Während weite Teile der westlichen Welt bereits Geschenkpapier rascheln lassen, laufen im thailändischen Handelsministerium noch einmal die Drucker heiß. Wie The Thaiger berichtet, will Bangkok bis spätestens 5. Januar 2027 eine formelle Stellungnahme in Washington einreichen, um US-Vorwürfe angeblicher industrieller Überkapazitäten zu entkräften. Handelsministerin Suphajee Suthumpun betonte, dass die Regierung gezielte Zollausnahmen für sechs bis sieben strategisch wichtige thailändische Produktgruppen beantrage. Parallel dazu unterziehen Juristen beider Seiten einen Vertragsentwurf der abschließenden rechtlichen Feinschliff-Prüfung, damit thailändische Exporteure im neuen Jahr nicht zwischen geopolitischen Fronten zerrieben werden.',
            'Rückenwind für das vorsichtige Konjunktur-Selbstbewusstsein lieferte kurz zuvor die Bank of Thailand. Auf ihrer letzten geldpolitischen Sitzung des Jahres ließ die Zentralbank den Leitzins unverändert bei 1,00 Prozent und hob gleichzeitig ihre Wachstumsprognose für das Jahr 2027 auf solide 2,4 Prozent an. Im Finanzministerium prüft man derweil laut Thai Enquirer bereits das nächste steuerliche Konsum-Feuerwerk für den Jahresauftakt. Eine Neuauflage bewährter Steuerabzugsprogramme nach dem Muster von „Shop Dee Mee Khuen“ oder „Easy E-Receipt“ soll Bürger im ersten Quartal 2027 mit steuerlich absetzbaren Einkäufen zurück in Läden, Restaurants und Hotels locken.',
            'An der Börse in Bangkok sorgte diese Mischung aus Zinsstabilität und Stimulus-Fantasie am Donnerstag für freundlich grüne Vorzeichen. Der Leitindex SET kletterte auf 1.459,25 Punkte (+0,32 Prozent), während der Baht gegenüber dem Euro auf 36,35 Baht und zum US-Dollar auf 34,01 Baht weiter fest tendierte. Ein Barrel Brent-Rohöl gab hingegen spürbar auf 90,15 US-Dollar nach, und thailändisches Barrengold (96,5 Prozent) korrigierte auf 58.550 Baht je Baht-Gewicht. Zwischen Washingtoner Zollbriefen und bangkoker Steuerbonbons versucht das Königreich also geschickt, Exportkühlung durch heimische Kauflust auszugleichen.',
          ],
        },
        {
          id: 'nat-3',
          kicker: 'Zoll & Einreise',
          headline: '66.800 Euro ungemeldet im Gepäck: Zoll am Flughafen Suvarnabhumi beschlagnahmt 2,51 Millionen Baht Bargeld',
          subheadline:
            'Indischer Passagier aus Mumbai wählt den grünen Ausgang – Behörden mahnen zudem Reisende zum strikten Unterschied zwischen Non-B-Visum und Arbeitserlaubnis',
          location: 'Samut Prakan',
          byline: 'Von unserer Nachrichtenredaktion',
          paragraphs: [
            'Am internationalen Flughafen Suvarnabhumi empfiehlt sich der Griff zum grünen „Nichts anzumelden“-Durchgang nur dann, wenn der Koffer nicht gerade das Jahresgehalt eines kleinen Betriebs in druckfrischen Euroscheinen beherbergt. Wie The Thaiger meldet, zogen aufmerksame thailändische Zollbeamte einen aus Mumbai ankommenden indischen Passagier aus dem Verkehr, nachdem im Gepäck nicht deklariertes Bargeld entdeckt worden war. Bei der Nachzählung kamen exakt 66.800 Euro zum Vorschein – umgerechnet rund 2,51 Millionen Baht. Weil der Reisende das Geld nicht ordnungsgemäß beim Zoll angemeldet hatte, beschlagnahmten die Behörden die komplette Summe und leiteten umgehend ein Ermittlungsverfahren wegen Verstoßes gegen das Zollgesetz ein.',
            'Nach thailändischem Recht müssen Fremdwährungen ab einem Gegenwert von 20.000 US-Dollar bei der Ein- oder Ausreise zwingend deklariert werden; die Anmeldung selbst ist kostenlos, das Verschweigen dagegen erstaunlich kostspielig. Gerade in der geschäftigen Weihnachts- und Silvesterwoche fahren Zoll und Einwanderungspolizei an allen internationalen Flughäfen verschärfte Risikoprofile gegen Geldwäsche, Schmuggel und illegale Kurierdienste. Reisende werden deshalb nachdrücklich erinnert, größere Barbeträge lieber zehn Minuten lang am roten Schalter anzumelden, statt stundenlang mit Zollprotokollen zu verbringen.',
            'Flankiert wurde der Flughafen-Fund von einer deutlichen Klarstellung der Einwanderungsbehörden an ausländische Fachkräfte und Unternehmer. Über mehrere Medienkanäle erinnerten die Beamten daran, dass ein Non-Immigrant-B-Visum allein noch keinerlei Erlaubnis zur Erwerbstätigkeit im Königreich erteilt. Erst die separat ausgestellte Arbeitserlaubnis (Work Permit) macht den Einsatz im Büro, Restaurant oder Hotel legal – wer ohne sie loslegt, riskiert empfindliche Geldstrafen, Visumsentzug und Einreisesperren. Zwischen Zollkontrolle und Arbeitsamt setzt Thailand zum Jahreswechsel erkennbar auf klare Kante statt augenzwinkernder Nachsicht.',
          ],
        },
        {
          id: 'nat-4',
          kicker: 'Gerichte & Politik',
          headline: 'Zwei Jahre Haft nach Paragraf 112 und Beweise zur Senatswahl: Juristischer Paukenschlag vor den Feiertagen',
          subheadline:
            'Strafgericht verurteilt drei Aktivisten, während der Oberste Gerichtshof Unterlagen zu mutmaßlichen Manipulationen bei der Senatswahl entgegennimmt',
          location: 'Bangkok',
          byline: 'Von unserer Politikredaktion',
          paragraphs: [
            'Auf den Fluren der thailändischen Justiz kehrte am Donnerstag vor den Feiertagen alles andere als besinnliche Ruhe ein. Wie die Bangkok Post berichtet, verhängte ein Strafgericht in Bangkok Haftstrafen von jeweils zwei Jahren gegen drei prodemokratische Aktivisten wegen Verstößen gegen Paragraf 112 des Strafgesetzbuches. Das Urteil reiht sich in eine Serie politisch hochsensibler Verfahren ein, die sowohl im Inland als auch bei internationalen Menschenrechtsbeobachtern aufmerksam verfolgt werden. Verteidiger kündigten umgehend an, Rechtsmittel zu prüfen und Kautionsanträge für die Berufungsinstanz einzureichen.',
            'Nahezu zeitgleich wanderte ein weiteres politisches Schwergewicht auf die Schreibtische der höchsten Richter des Landes. Dem Obersten Gerichtshof wurden formelle Beweisunterlagen zu mutmaßlichen Wahlmanipulationen rund um die umstrittene thailändische Senatswahl übergeben. Seit Monaten schwelt die Debatte über abgesprochene Wahlblöcke und dubiose Netzwerke, die das komplexe indirekte Auswahlverfahren für das Oberhaus beeinflusst haben sollen. Sollten die Richter die eingereichten Indizien als tragfähig einstufen, könnte das Verfahren im kommenden Jahr erhebliche politische Verwerfungen im Parlament auslösen.',
            'Für zusätzlichen Gesprächsstoff im politischen Bangkok sorgte außerdem Ex-Premier Thaksin Shinawatra, der abermals Spekulationen über eine formelle Rückkehr ins Tagesgeschäft abwehrte und Kritikern versicherte, er habe mit der aktiven Politik abgeschlossen. Viele politische Beobachter nahmen diesen Satz mit dem typisch thailändischen Lächeln zur Kenntnis, bei dem man das „abgeschlossen“ sicherheitshalber in unsichtbare Anführungszeichen setzt. Zwischen Gerichtssälen, Senatsakten und prominenten Wortmeldungen bleibt Bangkoks Polit-Theater jedenfalls auch an Heiligabend voll besetzt.',
          ],
        },
        {
          id: 'nat-5',
          kicker: 'Wetterfront & Silvester-Show',
          headline: 'Kälteschub ab 27. Dezember und „Amazing Thailand Countdown“ in Ayutthaya: Königreich rüstet für Silvester',
          subheadline:
            'TMD kündigt Temperatursturz von bis zu sieben Grad im Nordosten an, während die Tourismusbehörde TAT das neue Jahr am historischen Wat Phra Si Sanphet einläutet',
          location: 'Ayutthaya / Bangkok',
          byline: 'Von unserer Nachrichtenredaktion',
          paragraphs: [
            'Wer dachte, der thailändische Winter hätte sein Pulver bereits verschossen, sollte seine Strickjacke lieber griffbereit halten. Nach einer offiziellen Wetterwarnung des Thailändischen Meteorologischen Amts (TMD), über die Thai PBS World berichtet, rauscht zwischen dem 27. und 30. Dezember ein weiteres, ausgesprochen kräftiges Hochdruckgebiet aus China über das Königreich. Im Nordosten (Isaan) sollen die Temperaturen um drei bis sieben Grad abstürzen; im Norden, in Zentralthailand samt Bangkok sowie im Osten rechnen die Meteorologen mit einem Rückgang um zwei bis fünf Grad. Gleichzeitig peitscht der Nordostmonsun im Golf von Thailand weiterhin zwei bis drei Meter hohe Wellen auf, weshalb für Kleinboote strikte Auslaufwarnungen gelten und sechs Südprovinzen mit kräftigen Gewitterschauern rechnen müssen.',
            'Passend zur kühlen Festtagsbrise stellte die Tourism Authority of Thailand (TAT) das kulturelle Flaggschiff für den Jahreswechsel vor. Unter dem Titel „Amazing Thailand Countdown in Ayothaya 2027“ verwandelt sich vom 27. bis 31. Dezember das historische Gelände rund um den berühmten Tempel Wat Phra Si Sanphet im Geschichtspark von Ayutthaya in eine majestätische Open-Air-Bühne. Statt bloßer Lautstärke setzt die TAT bewusst auf hochwertigen Kulturtourismus mit Lichtinstallationen, traditioneller Bühnenkunst, kulinarischen Spezialitäten der alten Königsstadt und respektvollen Neujahrs-Ritualen.',
            'Für die Millionen Menschen, die in den kommenden Tagen die große Heimreise antreten oder noch einen späten Urlaubsausflug planen, bringt das doppelte Programm aus Kältefront und Silvester-Bühne eine ungewöhnlich angenehme Kombination. Abends lässt sich am illuminierten Tempel endlich ohne Schweißperlen flanieren, und wer das historische Krematorium am Sanam Luang besucht – das zuletzt bereits mehr als 150.000 Menschen angezogen hat –, profitiert ebenfalls von trockenerer Luft. Thailand verabschiedet 2026 also mit frischem Wind, glanzvoller Geschichte und genau jener Prise Gänsehaut, die Tropenbewohner einmal im Jahr innig lieben.',
          ],
        },
      ],
    },

    // =========================================================================
    // 2. BANGKOK
    // =========================================================================
    {
      id: 'bangkok',
      title: 'BANGKOK',
      subtitle: 'Luftqualität, Stadtgeschehen, Kultur und Chao Phraya',
      editionPage: 'Seite 3–4',
      weather: {
        regionKey: 'bangkok',
        regionName: 'Großraum Bangkok (TMD)',
        currentC: 32,
        summary:
          'Zu Heiligabend hält leichter Morgennebel bei schwachem Wind die Feinstaubbelastung (PM2.5) in 23 Bezirken hoch. Bis zum 26. Dezember bleibt es mit 32 bis 33 °C tagsüber warm, bevor ab dem 27. Dezember frische Nordostluft für zwei bis fünf Grad Abkühlung und spürbar klarere Sicht sorgt.',
        days: [
          { dayLabel: 'Do 24.12.', conditionKey: 'partly-cloudy', conditionText: 'Morgendunst, PM2.5-Alarm (23 Bez.)', highC: 33, lowC: 23, rainPct: 10 },
          { dayLabel: 'Fr 25.12.', conditionKey: 'sun', conditionText: 'Warm, leichte Brise am Nachmittag', highC: 32, lowC: 22, rainPct: 10 },
          { dayLabel: 'Sa 26.12.', conditionKey: 'cool-clear', conditionText: 'Wind frischt auf, Luft wird klarer', highC: 31, lowC: 21, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'bkk-1',
          kicker: 'Umwelt & Gesundheit',
          headline: 'Feinstaub-Glocke zu Heiligabend: PM2.5 überschreitet Grenzwerte in 23 Bangkoker Bezirken',
          subheadline:
            'Binnen 24 Stunden schnellt die Zahl belasteter Stadtteile von zwei auf 23 hoch – Pathum Wan und Nong Khaem erreichen die gesundheitsschädliche Warnstufe Orange',
          location: 'Bangkok',
          byline: 'Von unserer Stadtredaktion',
          spanTwoColumns: true,
          photoSlotId: 'photo_bkk_rattanakosin',
          photoCaption: 'Trübe Bescherung über der Skyline: Windstille und Inversionswetter lassen die Feinstaubwerte im Herzen Bangkoks pünktlich zu Heiligabend hochschnellen.',
          pullQuote:
            '„In Pathum Wan funkeln die Weihnachtssterne an den Einkaufszentren – nur leider durch einen unerwünschten Schleier aus PM2.5.“',
          paragraphs: [
            'Statt winterklarer Weihnachtsluft begrüßte Bangkok seine Bewohner und Gäste am Morgen des 24. Dezember mit einer vertrauten, aber ungeliebten grauen Haube. Wie The Nation und das Asia News Network melden, überschritten die Feinstaubwerte der Kategorie PM2.5 am Donnerstag gleich in 23 Bezirken der Hauptstadt die sicheren Tagesgrenzwerte. Noch am Vortag hatten lediglich zwei Bezirke rote oder orangefarbene Warnsignale ausgelöst – ein sprunghafter Anstieg, der vor allem auf nahezu windstille, stagnierende Luftschichten über der Metropole zurückzuführen ist. Besonders stark betroffen zeigten sich das zentrale Einkaufs- und Geschäftsviertel Pathum Wan sowie der westliche Bezirk Nong Khaem, wo die Messwerte in die gesundheitsrelevante Orange-Stufe kletterten.',
            'Die Stadtverwaltung BMA riet empfindlichen Personengruppen, Kindern, Senioren sowie chronisch Kranken, anstrengende Aktivitäten im Freien vorübergehend einzuschränken und bei längeren Wegen entlang stark befahrener Straßen eine dicht sitzende Schutzmaske zu tragen. Gleichzeitig verschärften die Behörden Abgaskontrollen für ältere Diesel-Lkw und Baustellenfahrzeuge im Großraum, wenngleich Umweltforscher nüchtern anmerken, dass neben dem Verkehr auch regionale Luftströmungen aus umliegenden Agrargebieten zur Mischung beitragen. Für Weihnachtsshopper rund um Siam und Ratchaprasong bot sich damit das klassische Bangkoker Doppelbild: eiskalt klimatisierte Konsumpaläste drinnen, leicht brennender Dunst direkt vor der Drehtür.',
            'Immerhin liefern die Meteorologen des TMD ein klares Datum für die ersehnte Erlösung. Ab dem 27. Dezember fegt ein kräftiger Nordostwind im Gefolge der nächsten chinesischen Kaltluftfront durch die zentrale Tiefebene und dürfte die festsitzende Dunstglocke zügig über den Golf von Thailand hinaustreiben. Bis dahin lohnt sich vor dem Joggen im Lumphini-Park ein kurzer Blick auf die amtliche Luftqualitäts-App. Denn selbst der motivierteste Festtags-Vorsatz verliert an Charme, wenn man ihn tief inhalierend im Orange-Bereich absolviert.',
          ],
        },
        {
          id: 'bkk-2',
          kicker: 'Fahndungserfolg',
          headline: 'Nach 17 Jahren auf der Flucht: Einwanderungspolizei fasst 65-jährigen Südkoreaner auf Bangkoker Baustelle',
          subheadline:
            'Gesuchter soll in der Heimat über 300 Millionen Won erbeutet haben – Zugriff gelingt an der Ekkachai–Bang Khun Thian Road nach jahrelangem Versteckspiel',
          location: 'Bangkok (Bang Khun Thian)',
          byline: 'Von unserer Stadtredaktion',
          photoSlotId: 'photo_bkk_ferry',
          photoCaption: 'Ende eines jahrzehntelangen Versteckspiels: In Bang Khun Thian schnappte die Falle für einen seit 17 Jahren gesuchten Betrugsverdächtigen zu.',
          paragraphs: [
            'Siebzehn Jahre lang schien ein 65-jähriger Südkoreaner in den unübersichtlichen Vororten Bangkoks praktisch vom Erdboden verschluckt zu sein. Kurz vor Weihnachten endete dieses außergewöhnlich lange Versteckspiel jedoch abrupt zwischen Betonmischern und Baugerüsten. Wie The Thaiger berichtet, spürten Fahnder der thailändischen Einwanderungspolizei den Gesuchten auf einer Baustelle an der Ekkachai–Bang Khun Thian Road im Südwesten der Hauptstadt auf und nahmen ihn ohne Widerstand fest. Gegen den Mann lagen in Südkorea gleich mehrere Haftbefehle wegen schweren Betrugs vor, bei denen sich der mutmaßliche Gesamtschaden auf mehr als 300 Millionen Won – umgerechnet rund sieben Millionen Baht – summieren soll.',
            'Um unter dem Radar der Behörden zu bleiben, hatte der Flüchtige laut Ermittlern jahrelang bewusst auf Luxusquartiere, offizielle Bankkonten und typische Touristenviertel verzichtet. Stattdessen hielt er sich durch wechselnde Tätigkeiten im Baugewerbe über Wasser und wechselte regelmäßig seine einfachen Unterkünfte. Doch die engere digitale Zusammenarbeit zwischen südkoreanischen Behörden, Interpol und Thailands Einwanderungspolizei brachte die Ermittler schließlich auf seine Fährte. Nach gezielter Observation der Baustelle griffen zivile Beamte am Morgen zu und konfrontierten den überraschten Mann mit den offenen Haftbefehlen aus Seoul.',
            'Dem 65-Jährigen drohen nun zunächst Strafverfahren wegen jahrzehntelangen illegalen Aufenthalts (Overstay) in Thailand, bevor die Auslieferung nach Südkorea eingeleitet wird. Für die thailändische Immigration ist der Fall bereits der nächste öffentlichkeitswirksame Beleg dafür, dass das Königreich längst kein bequemer Rückzugsort für internationale Langzeit-Flüchtige mehr ist. Wer glaubt, in einer Zehn-Millionen-Metropole dauerhaft unsichtbar bleiben zu können, unterschätzt inzwischen die Geduld vernetzter Fahndungscomputer.',
          ],
        },
        {
          id: 'bkk-3',
          kicker: 'Kultur & Weihnachten',
          headline: 'Lichtkunst statt Baustellenlärm: Historisches Mahakan-Fort lädt zu drei kostenlosen Weihnachts-Abenden',
          subheadline:
            'Unter dem Motto „Silpa Jab Jai“ verbinden zeitgenössische Projektionen und klassische Bühnenkunst vom 25. bis 27. Dezember Altstadt-Flair mit Festtagsstimmung',
          location: 'Bangkok (Altstadt)',
          byline: 'Von unserer Kulturredaktion',
          paragraphs: [
            'Wer in Bangkok an Weihnachten nicht zwischen riesigen Plastik-Rentieren in überfüllten Shoppingmalls schubsen möchte, findet am Rand der historischen Altstadt eine ausgesprochen stilvolle Alternative. Wie The Thaiger berichtet, verwandeln sich das schneeweiße Mahakan-Fort aus dem 18. Jahrhundert sowie der benachbarte Platz Lan Phlapphla Maha Chetsadabodin nahe der Phan-Fa-Lilat-Brücke vom 25. bis 27. Dezember in eine stimmungsvolle Open-Air-Kunstbühne. Unter dem Motto „Silpa Jab Jai“ – frei übersetzt „Kunst, die das Herz berührt“ – erwarten Besucher an drei Abenden hintereinander kostenlose zeitgenössische Lichtprojektionen auf den historischen Festungsmauern.',
            'Besonders reizvoll ist der bewusste Brückenschlag zwischen westlicher Festtagstradition und lebendiger thailändischer Kultur. Neben modernen Fassaden-Animationen stehen klassische thailändische Darbietungen, Live-Musik und familienfreundliche Kunststationen auf dem Programm, bei denen sowohl internationale Gäste als auch Bangkoker Familien auf ihre Kosten kommen. Der Eintritt ist an allen drei Abenden komplett frei, und dank der gut erreichbaren Lage entlang der Ratchadamnoen Avenue lässt sich der Besuch wunderbar mit einem abendlichen Spaziergang Richtung Goldener Berg (Wat Saket) oder zu den legendären Garküchen von Pratu Phi verbinden.',
            'Für die Altstadt ist das Festival zugleich ein gelungenes Beispiel dafür, wie behutsame Stadtbelebung ohne Kitsch funktionieren kann. Statt noch mehr greller Leuchtreklame erzählen die Projektionen Geschichten über Handwerk, Gemeinschaft und den ruhigen Zauber des alten Rattanakosin. Wer ab dem 25. Dezember abends eine leichte Jacke mitnimmt, erlebt Bangkok von seiner charmantesten und entspanntesten Seite.',
          ],
        },
        {
          id: 'bkk-4',
          kicker: 'Leute & Tourismus',
          headline: 'Paris Hilton im Chud Thai am Wat Arun: Viral-Hit beschert Bangkoks Tempeln zusätzlichen Festtags-Glanz',
          subheadline:
            'US-Prominente teilt Familienfotos in traditioneller thailändischer Seide am Tempel der Morgenröte – perfektes Vorprogramm für den neuen Nationalen Chud-Thai-Tag',
          location: 'Bangkok (Bangkok Yai)',
          byline: 'Von unserer Kultur- und Gesellschaftsredaktion',
          paragraphs: [
            'Manchmal erledigt ein einziger prominenter Instagram-Beitrag mehr internationale Imagearbeit als eine millionenschwere Werbekampagne auf Messeständen in Berlin und London. Wie VnExpress und thailändische Medien berichten, löste US-Prominente Paris Hilton kurz vor Weihnachten eine regelrechte Begeisterungswelle im Netz aus, nachdem sie sonnige Urlaubsfotos aus Bangkok geteilt hatte. Darauf posiert sie gemeinsam mit ihren Kindern am weltberühmten Tempel der Morgenröte (Wat Arun) – nicht etwa in schriller Designer-Strandmode, sondern respektvoll und stilecht gekleidet in farbenprächtigen traditionellen Chud-Thai-Gewändern.',
            'Binnen weniger Stunden sammelten die Aufnahmen vor den porzellanverzierten Prang-Türmen am Westufer des Chao Phraya hunderttausende Likes und begeisterte Kommentare thailändischer Nutzer. Die kleinen Kostümverleihe rund um den Pier von Wat Arun, die ohnehin schon das ganze Jahr über von Besuchern aus aller Welt belagert werden, reiben sich prompt die Hände über den unverhofften Star-Rückenwind. Besonders glücklich dürfte der Moment zudem im Kulturministerium in Bangkok ankommen, denn erst tags zuvor hatte das Kabinett den 8. Januar offiziell zum Nationalen Chud-Thai-Tag ausgerufen.',
            'Dass internationale Prominenz die feine thailändische Seidenkultur mit sichtbarer Freude zelebriert, passt perfekt in Bangkoks Strategie, den Tourismus weg vom reinen Billig-Strandurlaub hin zu kultureller Wertschöpfung zu lenken. Natürlich bleibt abzuwarten, wie viele Urlauber im Januar bei 33 Grad Nachmittagshitze die elegante Seidenschärpe ebenso entspannt tragen wie eine Hotel-Erbin mit klimatisiertem Privatfahrzeug. Der Anblick am Chao Phraya jedenfalls beweist einmal mehr, dass Bangkoks klassische Wahrzeichen keine grellen Filter brauchen, um die Welt zu verzaubern.',
          ],
        },
        {
          id: 'bkk-5',
          kicker: 'Fluss & Flugverkehr',
          headline: 'Springflut am Chao Phraya und Notausgang-Debatte im Flugzeug: Was Bangkoks Reisende jetzt wissen müssen',
          subheadline:
            'Katastrophenschutz warnt vor Hochwasser bis Anfang Januar, während Thai Airways und AirAsia die Sicherheitsregeln für Plätze am Notausgang präzisieren',
          location: 'Bangkok',
          byline: 'Von unserer Stadt- und Verkehrsredaktion',
          paragraphs: [
            'Zwei ausgesprochen praktische Alltagsthemen beschäftigen derzeit sowohl Bangkoks Flussanwohner als auch tausende Weihnachts-Fluggäste an den beiden Hauptstadt-Airports. Zum einen hält das Department of Disaster Prevention and Mitigation (DDPM) laut The Nation seine Warnung für Bangkok und sechs angrenzende Zentralprovinzen wegen außergewöhnlich hoher Gezeitenstände entlang des Chao Phraya aufrecht. Die Hochwasser-Phase erstreckt sich bis in den frühen Januar hinein und betrifft vor allem tief gelegene Uferbereiche, kleine Gassen außerhalb der festen Schutzwälle sowie einzelne Fähranleger, an denen das Wasser zur Flutspitze zügig über die Kante schwappen kann.',
            'Wer derweil trockenen Fußes in den Ferienflieger steigt, stolperte in den vergangenen 24 Stunden über eine rege diskutierte Luftfahrt-Regel. Wie The Thaiger berichtet, sorgten Fragen zu Sitzplätzen in den begehrten Notausgangsreihen mit extra Beinfreiheit für landesweite Debatten unter Passagieren. Große Airlines wie Thai Airways und AirAsia stellten klar, dass kräftiger gebaute Fluggäste grundsätzlich durchaus am Notausgang sitzen dürfen, sofern sie körperlich in der Lage sind, die schwere Tür im Ernstfall rasch zu öffnen. Benötigt ein Reisender jedoch eine Gurtverlängerung (Seatbelt Extender), verbieten internationale Sicherheitsvorschriften aus Stolper- und Evakuierungsgründen strikt den Platz in der Exit Row.',
            'Erfahrene Vielflieger nehmen die Klarstellung mit pragmatischem Nicken zur Kenntnis, denn kaum etwas bremst den Boarding-Prozess am Gate effektiver als eine hitzige Grundsatzdiskussion in Reihe 12. Zwischen steigendem Chao-Phraya-Pegel und strenger Kabinen-Logistik gilt zu Heiligabend also eine universelle Bangkoker Reiseweisheit: frühzeitig informieren, ruhig bleiben und bei Flussfähren sicherheitshalber keine nagelneuen weißen Sneaker anziehen.',
          ],
        },
      ],
    },

    // =========================================================================
    // 3. PATTAYA
    // =========================================================================
    {
      id: 'pattaya',
      title: 'PATTAYA',
      subtitle: 'Ostküste, Meeressicherheit, Handel und Festtagssaison',
      editionPage: 'Seite 5',
      weather: {
        regionKey: 'pattaya',
        regionName: 'Pattaya & Ostküste (TMD)',
        currentC: 31,
        summary:
          'Pattaya und Jomtien feiern Heiligabend bei viel Sonnenschein, 31 °C am Nachmittag und trockener Ostküsten-Brise. Ab dem 27. Dezember bringt die neue Kaltluftfront leicht frischere Nächte um 20 bis 21 °C und beste Sicht über der Bucht.',
        days: [
          { dayLabel: 'Do 24.12.', conditionKey: 'sun', conditionText: 'Sonnig, klare Weihnachtsluft', highC: 31, lowC: 23, rainPct: 10 },
          { dayLabel: 'Fr 25.12.', conditionKey: 'sun', conditionText: 'Strahlend blau, ruhige Bucht', highC: 31, lowC: 22, rainPct: 10 },
          { dayLabel: 'Sa 26.12.', conditionKey: 'cool-clear', conditionText: 'Angenehm windig & trocken', highC: 30, lowC: 21, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'pty-1',
          kicker: 'Vermisstensuche vor Koh Larn',
          headline: 'Sechster Tag der Suche vor Koh Sak: Ermittler befragen Tauchguide nach Verschwinden von 31-jähriger Inderin',
          subheadline:
            'Rettungskräfte suchen weiter fieberhaft nach Saranya Ravichandiran – Begleiter tauchte allein wieder auf und verwies auf Ausrüstungsprobleme',
          location: 'Pattaya / Koh Sak',
          byline: 'Von unserer Ostküsten-Redaktion',
          spanTwoColumns: true,
          photoSlotId: 'photo_pty_tomorrowland',
          photoCaption: 'Bangendes Warten vor Pattayas Küste: Seit sechs Tagen durchkämmen Boote und Taucher die Gewässer rund um Koh Sak und Koh Larn.',
          pullQuote:
            '„Wenn ein Tauchguide allein zur Oberfläche zurückkehrt, reichen knappe Erklärungen nicht mehr aus – jetzt zählt jedes Detail der Ermittlung.“',
          paragraphs: [
            'Über der sonst so unbeschwerten Festtagsstimmung in Pattayas Bucht liegt an Heiligabend ein tiefer Schatten. Am Donnerstag traten die groß angelegten Such- und Rettungsmaßnahmen vor der kleinen Insel Koh Sak nahe Koh Larn bereits in ihren sechsten aufeinanderfolgenden Tag ein. Vermisst wird noch immer die 31-jährige indische Urlauberin Saranya Ravichandiran, die am 20. Dezember an einem geführten Tauchausflug teilgenommen hatte und seither spurlos verschwunden ist. Wie VnExpress und The Federal berichten, setzen Marineeinheiten, Spezialtaucher und Freiwillige ihre Patrouillen entlang der Strömungslinien fort, obwohl die Hoffnung auf ein glückliches Ende mit jeder Stunde schwindet.',
            'Zugleich rückt der genaue Ablauf unter Wasser immer stärker in den Fokus der polizeilichen Ermittlungen. Nach bisherigen Erkenntnissen war der begleitende Tauchguide allein wieder an die Oberfläche aufgetaucht und hatte gegenüber den Behörden auf plötzliche Probleme mit der Tauchausrüstung verwiesen. Ermittler der Polizei Pattaya befragen nun intensiv Zeugen, Bootsbesatzung und Mitarbeiter des Veranstalters, um zu prüfen, ob Sicherheitsstandards, Gruppengrößen, Einweisung und Wartung der Geräte den gesetzlichen Vorgaben entsprachen. Auch die Angehörigen der Vermissten verlangen lückenlose Aufklärung darüber, wie eine Urlauberin bei einem organisierten Tauchgang verloren gehen konnte.',
            'Unter seriösen Tauchschulen an der Ostküste wächst derweil die Sorge, dass schwarze Schafe mit zu knappen Einweisungen den Ruf der gesamten Wassersportbranche rund um Koh Larn beschädigen. Behörden kündigten an, Lizenzen und Ausrüstungsprotokolle von Ausflugsbooten über die Feiertage noch strenger zu kontrollieren. Für Pattayas Besucher bleibt die tragische Suche eine ernste Mahnung, gerade bei Aktivitäten auf und unter dem Meer niemals am falschen Ende zu sparen.',
          ],
        },
        {
          id: 'pty-2',
          kicker: 'Straßenverkehr',
          headline: 'Tödlicher Motorradunfall auf der Jomtien Second Road: 64-jähriger Niederländer kommt ums Leben',
          subheadline:
            'Schwere Kollision reißt langjährigen Gast aus dem Leben – Polizei mahnt vor den Weihnachtsfeiertagen zu höchster Vorsicht auf breiten Küstenboulevards',
          location: 'Pattaya (Jomtien)',
          byline: 'Von unserer Ostküsten-Redaktion',
          paragraphs: [
            'Ein schwerer Verkehrsunfall auf der breiten Jomtien Second Road hat die internationale Gemeinde in Pattaya kurz vor Weihnachten erschüttert. Wie die Pattaya Mail berichtet, kam ein 64-jähriger niederländischer Staatsbürger bei einer heftigen Motorradkollision ums Leben. Trotz des schnellen Eintreffens von Rettungskräften der Sawang-Boriboon-Stiftung und Notfallsanitätern kam für den Mann jede Hilfe zu spät. Die Polizei sicherte vor Ort Spuren und wertete Überwachungskameras der umliegenden Wohnanlagen aus, um den exakten Unfallhergang und mögliche Geschwindigkeitsverstöße zu rekonstruieren.',
            'Die Jomtien Second Road gilt wegen ihrer geraden, mehrspurigen Fahrbahn eigentlich als übersichtlich, verführt aber gerade in den Abendstunden immer wieder Verkehrsteilnehmer zu riskantem Tempo und abrupten Wendemanövern. In der hochfrequenten Weihnachts- und Neujahrswoche mischen sich dort routinierte Langzeit-Bewohner mit tausenden Urlaubern, die Mietroller zum ersten Mal im thailändischen Linksverkehr steuern. Polizei und Rettungsdienste wiederholten daher ihren eindringlichen Appell, niemals ohne fest geschlossenen Helm zu fahren und besonders an Einmündungen und U-Turns stets mit dem Unerwarteten zu rechnen.',
            'Gleichzeitig erinnerten die Behörden daran, dass die verschärften Feiertags-Kontrollen gegen Alkohol am Steuer und Raserei an allen Hauptachsen zwischen Nord-Pattaya und Na Jomtien bereits angelaufen sind. Die Statistik der sogenannten „sieben gefährlichen Tage“ rund um Neujahr entsteht jedes Jahr aus Sekunden der Unachtsamkeit. In Jomtien bleibt nach dem tragischen Unfall die stille Hoffnung, dass alle Zweiradfahrer über die Feiertage ein paar Stundenkilometer vom Gas gehen.',
          ],
        },
        {
          id: 'pty-3',
          kicker: 'Handel & Kurioses',
          headline: 'Sneaker-Boom durch US-Marines: Warum Pattayas Schuhläden über Weihnachten Sonderschichten fahren',
          subheadline:
            'Über 4.000 Seeleute auf Landgang bringen nicht nur Bars und Restaurants volle Kassen – vor allem Sportschuhe und Freizeitmode gehen weg wie warme Semmeln',
          location: 'Pattaya',
          byline: 'Von unserer Ostküsten-Redaktion',
          paragraphs: [
            'Wenn tausende US-Seeleute und Marines vor Weihnachten in Pattaya an Land gehen, denken die meisten Beobachter reflexartig zuerst an volle Barhocker, Steak-Platten und Souvenir-T-Shirts. Doch in dieser Woche meldete laut Pattaya Mail eine ganz andere Einzelhandelsbranche erstaunliche Spitzenumsätze: Sport- und Sneaker-Geschäfte entlang der Beach Road und in den großen Einkaufszentren erleben einen regelrechten Ansturm. Nach monatelangem Dienst in schweren Kampfstiefeln und Bord-Uniformen nutzten hunderte Besatzungsmitglieder der USS Boxer ihren freien Landgang, um sich mit frischen Laufschuhen, leichten Sneakern und Freizeitkleidung einzudecken.',
            'Verkäufer in mehreren Filialen berichteten schmunzelnd, dass bestimmte beliebte Herrengrößen binnen zwei Tagen komplett vergriffen waren und rasch aus Lagern in Chonburi und Bangkok nachbestellt werden mussten. Auch Schneider, Friseure, Massage-Salons und Cafés profitieren spürbar von den rund 4.000 gut gelaunten Besuchern, die anders als manche knickerige Pauschaltouristen erfahrungsgemäß großzügig einkaufen und Trinkgeld geben. Für lokale Geschäftsleute bedeutet der Marine-Besuch kurz vor dem Jahreswechsel ein hochwillkommenes Millionen-Konjunkturprogramm ohne bürokratischen Antragsbogen.',
            'Besonders positiv vermerkten Stadtverwaltung und Touristenpolizei das bislang ausgesprochen disziplinierte Auftreten der Gäste, begleitet von eigenen US-Militärpatrouillen in den Ausgehzonen. So zeigt sich Pattaya zu Weihnachten einmal von einer bemerkenswert geordneten, geschäftstüchtigen Seite. Und mancher Schuhverkäufer dürfte künftig bei jedem grauen Schiff am Horizont automatisch das Lager nach Größe 45 durchzählen.',
          ],
        },
        {
          id: 'pty-4',
          kicker: 'Recht & Ordnung',
          headline: 'Razzia gegen Online-Glücksspiel und schärfere Parkregeln: Pattaya zieht die Ordnungsschraube an',
          subheadline:
            'Polizei nimmt chinesische und indonesische Verdächtige fest, während das Rathaus Straßenhandel und Falschparker in der Hochsaison strenger kontrolliert',
          location: 'Pattaya',
          byline: 'Von unserer Ostküsten-Redaktion',
          paragraphs: [
            'Pattaya will in der umsatzstärksten Woche des Jahres nichts dem Zufall überlassen und greift gleich an zwei Fronten durch. Wie die Pattaya Mail berichtet, hoben Ermittler bei gezielten Razzien erneut illegale Online-Glücksspiel-Strukturen aus und nahmen dabei mehrere chinesische sowie indonesische Staatsangehörige fest. In den angemieteten Räumen stellten die Beamten Computer, Smartphones und Buchungsunterlagen sicher, über die offenbar rund um die Uhr internationale Wettplattformen betrieben wurden. Die Verdächtigen müssen neben Strafverfahren wegen illegalen Glücksspiels und unerlaubter Arbeitsaufnahme auch mit dem sofortigen Widerruf ihrer Aufenthaltstitel rechnen.',
            'Parallel zur Kriminalitätsbekämpfung nimmt das Rathaus das alltägliche Straßenbild stärker in die Pflicht. Gemeindebeamte und Verkehrspolizisten überprüfen verschärfte Parkregelungen sowie die Grenzen für mobile Straßenhändler entlang der wichtigsten Touristenachsen, um verstopfte Gehwege und chronische Engpässe an der Beach Road und Second Road zu entschärfen. Gerade wenn abends tausende Besucher Richtung Strandpromenade strömen, reichten bislang schon drei falsch abgestellte Lieferwagen oder eigenmächtig vorgezogene Verkaufsstände, um ganze Straßenzüge lahmzulegen.',
            'Unter Hoteliers und Gastronomen stoßen die klareren Regeln auf breite Zustimmung, solange sie mit Augenmaß und verlässlicher Ausdauer umgesetzt werden. Denn jeder langjährige Pattaya-Kenner weiß, dass ambitionierte Ordnungs-Offensiven zwischen Dezember und Januar hervorragend klingen – die eigentliche Bewährungsprobe beginnt erst, wenn der Februar-Alltag wieder einzieht.',
          ],
        },
        {
          id: 'pty-5',
          kicker: 'Gemeinschaft & Festtage',
          headline: 'Weihnachts-Hilfe von Rotary und Gala-Countdowns am Golf: Pattaya zwischen Besinnlichkeit und Hochsaison',
          subheadline:
            'Internationale Wohltätigkeitsclubs verteilen Geschenke an benachteiligte Kinder, während Spitzenhotels wie das Royal Cliff ausverkaufte Festtags-Galas melden',
          location: 'Pattaya',
          byline: 'Von unserer Gesellschaftsredaktion',
          paragraphs: [
            'Wer Pattaya nur aus flüchtigen Klischees kennt, übersieht leicht, wie stark das soziale Engagement der internationalen Residenten-Gemeinde rund um Weihnachten verwurzelt ist. Wie die Pattaya Mail berichtet, schwärmten Mitglieder des Rotary Club Eastern Seaboard sowie weiterer lokaler Hilfsinitiativen auch in dieser Woche wieder aus, um Lebensmittelpakete, Schulmaterialien und Weihnachtsgeschenke an Kinderheime und bedürftige Familien im Umland zu übergeben. Für viele dauerhaft an der Ostküste lebende Europäer, Australier und Amerikaner gehört dieses stille Geben ebenso fest zum 24. Dezember wie anderswo der Tannenbaum im Wohnzimmer.',
            'Nur wenige Kilometer entfernt an den Klippen über dem Golf von Thailand läuft unterdessen die große Bühne der Hochsaison auf vollen Touren. Laut The Pattaya News melden traditionsreiche Häuser wie das Royal Cliff sowie zahlreiche Strandresorts von Wongamat bis Jomtien nahezu ausgebuchte Weihnachtsabend-Dinners und hochkarätige Silvester-Galas mit Blick über die Bucht. Die Kombination aus kühler, trockener Abendluft, klarem Sternenhimmel und internationalem Publikum sorgt dafür, dass selbst skeptische Hotelmanager ihre Prognosen für den Jahreswechsel nach oben korrigieren.',
            'So liegen an der Ostküste an diesem Heiligabend Glamour und Bodenständigkeit erfreulich nah beieinander. Ob festliches Fünf-Gänge-Menü mit Meeresrauschen oder eine Schüssel duftende Nudelsuppe nach der Spendenfahrt ins Hinterland: Pattaya beweist zum Jahresende, dass die Stadt deutlich mehr Facetten besitzt als nur Neonlicht und Strandstühle.',
          ],
        },
      ],
    },

    // =========================================================================
    // 4. KOH SAMUI
    // =========================================================================
    {
      id: 'koh-samui',
      title: 'KOH SAMUI',
      subtitle: 'Inselpolitik, Baurecht, Wetter im Golf und Festtagsbetrieb',
      editionPage: 'Seite 6',
      weather: {
        regionKey: 'samui',
        regionName: 'Koh Samui & Koh Phangan (TMD)',
        currentC: 27,
        summary:
          'Ein lebhafter Nordostmonsun sorgt rund um Samui und Phangan für angenehme 27 °C, aber auch für wechselnde Bewölkung, windgetriebene Schauer und 2 bis 3 Meter hohe Wellen im Golf. Große Autofähren fahren nach Plan, Kleinboote bleiben vorsichtig.',
        days: [
          { dayLabel: 'Do 24.12.', conditionKey: 'rain', conditionText: 'Monsun-Schauer, Wellen 2–3 m', highC: 27, lowC: 24, rainPct: 45 },
          { dayLabel: 'Fr 25.12.', conditionKey: 'partly-cloudy', conditionText: 'Windig, kurze Schauer & Sonne', highC: 28, lowC: 24, rainPct: 35 },
          { dayLabel: 'Sa 26.12.', conditionKey: 'partly-cloudy', conditionText: 'Freundlicher, Golf noch unruhig', highC: 29, lowC: 24, rainPct: 25 },
        ],
      },
      articles: [
        {
          id: 'samui-1',
          kicker: 'Baurecht & Skandal',
          headline: '95.000 Baht pro Nacht trotz Abrissverfügung: Ombudsmann zwingt Behörden auf Koh Samui zum Handeln',
          subheadline:
            'Prüfer decken auf, dass versiegelte Luxusvillen in Bo Phut und Mae Ret einfach weiter an Touristen vermietet wurden – Frist bis 25. Dezember für den Gouverneur',
          location: 'Koh Samui',
          byline: 'Von unserer Südthailand-Redaktion',
          spanTwoColumns: true,
          photoSlotId: 'photo_samui_pier',
          photoCaption: 'Luxus ohne Genehmigung: Auf den steilen grünen Hängen von Koh Samui sorgt die ungenierte Weitervermietung abrisspflichtiger Villen für einen Behörden-Eklat.',
          pullQuote:
            '„Wenn ein amtliches Betretungsverbot nur so lange hält, bis die nächste Buchung für 95.000 Baht pro Nacht eintrifft, muss der Staat den Strom abdrehen.“',
          paragraphs: [
            'Auf Koh Samui hat ein unangemeldeter Realitätscheck aus Bangkok für hochrote Köpfe in den Amtsstuben gesorgt. Vertreter des thailändischen Büros des Ombudsmanns reisten am 23. Dezember persönlich auf die Ferieninsel, um eine satte zweijährige Verschleppung rechtskräftiger Abrissverfügungen gegen illegale Luxusvillen an den Hängen von Bo Phut und Mae Ret aufzuklären – darunter das seit 2019 umstrittene Prestigeprojekt „Ariya Residence“. Was die Kontrolleure vor Ort entdeckten, sprengte laut Bangkok Post und ASEAN Now selbst abgebrühte Behörden-Erwartungen: Trotz kommunaler Nutzungsverbote und amtlicher Versiegelung waren Teile der Anlage kurzerhand entsiegelt und munter über Online-Buchungsplattformen an ausländische Urlauber vermietet worden.',
            'Und dabei ging es nicht etwa um bescheidene Rucksack-Bungalows, sondern um Nobel-Anwesen zu stattlichen Preisen von rund 95.000 Baht pro Nacht. Ein Blick in die Meldeunterlagen der Einwanderungsbehörde bestätigte obendrein, dass tatsächlich dutzende internationale Gäste in den eigentlich gesperrten Gebäuden residierten. Die Ombudsmann-Delegation machte unmissverständlich Schluss mit bürokratischem Pingpong und setzte den lokalen Behörden eine knappe Frist bis zum 25. Dezember, um sämtliche Vollstreckungsakten unterschriftsreif auf den Schreibtisch des Gouverneurs von Surat Thani zu legen.',
            'Als wirksame erste Sofortmaßnahme steht nun sogar das Abklemmen von Strom- und Wasseranschlüssen im Raum, falls die Betreiber der Abrissverfügung weiter die kalte Schulter zeigen. Für redliche Hoteliers und gesetzestreue Villenbesitzer auf Koh Samui ist das energische Durchgreifen längst überfällig. Denn nichts schadet dem Ruf einer Premium-Insel nachhaltiger als der Eindruck, Bauvorschriften und Hangschutz seien lediglich unverbindliche Dekoration für alle ohne dickes Bankkonto.',
          ],
        },
        {
          id: 'samui-2',
          kicker: 'Weihnachten auf der Insel',
          headline: 'Weihnachtsabend in Fisherman’s Village und Lamai: Nachtmärkte und Resorts im vollen Festtags-Takt',
          subheadline:
            'Stabile Stromversorgung und gut gebuchte Strandlokale sorgen rund um Bophut und Chaweng für stimmungsvollen Heiligabend unter Palmen',
          location: 'Koh Samui (Bophut / Lamai)',
          byline: 'Von unserer Südthailand-Redaktion',
          paragraphs: [
            'Jenseits der juristischen Stürme um Hangvillen zeigt sich Koh Samui seinen Urlaubern zu Heiligabend von seiner gastfreundlichsten Seite. Wie regionale Inselberichte von Samui Status und MyKeyThai melden, laufen sowohl die Infrastruktur als auch das Stromnetz auf der Insel stabil, sodass Restaurants, Hotels und Geschäfte ohne Ausfälle in die umsatzstärkste Woche des Jahres gehen. Besonders dichtes Festtagsflair herrscht entlang der beliebten Fisherman’s Village Walking Street in Bophut sowie auf dem Nachtmarkt in Lamai, wo Lichterketten über historischen Holzhäusern auf den Duft von gegrillten Garnelen, Mango Sticky Rice und festlichen Weihnachtsmenüs treffen.',
            'In vielen Strandresorts stehen am 24. Dezember festliche Buffets, akustische Live-Bands und Feuershows am Wasser auf dem Programm – für Gäste aus dem grauen europäischen Winter eine charmante Mischung aus Weihnachtsliedern und Barfuß-Sand. Auch die Flugverbindungen über Samuis charmanten Garten-Flughafen laufen auf Hochtouren, während die großen Fährgesellschaften vom Festland in Don Sak im dichten Takt anlegen. Taxifahrer, Masseurinnen und Marktbetreiber atmen spürbar auf, denn die Hochsaison 2026/27 knüpft endlich wieder an die stärksten Jahre vor der Pandemie an.',
            'Einzig wer spontan ohne Reservierung ein beliebtes Strandrestaurant am Weihnachtsabend ansteuert, sollte ein wenig Geduld und Humor mitbringen. Doch selbst beim Warten an der Strandbar fällt die Gelassenheit leicht, wenn das Thermometer abends angenehme 25 Grad anzeigt und statt Schneeschaufeln höchstens eine frische Kokosnuss in der Hand liegt.',
          ],
        },
        {
          id: 'samui-3',
          kicker: 'Seewetter & Fähren',
          headline: 'Wellenwarnung im Golf trifft Festtags-Fähren: TMD mahnt Kleinboote zwischen Samui, Phangan und Festland zur Vorsicht',
          subheadline:
            'Nordostmonsun peitscht zwei bis drei Meter hohe Brecher auf – große Autofähren bleiben verlässlich, doch Ausflugsboote passen ihre Routen an',
          location: 'Golf von Thailand',
          byline: 'Von unserer Südthailand-Redaktion',
          paragraphs: [
            'Der Dezember im Golf von Thailand bleibt eine charmante Wundertüte: Eben noch strahlt die Sonne über Bophut, und eine halbe Stunde später fegt eine kräftige Monsunböe weiße Schaumkronen über die Bucht. Nach der aktuellen Prognose des Thailändischen Meteorologischen Amts (TMD), über die Thai PBS World berichtet, sorgt der verstärkte Nordostmonsun rund um Koh Samui, Koh Phangan und Koh Tao weiterhin für zwei bis drei Meter hohe Wellen, die bei Gewitterschauern sogar noch höher ausfallen können. Die Hafenbehörden halten deshalb ihre eindringliche Empfehlung aufrecht, kleinere Boote und offene Longtail-Ausflugsschiffe sicherheitshalber an Land zu lassen.',
            'Für Reisende mit gebuchten Fährtickets gibt es dennoch keinen Grund zur Panik. Die großen, hochseetüchtigen Autofähren und Katamarane zwischen dem Festland in Surat Thani (Don Sak), Nathon, Lipa Noi und Thong Sala verkehren weiterhin regelmäßig, behalten sich aber je nach Böenlage kurzfristige Fahrplananpassungen vor. Deutlich häufiger verschoben oder umgeleitet werden hingegen Schnorchelausflüge in den Ang-Thong-Meeresnationalpark sowie rasante Speedboot-Transfers auf exponierten Strecken.',
            'Inselkenner raten Urlaubern in diesen Tagen zu zwei einfachen Vorsichtsmaßnahmen: erstens empfindliche Mägen rechtzeitig vor der Überfahrt mit einer Reisetablette zu wappnen und zweitens beim Schwimmen strikt auf rote Flaggen an den Ostküsten-Stränden wie Chaweng und Lamai zu achten. Denn auch wenn der tropische Regen bei 27 Grad angenehm warm wirkt, versteht die Unterströmung im Golf von Thailand keinerlei Weihnachtsspaß.',
          ],
        },
        {
          id: 'samui-4',
          kicker: 'Nachspiel auf Koh Phangan',
          headline: 'Nach der 500-Meter-Schwimmflucht vor Koh Phangan: Justiz und Vermieter ziehen Bilanz zum Rollerdiebstahl',
          subheadline:
            'Der spektakuläre Zugriff auf einen 40-jährigen Japaner vor Thong Sala weckt auf der Nachbarinsel den Ruf nach strengeren Pass- und Mietkontrollen',
          location: 'Koh Phangan',
          byline: 'Von unserer Südthailand-Redaktion',
          paragraphs: [
            'Auf Koh Phangan sorgt ein ungewöhnlicher Kriminalfall noch an Heiligabend für ungläubiges Kopfschütteln in Strandcafés und Rollerverleihen. Nachdem die Touristenpolizei den 40-jährigen Japaner Yusuke Nagata wegen des Diebstahls eines Honda-Click-Mietrollers einer russischen Urlauberin in einem Hostel gestellt hatte, hatte der Verdächtige kurzerhand die Flucht nach vorn angetreten – allerdings nicht auf Asphalt, sondern 500 Meter weit hinaus ins offene Meer. Erst Freiwillige der lokalen Seenotrettung fischten den erschöpften Ausreißer per Boot aus dem Golf und brachten ihn zurück an den Strand von Thong Sala, wie The Thaiger berichtete.',
            'Während der Beschuldigte nun den nüchternen Weg durch das thailändische Justizsystem antritt, nutzen viele Rollervermieter auf Koh Phangan und Koh Samui die kuriose Episode für eine überfällige Inventur ihrer Sicherheitsgewohnheiten. In der hektischen Hochsaison rund um die großen Dezember-Partys werden Zweiräder mitunter hastig gegen dürftige Handyfotos vom Reisepass herausgegeben, während unversperrte Mopeds nachts zu Dutzenden vor Hostels und Bars stehen. Branchenvertreter empfehlen nun vermehrt moderne GPS-Tracker in den Fahrzeugen sowie sauber dokumentierte Mietverträge, damit Diebstähle schneller aufgeklärt werden können.',
            'Auch Urlauber selbst können Ärger mit kleinstem Aufwand vermeiden: Lenkradschloss einrasten lassen, Schlüssel nicht versehentlich stecken lassen und beim Abstellen an belebten Strandabschnitten kurz ein Foto vom Parkplatz machen. Denn nicht jeder Dieb ist sportlich genug, die Ermittler anschließend per Langstreckenschwimmen zu unterhalten.',
          ],
        },
        {
          id: 'samui-5',
          kicker: 'Provinz Surat Thani',
          headline: 'Druck auf Surat Thani vor dem Jahreswechsel: Warum illegaler Hangbau Samuis Ruf bedroht',
          subheadline:
            'Nationale Aufsichtsbehörden drängen die Provinzregierung auf klare Kante bei Umweltschutz, Baugenehmigungen und sicherem Festtags-Verkehr an den Piers',
          location: 'Surat Thani / Koh Samui',
          byline: 'Von unserer Südthailand-Redaktion',
          paragraphs: [
            'Die scharfe Rüge des Ombudsmanns auf Koh Samui hallt weit über die betroffenen Luxusvillen hinaus bis in die Provinzhauptstadt Surat Thani. Wie die Bangkok Post analysiert, stehen Provinzverwaltung, Bauämter und Umweltbehörden zum Jahresende unter wachsendem Druck aus Bangkok, jahrelang liegen gebliebene Akten über ungenehmigte Hangbebauungen endlich abzuarbeiten. Denn jeder Starkregen der vergangenen Jahre hat auf Samui schmerzhaft vor Augen geführt, wie rasch abgeholzte Steilhänge ohne korrekte Entwässerung zu gefährlichen Schlammrutschen und überfluteten Küstenstraßen führen.',
            'Gleichzeitig erlebt die gesamte Provinz Surat Thani eine kräftige Rückkehr wohlhabender Langzeitgäste und Immobilienkäufer, die genau jene grüne Tropenkulisse suchen, die durch unkontrolliertes Bauen auf dem Spiel steht. Lokale Umweltschützer betonen daher, dass Tourismusboom und konsequentes Baurecht keine Gegensätze sind, sondern sich gegenseitig bedingen. Wer heute illegale Betonklötze auf geschützten Hügelkuppen duldet, sägt langfristig am lukrativsten Ast der Inselwirtschaft.',
            'Zugleich richten die Provinzbehörden ihren Blick auf die Sicherheit an den großen Fähranlegern von Don Sak bis Koh Samui, wo über Weihnachten und Silvester zehntausende Passagiere und tausende Fahrzeuge abgefertigt werden. Zwischen strengeren Umweltprüfungen und reibungsloser Pier-Logistik entscheidet sich in diesen Wochen, wie nachhaltig der Boom im Golf von Thailand ins Jahr 2027 startet.',
          ],
        },
      ],
    },

    // =========================================================================
    // 5. KOH CHANG
    // =========================================================================
    {
      id: 'koh-chang',
      title: 'KOH CHANG',
      subtitle: 'Trat, Koh Kood, Grenzpolitik, Fährbetrieb und Strandleben',
      editionPage: 'Seite 7',
      weather: {
        regionKey: 'chang',
        regionName: 'Koh Chang & Trat (TMD)',
        currentC: 31,
        summary:
          'Traumhaftes Weihnachtswetter auf der Elefanteninsel, Koh Kood und Koh Mak: Bei 31 °C, strahlendem Sonnenschein und leichter Ostbrise bleiben die Strände trocken und die Sicht beim Schnorcheln exzellent.',
        days: [
          { dayLabel: 'Do 24.12.', conditionKey: 'sun', conditionText: 'Sonnig, ideal für Bikini Run', highC: 31, lowC: 23, rainPct: 10 },
          { dayLabel: 'Fr 25.12.', conditionKey: 'sun', conditionText: 'Klarer Himmel, ruhige Weststrände', highC: 31, lowC: 22, rainPct: 10 },
          { dayLabel: 'Sa 26.12.', conditionKey: 'cool-clear', conditionText: 'Trocken & angenehm milde Brise', highC: 30, lowC: 21, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'chang-1',
          kicker: 'Politik & Souveränität',
          headline: '„Koh Kood bleibt thailändisch“: Premier Anutin schließt schnelle Grenzöffnung in Trat aus',
          subheadline:
            'Bei seinem Hubschrauber-Besuch in Ban Hat Lek und auf Koh Kood dämpft der Regierungschef Spekulationen über rasche diplomatische Lockerungen mit Kambodscha',
          location: 'Trat / Koh Kood',
          byline: 'Von unserer Politik- und Ostküsten-Redaktion',
          spanTwoColumns: true,
          photoSlotId: 'photo_chang_bay',
          photoCaption: 'Klares politisches Signal über türkisblauem Wasser: Beim Besuch in Trat und auf Koh Kood unterstrich Premier Anutin Thailands Souveränität.',
          pullQuote:
            '„Koh Kood gehört zu Thailand – ganz gleich, wo auf irgendwelchen Seekarten eine Linie gezeichnet wird.“',
          paragraphs: [
            'Mit einem demonstrativen Truppen- und Ortsbesuch ganz im Osten des Königreichs hat Premier- und Innenminister Anutin Charnvirakul kurz vor Heiligabend alle Gerüchte über einen raschen Kurswechsel an der Grenze zu Kambodscha vom Tisch gewischt. Wie The Nation und The Star berichten, inspizierte Anutin zunächst das Grenzgebiet rund um Ban Hat Lek im Bezirk Khlong Yai und flog anschließend per Hubschrauber direkt weiter auf die paradiesische Nachbarinsel Koh Kood. Dort fand der Regierungschef unmissverständliche Worte zur politisch aufgeladenen Diskussion über maritime Grenzlinien im Golf von Thailand: Koh Kood müsse und werde uneingeschränkt zu Thailand gehören, ganz unabhängig von laufenden Gesprächen über Seegrenzen.',
            'Zugleich trat Anutin Spekulationen entgegen, seine Reise nach Trat oder jüngste höfliche Begegnungen mit kambodschanischen Delegierten – unter anderem am Rande der Trauerfeierlichkeiten für Ex-Premier General Chavalit Yongchaiyudh – deuteten auf eine sofortige Wiedereröffnung geschlossener Grenzübergänge hin. Jede künftige Entscheidung über normale diplomatische Beziehungen oder den Grenzverkehr folge strikt offiziellen Kanälen, Sicherheitsbewertungen und dem Votum der betroffenen Bevölkerung vor Ort, erklärte der Premier am 24. Dezember. Von voreiligem Aktionismus wolle Bangkok nichts wissen.',
            'Für Urlauber auf Koh Chang, Koh Kood und Koh Mak bleibt die wichtigste Botschaft erfreulich entspannt: Die politischen Grundsatzdebatten spielen sich weit abseits der weißen Sandstrände und Schnorchelriffe ab. Während in Bangkok über Diplomatie debattiert wird, genießen Gäste in Trat bei 31 Grad und ruhigem Meer einen vollkommen friedlichen Weihnachtsabend.',
          ],
        },
        {
          id: 'chang-2',
          kicker: 'Sport & Festtagslaune',
          headline: 'Laufen statt Glühwein: „Koh Chang Bikini Run“ lockt an Heiligabend an den Kai Bae Beach',
          subheadline:
            'Beim fröhlichen Strandlauf am 24. Dezember tauschen hunderte Urlauber und Einheimische Weihnachtsmütze gegen Laufschuhe und Badekleidung',
          location: 'Koh Chang (Kai Bae Beach)',
          byline: 'Von unserer Ostküsten-Redaktion',
          paragraphs: [
            'Während in Mitteleuropa am 24. Dezember letzte Geschenke unter die Nordmanntanne geschoben werden, setzt Koh Chang auf deutlich sonnigere Weihnachtstraditionen. Wie die Bangkok Post berichtet, verwandelt sich der beliebte Kai Bae Beach an Heiligabend in die farbenfrohe Kulisse für den „Koh Chang Bikini Run 2026“. Hunderte internationale Urlauber, thailändische Wochenendgäste und gut gelaunte Inselbewohner schnüren ihre Laufschuhe direkt am türkisblauen Wasser, um zwischen Palmen, Weihnachtsmützen und Sommeroutfits sportlich in die Festtage zu starten.',
            'Der Spaßlauf hat sich für den lokalen Tourismusverband längst zu einer charmanten Visitenkarte der Hochsaison entwickelt, weil er sportliche Aktivität mit der lockeren, familienfreundlichen Atmosphäre der Elefanteninsel verbindet. Entlang der Strecke feuern Hotelmitarbeiter, Strandcafés und Zuschauer das bunte Teilnehmerfeld an, und im Ziel warten statt schwerem Stollen frische Wassermelonen, gekühlte Trinkkokosnüsse und Musik bis in den Sonnenuntergang. Selbst Teilnehmer, deren Bestzeit eher von Fotostopps geprägt ist, verlassen den Strand mit breitem Grinsen.',
            'Für die Gastronomie in Kai Bae, Klong Prao und White Sand Beach bildet der Strandlauf den idealen Auftakt für ein ausgebuchtes Weihnachtswochenende. Wenn das sportliche Gewissen schon vormittags im Sand beruhigt wurde, schmeckt das abendliche Barbecue am Meer schließlich doppelt so gut.',
          ],
        },
        {
          id: 'chang-3',
          kicker: 'Regionale Wirtschaft',
          headline: '100 Milliarden Baht Handelsverlust an der Ostgrenze: Trats Betriebe fordern Klarheit',
          subheadline:
            'Die anhaltende Schließung von Grenzübergängen zu Kambodscha trifft Logistik und Grenzmarkt hart – Anutin verspricht Rücksicht auf lokale Stimmen',
          location: 'Trat (Khlong Yai)',
          byline: 'Von unserer Wirtschaftsredaktion',
          paragraphs: [
            'Hinter der entspannten Urlaubsfassade der Inseln von Trat verbirgt sich auf dem Festland eine durchaus schmerzhafte wirtschaftliche Realität. Wie die Bangkok Post und Thai PBS World im Zuge von Premier Anutins Besuch berichten, schlägt die anhaltende Schließung der thailändisch-kambodschanischen Grenzübergänge mit einem geschätzten jährlichen Handelsverlust von fast 100 Milliarden Baht für das Königreich zu Buche. Besonders spürbar ist der Einschnitt am traditionsreichen Grenzmarkt von Ban Hat Lek im Bezirk Khlong Yai, wo Händler, Spediteure und kleine Dienstleister seit Monaten vor heruntergelassenen Rollläden und spärlicher Kundschaft stehen.',
            'Lokale Unternehmervertreter nutzten den hohen Besuch aus Bangkok, um eindringlich auf die wachsende Belastung für Arbeitsplätze, Fischerei-Logistik und den kleinen Grenzhandel hinzuweisen. Zwar herrscht breites Verständnis dafür, dass Fragen der nationalen Sicherheit und territorialen Souveränität Vorrang genießen, doch viele Betriebe wünschen sich verlässliche Übergangshilfen oder eine klare politische Perspektive. Premier Anutin räumte die wirtschaftlichen Härten offen ein und betonte, dass die Einschätzung der Anwohner bei künftigen Schritten eine zentrale Rolle spielen werde.',
            'Gleichzeitig zeigt die gespaltene Konjunktur in Trat, wie wichtig der starke Inseltourismus als wirtschaftlicher Stoßdämpfer geworden ist. Volle Hotels auf Koh Chang, Koh Mak und Koh Kood fangen immerhin einen Teil der fehlenden Grenzerlöse auf – ersetzen aber den grenzüberschreitenden Güterverkehr in Khlong Yai auf Dauer nicht.',
          ],
        },
        {
          id: 'chang-4',
          kicker: 'Reise & Fähren',
          headline: 'Volle Fähren nach Koh Chang, Koh Kood und Koh Mak: Über 90 Prozent Belegung zum Fest',
          subheadline:
            'An den Anlegern in Laem Ngop und Laem Sok herrscht Hochbetrieb – Selbstfahrer profitieren von klarer Anreise, sollten aber Pufferzeit einplanen',
          location: 'Trat / Laem Ngop',
          byline: 'Von unserer Ostküsten-Redaktion',
          paragraphs: [
            'Die Inselkette vor Trat erlebt zu Weihnachten 2026 einen Besucherandrang wie in ihren besten Vorkrisen-Jahren. Nach übereinstimmenden Berichten lokaler Touristiker liegt die Hotelauslastung auf Koh Chang, Koh Kood und Koh Mak über die Festtage stabil oberhalb der 90-Prozent-Marke. An den großen Autofähr-Terminals in Laem Ngop sowie am Schnellboot-Pier Laem Sok rollen seit den frühen Morgenstunden Familienautos, Minivans und Urlauberbusse nahezu pausenlos Richtung Anleger, während die Fährbetreiber zusätzliche Pendelfahrten einschieben, um Wartezeiten abzufedern.',
            'Ein Grund für den enormen Zuspruch ist die unkomplizierte Erreichbarkeit ab Bangkok per Auto – besonders seit Inlandsflüge in den Süden rund um die Feiertage preislich angezogen haben. Familien aus der Hauptstadt schätzen die knapp vier- bis fünfstündige Fahrt durch grüne Obstplantagen in Richtung Ostküste, bei der am Ende statt Großstadt-Feinstaub kristallklares Wasser und grüner Regenwald warten. Wer zwischen dem 24. und 31. Dezember mit eigenem Pkw übersetzen möchte, tut dennoch gut daran, bereits am Vormittag in Laem Ngop einzutreffen und die Rückfahrt nach Neujahr nicht auf die allerletzte Nachmittagsstunde zu legen.',
            'Auf den Inseln selbst verteilt sich der Besucherstrom dank der weitläufigen Strände erstaunlich harmonisch. Vom lebendigen White Sand Beach bis zu den stillen Holzstegen von Koh Mak findet jeder Festtagsgast noch genau die ruhige Hängematte, nach der er gesucht hat.',
          ],
        },
        {
          id: 'chang-5',
          kicker: 'Küstenschutz & Natur',
          headline: 'Küstenerosion und rote Flaggen im Blick: Inselschutz zwischen Traumstrand und Nordostwind',
          subheadline:
            'Nach Inspektionen von Erosionsschäden und Wellenbrechern in Trat mahnen Behörden zu nachhaltigem Küstenmanagement und Respekt vor Strandflaggen',
          location: 'Trat / Koh Chang',
          byline: 'Von unserer Umwelt- und Regionalredaktion',
          paragraphs: [
            'Neben großer Grenzpolitik standen während des Regierungsbesuchs in der Provinz Trat auch ganz handfeste Sorgen der Küstenschützer auf der Tagesordnung. Wie The Nation berichtet, begutachteten Behördenvertreter erneut empfindliche Strandabschnitte entlang der Ostküste, die unter zunehmender Küstenerosion und den Strömungsfolgen benachbarter Wellenbrecher leiden. Meeresspezialisten warnen seit Jahren, dass unkoordinierte Eingriffe in die natürliche Sandwanderung binnen weniger Monsunsaisons ganze Strandabschnitte abtragen können, wenn nicht frühzeitig naturnahe Gegenmaßnahmen ergriffen werden.',
            'Parallel dazu halten Nationalparkwächter und Rettungsteams auf Koh Chang das Seewetter genau im Auge. Zwar präsentiert sich die Westküste rund um Heiligabend weitgehend freundlich und badefreundlich, doch bei auffrischendem Nordostwind können exponierte Buchten und vorgelagerte Schnorchelplätze rasch unruhige Strömungen entwickeln – weshalb Strandflaggen und Hinweise der Bootsführer strikt ernst genommen werden sollten. Die jüngsten saisonalen Warnungen haben das Bewusstsein bei Hotels und Tauchbasen spürbar geschärft.',
            'Für eine Region, deren wichtigstes Kapital intakter Regenwald, klare Korallenriffe und weiße Sandbuchten sind, zahlt sich diese Aufmerksamkeit doppelt aus. Denn je sorgsamer Trat seine Küsten schützt, desto länger bleibt das östliche Archipel Thailands entspannter Gegenentwurf zu überfüllten Beton-Metropolen.',
          ],
        },
      ],
    },

    // =========================================================================
    // 6. PHUKET
    // =========================================================================
    {
      id: 'phuket',
      title: 'PHUKET',
      subtitle: 'Andamanenküste, Sicherheit, Umwelt und Festtags-Hochsaison',
      editionPage: 'Seite 8',
      weather: {
        regionKey: 'phuket',
        regionName: 'Phuket & Andamanenküste (TMD)',
        currentC: 32,
        summary:
          'Weihnachtlich warm mit 32 °C, freundlich-heiterem Himmel und nur vereinzelten kurzen Schauern. Die Andamanensee zeigt sich deutlich ruhiger als der Golf, ideal für Strandtage in Kata, Karon und Laguna.',
        days: [
          { dayLabel: 'Do 24.12.', conditionKey: 'partly-cloudy', conditionText: 'Heiter, 20 % kurze Schauer', highC: 32, lowC: 25, rainPct: 20 },
          { dayLabel: 'Fr 25.12.', conditionKey: 'sun', conditionText: 'Viel Sonne & warme Brise', highC: 33, lowC: 25, rainPct: 15 },
          { dayLabel: 'Sa 26.12.', conditionKey: 'sun', conditionText: 'Ruhige See, sonnig-warm', highC: 32, lowC: 24, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'phuket-1',
          kicker: 'Vermisstenfall am Kata Beach',
          headline: 'Touristenpolizei sucht vermisste Amerikanerin am Kata Beach – dringender Zeugenaufruf auf Phuket',
          subheadline:
            'Seit dem 22. Dezember fehlt jede Spur von der 27-jährigen Gia Angelique Bonilla – Freunde und Ermittler bitten Inselbewohner und Hotels um Hinweise',
          location: 'Phuket (Kata Beach)',
          byline: 'Von unserer Andamanen-Redaktion',
          spanTwoColumns: true,
          photoSlotId: 'photo_phuket_traffic',
          photoCaption: 'Suche in der Urlaubsbucht: Rund um den Kata Beach prüft Phukets Touristenpolizei Überwachungskameras und bittet Zeugen um rasche Hinweise.',
          pullQuote:
            '„In der belebten Weihnachtswoche zählt jede noch so kleine Beobachtung – die Touristenpolizei ist rund um die Uhr über die Hotline 1155 erreichbar.“',
          paragraphs: [
            'Mitten im lebhaften Weihnachtstrubel auf Phuket läuft eine dringende Suche nach einer vermissten Urlauberin. Wie The Nation berichtet, veröffentlichte die Touristenpolizei von Phuket einen öffentlichen Zeugenaufruf, um die 27-jährige US-amerikanische Staatsbürgerin Gia Angelique Bonilla ausfindig zu machen. Die junge Frau wurde zuletzt am 22. Dezember in der Gegend rund um den beliebten Kata Beach gesehen, bevor der Kontakt vollständig abbrach. Freunde der Vermissten wandten sich in großer Sorge um ihre Sicherheit und ihr psychisches Wohlbefinden an die Behörden und baten über soziale Netzwerke um tatkräftige Mithilfe vor Ort.',
            'Ermittler der Touristenpolizei und der örtlichen Polizeistation Karon werten seitdem systematisch Aufzeichnungen von Straßen- und Hotelkameras rund um Kata, Karon und angrenzende Strandzugänge aus. Gleichzeitig wurden Hotels, Gästehäuser, Krankenhäuser sowie Taxistände und Strandbetriebe mit einer Beschreibung der Gesuchten informiert. Gerade in der extrem stark frequentierten Festtagswoche kann ein entscheidender Hinweis von einem Café-Mitarbeiter, Rollervermieter oder aufmerksamen Urlauber den Ausschlag geben.',
            'Die Behörden rufen alle Personen auf, die Gia Angelique Bonilla seit dem 22. Dezember gesehen haben oder Hinweise zu ihrem Aufenthaltsort geben können, sich umgehend unter der landesweiten, mehrsprachigen 24-Stunden-Notrufnummer 1155 der Touristenpolizei zu melden. Auf Phuket hoffen Einheimische und Gäste an diesem Heiligabend gemeinsam auf eine schnelle und unversehrte Rückkehr der jungen Frau.',
          ],
        },
        {
          id: 'phuket-2',
          kicker: 'Umwelt & Strände',
          headline: 'Schwarzes Abwasser am Bang Tao Beach: Gemeinde Cherng Talay erklärt Ursache nach Starkregen',
          subheadline:
            'OrBorTor-Chef Manoch Phanchalad macht überlastete Entwässerungskanäle nach kräftigen Regengüssen verantwortlich – Kritik an mangelnder Kapazität wächst',
          location: 'Phuket (Bang Tao)',
          byline: 'Von unserer Andamanen-Redaktion',
          paragraphs: [
            'Ausgerechnet an einem der wohlhabendsten und beliebtesten Strandabschnitte Phukets sorgten dunkle Wasserstreifen im hellen Sand kurz vor Weihnachten für heftigen Ärger unter Urlaubern und Anwohnern. Nachdem Fotos und Videos von schwarz verfärbtem Wasser, das über Teile des Bang Tao Beach direkt in die Andamanensee strömte, in den sozialen Medien die Runde machten, sah sich die Gemeindeverwaltung zu einer raschen Stellungnahme gezwungen. Wie The Phuket News berichtet, erklärte Cherng Talays OrBorTor-Chef Manoch Phanchalad, jüngste heftige Regengüsse hätten die örtlichen Entwässerungssysteme überfordert und dunkles Sediment sowie aufgestautes Kanalwasser Richtung Strand gespült.',
            'Während die Gemeinde betonte, es handle sich um witterungsbedingte Überläufe und man prüfe technische Nachbesserungen, reagierten Umweltgruppen und Strandbesucher merklich skeptisch. Denn Bang Tao und Cherng Talay erleben seit Jahren einen atemberaubenden Bauboom mit immer neuen Luxus-Wohnanlagen, Beachclubs und Hotels – die darunterliegende Kanalisations- und Klärinfrastruktur wächst jedoch längst nicht im selben Tempo mit. Sobald ein kräftiger Tropenschauer niedergeht, landet die Quittung für jahrelange Versäumnisse ungeschminkt vor den Sonnenliegen.',
            'Gastronomen und Hoteliers entlang der Bucht drängen deshalb darauf, kurzfristige Notlösungen endlich durch dauerhafte Klär- und Rückhaltebecken zu ersetzen. Denn wer 15.000 Baht pro Nacht für ein Fünf-Sterne-Resort bezahlt, möchte beim morgendlichen Strandspaziergang verständlicherweise türkisfarbene Wellen sehen – und keinen ungewollten Einblick in die Grenzen kommunaler Rohrleitungen.',
          ],
        },
        {
          id: 'phuket-3',
          kicker: 'Inselpolitik',
          headline: 'Ex-Gouverneur Chotnarin schlägt juristisch zurück: Verleumdungsklage gegen Abgeordneten und Facebook-Seiten',
          subheadline:
            'Nach seiner plötzlichen Versetzung nach Bangkok verteidigt der frühere Provinzchef seine Amtsbilanz und schaltet Anwälte wegen Verstoßes gegen das Computerkriminalitätsgesetz ein',
          location: 'Phuket',
          byline: 'Von unserer Politik- und Andamanen-Redaktion',
          paragraphs: [
            'Die überraschende Abberufung von Phukets Gouverneur Chotnarin Kerdsom durch das Innenministerium ist keineswegs still im politischen Weihnachtsfrieden versandet – im Gegenteil. Wie The Phuket News und The Thaiger berichten, holte der versetzte Spitzenbeamte nun zum juristischen Gegenschlag aus. Über seinen Rechtsanwalt ließ Chotnarin Strafanzeigen wegen Verleumdung sowie Verstößen gegen das thailändische Computerkriminalitätsgesetz gegen einen lokalen Parlamentsabgeordneten sowie mehrere Facebook-Seiten erstatten. Diese hätten nach seiner Darstellung rufschädigende und unwahre Behauptungen über seine Amtsführung auf der Insel verbreitet.',
            'Chotnarin verteidigte seine Bilanz nachdrücklich und wies Andeutungen zurück, seine Versetzung nach Bangkok sei auf mangelnde Durchsetzungskraft oder Fehlverhalten zurückzuführen. Gerade in einer wirtschaftlich so gewichtigen Provinz wie Phuket prallen kommunale Interessen, Großprojekte, Tourismusverbände und Parteipolitik traditionell hart aufeinander – und soziale Netzwerke fungieren dabei oft als gnadenloser Brandbeschleuniger. Mit dem Gang zu den Gerichten sendet der ehemalige Gouverneur ein deutliches Signal, dass er das öffentliche Narrativ über seinen Abschied nicht kampflos seinen Kritikern überlassen will.',
            'In Phukets Geschäftswelt hofft man derweil, dass der Führungswechsel im Provinzrathaus die dringenden Alltagsprobleme der Insel – von Verkehrsstaus bis zu illegalen Strohmann-Firmen – nicht monatelang ausbremst. Denn zwischen juristischen Scharmützeln rollt die umsatzstärkste Hochsaison des Jahres unaufhaltsam weiter.',
          ],
        },
        {
          id: 'phuket-4',
          kicker: 'Polizei & Sicherheit',
          headline: 'Tödlicher Stromschlag in Kamala, Unfall am Patong Hill – und 60.000 Baht für „Phuket Eye“',
          subheadline:
            'Ereignisreiche 24 Stunden auf der Insel: Tragischer Arbeitsunfall in einem Hotel, Entwarnung nach viralem Van-Video in Wichit und chinesische Spende für Sicherheitskameras',
          location: 'Phuket (Kamala / Patong)',
          byline: 'Von unserer Andamanen-Redaktion',
          paragraphs: [
            'Für Phukets Polizei und Rettungsdienste brachten die vergangenen 24 Stunden eine dichte Folge ganz unterschiedlicher Einsätze. Wie The Phuket News meldet, starb am 23. Dezember ein 47-jähriger Arbeiter aus Myanmar in einem Hotel in Kamala an einem mutmaßlichen Stromschlag, während er Laub von einem Wassertank entfernte; Ermittler prüfen nun die elektrische Sicherheit der Anlage. Am berüchtigten Patong Hill nahe dem Tiger-Tempel stürzte zudem ein Motorrad von der kurvenreichen Fahrbahn ab, wobei zwei Frauen verletzt und ins Krankenhaus gebracht wurden. Immerhin gab es in Wichit rasche Entwarnung: Ein virales Video, das einen Van-Fahrer beim Verlassen einer Villa mit einer philippinischen Urlauberin zeigte und kurzzeitig Entführungsängste ausgelöst hatte, entpuppte sich nach polizeilicher Prüfung als völlig harmlose Hilfeleistung ohne jede Straftat.',
            'Parallel zu den Einsätzen erhielt Phukets öffentliches Sicherheitsprojekt „Phuket Eye“ prominenten finanziellen Zuspruch. Der chinesische Botschafter in Thailand, Zhang Jianwei, überreichte bei einem Empfang mit der Vereinigung der thailändisch-chinesischen Verbände auf Phuket eine Spende von 60.000 Baht zur Stärkung des inselweiten Überwachungskamera-Netzes. Gerade für die Sicherheit internationaler Gäste und die schnelle Aufklärung von Verkehrsunfällen oder Diebstählen gelten die vernetzten Kameras als wertvolles Werkzeug.',
            'Die bunte Mischung aus tragischem Arbeitsunfall, kurvenreichem Patong-Hill-Verkehr und digitalem Sicherheitsausbau spiegelt den Alltag der Ferieninsel präzise wider: Hinter der Postkartenkulisse leisten Rettungskräfte und Ermittler gerade über die Feiertage harte Knochenarbeit.',
          ],
        },
        {
          id: 'phuket-5',
          kicker: 'Schicksal & Festtage',
          headline: 'Spendenaufruf für schwer verletzten Schotten und „Christmas Beach Fest“ in Laguna',
          subheadline:
            'Freunde sammeln 60.000 Pfund für Klinikbehandlung nach schwerem Inselunfall, während tausende Urlauber an der Westküste stimmungsvoll Heiligabend feiern',
          location: 'Phuket (Laguna)',
          byline: 'Von unserer Gesellschafts- und Andamanen-Redaktion',
          paragraphs: [
            'Ein bewegender Hilferuf erinnert in dieser Weihnachtswoche eindringlich daran, wie dünn die Grenze zwischen Traumurlaub und medizinischer Notlage sein kann. Wie The Thaiger berichtet, haben Freunde eines schottischen Urlaubers auf Phuket eine dringende Spendenkampagne mit einem Ziel von 60.000 britischen Pfund – umgerechnet rund 2,6 Millionen Baht – ins Leben gerufen. Der Mann hatte bei einem schweren Unfall auf der Insel lebensbedrohliche Kopfverletzungen erlitten, liegt im Koma und benötigt kostspielige intensivmedizinische Betreuung sowie eine mögliche Rückführung. Einmal mehr mahnen Konsulate und Reiseversicherer, niemals ohne lückenlosen Auslandskrankenschutz inklusive Motorrad- und Rücktransport-Deckung nach Thailand zu reisen.',
            'Zur selben Zeit läuft entlang der sonnigen Westküste das volle Weihnachtsprogramm für zehntausende Urlaubsgäste. Wie Time Out berichtet, verwandelt sich unter anderem das elegante Resort-Areal Laguna mit dem „Christmas Beach Fest“ in eine festliche Open-Air-Meile mit Livemusik, Strand-Gastronomie und Familienprogramm unter warmem Abendhimmel. Auch in Patong, Surin und Phuket Old Town füllen sich die Straßen ab Sonnenuntergang bis weit nach Mitternacht, während Hotels sich bereits auf den noch größeren Silvester-Ansturm vorbereiten.',
            'So liegen Anteilnahme und Ausgelassenheit auf Phuket an Heiligabend direkt nebeneinander – verbunden durch den simplen Wunsch aller Inselbewohner, dass die festlichen Tage für Einheimische wie Gäste sicher und gesund verlaufen.',
          ],
        },
      ],
    },

    // =========================================================================
    // 7. CHIANG MAI
    // =========================================================================
    {
      id: 'chiang-mai',
      title: 'CHIANG MAI',
      subtitle: 'Nordthailand, Gipfelfrost, Umweltschutz und Stadtleben',
      editionPage: 'Seite 9',
      weather: {
        regionKey: 'chiang-mai',
        regionName: 'Chiang Mai & Norden (TMD)',
        currentC: 27,
        summary:
          'Bilderbuch-Winter in Nordthailand: Auf dem Doi Inthanon fiel die Bodentemperatur am 24. Dezember auf −1 °C mit echtem Raureif (5 °C Lufttemperatur). In Chiang Mais Tal herrschen klare 16 bis 29 °C, bevor ab 27. Dezember die nächste Kaltluftwelle durchzieht.',
        days: [
          { dayLabel: 'Do 24.12.', conditionKey: 'cool-clear', conditionText: 'Gipfelfrost −1 °C, Tal sonnig-kühl', highC: 29, lowC: 16, rainPct: 0 },
          { dayLabel: 'Fr 25.12.', conditionKey: 'cool-clear', conditionText: 'Trocken, klarer Weihnachtshimmel', highC: 28, lowC: 15, rainPct: 0 },
          { dayLabel: 'Sa 26.12.', conditionKey: 'cool-clear', conditionText: 'Kühl am Morgen, Kälteschub naht', highC: 28, lowC: 14, rainPct: 0 },
        ],
      },
      articles: [
        {
          id: 'cm-1',
          kicker: 'Winterwunder im Norden',
          headline: 'Minus ein Grad am Boden: Zweiter Raureif der Saison verzaubert den Gipfel des Doi Inthanon',
          subheadline:
            'Bei 5 Grad Lufttemperatur glitzert am Morgen des 24. Dezember weißes „Moei Khap“ auf den Bergwiesen – tausende Besucher strömen in den Nationalpark',
          location: 'Chiang Mai (Doi Inthanon)',
          byline: 'Von unserer Nordthailand-Redaktion',
          spanTwoColumns: true,
          photoSlotId: 'photo_cm_doitung',
          photoCaption: 'Weißes Weihnachten auf Thailands Dach: Auf den Grasflächen am Doi Inthanon zauberten minus ein Grad Bodentemperatur glitzernden Raureif.',
          pullQuote:
            '„Wer für ein bisschen Frostgefühl nicht bis in die Alpen fliegen möchte, bekommt auf Thailands höchstem Berg an Heiligabend glitzernde Grashalme gratis.“',
          paragraphs: [
            'Pünktlich zu Heiligabend hat Nordthailand seinen Besuchern eine kleine Portion echte weiße Weihnacht geliefert – zumindest auf den Grashalmen von Thailands höchstem Berg. Wie The Nation berichtet, verzeichnete der Nationalpark Doi Inthanon am Morgen des 24. Dezember bereits den zweiten Raureif („Moei Khap“) dieser Wintersaison. Während die Lufttemperatur am Gipfel auf knackige fünf Grad Celsius fiel, sank das Thermometer direkt über dem Grasboden sogar auf minus ein Grad. Binnen Minuten überzogen feine weiße Eiskristalle Wiesen, Holzgeländer und Autodächer unter einem wolkenlosen, stahlblauen Dezemberhimmel.',
            'Für thailändische Urlauber aus dem heißen Süden und aus Bangkok ist dieses seltene Naturschauspiel ein absoluter Höhepunkt des Jahres. Schon vor Sonnenaufgang schlängelten sich Fahrzeuge voller fröhlich eingemummelter Familien in bunten Daunenjacken, Wollmützen und Fäustlingen hinauf zum Aussichtspunkt Kew Mae Pan, um den goldenen Sonnenaufgang über einem dichten weißen Nebelmeer einzufangen. Und während die Einheimischen begeistert dampfende Atemwolken fotografierten, staunten vereinzelte europäische Besucher in dünnen Pullovern amüsiert über das enthusiastische Ski-Outfit bei fünf Grad.',
            'Parkranger rechnen angesichts der vom TMD angekündigten nächsten Kaltluftwelle ab dem 27. Dezember mit noch mehr Raureif-Morgen rund um den Jahreswechsel. Wer selbst hinauffahren möchte, sollte früh starten, die Bremsen seines Wagens für die steile Talfahrt prüfen und tatsächlich eine vernünftige Jacke einpacken – denn oben auf 2.565 Metern verliert selbst der spöttischste Flip-Flop-Tourist rasch seinen Übermut.',
          ],
        },
        {
          id: 'cm-2',
          kicker: 'Umwelt & Gewässer',
          headline: 'Anhörungen zu Kok, Sai und Ruak: Nordthailand will Giftflüsse zu Kontrollzonen erklären',
          subheadline:
            'Umweltbehörde in Chiang Mai startet öffentliche Konsultationen wegen Schwermetall- und Arsenbelastung aus Bergbaugebieten jenseits der Grenze zu Myanmar',
          location: 'Chiang Mai / Chiang Rai',
          byline: 'Von unserer Nordthailand-Redaktion',
          paragraphs: [
            'Hinter der glasklaren Winteridylle Nordthailands schwelt ein gravierendes Umweltproblem, das nun in eine verbindliche juristische Phase eintritt. Wie regionale Behörden und The Thaiger berichten, hat das Büro für natürliche Ressourcen und Umwelt in Chiang Mai öffentliche Anhörungen zur formellen Ausweisung von Risikogebieten entlang der nördlichen Flüsse Kok, Sai und Ruak als offizielle Verschmutzungs-Kontrollzonen eingeleitet. Auslöser sind anhaltende Besorgnisse über erhöhte Schwermetall- und Arsenwerte im Wasser, die Fachleute und Anwohner mit unkontrollierten Bergbauaktivitäten stromaufwärts im Norden Myanmars in Verbindung bringen. Bereits seit dem Frühjahr hatten unabhängige Probenahmen wiederholt Alarm ausgelöst.',
            'Mit der förmlichen Erklärung zur Kontrollzone erhielten Provinzbehörden in Chiang Mai und Chiang Rai deutlich stärkere rechtliche Handhaben, engmaschige Laborprüfungen zu finanzieren, Warn- und Schutzprogramme für Trinkwasser und Landwirtschaft auszurollen sowie den diplomatischen Druck aus Bangkok auf Nachbarstaaten und Minenbetreiber zu erhöhen. Landwirte, Fischer und Gemeinden entlang der Flussläufe forderten in den Beratungen volle Transparenz über jede einzelne Messreihe sowie verlässliche Alternativen für die Bewässerung sensibler Kulturen. Besonders die Reisanbau- und Gemüsebetriebe im Tal des Kok-Flusses bangen um ihren Ruf auf nationalen Märkten.',
            'Gerade weil Nordthailand stolz auf seine landwirtschaftlichen Qualitätsprodukte und den naturnahen Ökotourismus ist, duldet das Thema keinen politischen Aufschub. Saubere Flüsse lassen sich eben nicht einfach per Werbeslogan herbeireden – sie brauchen harte Messdaten, klare Zuständigkeiten und grenzüberschreitende Diplomatie.',
          ],
        },
        {
          id: 'cm-3',
          kicker: 'Smog & Agrar-Recherche',
          headline: 'Mais für Fleisch, Rauch für die Stadt: Studie beleuchtet verborgene Lieferketten hinter Chiang Mais Smog',
          subheadline:
            'Eine aktuelle Untersuchung von Mongabay zeigt, wie Futtermais-Anbau und Brandrodung in den Bergen eng mit großen Fleisch-Lieferketten verflochten sind',
          location: 'Chiang Mai',
          byline: 'Von unserer Umweltredaktion',
          paragraphs: [
            'Noch atmet Chiang Mai herrlich frische Winterluft, doch bereits wenige Wochen vor der gefürchteten Brennsaison sorgt eine tiefgehende Recherche für unbequeme Einsichten. Ein am 23. Dezember veröffentlichter Bericht der Umweltplattform Mongabay durchleuchtet die oft vernebelten agrarischen Lieferketten hinter Nordthailands alljährlicher Rauchkrise. Im Mittelpunkt steht der großflächige Anbau von Futtermais an steilen Berghängen, bei dem Erntereste aus Kostengründen nach wie vor häufig abgebrannt werden, um die Felder rasch für die nächste Aussaat vorzubereiten.',
            'Die Autoren zeigen, dass das Problem sich nicht einfach auf einzelne Kleinbauern abwälzen lässt, die meist unter hohem Schulden- und Preisdruck wirtschaften. Stattdessen fließen enorme Mengen des Bergland-Maises über Zwischenhändler in die Futtermittel- und Fleischindustrie großer Konzerne – oft ohne lückenlose Rückverfolgbarkeit, ob die Ware von brandrodungsfreien Flächen stammt. Umweltökonomen fordern daher neben staatlichen Feuerverboten verbindliche Lieferketten-Nachweise, faire Aufkaufpreise für rauchfrei geernteten Mais sowie bezahlbare Maschinen zur Weiterverarbeitung von Ernteresten zu Biomasse oder Kompost.',
            'Für Chiang Mais Einwohner, Hoteliers und Langzeitgäste ist die Analyse ein wichtiger Realitätscheck vor dem Frühjahr 2027. Solange der Rauch an den Hängen ökonomisch billiger bleibt als die umweltfreundliche Ernte, wird jeder Frühling im Norden ein Kampf um klare Sicht bleiben.',
          ],
        },
        {
          id: 'cm-4',
          kicker: 'Kurioses aus der Altstadt',
          headline: 'Kurioser Stammgast im Nudellokal: Ausländer isst wiederholt Reste fremder Tische in Chiang Mai',
          subheadline:
            'Mitarbeiter einer bekannten Nudelsuppen-Kette bitten nach mehreren skurrilen Vorfällen um Rat bei den Behörden – Social Media diskutiert zwischen Mitgefühl und Kopfschütteln',
          location: 'Chiang Mai',
          byline: 'Von unserer Nordthailand-Redaktion',
          paragraphs: [
            'In Chiang Mais quirliger Gastronomieszene ist man eigentlich an schräge Urlauber-Gewohnheiten gewöhnt – doch ein Vorfall, über den Khaosod English am 24. Dezember berichtete, ließ selbst erfahrene Kellner ratlos zurück. In mehreren Filialen eines beliebten lokalen Nudelsuppen-Restaurants spazierte wiederholt ein ausländischer Mann herein, steuerte gezielt noch nicht abgeräumte Tische abgereister Gäste an und löffelte seelenruhig die übrig gebliebenen Nudeln und Brühe aus den fremden Schüsseln. Bevor das Personal recht wusste, wie es höflich reagieren sollte, war der ungebetene Reste-Esser meist schon wieder verschwunden.',
            'Weil sich das ungewöhnliche Verhalten über verschiedene Filialen hinweg wiederholte und andere Gäste verständlicherweise irritierte, wandten sich die Betreiber schließlich über lokale Medien und an Behörden mit der Bitte um Rat, wie man mit dem Mann angemessen und menschlich umgehen könne. Denn hinter dem skurrilen Bild könnte ebenso gut eine akute finanzielle Notlage oder eine psychische Krise stecken wie exzentrischer Geiz. In thailändischen Online-Foren reichten die Reaktionen entsprechend von besorgten Hilfsangeboten bis zu ironischen Kommentaren über das sprichwörtliche „Extreme Budget Backpacking“.',
            'Die Geschichte zeigt einmal mehr die bemerkenswerte thailändische Geduld im Umgang mit befremdlichen Situationen: Statt sofort grob durchzugreifen, suchten die Lokalbetreiber zunächst das Gespräch mit Behörden und Sozialstellen. Denn auch in einer weltbekannten Genussstadt gilt: Niemand sollte aus Verzweiflung von fremden Tellern essen müssen – und wer schlicht sein Reisebudget vergessen hat, findet in Chiang Mai schon für fünfzig Baht eine dampfende, ganz eigene Schüssel Khao Soi.',
          ],
        },
        {
          id: 'cm-5',
          kicker: 'Stadtbild & Nord-Tourismus',
          headline: 'Kabel unter die Erde in Nimman und neues Königliches Denkmal in Chiang Rai: Der Norden rüstet für Neujahr',
          subheadline:
            'Zwischen kurzzeitigen Baustellen im Trendviertel, neuen Cafés und einem feierlich eröffneten Kultur-Pavillon im Nachbar-Chiang Rai brummt die Hochsaison',
          location: 'Chiang Mai / Chiang Rai',
          byline: 'Von unserer Nordthailand-Redaktion',
          paragraphs: [
            'Wer in diesen Dezembertagen durch Chiang Mais trendiges Viertel Nimmanhaemin bummelt, spürt den doppelten Pulsschlag einer Stadt im Aufbruch. Wie der Chiang Mai Brief und lokale Stadtguides berichten, boomen pünktlich zur kühlen Hochsaison neue Spezialitäten-Cafés, kleine Handwerksmärkte und Freiluft-Konzerte, während gleichzeitig das langfristige Großprojekt zur Verlegung der berüchtigten oberirdischen Strom- und Internetkabel unter die Erde weiter vorangetrieben wird. Zwar sorgen die Arbeiten stellenweise für vorübergehende Gehweg-Engpässe und kurze Umleitungen, doch auf den bereits fertiggestellten Abschnitten belohnt endlich ein freier Blick auf Himmel, Bäume und das Panorama des Doi Suthep für jede Minute Baustellen-Geduld.',
            'Ein Stück weiter nördlich meldete auch die Nachbarprovinz Chiang Rai pünktlich vor dem Jahreswechsel einen neuen kulturellen Anziehungspunkt. Dort wurde feierlich ein repräsentativer Gedenk-Pavillon zu Ehren des Königlichen Vaters der modernen thailändischen Medizin und der Prinzessin-Mutter eingeweiht, der eng an die beliebten Hochland-Projekte rund um Doi Tung anknüpft. Tourismusplaner erwarten, dass die neue Stätte bereits zwischen Weihnachten und Neujahr tausende inländische Reisende zusätzlich in den hohen Norden lockt.',
            'Zusammen mit trockener Luft, angenehmen Tageswerten unter 30 Grad und kreativen Abendmärkten präsentieren sich Chiang Mai und Chiang Rai so frisch wie selten. Einzig die berühmten schwarzen Kabelknäuel auf alten Urlaubsfotos dürften bald endgültig Museumsstatus erreichen.',
          ],
        },
      ],
    },

    // =========================================================================
    // 8. ISAAN
    // =========================================================================
    {
      id: 'isaan',
      title: 'ISAAN',
      subtitle: 'Nordosten, Motorway M6, Sicherheit, Kältefront und Messen',
      editionPage: 'Seite 10',
      weather: {
        regionKey: 'isaan',
        regionName: 'Isaan / Nordosten (TMD)',
        currentC: 27,
        summary:
          'Im Nordosten weht eine frische, trockene Winterbrise bei 14 bis 15 °C am Morgen. Ab dem 27. Dezember trifft die neue chinesische Kaltluftfront den Isaan am härtesten: Das TMD prognostiziert einen kräftigen Temperatursturz um 3 bis 7 °C.',
        days: [
          { dayLabel: 'Do 24.12.', conditionKey: 'cool-clear', conditionText: 'Trocken-frisch, klarer Himmel', highC: 28, lowC: 15, rainPct: 0 },
          { dayLabel: 'Fr 25.12.', conditionKey: 'cool-clear', conditionText: 'Sonnig, kühle Nächte im Nordosten', highC: 28, lowC: 14, rainPct: 0 },
          { dayLabel: 'Sa 26.12.', conditionKey: 'cool-clear', conditionText: 'Windig, Minus-7-Grad-Schub ab 27.12.', highC: 26, lowC: 13, rainPct: 0 },
        ],
      },
      articles: [
        {
          id: 'isaan-1',
          kicker: 'Verkehrs-Meilenstein',
          headline: '196 Kilometer freie Fahrt ab 25. Dezember: Motorway M6 nach Korat öffnet rund um die Uhr und mautfrei',
          subheadline:
            'Straßenbaubehörde DOH schaltet die gesamte Strecke von Bang Pa-in bis Nakhon Ratchasima frei, um den gefürchteten Neujahrs-Stau auf der Mittraphap Road zu brechen',
          location: 'Nakhon Ratchasima (Korat)',
          byline: 'Von unserer Isaan-Redaktion',
          spanTwoColumns: true,
          photoSlotId: 'photo_isaan_expo',
          photoCaption: 'Aufatmen für Millionen Heimkehrer: Die spektakuläre Hochstraße der M6 am Lam-Takhong-Stausee öffnet ab 25. Dezember komplett mautfrei.',
          pullQuote:
            '„Wer früher acht Stunden im Schritttempo über die Mittraphap Road kroch, darf die neue 196-Kilometer-M6 zu Recht als das schönste Weihnachtsgeschenk des Nordostens feiern.“',
          paragraphs: [
            'Für Millionen Familien, die zum Jahreswechsel aus dem Großraum Bangkok in ihre Heimatprovinzen im Nordosten aufbrechen, klingt diese Nachricht besser als jedes Weihnachtslied. Wie The Nation und The Thaiger berichten, gibt das Department of Highways (DOH) ab dem 25. Dezember 2026 die komplette, 196 Kilometer lange Strecke des neuen Intercity-Motorways M6 zwischen Bang Pa-in und Nakhon Ratchasima (Korat) rund um die Uhr und vollständig mautfrei für den Verkehr frei. Die vorübergehende Vollöffnung über die Feiertage soll endlich den legendären Flaschenhals entlang der Mittraphap Road (Highway 2) entlasten, auf der sich Rückkehrer bislang regelmäßig stundenlang Stoßstange an Stoßstange durch die Hügel von Pak Chong quälten.',
            'Besonders spektakulär ist der auf hohen Pfeilern geführte Abschnitt entlang des malerischen Lam-Takhong-Stausees, der Autofahrern einen Panoramablick über Wasser, Windräder und grüne Hügel schenkt, den man sonst eher aus Alpen-Autobahnprospekten kennt. Die Behörde richtete entlang der neuen Trasse temporäre Rastzonen, Toiletten, Abschleppbereitschaften und klare Tempokontrollen ein, appellierte jedoch ausdrücklich an alle Fahrer, nicht auf dem Seitenstreifen für Selfies mit Stausee-Kulisse anzuhalten. Genau dieser Fototrieb hatte bei früheren Teilöffnungen regelmäßig für brenzlige Situationen gesorgt.',
            'Für Wirtschaft, Tourismus und Familien im gesamten Isaan markiert die durchgehende Öffnung einen echten Wendepunkt. Wenn die Fahrt nach Korat deutlich planbarer wird, rückt der gesamte Nordosten spürbar näher an die Hauptstadt heran – und der duftende Klebreis bei den Großeltern kommt endlich warm auf den Tisch.',
          ],
        },
        {
          id: 'isaan-2',
          kicker: 'Trauer in Korat',
          headline: 'Trauer in Korat: Angeschossener Verkehrspolizist Pol. Lt. Wutthi erliegt seinen Verletzungen',
          subheadline:
            'Sechs Tage nach den Schüssen an einer Alkoholkontrolle stirbt der Beamte im Krankenhaus – mutmaßlicher Täter, ein ehemaliger Ranger, sitzt bereits in Haft',
          location: 'Nakhon Ratchasima',
          byline: 'Von unserer Isaan-Redaktion',
          paragraphs: [
            'Über der Polizei und der Bevölkerung in Nakhon Ratchasima liegt an Heiligabend tiefe Trauer. Wie Khaosod English berichtet, verstarb Polizeileutnant Wutthi Yayiram am 24. Dezember im Krankenhaus an den Folgen seiner schweren Schussverletzungen. Der engagierte Beamte hatte sechs Tage lang auf der Intensivstation um sein Leben gekämpft, nachdem er am 18. Dezember während einer regulären Alkoholkontrolle am Straßenrand aus nächster Nähe von drei Kugeln getroffen worden war. Kollegen, Vorgesetzte und zahlreiche Bürger bekundeten der Familie des Verstorbenen ihre tiefe Anteilnahme und würdigten seinen pflichtbewussten Einsatz für die Verkehrssicherheit.',
            'Der mutmaßliche Schütze – nach Angaben der Ermittler ein ehemaliger paramilitärischer Ranger – war bereits wenige Stunden nach der Tat gefasst worden. Nach dem Tod des Polizisten werden die Anklagepunkte gegen den Verdächtigen nun entsprechend auf Mord an einem Amtsträger im Dienst ausgeweitet. Die Tat hat landesweit erneut Diskussionen über die Gefährdung von Verkehrspolizisten an nächtlichen Kontrollpunkten sowie über die Kontrolle illegaler oder unsachgemäß gelagerter Schusswaffen entfacht.',
            'Gerade jetzt, da tausende Beamte im ganzen Land ihre Feiertags-Kontrollstellen gegen Trunkenheit am Steuer besetzen, rückt das Schicksal von Pol. Lt. Wutthi den oft unterschätzten Mut im täglichen Streifendienst schmerzhaft ins Bewusstsein. Die Provinz Korat nimmt Abschied von einem Beamten, der schlicht seinen Job tat, damit andere sicher nach Hause kommen.',
          ],
        },
        {
          id: 'isaan-3',
          kicker: 'Kriminalfall Korat',
          headline: 'Verzweifelter Appell einer Mutter: Suche nach Mörder der 20-jährigen Studentin „Nong Ice“ in Korat',
          subheadline:
            'Eine Woche nach dem brutalen Verbrechen vom 17. Dezember bittet die Familie öffentlich um Hinweise – Polizei intensiviert Fahndung im Umfeld',
          location: 'Nakhon Ratchasima',
          byline: 'Von unserer Isaan-Redaktion',
          paragraphs: [
            'Eine weitere schwere Familientragödie hält die Menschen in Nakhon Ratchasima an diesem Donnerstag in Atem. Wie Khaosod English berichtet, wandte sich die Mutter der 20-jährigen Berufsschulstudentin „Nong Ice“ am 24. Dezember mit einem bewegenden öffentlichen Appell an Ermittler und Nachbarn, um eine Woche nach dem brutalen Mord an ihrer Tochter endlich Gewissheit zu erlangen. Die junge Frau war am 17. Dezember tot in ihrem Wohnhaus aufgefunden worden; die Umstände der Tat hatten die gesamte Nachbarschaft zutiefst erschüttert.',
            'Ermittlungsteams der Provinzpolizei werten weiterhin forensische Spuren, Telefonverbindungsdaten sowie Überwachungskameras in den umliegenden Wohnstraßen aus und befragten bereits zahlreiche Personen aus dem Bekannten- und Ausbildungsumfeld des Opfers. Bislang konnte jedoch noch kein Durchbruch mit einer Festnahme verkündet werden, was die Qual der Angehörigen über die Feiertage kaum erträglich macht. Die Mutter bat inständig jeden, der am 17. Dezember verdächtige Fahrzeuge oder Personen beobachtet hat, sein Schweigen zu brechen und die Polizei zu informieren.',
            'In Korat wächst zugleich die öffentliche Solidarität mit der trauernden Familie, und lokale Bürgerinitiativen fordern mehr Tempo sowie volle Einsatzstärke der Kriminalpolizei. Denn erst wenn der Täter vor Gericht steht, kann die Familie zumindest einen ersten Schritt in Richtung Gerechtigkeit gehen.',
          ],
        },
        {
          id: 'isaan-4',
          kicker: 'Kältefront im Nordosten',
          headline: 'Bis zu sieben Grad kälter ab 27. Dezember: Isaan vor dem stärksten Kälte-Einbruch der Weihnachtswoche',
          subheadline:
            'Das TMD warnt die Provinzen von Loei bis Ubon Ratchathani vor eisigem Nordostwind, trockener Luft und erhöhtem Risiko für Atemwegsinfekte sowie Flurbrände',
          location: 'Khon Kaen / Udon Thani',
          byline: 'Von unserer Isaan-Redaktion',
          paragraphs: [
            'Kein Landesteil bekommt Thailands echte Winterseite so direkt zu spüren wie die weite Hochebene des Isaan – und pünktlich nach den Weihnachtsfeiertagen legt die Natur noch einmal kräftig nach. Wie Thai PBS World unter Berufung auf das Thailändische Meteorologische Amt (TMD) meldet, zieht zwischen dem 27. und 30. Dezember ein starkes chinesisches Hochdruckgebiet direkt über den Nordosten hinweg. Die Folge ist ein spürbarer Temperatursturz von drei bis sieben Grad Celsius, begleitet von strammem, knochentrockenem Nordostwind. In höheren Lagen wie Loei und Phu Kradueng dürften die Morgenwerte erneut in den einstelligen Bereich rutschen, während selbst in den Städten Korat, Khon Kaen und Udon Thani frische 11 bis 13 Grad am frühen Morgen erwartet werden.',
            'Gesundheitsämter und Provinzbehörden raten älteren Menschen und Kindern zu warmer Nachtkleidung und erinnern angesichts der extrem trockenen Luft eindringlich an Brandschutz – sowohl bei kleinen wärmenden Hof-Feuern in Dörfern als auch auf abgeernteten Reisfeldern. Zugleich freuen sich Betreiber von Abendmärkten, Moo-Krata-Grillrestaurants und heißen Suppenküchen über das kalte Wetter: Nichts weckt im Nordosten mehr Appetit auf dampfendes Tisch-Barbecue als eine klare Winternacht unter 15 Grad.',
            'Reisende, die auf dem neuen Motorway M6 in den Isaan fahren, sollten neben Geschenken also unbedingt einen dicken Pullover und Socken einpacken. Denn nachts auf einer gefliesten Dorf-Terrasse im Nordosten wirkt das tropische Klischee von Thailand überraschend weit weg.',
          ],
        },
        {
          id: 'isaan-5',
          kicker: 'Wirtschaft, Messen & Kultur',
          headline: 'The Mall Korat bleibt offen und Gartenbau-Expo in Udon Thani rüstet nach: Rückenwind für den Nordosten',
          subheadline:
            'Handelsriese zerstreut Schließungsgerüchte in Korat, Udon Thani verbessert Besucherlogistik seiner bis März laufenden Expo – und TAT wirbt für Khon Kaen',
          location: 'Korat / Udon Thani / Khon Kaen',
          byline: 'Von unserer Isaan-Redaktion',
          paragraphs: [
            'Zum Jahresabschluss darf der Nordosten gleich eine ganze Reihe erfreulicher Wirtschafts- und Kulturnachrichten verbuchen. In Nakhon Ratchasima sorgte die Mall Group laut Der Farang für breite Erleichterung bei Beschäftigten, Mietern und Kunden: Entgegen früherer Befürchtungen wird „The Mall Korat“ auch über den Januar 2027 hinaus ganz regulär geöffnet bleiben, während die laufenden Pachtgespräche konstruktiv fortgeführt werden. Gleichzeitig beleben regionale Winterfeste wie das eröffnete Sung-Noen-Festival sowie neu freigegebene Verkehrsunterführungen Handel und Gastronomie in der gesamten Provinz.',
            'Weiter nördlich entwickelt sich die große Internationale Gartenbau-Expo in Udon Thani (1. November 2026 bis 14. März 2027) zum kräftigen Besuchermagneten für den oberen Isaan. Nach ersten Rückmeldungen von Gästen zu Abläufen und Wegen haben die Veranstalter laut regionalen Berichten gezielte Verbesserungen bei Shuttle-Strömen, Beschilderung und Aufenthaltsbereichen umgesetzt, sodass die weitläufigen internationalen Gärten und königlichen Pavillons in den Ferien noch entspannter erkundet werden können.',
            'Flankiert wird dieser Aufschwung von einer gezielten Kampagne der Tourismusbehörde TAT, die neben Udon Thanis UNESCO-Welterbe Ban Chiang auch Khon Kaen verstärkt als authentische Zweit-Destination für internationale Reisende vermarktet. Zusammen mit der freien Fahrt auf der M6 zeigt der Isaan zum Jahreswechsel selbstbewusst, dass er längst mehr ist als nur die Durchgangsregion auf dem Weg nach Laos.',
          ],
        },
      ],
    },
  ],
};
