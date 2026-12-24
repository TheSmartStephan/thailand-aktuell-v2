import type { NewspaperEdition } from '../types';

export const EDITION_EN: NewspaperEdition = {
  lang: 'en',
  metaTitle: 'THAILAND AKTUELL — Issue No. 12 · Thursday, 24 December 2026',
  metaDescription:
    'THAILAND AKTUELL, Issue No. 12 of 24 December 2026 — Editor-in-Chief: Stephan Schmidt. Independent digital daily newspaper covering Thailand across all eight regions.',
  ui: {
    mastheadTitle: 'THAILAND AKTUELL',
    mastheadSubtitle: 'INDEPENDENT DIGITAL DAILY NEWSPAPER FOR THE KINGDOM',
    issueLine: 'Issue No. 12 · Volume 1',
    editorInChiefLine: 'Editor-in-Chief: Stephan Schmidt',
    dateLine: 'Thursday, 24 December 2026 · Bangkok / Hanover',
    regionsBar: 'NATIONAL · BANGKOK · PATTAYA · KOH SAMUI · KOH CHANG · PHUKET · CHIANG MAI · ISAAN',
    languageBarLabel: 'Select language edition',
    printPdfButton: 'Print / PDF',
    exportHtmlButton: 'Save HTML',
    exportAllButton: 'All 7 HTML files',
    marketsHeading: 'Stock Market, FX & Commodities',
    marketsSubheading: 'Bangkok Reference Rates · As of 24.12.2026 (SET, BOT, GTA, EPPO)',
    stockSectionLabel: 'Thai Stock Exchange',
    fxSectionLabel: 'Exchange Rates (Baht)',
    commoditiesSectionLabel: 'Gold & Crude Oil',
    fuelSectionLabel: 'Fuel Prices (Bangkok)',
    frontWeatherHeading: 'Weather in Thailand',
    frontWeatherSubheading: 'Overview of Classic Regions · 24–26 December 2026',
    forecastLabel: '3-Day Forecast',
    cartoonHeading: 'Cartoon of the Day',
    cartoonTitle: '“18°C: Parkas Out, Iced Tea In!” — Thailand’s Favourite Winter Cold-Snap Ritual',
    cartoonCaption:
      'While genuine frost glistens at −1°C on Doi Inthanon and another Chinese cold front approaches for 27 December, Chiang Mai plays out its beloved December comedy: locals cheerfully bundle into ski parkas and mittens while sipping iced tea at 18°C beside a bewildered European visitor in shorts.',
    aiGeneratedCredit: 'AI-generated illustration',
    photoPlaceholderBadge: 'Photo Placeholder · Nano Banana 3',
    nanoBananaPromptLabel: 'English Image Prompt for Nano Banana 3:',
    copyPromptLabel: 'Copy prompt',
    copiedPromptLabel: 'Copied',
    insertPhotoLabel: 'Insert photo',
    replacePhotoLabel: 'Replace',
    removePhotoLabel: 'Remove',
    masterSyncHint: 'Inserted once in the German master edition — automatically synced across all 7 language editions.',
    goToGermanMasterLabel: 'Insert in German edition',
    photoModalTitle: 'Insert Editorial Photo (All 7 Editions)',
    photoModalUploadTab: 'Upload image file',
    photoModalUrlTab: 'Paste image URL',
    photoModalUrlPlaceholder: 'https://... or /images/my-photo.jpg',
    photoModalSave: 'Apply & hide prompt',
    photoModalCancel: 'Cancel',
    photoModalHint:
      'Once you apply the image, the Nano Banana 3 prompt disappears and the photo immediately appears across all seven language editions.',
    videoHeading: 'Editorial Video Report',
    videoPlaceholderTitle: 'Embedded Video Placeholder (Thailand National)',
    videoPlaceholderDesc:
      'Paste a YouTube, Vimeo or MP4 URL here to display a topical video feature for Issue No. 12 directly inside the national news section.',
    videoCaption:
      'Editorial video briefing on the “Gun Jompalang” arrest in Bangkok, Christmas Eve PM2.5 smog alerts across 23 districts, and the second winter frost on Doi Inthanon.',
    videoInsertButton: 'Embed video URL',
    videoRemoveButton: 'Remove video',
    videoUrlPlaceholder: 'https://www.youtube.com/watch?v=... or https://.../video.mp4',
    impressumHeading: 'Imprint & Legal Notice',
    impressumAiNotice:
      'The articles on this page are created with the assistance of artificial intelligence and editorially reviewed prior to publication. (Die Beiträge auf dieser Seite werden mithilfe künstlicher Intelligenz erstellt und vor der Veröffentlichung redaktionell geprüft.)',
    impressumLegalIntro: 'Information pursuant to Section 5 DDG and editorially responsible pursuant to Section 18 (2) MStV:',
    impressumResponsibleLabel: 'Editor-in-Chief & Publisher',
    impressumContactLabel: 'Contact',
    impressumDisclaimerTitle: 'Disclaimer & Sources',
    impressumDisclaimerText:
      'All reports are researched daily from publicly accessible Thai and international news sources, independently summarized and editorially reviewed before publication. Despite utmost care, no liability is assumed for stock quotes, exchange rates, fuel prices or weather forecasts. External links remain outside our sphere of responsibility.',
    impressumCopyrightTitle: 'Copyright & Image Disclosure',
    impressumCopyrightText:
      'The independently written texts and newspaper layout are protected by copyright. All editorial illustrations and AI-generated visuals are discreetly labelled as AI-generated in their captions.',
    backToTopLabel: 'Back to top',
    editionsLinkedNote: 'Issue No. 12 · Linked HTML editions: de.html · th.html · en.html · ru.html · zh.html · fr.html · es.html',
  },
  frontWeatherCities: [
    { city: 'Bangkok', highC: 33, lowC: 23, conditionKey: 'partly-cloudy', conditionText: 'Morning mist, PM2.5 in 23 districts' },
    { city: 'Pattaya', highC: 31, lowC: 23, conditionKey: 'sun', conditionText: 'Sunny, crisp festive breeze' },
    { city: 'Hua Hin', highC: 30, lowC: 22, conditionKey: 'partly-cloudy', conditionText: 'Breezy, mostly bright skies' },
    { city: 'Phuket', highC: 32, lowC: 25, conditionKey: 'partly-cloudy', conditionText: 'Bright, isolated passing showers' },
    { city: 'Krabi', highC: 32, lowC: 24, conditionKey: 'sun', conditionText: 'Sunny & warm, calm sea' },
    { city: 'Koh Samui', highC: 27, lowC: 24, conditionKey: 'rain', conditionText: 'Monsoon showers, 2–3 m waves' },
    { city: 'Koh Chang', highC: 31, lowC: 23, conditionKey: 'sun', conditionText: 'Sunny, fresh easterly breeze' },
    { city: 'Hat Yai', highC: 29, lowC: 23, conditionKey: 'rain', conditionText: 'Heavy showers, 6 southern provinces' },
    { city: 'Chiang Mai', highC: 29, lowC: 16, conditionKey: 'cool-clear', conditionText: 'Cool, −1 °C frost on Doi Inthanon' },
    { city: 'Chiang Rai', highC: 27, lowC: 13, conditionKey: 'cool-clear', conditionText: 'Crisp & frosty on mountain peaks' },
    { city: 'Isaan (Korat)', highC: 28, lowC: 15, conditionKey: 'cool-clear', conditionText: 'Fresh, −3 to −7 °C surge 27 Dec' },
    { city: 'Khon Kaen', highC: 28, lowC: 14, conditionKey: 'cool-clear', conditionText: 'Dry & cool, cold front approaching' },
  ],
  rubrics: [
    {
      id: 'ueberregional',
      title: 'THAILAND NATIONAL',
      subtitle: 'Justice, Trade, Economy, Security and Festive Weather',
      editionPage: 'Pages 1–2',
      includeVideoPlaceholder: true,
      weather: {
        regionKey: 'national',
        regionName: 'Nationwide Trend (TMD)',
        currentC: 31,
        summary:
          'The Thai Meteorological Department (TMD) reports a brief Christmas Eve lull with light morning mist in central Thailand and heavy thundershowers across six southern provinces. From 27 to 30 December, a powerful Chinese high-pressure surge will slash temperatures by 3–7°C in Isaan and 2–5°C across the North, Central Plains and Bangkok.',
        days: [
          { dayLabel: 'Thu 24 Dec', conditionKey: 'partly-cloudy', conditionText: 'Morning mist, southern showers', highC: 31, lowC: 16, rainPct: 20 },
          { dayLabel: 'Fri 25 Dec', conditionKey: 'sun', conditionText: 'Bright & pleasant Christmas Day', highC: 31, lowC: 15, rainPct: 15 },
          { dayLabel: 'Sat 26 Dec', conditionKey: 'cool-clear', conditionText: 'Freshening winds before cold snap', highC: 30, lowC: 14, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'nat-1',
          kicker: 'Justice & Media Shock',
          headline: '46 Million Baht Frozen: DSI and CIB Arrest Star Influencer “Gun Jompalang” in Bangkok',
          subheadline:
            'Special investigators move in on Pinklao as the high-profile charity personality faces public fraud, money-laundering and computer-crime charges',
          location: 'Bangkok',
          byline: 'By our Political & Justice Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_nat_cremation',
          photoCaption: 'Major legal blow for a viral figure: DSI and Central Investigation Bureau officers are tracing millions of baht in charity-linked accounts.',
          pullQuote:
            '“Years of livestreamed moral crusades fall strikingly quiet once 46 million baht sits under a court freeze.”',
          paragraphs: [
            'Thailand’s pre-holiday calm was jolted on Christmas Eve by one of the highest-profile arrests of the year. Officers from the Department of Special Investigation (DSI) and the Central Investigation Bureau (CIB) apprehended prominent social-media influencer and charity personality Kanthas Pongpaiboonwet—widely known nationwide as “Gun Jompalang”—in Bangkok’s Pinklao district. According to The Nation and the Bangkok Post, the arrest followed the freezing of roughly 46 million baht held across linked bank accounts. Authorities have lined up serious charges encompassing public fraud, money laundering and offences under the Computer Crime Act.',
            'For years, the charismatic online campaigner cultivated a vast following as a fearless fixer for crime victims and urgent grassroots causes, typically flanked by livestreams, flashing cameras and rapid QR-code fundraising appeals. Precisely because millions of everyday Thais chipped in small and large sums in good faith, the sudden turn of events has struck a raw nerve across the Kingdom. Investigators are now dissecting ledgers, digital chat histories and transfer trails to establish how much donated money actually reached those in need and whether sizeable sums were diverted elsewhere.',
            'Across social media, the arrest has reignited long-simmering calls for strict auditing rules governing private online charity drives that collect tens of millions of baht overnight with almost no independent oversight. As always, the accused retains the presumption of innocence until proven guilty in court. Still, Thailand’s freewheeling era in which viral sincerity doubled as an accounting audit may finally be drawing to a close.',
          ],
        },
        {
          id: 'nat-2',
          kicker: 'Trade & Economy',
          headline: 'Pushback Against US Tariffs: Thailand Seeks Exemptions for Seven Product Groups by 5 January',
          subheadline:
            'Commerce Minister Suphajee Suthumpun challenges US excess-capacity claims as the Bank of Thailand holds rates at 1.00% and lifts its 2027 growth forecast to 2.4%',
          location: 'Bangkok',
          byline: 'By our Business Desk',
          photoSlotId: 'photo_nat_tourism_fee',
          photoCaption: 'Year-end export diplomacy: Bangkok trade negotiators are pushing Washington for targeted carve-outs across key industrial sectors.',
          paragraphs: [
            'While much of the West slows down for Christmas, Thailand’s Ministry of Commerce is racing a sharp early-year deadline. As The Thaiger reports, Bangkok will file a formal response by 5 January 2027 challenging US findings on excess manufacturing capacity while pressing Washington for tariff exemptions covering six to seven key Thai product categories. Commerce Minister Suphajee Suthumpun noted that legal teams on both sides are currently scrubbing a draft bilateral trade framework so Thai exporters are not squeezed by fresh protectionist barriers as the new year opens.',
            'Domestic economic sentiment received a reassuring boost from the Bank of Thailand, which kept its benchmark policy rate unchanged at 1.00% at its final meeting of the year while raising its 2027 GDP growth forecast to 2.4%. Meanwhile, the Thai Enquirer reports that the Ministry of Finance is evaluating a revived tax-deduction shopping scheme along the lines of past “Shop Dee Mee Khuen” or Easy E-Receipt programmes to energise consumer spending early in 2027. Retailers and hoteliers warmly welcome the prospect of tax-deductible receipts softening any post-holiday spending dip.',
            'Bangkok’s financial markets greeted the blend of steady rates and stimulus talk with mild festive cheer on Thursday. The benchmark SET Index edged up to 1,459.25 points (+0.32%), while the baht firmed further to 36.35 against the euro and 34.01 per US dollar. Brent crude eased noticeably to $90.15 a barrel, and local 96.5% gold bars slipped to 58,550 baht per baht weight—leaving Thai households watching both the malls and the Yaowarat gold shops closely.',
          ],
        },
        {
          id: 'nat-3',
          kicker: 'Customs & Immigration',
          headline: '€66,800 Undeclared in Luggage: Suvarnabhumi Customs Seize 2.51 Million Baht in Cash',
          subheadline:
            'Traveller arriving from Mumbai caught bypassing currency rules as authorities also stress the strict gap between a Non-B visa and a work permit',
          location: 'Samut Prakan',
          byline: 'By our National News Desk',
          paragraphs: [
            'Walking through the green “nothing to declare” channel at Suvarnabhumi International Airport works best when one’s suitcase is not stuffed with enough crisp banknotes to buy a small condominium. As The Thaiger reports, alert Thai Customs officers intercepted an Indian passenger arriving from Mumbai after screening revealed large bundles of undeclared foreign currency in his baggage. An official count tallied exactly 66,800 euros—roughly 2.51 million baht—resulting in the immediate seizure of the cash and legal proceedings under Thailand’s Customs Act.',
            'Thai law requires travellers entering or leaving the Kingdom with foreign currency exceeding the equivalent of US$20,000 to file a declaration at customs. Filing the form costs nothing, whereas skipping it during peak festive screening can prove painfully expensive. Throughout the Christmas and New Year rush, customs and immigration teams at Thailand’s international gateways have stepped up risk-based checks targeting illicit cash couriers, smuggling and undeclared high-value goods.',
            'At the same time, immigration officials circulated a blunt holiday reminder aimed at foreign professionals and business owners across the country. Holding a Non-Immigrant B business visa does not, on its own, authorise anyone to work in Thailand; a separate, valid work permit remains strictly mandatory before taking up duties in any office, restaurant or resort. Between airport customs counters and labour inspections, Thailand is entering 2027 with noticeably less patience for creative interpretations of the rules.',
          ],
        },
        {
          id: 'nat-4',
          kicker: 'Courts & Politics',
          headline: 'Two-Year Article 112 Sentences and Senate-Rigging Evidence: Judicial Double Punch Before the Holidays',
          subheadline:
            'Criminal court jails three activists while the Supreme Court receives formal files alleging coordinated manipulation of the Senate selection process',
          location: 'Bangkok',
          byline: 'By our Political Desk',
          paragraphs: [
            'Thailand’s courthouses showed no signs of holiday drowsiness on Thursday. As the Bangkok Post reports, a Bangkok criminal court sentenced three pro-democracy activists to two years in prison each under Article 112 of the Criminal Code. The verdicts add to a steady stream of politically charged cases watched closely both inside the Kingdom and by international rights monitors, with defence lawyers swiftly preparing appeal filings and bail petitions.',
            'Almost simultaneously, a separate dossier landed at the Supreme Court carrying serious implications for the upper house of parliament. Judges formally received evidentiary submissions alleging orchestrated election-rigging and bloc-voting collusion during Thailand’s complex indirect Senate selection. Should the court find sufficient grounds to move forward, the proceedings could trigger significant political turbulence across Bangkok’s parliamentary landscape in early 2027.',
            'Adding to the seasonal chatter, former Prime Minister Thaksin Shinawatra once again brushed off speculation about a formal political comeback, reassuring critics that he is “done with politics.” Seasoned Bangkok observers received that pledge with a polite, knowing smile, aware that political retirement in Thailand has historically proved a remarkably flexible concept.',
          ],
        },
        {
          id: 'nat-5',
          kicker: 'Cold Front & Countdown',
          headline: 'Cold Surge From 27 December and “Amazing Thailand Countdown” in Ayutthaya: Kingdom Gears Up for New Year',
          subheadline:
            'TMD forecasts drops of up to 7°C in Isaan while TAT unveils a five-night heritage celebration at historic Wat Phra Si Sanphet',
          location: 'Ayutthaya / Bangkok',
          byline: 'By our National News Desk',
          paragraphs: [
            'Anyone assuming Thailand’s winter chill had already peaked should keep a proper jacket near the front door. According to a fresh Thai Meteorological Department (TMD) advisory carried by Thai PBS World, a strong high-pressure mass sweeping down from China between 27 and 30 December will slash temperatures by 3 to 7°C across the Northeast (Isaan) and by 2 to 5°C across the North, Central Plains, Bangkok and the East. Simultaneously, a vigorous northeast monsoon is whipping up 2- to 3-metre waves across the Gulf of Thailand—keeping small boats ashore—while six southern provinces brace for heavy thundershowers.',
            'To match the crisp festive evenings, the Tourism Authority of Thailand (TAT) has unveiled its marquee cultural celebration for the turn of the year. Running from 27 to 31 December, “Amazing Thailand Countdown in Ayothaya 2027” will illuminate the ancient brick chedis of Wat Phra Si Sanphet inside Ayutthaya Historical Park. Rather than relying solely on fireworks and pop stages, TAT is spotlighting high-value heritage tourism with architectural lighting, classical performances and traditional culinary showcases.',
            'For travellers heading home or sightseeing—including the more than 150,000 mourners and visitors who have already paid respects at the Royal Crematorium at Sanam Luang—the cooler late-December evenings offer rare tropical comfort. Thailand looks set to bid farewell to 2026 with crisp skies, rich history and a collective rush for cosy sweaters.',
          ],
        },
      ],
    },
    {
      id: 'bangkok',
      title: 'BANGKOK',
      subtitle: 'Air Quality, Urban Policing, Culture and the Chao Phraya',
      editionPage: 'Pages 3–4',
      weather: {
        regionKey: 'bangkok',
        regionName: 'Greater Bangkok (TMD)',
        currentC: 32,
        summary:
          'Light morning mist and stagnant winds trapped PM2.5 pollution across 23 Bangkok districts on Christmas Eve. Warm 32–33°C highs hold through 26 December before crisp northeasterly winds from 27 December cool the capital by 2–5°C and clear the skies.',
        days: [
          { dayLabel: 'Thu 24 Dec', conditionKey: 'partly-cloudy', conditionText: 'Morning haze, PM2.5 in 23 districts', highC: 33, lowC: 23, rainPct: 10 },
          { dayLabel: 'Fri 25 Dec', conditionKey: 'sun', conditionText: 'Warm, light afternoon breeze', highC: 32, lowC: 22, rainPct: 10 },
          { dayLabel: 'Sat 26 Dec', conditionKey: 'cool-clear', conditionText: 'Wind picking up, clearer air', highC: 31, lowC: 21, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'bkk-1',
          kicker: 'Environment & Health',
          headline: 'Christmas Eve Smog Blanket: PM2.5 Exceeds Safe Limits Across 23 Bangkok Districts',
          subheadline:
            'Polluted zones surge from just two districts to 23 overnight as stagnant air pushes Pathum Wan and Nong Khaem into the orange health-alert tier',
          location: 'Bangkok',
          byline: 'By our Bangkok City Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_bkk_rattanakosin',
          photoCaption: 'Hazy holiday skyline: Still winter air allowed fine particulate levels to spike swiftly across central and western Bangkok on Christmas Eve.',
          pullQuote:
            '“The Christmas lights along Pathum Wan sparkle brightly—unfortunately framed by an uninvited veil of PM2.5.”',
          paragraphs: [
            'Instead of crisp holiday air, Bangkok greeted residents and festive shoppers on 24 December beneath a stubborn pale-amber veil of fine dust. As The Nation and Asia News Network report, PM2.5 particulate concentrations exceeded safe daily limits across 23 Bangkok districts—a dramatic leap from just two affected districts the previous morning. Stagnant atmospheric conditions with minimal surface wind trapped vehicle exhaust and regional haze over the capital, driving central Pathum Wan and western Nong Khaem into the orange health-impact category.',
            'The Bangkok Metropolitan Administration (BMA) urged children, older residents and people with respiratory conditions to curb strenuous outdoor exercise and wear protective masks along busy thoroughfares. City inspectors also intensified exhaust checks on heavy diesel vehicles and active construction zones, though air-quality specialists note that regional agricultural drift and temperature inversions amplify every local emission. For holiday crowds around Siam and Ratchaprasong, the familiar seasonal contrast returned in full force: arctic air-conditioning inside glittering malls, mild haze the moment one steps onto the skywalk.',
            'Thankfully, relief is already marked on the calendar. Forecasters at the TMD expect brisk northeasterly winds arriving with the 27 December cold front to sweep the trapped haze out across the Gulf of Thailand. Until then, morning joggers in Lumphini Park would be wise to check live air-quality readings before lacing up.',
          ],
        },
        {
          id: 'bkk-2',
          kicker: 'Immigration Arrest',
          headline: 'Caught After 17 Years on the Run: Immigration Nab 65-Year-Old South Korean at Bangkok Construction Site',
          subheadline:
            'Fugitive wanted in Seoul over 300 million won in fraud losses arrested along Ekkachai–Bang Khun Thian Road',
          location: 'Bangkok (Bang Khun Thian)',
          byline: 'By our Bangkok City Desk',
          photoSlotId: 'photo_bkk_ferry',
          photoCaption: 'End of a 17-year disappearing act: Immigration investigators located the wanted suspect working quietly in southwestern Bangkok.',
          paragraphs: [
            'For more than seventeen years, a 65-year-old South Korean fugitive appeared to have vanished effortlessly into the sprawling outer suburbs of Bangkok. Just before Christmas, however, his marathon disappearing act ended abruptly beside concrete scaffolding. As The Thaiger reports, Thai Immigration Police tracked the man down to an active construction site along Ekkachai–Bang Khun Thian Road and arrested him without incident. Authorities in South Korea had issued multiple arrest warrants accusing him of fraud schemes causing financial losses exceeding 300 million won—roughly seven million baht.',
            'Investigators said the suspect deliberately avoided tourist hubs, luxury condominiums and formal banking channels throughout his long overstay, blending into everyday neighbourhood life through informal construction work and modest rentals. Closer data-sharing between South Korean law enforcement and Thai Immigration eventually narrowed his footprint to southwestern Bangkok, where plainclothes officers monitored the work site before moving in.',
            'The suspect now faces Thai legal proceedings for extensive illegal overstay prior to deportation to face justice in Seoul. For international fugitives still tempted to treat Thailand as an easy bolt-hole, the message from Bangkok’s immigration bureau is unmistakable: even a seventeen-year head start eventually runs out of road.',
          ],
        },
        {
          id: 'bkk-3',
          kicker: 'Arts & Christmas',
          headline: 'Light Art Instead of Mall Crowds: Historic Mahakan Fort Hosts Three Free Festive Nights',
          subheadline:
            '“Silpa Jab Jai” blends contemporary Christmas light projections with traditional Thai stage arts from 25 to 27 December',
          location: 'Bangkok (Old Town)',
          byline: 'By our Culture Desk',
          paragraphs: [
            'Anyone in Bangkok hoping to trade elbow-to-elbow shopping-mall queues for genuine holiday atmosphere has a graceful alternative waiting in the historic Old Town. As The Thaiger reports, Bangkok’s gleaming white 18th-century Mahakan Fort and neighbouring Lan Phlapphla Maha Chetsadabodin near Phan Fa Lilat Bridge will host “Silpa Jab Jai”—a free three-night Christmas art and light-projection festival running from 25 to 27 December.',
            'Rather than leaning on oversized plastic Santas, curators have paired contemporary architectural projection mapping on the historic fortress walls with classical Thai performances, live music and family-friendly cultural showcases. Admission is completely free across all three evenings, and its location along Ratchadamnoen Avenue makes it effortless to combine the show with an evening stroll past Wat Saket’s Golden Mount or dinner at the legendary street-food stalls around Pratu Phi.',
            'The programme offers a refreshing example of how Bangkok can enliven heritage landmarks with tasteful creativity rather than neon overload. Bring a light layer for the breezy evening air and enjoy one of the capital’s most charming corners after dark.',
          ],
        },
        {
          id: 'bkk-4',
          kicker: 'People & Soft Power',
          headline: 'Paris Hilton in Chud Thai at Wat Arun: Viral Photos Give Bangkok’s Temples Extra Festive Glow',
          subheadline:
            'US celebrity shares family portraits in traditional Thai silk beside the Chao Phraya—perfect timing ahead of the new National Chud Thai Day',
          location: 'Bangkok (Bangkok Yai)',
          byline: 'By our Society & Culture Desk',
          paragraphs: [
            'Occasionally, a single celebrity photo album delivers more global tourism buzz than a dozen trade-fair booths combined. As VnExpress and Thai media report, American socialite Paris Hilton lit up local timelines before Christmas after posting sunlit family photographs from Bangkok’s iconic Wat Arun, the Temple of Dawn. Rather than resort wear, Hilton and her children dressed respectfully in vivid traditional Chud Thai silk ensembles while admiring the riverfront temple’s intricate porcelain spires.',
            'Within hours, the images garnered hundreds of thousands of likes and warm praise from Thai netizens thrilled to see traditional dress celebrated so enthusiastically. Small costume rental boutiques clustered near the Wat Arun pier—already briskly busy with international visitors—promptly welcomed the unexpected star endorsement. The timing could hardly have been neater for Bangkok’s Culture Ministry either, coming just one day after the Cabinet declared 8 January Thailand’s official National Chud Thai Day.',
            'The viral moment underscores Bangkok’s broader push to pair landmark sightseeing with living craft traditions rather than bargain-basement tourism. Even in a city packed with glittering rooftop bars, nothing beats timeless Thai silk framed by golden riverside light.',
          ],
        },
        {
          id: 'bkk-5',
          kicker: 'River & Aviation',
          headline: 'Chao Phraya High-Tide Alert and Airline Exit-Row Rules: Practical Briefings for Bangkok Travellers',
          subheadline:
            'DDPM cautions riverfront districts through early January while Thai Airways and AirAsia clarify emergency-exit seating safety policies',
          location: 'Bangkok',
          byline: 'By our Transport Desk',
          paragraphs: [
            'Two down-to-earth advisories are keeping both riverside commuters and holiday flyers alert across Bangkok this week. First, the Department of Disaster Prevention and Mitigation (DDPM) has placed Bangkok and six surrounding central provinces on watch for elevated Chao Phraya River tides extending into early January, as reported by The Nation. Low-lying alleys outside permanent flood embankments and older ferry piers face brief water surges around peak tide windows, prompting municipal crews to inspect pumps and sandbag barriers.',
            'Meanwhile, travellers heading out through Suvarnabhumi and Don Mueang caught a widely shared clarification on cabin safety. As The Thaiger reports, major carriers including Thai Airways and AirAsia reiterated that plus-size passengers may certainly occupy emergency-exit rows provided they meet physical assistance criteria. However, anyone requiring a seatbelt extender cannot be seated in an exit row under international aviation safety rules, as extra straps pose a tripping hazard during rapid evacuations.',
            'Seasoned flyers greeted the reminder pragmatically: nothing stalls boarding faster than a spirited debate over row 12. Whether boarding a riverboat or a holiday jet, a minute of preparation saves a good deal of festive friction.',
          ],
        },
      ],
    },
    {
      id: 'pattaya',
      title: 'PATTAYA',
      subtitle: 'Eastern Seaboard, Marine Safety, Retail and Festive Season',
      editionPage: 'Page 5',
      weather: {
        regionKey: 'pattaya',
        regionName: 'Pattaya & Eastern Seaboard (TMD)',
        currentC: 31,
        summary:
          'Pattaya and Jomtien celebrate Christmas Eve under bright sunshine, pleasant 31°C afternoons and clear Gulf breezes. Cooler 20–21°C nights arrive after 27 December with the incoming northern cold front.',
        days: [
          { dayLabel: 'Thu 24 Dec', conditionKey: 'sun', conditionText: 'Sunny, crisp holiday breeze', highC: 31, lowC: 23, rainPct: 10 },
          { dayLabel: 'Fri 25 Dec', conditionKey: 'sun', conditionText: 'Blue skies, calm bay waters', highC: 31, lowC: 22, rainPct: 10 },
          { dayLabel: 'Sat 26 Dec', conditionKey: 'cool-clear', conditionText: 'Breezy, dry & comfortable', highC: 30, lowC: 21, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'pty-1',
          kicker: 'Sea Search off Koh Larn',
          headline: 'Sixth Day of Search off Koh Sak: Police Question Dive Guide After 31-Year-Old Indian Tourist Vanishes',
          subheadline:
            'Marine rescue units continue combing waters near Koh Larn for Saranya Ravichandiran after her guide surfaced alone citing gear trouble',
          location: 'Pattaya / Koh Sak',
          byline: 'By our Eastern Seaboard Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_pty_tomorrowland',
          photoCaption: 'Anxious vigil off Pattaya: Marine rescue vessels and divers entered their sixth consecutive day scanning waters around Koh Sak.',
          pullQuote:
            '“When a dive guide returns to the surface alone, brief assurances are not enough—every safety log must now face scrutiny.”',
          paragraphs: [
            'A sombre mood hung over Pattaya’s waters on Christmas Eve as rescue operations entered their sixth consecutive day for 31-year-old Indian tourist Saranya Ravichandiran. She disappeared on 20 December during a scuba-diving excursion near Koh Sak, just off Koh Larn. According to VnExpress and The Federal, marine police, specialist divers and volunteer rescue boats continued sweeping surrounding currents on 24 December even as hopes for a miraculous outcome grew painfully thin.',
            'Attention has sharpened intensely around what happened beneath the surface. Investigators noted that the woman’s dive guide surfaced alone, attributing the separation to equipment trouble. Pattaya police are questioning witnesses, boat operators and dive-shop personnel to determine whether licensing, equipment checks, buddy ratios and emergency protocols were properly observed, while distressed relatives press for transparent answers.',
            'Reputable dive schools along the Eastern Seaboard warn that lax operators endanger both lives and the entire resort city’s marine reputation. Authorities pledged tighter festive inspections of excursion boats and safety gear, reminding holidaymakers never to compromise on certified supervision at sea.',
          ],
        },
        {
          id: 'pty-2',
          kicker: 'Road Safety',
          headline: 'Fatal Motorbike Crash on Jomtien Second Road Claims Life of 64-Year-Old Dutch Tourist',
          subheadline:
            'Police investigate high-speed boulevard collision and urge helmet use and defensive riding as Christmas traffic peaks',
          location: 'Pattaya (Jomtien)',
          byline: 'By our Eastern Seaboard Desk',
          paragraphs: [
            'Pattaya’s expatriate and holiday community was saddened ahead of Christmas by a fatal motorcycle collision on Jomtien Second Road. As Pattaya Mail reports, a 64-year-old Dutch national lost his life despite a rapid response from Sawang Boriboon rescue medics and emergency volunteers who rushed to the scene within minutes. Local police sealed off the affected lane to gather physical evidence and reviewed roadside CCTV footage from nearby condominiums to establish exact speeds and right-of-way.',
            'Wide and deceptively straight, Jomtien Second Road frequently tempts motorists into excessive speed and abrupt U-turns—a hazardous mix during peak December traffic when seasoned residents share lanes with tourists trying rental scooters for the first time. Officers renewed urgent appeals to wear securely fastened helmets, check blind spots carefully and anticipate unpredictable turns at every junction.',
            'With Pattaya already ramping up drink-driving and speed checkpoints ahead of the annual New Year road-safety drive, the tragedy serves as a stark reminder that tropical holidays are best enjoyed at a relaxed pace rather than in a hurry.',
          ],
        },
        {
          id: 'pty-3',
          kicker: 'Retail & Visitors',
          headline: 'US Marines Trigger Sneaker Boom: Why Pattaya’s Shoe Shops Are Working Overtime This Christmas',
          subheadline:
            'Over 4,000 visiting sailors and Marines from USS Boxer spark unexpected surge in athletic footwear sales alongside packed restaurants',
          location: 'Pattaya',
          byline: 'By our Eastern Seaboard Desk',
          paragraphs: [
            'When thousands of US sailors and Marines hit Pattaya on festive shore leave, most observers expect roaring trade in bars, grills and souvenir stalls. Yet Pattaya Mail highlights an unexpected retail winner this week: sportswear and sneaker shops along Beach Road and inside major malls have seen sales surge dramatically. After months in regulation boots at sea, hundreds of personnel from the USS Boxer seized their liberty hours to stock up on fresh running shoes and comfortable casual gear.',
            'Store staff joked that popular men’s sizes cleared out within forty-eight hours, prompting urgent restocks from regional warehouses in Chonburi and Bangkok. Tailors, barbershops, cafés and spas also reported healthy takings from the roughly 4,000 free-spending guests, delivering a welcome year-end stimulus straight into local tills without a single government form required.',
            'City officials and Tourist Police likewise praised the orderly atmosphere supported by joint US shore-patrol teams. For Pattaya’s retailers, a grey naval silhouette on the horizon has rarely looked more festive.',
          ],
        },
        {
          id: 'pty-4',
          kicker: 'Law & Order',
          headline: 'Online Gambling Raids and Stricter Parking Rules: Pattaya Tightens Civic Order for Peak Week',
          subheadline:
            'Police arrest Chinese and Indonesian suspects in illegal betting bust while City Hall reviews kerbside parking and street vending',
          location: 'Pattaya',
          byline: 'By our Eastern Seaboard Desk',
          paragraphs: [
            'Pattaya is tackling both covert crime and everyday street clutter during its busiest holiday stretch. According to Pattaya Mail, recent police raids disrupted illegal online gambling rings operating out of rented local premises, leading to the arrest of several Chinese and Indonesian nationals along with the seizure of desktop computers, smartphones and round-the-clock betting ledgers. Beyond gambling and unlawful employment charges, the suspects face swift visa revocation and immigration blacklisting.',
            'Simultaneously, municipal officials and traffic officers are tightening enforcement of street-vending zones and kerbside parking rules across central tourist corridors to keep pavements passable and curb evening bottlenecks along Beach Road and Second Road. During high-season evenings, even a handful of double-parked tour vans or encroaching stalls can gridlock entire coastal blocks within minutes.',
            'Hoteliers and shopkeepers welcomed the firmer stance, hoping City Hall sustains the discipline well past the New Year countdown rather than quietly relaxing once February arrives.',
          ],
        },
        {
          id: 'pty-5',
          kicker: 'Community & Galas',
          headline: 'Rotary Holiday Charity Meets Oceanfront Countdown Galas: Pattaya’s Two Festive Faces',
          subheadline:
            'Expat service clubs distribute gifts to local children while flagship resorts like Royal Cliff host sold-out Christmas and New Year dinners',
          location: 'Pattaya',
          byline: 'By our Society Desk',
          paragraphs: [
            'Visitors who know Pattaya only by reputation often miss the quiet generosity of its long-term international community at Christmas. As Pattaya Mail reports, volunteers from the Rotary Club Eastern Seaboard and allied local charities spent the week delivering food parcels, school supplies, warm meals and holiday gifts to orphanages and struggling families across Chonburi. For many European, Australian and American residents, this grassroots giving forms the genuine heart of their tropical December.',
            'Just minutes away along the cliffside overlooking the Gulf, Pattaya’s luxury hospitality scene is running at peak glitz. The Pattaya News notes that landmark properties such as Royal Cliff and beachfront hotels stretching from Wongamat to Jomtien are welcoming packed international crowds for Christmas Eve banquets and New Year countdown galas beneath dry, starry skies.',
            'Side by side, community warmth and five-star celebration prove once again that Pattaya carries far more depth and neighbourly spirit than its old postcard clichés suggest.',
          ],
        },
      ],
    },
    {
      id: 'koh-samui',
      title: 'KOH SAMUI',
      subtitle: 'Island Governance, Building Law, Gulf Weather and Festive Trade',
      editionPage: 'Page 6',
      weather: {
        regionKey: 'samui',
        regionName: 'Koh Samui & Koh Phangan (TMD)',
        currentC: 27,
        summary:
          'A brisk northeast monsoon keeps Samui and Phangan breezy at 27°C with passing wind-driven showers and 2–3 metre Gulf waves. Major vehicle ferries operate steadily while small excursion boats stay cautious.',
        days: [
          { dayLabel: 'Thu 24 Dec', conditionKey: 'rain', conditionText: 'Monsoon showers, 2–3 m waves', highC: 27, lowC: 24, rainPct: 45 },
          { dayLabel: 'Fri 25 Dec', conditionKey: 'partly-cloudy', conditionText: 'Breezy, brief showers & sun', highC: 28, lowC: 24, rainPct: 35 },
          { dayLabel: 'Sat 26 Dec', conditionKey: 'partly-cloudy', conditionText: 'Brighter, Gulf still choppy', highC: 29, lowC: 24, rainPct: 25 },
        ],
      },
      articles: [
        {
          id: 'samui-1',
          kicker: 'Planning Scandal',
          headline: '95,000 Baht a Night Despite Demolition Orders: Ombudsman Forces Action on Illegal Koh Samui Villas',
          subheadline:
            'Inspectors find sealed luxury hillside homes in Bo Phut and Mae Ret unsealed and rented online to foreigners—25 December deadline handed to Surat Thani governor',
          location: 'Koh Samui',
          byline: 'By our Southern Thailand Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_samui_pier',
          photoCaption: 'Luxury outside the law: Unauthorised hillside villas on Koh Samui sparked sharp intervention from Thailand’s Office of the Ombudsman.',
          pullQuote:
            '“When a municipal ban lasts only until the next 95,000-baht booking arrives, cutting the power lines becomes the clearest language left.”',
          paragraphs: [
            'A surprise inspection from Bangkok has left Koh Samui’s local bureaucracy scrambling for answers on Christmas Eve. Representatives of Thailand’s Office of the Ombudsman visited the island on 23 December to confront a two-year administrative logjam stalling demolition orders against illegal luxury hillside developments in Bo Phut and Mae Ret—most notoriously the Ariya Residence dispute dating back to 2019. According to the Bangkok Post and ASEAN Now, inspectors uncovered an astonishing sight: despite official access bans and pending demolition rulings, parts of the complex had been unsealed and were actively rented to foreign tourists via online booking apps.',
            'Nor were these modest hideaways—nightly rates ran to roughly 95,000 baht (£2,200), with immigration records confirming dozens of overseas visitors staying on the prohibited premises. Losing patience with bureaucratic foot-dragging, the Ombudsman’s delegation pushed local officials to place finalised enforcement paperwork on the Surat Thani governor’s desk by 25 December.',
            'Immediate utility cut-offs for electricity and water are now squarely on the table if operators continue defying demolition orders. Law-abiding hoteliers across Koh Samui cheered the crackdown, noting that unchecked hillside profiteering erodes both environmental safety and the island’s luxury reputation.',
          ],
        },
        {
          id: 'samui-2',
          kicker: 'Festive Island Life',
          headline: 'Christmas Eve at Fisherman’s Village and Lamai: Night Markets and Resorts Hit Peak Stride',
          subheadline:
            'Steady power supply and packed beachfront dining keep Bophut and Chaweng glowing through the holiday rush',
          location: 'Koh Samui (Bophut / Lamai)',
          byline: 'By our Southern Thailand Desk',
          paragraphs: [
            'Away from planning disputes, Koh Samui is welcoming its festive peak in upbeat form. Local infrastructure updates from Samui Status and MyKeyThai report a steady power grid and smooth airport operations as thousands of European and Asian visitors settle in for Christmas Eve. Bophut’s Fisherman’s Village Walking Street and Lamai Walking Street are operating in full seasonal swing, with glowing string lights over heritage wooden shophouses, sizzling seafood stalls and bustling beachfront cocktail bars.',
            'Luxury resorts along Chaweng, Choeng Mon and Bophut have rolled out packed Christmas Eve buffets, acoustic bands and fire shows along the sand, while Samui’s boutique garden airport and mainland Don Sak ferries handle brisk daily arrivals. For island restaurateurs, taxi drivers and stallholders, the 2026/27 peak season is delivering one of the healthiest holiday rebounds in years.',
            'Walk-in diners hoping for prime waterfront tables tonight may need a touch of island patience—hardly a hardship with warm 25°C evening air, gentle palm-tree breezes and a fresh coconut in hand.',
          ],
        },
        {
          id: 'samui-3',
          kicker: 'Gulf Weather & Ferries',
          headline: 'Gulf Wave Warning Meets Holiday Ferries: TMD Advises Small Boats Around Samui and Phangan to Stay Ashore',
          subheadline:
            'Northeast monsoon drives 2–3 metre swells while large mainland car ferries maintain regular schedules under close watch',
          location: 'Gulf of Thailand',
          byline: 'By our Southern Thailand Desk',
          paragraphs: [
            'Late December on the Gulf coast always keeps sailors respectful of the sky. According to Thai PBS World and the Thai Meteorological Department (TMD), a strengthening northeast monsoon continues to generate 2- to 3-metre waves across the Gulf of Thailand—higher still during passing thundershowers—prompting marine officials to advise small boats and open longtails around Samui, Phangan and Koh Tao to remain safely ashore.',
            'Passengers booked on large roll-on/roll-off car ferries and high-speed catamarans linking Don Sak on the mainland with Nathon, Lipa Noi and Thong Sala can still rely on regular sailings, though operators closely monitor gusts for possible timetable tweaks. Island-hopping snorkelling trips to Ang Thong National Marine Park remain the most likely to see route adjustments.',
            'Experienced island travellers keep motion-sickness tablets handy for choppy crossings and heed red swimming flags along exposed east-coast beaches like Chaweng and Lamai, where winter rip currents pack real punch.',
          ],
        },
        {
          id: 'samui-4',
          kicker: 'Koh Phangan Follow-Up',
          headline: 'After the 500-Metre Sea Swim Escape on Koh Phangan: Rental Shops Tighten Scooter Security',
          subheadline:
            'Arrest of 40-year-old Japanese theft suspect off Thong Sala prompts calls for GPS trackers and stricter ID checks',
          location: 'Koh Phangan',
          byline: 'By our Southern Thailand Desk',
          paragraphs: [
            'Beach cafés on Koh Phangan are still chuckling over one of December’s most improbable arrest scenes. As The Thaiger reported, tourist police cornered 40-year-old Japanese national Yusuke Nagata at a hostel after he allegedly stole a Russian tourist’s rented Honda Click scooter—only for the suspect to sprint down to the shoreline and swim more than 500 metres out to sea before volunteer rescue crews plucked him from the waves back to Thong Sala Beach.',
            'While the suspect faces Thai legal proceedings, rental operators across Koh Phangan and neighbouring Koh Samui are using the bizarre episode to tighten peak-season practices. With thousands of scooters circulating during Christmas and Full Moon festivities, shop owners are increasingly adding discreet GPS trackers and firmer verification steps rather than relying on hurried phone snapshots of passports.',
            'Holiday riders can also protect themselves effortlessly by locking steering columns and double-checking keys—because not every motorbike thief is thoughtful enough to turn his getaway into an open-water swimming exhibition.',
          ],
        },
        {
          id: 'samui-5',
          kicker: 'Surat Thani Oversight',
          headline: 'Year-End Pressure on Surat Thani: Why Illegal Hillside Construction Threatens Samui’s Future',
          subheadline:
            'National watchdogs push provincial authorities to balance surging luxury tourism with landslide prevention and pier safety',
          location: 'Surat Thani / Koh Samui',
          byline: 'By our Southern Thailand Desk',
          paragraphs: [
            'The Ombudsman’s sharp intervention on Koh Samui reverberates all the way back to provincial headquarters in Surat Thani. As the Bangkok Post notes, national oversight agencies are demanding faster, decisive action on long-stalled enforcement files covering unauthorised hillside buildings across the Gulf islands. Recent heavy rains have repeatedly illustrated how stripping steep green slopes without proper drainage turns idyllic ocean views into dangerous mudslide and flash-flood hazards for lowland roads below.',
            'Ironically, the affluent buyers and long-stay winter tourists fueling Samui’s property boom come precisely for that lush natural canopy and tranquil island scenery. Local conservationists argue that strict building enforcement is therefore not anti-business—it is the only safeguard preserving the island’s long-term economic and environmental appeal.',
            'At the same time, provincial transport officials have stepped up safety coordination across busy mainland Don Sak and island piers as tens of thousands of year-end travellers and vehicles stream across the Gulf of Thailand.',
          ],
        },
      ],
    },
    {
      id: 'koh-chang',
      title: 'KOH CHANG',
      subtitle: 'Trat, Koh Kood, Border Policy, Ferries and Beach Life',
      editionPage: 'Page 7',
      weather: {
        regionKey: 'chang',
        regionName: 'Koh Chang & Trat (TMD)',
        currentC: 31,
        summary:
          'Picture-perfect Christmas weather across Koh Chang, Koh Kood and Koh Mak: 31°C sunshine, gentle easterly breezes, dry sandy beaches and crystal-clear snorkelling visibility.',
        days: [
          { dayLabel: 'Thu 24 Dec', conditionKey: 'sun', conditionText: 'Sunny, ideal for Bikini Run', highC: 31, lowC: 23, rainPct: 10 },
          { dayLabel: 'Fri 25 Dec', conditionKey: 'sun', conditionText: 'Clear skies, calm west coast', highC: 31, lowC: 22, rainPct: 10 },
          { dayLabel: 'Sat 26 Dec', conditionKey: 'cool-clear', conditionText: 'Dry & pleasant island breeze', highC: 30, lowC: 21, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'chang-1',
          kicker: 'Sovereignty & Border Policy',
          headline: '“Koh Kood Belongs to Thailand”: PM Anutin Rules Out Early Border Checkpoint Reopening in Trat',
          subheadline:
            'During helicopter inspection of Ban Hat Lek and Koh Kood, the Prime Minister shoots down speculation over rapid diplomatic concessions to Cambodia',
          location: 'Trat / Koh Kood',
          byline: 'By our Political & Eastern Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_chang_bay',
          photoCaption: 'Unmistakable message above turquoise waters: PM Anutin visited Trat and Koh Kood to affirm sovereignty and steady border policy.',
          pullQuote:
            '“Koh Kood must belong to Thailand—regardless of where anyone tries to draw a line on a map.”',
          paragraphs: [
            'Prime Minister and Interior Minister Anutin Charnvirakul used a high-profile pre-Christmas trip to Trat province to extinguish rumours of an imminent diplomatic thaw or border reopening with Cambodia. As The Nation and The Star report, Anutin inspected border areas around Ban Hat Lek in Khlong Yai district before flying by helicopter directly to Koh Kood. Speaking firmly amidst ongoing UN-backed maritime boundary discussions, he declared that Koh Kood remains unequivocally Thai territory regardless of contested sea lines.',
            'Addressing questions on 24 December after recent brief encounters with Cambodian figures—including former Deputy PM Gen Tea Banh at former Thai PM Gen Chavalit Yongchaiyudh’s funeral—Anutin explicitly ruled out any rushed reopening of closed border checkpoints or hasty restoration of full diplomatic channels. Any future move, he stressed, will follow official security channels and weigh local residents’ views carefully rather than bowed public speculation.',
            'For travellers relaxing across Koh Chang, Koh Kood and Koh Mak, the political rhetoric remains far removed from tranquil resort beaches. Under clear 31°C skies, eastern island hospitality carries on peacefully.',
          ],
        },
        {
          id: 'chang-2',
          kicker: 'Festive Beach Sport',
          headline: 'Running Instead of Mulled Wine: “Koh Chang Bikini Run” Energises Kai Bae Beach on Christmas Eve',
          subheadline:
            'Hundreds of international holidaymakers and locals swap winter coats for running shoes and Santa hats along the golden shoreline',
          location: 'Koh Chang (Kai Bae Beach)',
          byline: 'By our Eastern Desk',
          paragraphs: [
            'While northern Europe braces for frost and heavy roasts on 24 December, Koh Chang celebrates Christmas Eve barefoot in the sunshine. As the Bangkok Post reports, Kai Bae Beach is hosting the lively “Koh Chang Bikini Run 2026”, drawing hundreds of laughing international holidaymakers, Bangkok weekenders and island residents out onto the smooth golden sand in swimwear, running shoes and festive Santa hats.',
            'The light-hearted beachfront run has grown into a cherished high-season signature for the Elephant Island, blending healthy energy with Koh Chang’s famously relaxed vibe. Beachfront cafés and resort teams cheer runners along the palm-fringed shoreline before rewarding finishers with chilled young coconuts, fresh watermelon and sunset acoustic music along the water.',
            'For restaurants and bars across Kai Bae, Klong Prao and White Sand Beach, the spirited morning run sets an upbeat tone for a sold-out festive weekend—after all, a few seaside kilometres make the evening seafood barbecue taste twice as earned.',
          ],
        },
        {
          id: 'chang-3',
          kicker: 'Border Economy',
          headline: '100 Billion Baht in Lost Border Trade: Trat Businesses Press Bangkok for Clarity',
          subheadline:
            'Prolonged Cambodian checkpoint closures squeeze Khlong Yai merchants even as island resorts boom',
          location: 'Trat (Khlong Yai)',
          byline: 'By our Business Desk',
          paragraphs: [
            'Behind Trat’s postcard island boom, mainland border communities are feeling a sharp financial pinch. As the Bangkok Post and Thai PBS World note following PM Anutin’s visit, prolonged closures of Thai-Cambodian border checkpoints are costing Thailand nearly 100 billion baht a year in foregone bilateral trade. Nowhere is that slowdown starker than at Ban Hat Lek’s border market in Khlong Yai, where traders, truckers and local service shops face quiet stalls and shrinking incomes.',
            'Business representatives urged visiting cabinet officials to pair national-security resolve with targeted relief or a clearer roadmap for affected border families. Anutin acknowledged the hardship candidly, reiterating that local security and resident consensus will remain central whenever future border adjustments are weighed.',
            'Strong holiday spending on Koh Chang, Koh Mak and Koh Kood cushions part of the provincial economy, yet mainland merchants still hope 2027 eventually brings stability back to eastern cross-border trade.',
          ],
        },
        {
          id: 'chang-4',
          kicker: 'Ferries & Occupancy',
          headline: 'Packed Ferries to Koh Chang, Koh Kood and Koh Mak: Over 90% Occupancy for the Holidays',
          subheadline:
            'Self-driving families from Bangkok keep Laem Ngop and Laem Sok piers humming as the eastern archipelago hits full festive stride',
          location: 'Trat / Laem Ngop',
          byline: 'By our Eastern Desk',
          paragraphs: [
            'Trat’s island trio is riding one of its strongest Christmas waves in recent memory, with hotel occupancy across Koh Chang, Koh Kood and Koh Mak comfortably topping 90% through New Year. At both the Laem Ngop vehicle-ferry terminals and Laem Sok’s speedboat pier, continuous streams of family SUVs, tour vans and holidaymakers have prompted ferry operators to run brisk, back-to-back shuttle rotations throughout the day.',
            'With domestic airfares to southern resorts jumping over the festive break, many Bangkok residents opted for the straightforward four-to-five-hour drive east through fruit-orchard country—trading capital PM2.5 haze for rainforest hills and clear turquoise water. Drivers heading over between Christmas and New Year are still advised to arrive at the piers early in the morning to skip midday queues and ensure smooth return crossings.',
            'Once ashore, the islands’ broad sandy bays absorb the holiday crowd gracefully, preserving plenty of peaceful hammocks from lively White Sand Beach all the way to tranquil, car-free Koh Mak.',
          ],
        },
        {
          id: 'chang-5',
          kicker: 'Coastal Protection',
          headline: 'Coastal Erosion and Red Flags in Focus: Protecting Trat’s Shorelines Amid Winter Winds',
          subheadline:
            'Official inspections examine eroding eastern beaches and breakwater effects as marine rangers urge respect for seasonal sea warnings',
          location: 'Trat / Koh Chang',
          byline: 'By our Environment Desk',
          paragraphs: [
            'Environmental resilience also featured prominently during this week’s high-level government visit to Trat province. As The Nation reports, officials inspected stretches of eastern shoreline suffering accelerated coastal erosion linked in part to shifting sea currents and neighbouring breakwater structures. Coastal engineers warn that piecemeal concrete defences risk washing away precious sandy beaches within just a few monsoon cycles unless coordinated, nature-friendly protection measures are put in place.',
            'On Koh Chang itself, national park rangers and beachfront lifeguards remain alert to shifting winter wind patterns. While west-coast bays look calm and inviting for Christmas Eve, brisk seasonal easterly gusts can quickly stir up treacherous currents at exposed coves and outer snorkelling reefs—making red beach flags and boatmen’s advisories essential reading.',
            'For a province whose greatest long-term asset is untouched emerald jungle meeting clean sandy sea, disciplined shoreline care is the smartest tourism investment available.',
          ],
        },
      ],
    },
    {
      id: 'phuket',
      title: 'PHUKET',
      subtitle: 'Andaman Coast, Tourist Safety, Environment and Peak Season',
      editionPage: 'Page 8',
      weather: {
        regionKey: 'phuket',
        regionName: 'Phuket & Andaman Coast (TMD)',
        currentC: 32,
        summary:
          'Warm festive conditions at 32°C with partly sunny skies and only isolated passing showers. The Andaman Sea remains noticeably calmer than the Gulf, ideal for holiday beach days across Kata, Karon and Laguna.',
        days: [
          { dayLabel: 'Thu 24 Dec', conditionKey: 'partly-cloudy', conditionText: 'Bright, 20% isolated showers', highC: 32, lowC: 25, rainPct: 20 },
          { dayLabel: 'Fri 25 Dec', conditionKey: 'sun', conditionText: 'Plenty of sun & warm breeze', highC: 33, lowC: 25, rainPct: 15 },
          { dayLabel: 'Sat 26 Dec', conditionKey: 'sun', conditionText: 'Calm seas, sunny & warm', highC: 32, lowC: 24, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'phuket-1',
          kicker: 'Missing Tourist Alert',
          headline: 'Tourist Police Search for Missing American Woman Near Kata Beach—Urgent Public Appeal on Phuket',
          subheadline:
            '27-year-old Gia Angelique Bonilla last seen on 22 December as friends and officers ask hotels and residents for sightings',
          location: 'Phuket (Kata Beach)',
          byline: 'By our Andaman Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_phuket_traffic',
          photoCaption: 'Urgent island search: Phuket Tourist Police are reviewing CCTV footage around Kata Beach and appealing for witness leads.',
          pullQuote:
            '“Even the smallest sighting matters during peak holiday week—Phuket Tourist Police can be reached 24/7 on hotline 1155.”',
          paragraphs: [
            'Amid Phuket’s bustling festive season, Tourist Police have issued an urgent public appeal to locate a missing young American visitor. According to The Nation, 27-year-old US citizen Gia Angelique Bonilla was last seen near Kata Beach on 22 December before losing contact with friends. Concerned for her safety and mental wellbeing, loved ones alerted Thai authorities and circulated appeals across local community channels.',
            'Officers from Phuket Tourist Police and Karon Police Station are combing through roadside and hotel CCTV recordings across Kata, Karon and neighbouring beachfront roads while sharing her description with guesthouses, clinics, taxi stands and beach operators. During peak holiday week, a single alert bartender, scooter-rental clerk or fellow traveller can often provide the vital break.',
            'Anyone with information on Gia Angelique Bonilla’s whereabouts since 22 December is urged to contact Thailand’s multilingual 24-hour Tourist Police hotline at 1155 immediately as residents and visitors hope for her safe return.',
          ],
        },
        {
          id: 'phuket-2',
          kicker: 'Environment & Beaches',
          headline: 'Black Runoff at Bang Tao Beach: Cherng Talay Chief Blames Downpours for Overwhelmed Drains',
          subheadline:
            'OrBorTor leader Manoch Phanchalad addresses viral dark-water images as critics point to rapid condo growth outpacing sewage capacity',
          location: 'Phuket (Bang Tao)',
          byline: 'By our Andaman Desk',
          paragraphs: [
            'Dark runoff cutting across the golden sands of upscale Bang Tao Beach sparked swift uproar online right before Christmas. As The Phuket News reports, Cherng Talay OrBorTor Chief Manoch Phanchalad responded to viral clips of black water flowing toward nearshore swimming areas by blaming recent intense downpours for overwhelming local drainage channels and flushing dark sediment and stagnant canal water toward the sea.',
            'While municipal officials pledged rapid site inspections and drainage relief, environmental advocates and frustrated beachgoers noted that Bang Tao and Cherng Talay have experienced years of breakneck luxury-condo, villa and beach-club construction without matching upgrades in underground wastewater and stormwater capacity. Whenever tropical skies open up, that infrastructure gap lands right in front of resort sunbeds.',
            'Local hoteliers and beachfront restaurants are pressing for permanent retention and treatment upgrades so Phuket’s premier west-coast beaches match the five-star prices charged just metres inland.',
          ],
        },
        {
          id: 'phuket-3',
          kicker: 'Island Politics',
          headline: 'Transferred Phuket Governor Chotnarin Strikes Back With Defamation Lawsuits Against Critics',
          subheadline:
            'Former provincial chief defends his record and files defamation and Computer Crime Act complaints against a local MP and Facebook pages',
          location: 'Phuket',
          byline: 'By our Political & Andaman Desk',
          paragraphs: [
            'The abrupt Interior Ministry transfer of Phuket Governor Chotnarin Kerdsom back to Bangkok has escalated into a full-blown legal counter-offensive ahead of the holidays. As The Phuket News and The Thaiger report, Chotnarin confirmed through his legal counsel that he has filed criminal defamation and Computer Crime Act complaints against a local member of parliament as well as specific Facebook pages accused of publishing false, damaging claims about his tenure on the island.',
            'Staunchly defending his record in office, the reassigned official rejected insinuations that his sudden move stemmed from poor governance or administrative shortcomings. In a high-stakes province where mega-projects, tourism interests and local politics collide daily—amplified by fiercely active social-media pages—reputational battles rarely fade quietly.',
            'Phuket’s business community, meanwhile, hopes the administrative transition at Provincial Hall does not stall urgent everyday work on traffic bottlenecks, taxi order and nominee-business enforcement during peak winter arrivals.',
          ],
        },
        {
          id: 'phuket-4',
          kicker: 'Safety & Policing',
          headline: 'Fatal Electrocution in Kamala, Patong Hill Crash—and 60,000 Baht Boost for “Phuket Eye” Cameras',
          subheadline:
            'Busy 24 hours see tragic hotel worker death, clarification over viral Wichit van video, and diplomatic donation to island surveillance',
          location: 'Phuket (Kamala / Patong)',
          byline: 'By our Andaman Desk',
          paragraphs: [
            'Phuket’s emergency crews faced a packed 24-hour blotter ahead of Christmas Eve. According to The Phuket News, a 47-year-old Myanmar national died on 23 December from an apparent electric shock while clearing leaves from a water tank at a Kamala hotel, prompting safety investigators to inspect wiring. On steep Patong Hill near the Tiger Temple, two women were injured when a motorbike plunged off the roadway. Meanwhile, Wichit police swiftly calmed online rumours after a viral video showed a van driver helping a Filipino tourist depart a villa, confirming no unlawful detention or crime occurred.',
            'On the community security front, China’s Ambassador to Thailand, Zhang Jianwei, donated 60,000 baht toward Phuket’s “Phuket Eye” public surveillance camera network following a reception with the Federation of Thai-Chinese Associations of Phuket. Officials praised the support as a practical boost for road safety and rapid incident response.',
            'Together, the reports reflect Phuket’s constant festive reality: behind serene Andaman sunsets, rescue workers and investigators remain on full alert around the clock.',
          ],
        },
        {
          id: 'phuket-5',
          kicker: 'Fundraiser & Festivities',
          headline: 'Emergency Appeal for Critically Injured Scottish Tourist Meets Laguna’s “Christmas Beach Fest”',
          subheadline:
            'Friends aim to raise £60,000 for coma care after island accident while holidaymakers pack west-coast festive venues',
          location: 'Phuket (Laguna)',
          byline: 'By our Society & Andaman Desk',
          paragraphs: [
            'A poignant Christmas appeal has reminded Phuket’s visitors how swiftly a tropical getaway can turn into a medical crisis. As The Thaiger reports, friends of a Scottish tourist have launched an emergency fundraiser seeking £60,000 (around 2.6 million baht) to pay for critical hospital care after he suffered a severe brain injury and entered a coma following an accident on the island. Consulates and insurers once again stress that comprehensive medical and evacuation coverage is indispensable before boarding any flight to Thailand.',
            'Just down the coast, Phuket’s holiday calendar is in full swing for tens of thousands of families and winter-sun seekers. Time Out highlights major beachfront gatherings such as the “Christmas Beach Fest” at Laguna, blending live music, twinkling seaside lights and festive dining beneath warm evening skies as the island builds toward its massive New Year countdown.',
            'Compassion and celebration sit side by side across Phuket tonight—united by every resident’s hope for a safe, incident-free festive week.',
          ],
        },
      ],
    },
    {
      id: 'chiang-mai',
      title: 'CHIANG MAI',
      subtitle: 'Northern Thailand, Mountain Frost, Environment and City Life',
      editionPage: 'Page 9',
      weather: {
        regionKey: 'chiang-mai',
        regionName: 'Chiang Mai & North (TMD)',
        currentC: 27,
        summary:
          'Storybook northern winter: Doi Inthanon logged −1°C grass frost (5°C summit air) on 24 December under clear blue skies. Chiang Mai valley stays crisp at 16–29°C before another Chinese cold surge arrives on 27 December.',
        days: [
          { dayLabel: 'Thu 24 Dec', conditionKey: 'cool-clear', conditionText: 'Summit frost −1°C, crisp valley', highC: 29, lowC: 16, rainPct: 0 },
          { dayLabel: 'Fri 25 Dec', conditionKey: 'cool-clear', conditionText: 'Dry, clear Christmas sunshine', highC: 28, lowC: 15, rainPct: 0 },
          { dayLabel: 'Sat 26 Dec', conditionKey: 'cool-clear', conditionText: 'Cool dawn, colder surge ahead', highC: 28, lowC: 14, rainPct: 0 },
        ],
      },
      articles: [
        {
          id: 'cm-1',
          kicker: 'Northern Winter Magic',
          headline: 'Minus One Degree on the Grass: Season’s Second Frost Blankets Doi Inthanon Summit',
          subheadline:
            'Crisp 5°C air and sparkling white “moei khap” ice crystals draw joyful holiday crowds to Thailand’s highest peak on Christmas Eve',
          location: 'Chiang Mai (Doi Inthanon)',
          byline: 'By our Northern Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_cm_doitung',
          photoCaption: 'White Christmas on Thailand’s rooftop: Sub-zero grass temperatures coated Doi Inthanon’s highland meadows in delicate frost on 24 December.',
          pullQuote:
            '“No Alps flight required—Thailand’s highest mountain delivered sparkling Christmas Eve frost all by itself.”',
          paragraphs: [
            'Right on cue for Christmas Eve, Northern Thailand delivered its closest thing to a white Christmas. As The Nation reports, Doi Inthanon National Park recorded its second frost—locally prized as “moei khap”—of the winter season on the morning of 24 December. Grass-level thermometers plunged to −1°C while summit air readings held at a bracing 5°C, coating highland meadows, wooden railings and parked windscreens in glistening ice crystals beneath a crystal-clear sky.',
            'For domestic travellers arriving from Bangkok and southern provinces, genuine frost is pure magic. Long before dawn, convoys of cheerful families dressed in colourful puffer parkas, woollen beanies and mittens gathered at Kew Mae Pan viewpoint to watch golden sunlight spill over a sea of valley mist—producing an entertaining contrast beside bemused European visitors wearing light jumpers.',
            'With the TMD forecasting an even stronger Chinese cold surge from 27 December, park rangers anticipate several more frosty mornings through New Year. Drivers planning the ascent should leave early, check their brakes for the steep descent and genuinely bring a warm coat.',
          ],
        },
        {
          id: 'cm-2',
          kicker: 'Rivers & Environment',
          headline: 'Public Hearings on Kok, Sai and Ruak Rivers: North Moves to Declare Pollution Control Zones',
          subheadline:
            'Chiang Mai environmental officials consult residents over heavy-metal and arsenic concerns linked to cross-border upstream mining in Myanmar',
          location: 'Chiang Mai / Chiang Rai',
          byline: 'By our Northern Desk',
          paragraphs: [
            'Beneath Northern Thailand’s postcard winter sky, a serious cross-border environmental battle is moving toward formal legal action. According to regional authorities and The Thaiger, the Chiang Mai Office of Natural Resources and Environment has convened public consultations on declaring risk-prone stretches of the Kok, Sai and Ruak rivers spanning Chiang Mai and Chiang Rai official pollution control zones. The push responds to mounting concern over heavy-metal and arsenic contamination traced to unregulated mining operations upstream across the Myanmar border.',
            'Formal designation would empower provincial agencies to expand water-quality monitoring, fund protective measures for farming and drinking-water supplies, and strengthen Bangkok’s diplomatic leverage in regional talks. Farmers and riverside communities attending the hearings urged transparent, regular publication of lab readings alongside practical support for irrigated crops.',
            'Because Northern Thailand’s brand rests heavily on clean agriculture and eco-tourism, local advocates insist decisive protection of its lifeblood rivers cannot wait another season.',
          ],
        },
        {
          id: 'cm-3',
          kicker: 'Haze Investigation',
          headline: 'Feed Corn for Meat, Smoke for the City: Report Traces Hidden Supply Chains Behind Chiang Mai’s Haze',
          subheadline:
            'Mongabay analysis highlights how corporate animal-feed sourcing and hillside slash-and-burn farming remain tightly entangled',
          location: 'Chiang Mai',
          byline: 'By our Environment Desk',
          paragraphs: [
            'Chiang Mai’s air may feel wonderfully crisp in late December, yet a sobering investigation published on 23 December by environmental outlet Mongabay looks straight toward the looming spring burning season. The report dissects the complex agricultural supply chain driving seasonal smoke haze across the North, focusing on steep-slope feed-corn cultivation where clearing crop residue by fire remains the cheapest option for indebted upland growers.',
            'Crucially, the analysis argues that blaming isolated smallholders misses the wider economic engine: vast volumes of upland corn enter corporate feed and meat supply chains with limited traceability over whether harvests were burn-free. Environmental economists call for enforceable zero-burn procurement rules, fairer farmgate prices and affordable baling equipment so stalks become biomass fuel rather than valley-choking smoke.',
            'For Chiang Mai’s residents and hospitality sector, the findings offer a clear pre-2027 reality check: lasting blue skies require reforming incentives across the entire food chain, not merely fining individual farmers.',
          ],
        },
        {
          id: 'cm-4',
          kicker: 'Old Town Oddity',
          headline: 'Unusual Regular at Chiang Mai Noodle Shop: Foreigner Repeatedly Eats Leftovers Off Uncleared Tables',
          subheadline:
            'Staff across multiple branches seek official advice after viral incidents spark debate between compassion and disbelief',
          location: 'Chiang Mai',
          byline: 'By our Northern Desk',
          paragraphs: [
            'Chiang Mai’s hospitable eateries have seen plenty of quirky travellers, yet a tale reported by Khaosod English on 24 December left noodle-shop staff genuinely puzzled. On repeated occasions across different branches of a local noodle restaurant, a foreign man walked in, headed straight to uncleared tables vacated by earlier customers and calmly ate leftover noodles and broth from strangers’ bowls before departing.',
            'Concerned about hygiene and startled diners—yet unsure whether the man was experiencing severe financial hardship or mental distress—employees turned to local media and authorities for guidance on how to handle future visits kindly and appropriately. Online commenters split evenly between offering charitable meals and joking about “extreme budget travel” gone far too far.',
            'The understated reaction speaks volumes about Northern Thai grace: rather than shaming or roughing up an unusual intruder, staff sought a humane solution in a city where a fresh steaming bowl of khao soi costs barely fifty baht.',
          ],
        },
        {
          id: 'cm-5',
          kicker: 'Urban Upgrades & North',
          headline: 'Underground Cables in Nimman and New Royal Pavilion in Chiang Rai: North Polishes Up for 2027',
          subheadline:
            'Trendy Chiang Mai cafés thrive beside cabling upgrades while Chiang Rai unveils a major commemorative cultural landmark',
          location: 'Chiang Mai / Chiang Rai',
          byline: 'By our Northern Desk',
          paragraphs: [
            'Strolling through Chiang Mai’s lively Nimmanhaemin district this week reveals a city mid-makeover during peak tourist season. As Citylife guides and The Chiang Mai Brief note, specialty coffee shops, artisan craft markets and evening live-music venues are packed with winter visitors even as utility crews continue burying tangled overhead power and telecom cables underground. Minor footpath disruptions and temporary detours remain, yet completed blocks already reward pedestrians with uncluttered views toward Doi Suthep.',
            'Further north, neighbouring Chiang Rai has added a striking new cultural attraction right before the holiday rush: a newly inaugurated commemorative landmark and pavilion honouring the Royal Father of Thai Modern Medicine and the Princess Mother, complementing popular highland visits around Doi Tung.',
            'With cool dry sunshine, comfortable sub-30°C afternoons and vibrant night markets from Nimman to Chiang Rai, Northern Thailand enters the New Year looking noticeably sharper—and with far fewer overhead wires spoiling holiday snapshots.',
          ],
        },
      ],
    },
    {
      id: 'isaan',
      title: 'ISAAN',
      subtitle: 'Northeast, M6 Motorway, Policing, Cold Snap and Regional Expos',
      editionPage: 'Page 10',
      weather: {
        regionKey: 'isaan',
        regionName: 'Isaan / Northeast (TMD)',
        currentC: 27,
        summary:
          'Dry, brisk winter air keeps Isaan mornings at 14–15°C on Christmas Eve. From 27 December, the Northeast bears the full brunt of China’s next high-pressure front with a steep 3–7°C temperature plunge.',
        days: [
          { dayLabel: 'Thu 24 Dec', conditionKey: 'cool-clear', conditionText: 'Dry & crisp, clear blue skies', highC: 28, lowC: 15, rainPct: 0 },
          { dayLabel: 'Fri 25 Dec', conditionKey: 'cool-clear', conditionText: 'Sunny, chilly northeastern night', highC: 28, lowC: 14, rainPct: 0 },
          { dayLabel: 'Sat 26 Dec', conditionKey: 'cool-clear', conditionText: 'Breezy ahead of −7°C cold drop', highC: 26, lowC: 13, rainPct: 0 },
        ],
      },
      articles: [
        {
          id: 'isaan-1',
          kicker: 'Transport Milestone',
          headline: '196 Kilometres Free From 25 December: Entire M6 Motorway to Korat Opens 24/7 Toll-Free',
          subheadline:
            'Department of Highways unlocks full Bang Pa-in–Nakhon Ratchasima link to smash infamous Mittraphap holiday gridlock',
          location: 'Nakhon Ratchasima (Korat)',
          byline: 'By our Isaan Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_isaan_expo',
          photoCaption: 'Festive relief for millions heading northeast: The elevated M6 viaduct past Lam Takhong reservoir opens toll-free around the clock on 25 December.',
          pullQuote:
            '“For anyone who has ever crawled eight hours up Mittraphap Road, a toll-free 196-kilometre M6 feels like the finest Christmas present in Isaan.”',
          paragraphs: [
            'Millions of travellers preparing for the annual New Year homecoming from Bangkok to the Northeast have received their best road news in years. As The Nation and The Thaiger report, the Department of Highways will open the entire 196-kilometre stretch of the M6 intercity motorway linking Bang Pa-in and Nakhon Ratchasima (Korat) 24 hours a day and completely toll-free starting 25 December 2026. The full festive opening is designed to break the notorious seasonal bottleneck along Mittraphap Road (Highway 2), where holiday convoys traditionally crawl for hours through Pak Chong.',
            'Highlight of the route is the sweeping elevated viaduct curving beside Lam Takhong reservoir and rolling green hills—a scenic stretch already beloved by Thai motorists. Highway officials have positioned temporary rest areas, toilets and emergency tow units along the corridor while firmly reminding drivers not to pull onto the hard shoulder for reservoir selfies, a habit that caused perilous slowdowns during earlier trial openings.',
            'Beyond immediate holiday comfort, the seamless link brings Korat and the wider Isaan plateau dramatically closer to central Thailand—ensuring family sticky rice stays warm when Bangkok relatives finally pull into the driveway.',
          ],
        },
        {
          id: 'isaan-2',
          kicker: 'Korat Mourns',
          headline: 'Grief in Korat: Traffic Officer Pol. Lt. Wutthi Dies Six Days After Checkpoint Shooting',
          subheadline:
            'Officer shot three times during 18 December drink-driving check passes away in hospital as arrested former ranger faces upgraded charges',
          location: 'Nakhon Ratchasima',
          byline: 'By our Isaan Desk',
          paragraphs: [
            'Nakhon Ratchasima is mourning a fallen traffic officer on Christmas Eve. As Khaosod English reports, Police Lieutenant Wutthi Yayiram passed away in hospital on 24 December, six days after fighting for his life following a close-range shooting in which he was struck three times while manning a roadside drink-driving checkpoint on 18 December. Fellow officers, senior commanders and grateful provincial residents paid heartfelt tribute to a dedicated policeman who gave his life keeping local roads safe.',
            'The suspect—identified as a former paramilitary ranger—was apprehended within hours of the ambush and now faces escalated premeditated murder charges following the officer’s death. The killing has renewed nationwide debate over protective vests and backup protocols for traffic officers at nighttime checkpoints alongside stricter crackdowns on illicit firearms.',
            'As thousands of police prepare to staff New Year road-safety posts across Thailand, Pol. Lt. Wutthi’s sacrifice underscores the real dangers behind routine roadside duty.',
          ],
        },
        {
          id: 'isaan-3',
          kicker: 'Korat Crime Investigation',
          headline: 'Mother’s Heartfelt Plea: Police Search Continues for Killer of 20-Year-Old Student “Nong Ice”',
          subheadline:
            'One week after brutal 17 December murder in Nakhon Ratchasima, grieving family appeals publicly for witness leads',
          location: 'Nakhon Ratchasima',
          byline: 'By our Isaan Desk',
          paragraphs: [
            'A second tragedy continues to weigh heavily on Nakhon Ratchasima this week. According to Khaosod English, the grieving mother of 20-year-old technical college student “Nong Ice” made an emotional public appeal on 24 December for answers and swift justice, one full week after her daughter was found brutally murdered inside her home on 17 December with the perpetrator still at large.',
            'Provincial detectives are scrutinising forensic evidence from the scene, mobile-phone tower logs and neighbourhood CCTV recordings while re-interviewing acquaintances from the young woman’s college and social circle. With no suspect yet in custody as the festive season arrives, her mother tearfully pleaded with anyone who noticed unusual vehicles, footsteps or activity near the residence on 17 December to contact police immediately.',
            'Community sympathy across Korat has rallied tightly around the bereaved family, accompanied by growing public pressure on investigators to leave no stone unturned and deliver a decisive breakthrough.',
          ],
        },
        {
          id: 'isaan-4',
          kicker: 'Northeast Cold Snap',
          headline: 'Up to 7°C Colder From 27 December: Isaan Braces for Sharpest Drop of the Holiday Week',
          subheadline:
            'TMD warns provinces from Loei to Ubon Ratchathani of brisk northeasterly winds, crisp single-digit highland dawns and dry fire risks',
          location: 'Khon Kaen / Udon Thani',
          byline: 'By our Isaan Desk',
          paragraphs: [
            'No region feels Thailand’s winter pulse quite like the broad Isaan plateau—and immediately after Christmas, temperatures are set to tumble sharply again. Thai PBS World cites the Thai Meteorological Department (TMD) warning that a strong Chinese high-pressure front sweeping across upper Thailand from 27 to 30 December will slash northeastern temperatures by 3 to 7°C amid gusty, bone-dry winds. Elevated areas such as Loei are poised to dip back into single digits, while lowland hubs like Korat, Khon Kaen and Udon Thani expect brisk 11–13°C dawns.',
            'Provincial health officials advised elderly residents and young children to bundle up overnight and urged rural households to watch open warming fires carefully in dry grass. Local moo-krata barbecue stalls and steaming noodle markets, however, are celebrating: nothing fuels northeastern appetite like crisp night air below 15°C.',
            'Holidaymakers cruising up the newly opened M6 motorway would do well to toss a warm fleece and socks into the boot alongside their gifts.',
          ],
        },
        {
          id: 'isaan-5',
          kicker: 'Retail, Expos & Tourism',
          headline: 'The Mall Korat Stays Open and Udon Thani Expo Upgrades: Fresh Momentum Across Isaan',
          subheadline:
            'Mall Group ends closure jitters in Korat, Udon Thani polishes visitor logistics for its March-bound Horticultural Expo, and TAT spotlights Khon Kaen',
          location: 'Korat / Udon Thani / Khon Kaen',
          byline: 'By our Isaan Desk',
          paragraphs: [
            'Northeastern Thailand closes out 2026 with a welcome run of commercial and cultural bright spots. In Nakhon Ratchasima, Der Farang reports relief among shoppers and staff after the Mall Group reversed earlier closure fears, confirming that The Mall Korat will continue operating normally beyond January 2027 while lease negotiations proceed. Seasonal draws such as the newly opened Sung Noen winter festival and freshly built traffic underpasses add further commercial vitality.',
            'Further north, the landmark Udon Thani International Horticultural Expo (running from 1 November 2026 through 14 March 2027) remains a major regional crowd-puller. Following early visitor feedback, organisers rolled out smoother shuttle and signage upgrades so holiday families can explore its international gardens and royal pavilions comfortably.',
            'Meanwhile, the Tourism Authority of Thailand (TAT) is actively spotlighting Khon Kaen and Udon Thani—home to the UNESCO-listed Ban Chiang heritage site—as rewarding secondary hubs beyond Bangkok and Phuket, proving the Northeast is stepping confidently into 2027.',
          ],
        },
      ],
    },
  ],
};
