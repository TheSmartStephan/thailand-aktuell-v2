import type { NewspaperEdition } from '../types';

export const EDITION_EN: NewspaperEdition = {
  lang: 'en',
  metaTitle: 'THAILAND AKTUELL — Issue No. 15 · Sunday, 27 December 2026',
  metaDescription:
    'THAILAND AKTUELL, Issue No. 15 (27 December 2026) — Editor-in-Chief: Stephan Schmidt. Independent digital daily newspaper for Thailand.',
  ui: {
    mastheadTitle: 'THAILAND AKTUELL',
    mastheadSubtitle: 'INDEPENDENT DIGITAL DAILY NEWSPAPER FOR THE KINGDOM',
    issueLine: 'Issue No. 15 · Vol. 1',
    editorInChiefLine: 'Editor-in-Chief: Stephan Schmidt',
    dateLine: 'Sunday, 27 December 2026 · Bangkok / Hanover',
    regionsBar: 'NATIONAL · BANGKOK · PATTAYA · KOH SAMUI · KOH CHANG · PHUKET · CHIANG MAI · ISAAN',
    languageBarLabel: 'Choose language edition',
    printPdfButton: 'Print / PDF',
    exportHtmlButton: 'Save HTML',
    exportAllButton: 'All 7 HTML files',
    marketsHeading: 'Markets, Currencies & Commodities',
    marketsSubheading: 'Bangkok Reference Rates · 27 Dec 2026 (SET, BOT, GTA, EPPO)',
    stockSectionLabel: 'Thai Stock Market',
    fxSectionLabel: 'Exchange Rates (Baht)',
    commoditiesSectionLabel: 'Gold & Crude Oil',
    fuelSectionLabel: 'Fuel Prices (Bangkok)',
    frontWeatherHeading: 'Weather in Thailand',
    frontWeatherSubheading: 'Overview of Classic Regions · 27–29 December 2026',
    forecastLabel: '3-Day Forecast',
    cartoonHeading: 'Cartoon of the Day',
    cartoonTitle: '“Morning Meetings, Evening Tastings!” — Cabinet Nicknames and Winter Beanies at Government House',
    cartoonCaption:
      'Every year, Bangkok’s political reporters hand out affectionate yet razor-sharp nicknames to the cabinet — right as a Chinese cold front sweeps the Kingdom. With a yellow puffer vest over a dark suit, a wool beanie, and a steaming bowl of boat noodles, even a tough NIDA Poll goes down far more smoothly.',
    aiGeneratedCredit: 'AI-generated illustration',
    photoPlaceholderBadge: 'Photo Placeholder · Nano Banana 3',
    nanoBananaPromptLabel: 'English Image Prompt for Nano Banana 3:',
    copyPromptLabel: 'Copy Prompt',
    copiedPromptLabel: 'Copied',
    insertPhotoLabel: 'Insert Photo',
    replacePhotoLabel: 'Replace',
    removePhotoLabel: 'Remove',
    masterSyncHint: 'Added once in the German edition — automatically appears in all 7 language editions.',
    goToGermanMasterLabel: 'Insert in German Edition',
    photoModalTitle: 'Insert Editorial Photo (All 7 Editions)',
    photoModalUploadTab: 'Upload Image File',
    photoModalUrlTab: 'Paste Image URL',
    photoModalUrlPlaceholder: 'https://... or /images/my-photo.jpg',
    photoModalSave: 'Apply & Hide Prompt',
    photoModalCancel: 'Cancel',
    photoModalHint:
      'Once you apply the image, the Nano Banana 3 prompt disappears and the photo appears immediately across all seven language editions.',
    videoHeading: 'Editorial Video Report',
    videoPlaceholderTitle: 'Video Embed Placeholder (Thailand National)',
    videoPlaceholderDesc:
      'Paste a YouTube, Vimeo, or MP4 URL here to display a daily video report for Issue No. 15 right inside the national section.',
    videoCaption:
      'Editorial video overview covering Cabinet nicknames, the NIDA Poll, the Guilin summit, and the nationwide cold front.',
    videoInsertButton: 'Embed Video URL',
    videoRemoveButton: 'Remove Video',
    videoUrlPlaceholder: 'https://www.youtube.com/watch?v=... or https://.../video.mp4',
    impressumHeading: 'Legal Notice & Imprint',
    impressumAiNotice:
      'Die Beiträge auf dieser Seite werden mithilfe künstlicher Intelligenz erstellt und vor der Veröffentlichung redaktionell geprüft. (Articles on this website are created with the assistance of artificial intelligence and editorially reviewed prior to publication.)',
    impressumLegalIntro: 'Legal disclosures pursuant to § 5 DDG and editorial responsibility under § 18 (2) MStV:',
    impressumResponsibleLabel: 'Editor-in-Chief & Publisher',
    impressumContactLabel: 'Contact',
    impressumDisclaimerTitle: 'Disclaimer & Sources',
    impressumDisclaimerText:
      'All reports are researched daily from publicly accessible Thai and international news sources, independently summarized, and editorially reviewed before publication. Despite utmost care, no liability is assumed for stock quotes, exchange rates, fuel prices, or weather forecasts. External links lie outside our responsibility.',
    impressumCopyrightTitle: 'Copyright & Image Labeling',
    impressumCopyrightText:
      'Original written copy and layout are protected by copyright. Editorial illustrations and AI-generated images are discreetly labeled as AI-generated in their respective captions.',
    backToTopLabel: 'Back to top',
    editionsLinkedNote:
      'Issue No. 15 · Linked HTML editions: de.html · th.html · en.html · ru.html · zh.html · fr.html · es.html',
  },
  frontWeatherCities: [
    { city: 'Bangkok', highC: 30, lowC: 19, conditionKey: 'cool-clear', conditionText: 'Cool & breezy, clear sky' },
    { city: 'Pattaya', highC: 30, lowC: 21, conditionKey: 'sun', conditionText: 'Sunny, brisk east breeze' },
    { city: 'Hua Hin', highC: 29, lowC: 20, conditionKey: 'partly-cloudy', conditionText: 'Airy & pleasantly bright' },
    { city: 'Phuket', highC: 32, lowC: 24, conditionKey: 'sun', conditionText: 'Sunny, calm Andaman Sea' },
    { city: 'Krabi', highC: 32, lowC: 23, conditionKey: 'sun', conditionText: 'Warm, isolated showers' },
    { city: 'Koh Samui', highC: 28, lowC: 24, conditionKey: 'rain', conditionText: 'Rough Gulf, 2–4 m waves' },
    { city: 'Koh Chang', highC: 30, lowC: 21, conditionKey: 'sun', conditionText: 'Sunny, dry easterly air' },
    { city: 'Hat Yai', highC: 29, lowC: 23, conditionKey: 'rain', conditionText: 'Windy, brief showers' },
    { city: 'Chiang Mai', highC: 26, lowC: 12, conditionKey: 'cool-clear', conditionText: 'Crisp, summit frost' },
    { city: 'Chiang Rai', highC: 25, lowC: 11, conditionKey: 'cool-clear', conditionText: 'Cold & clear, 2°C peaks' },
    { city: 'Isaan (Korat)', highC: 25, lowC: 12, conditionKey: 'cool-clear', conditionText: 'Cold front, down 3–7°C' },
    { city: 'Khon Kaen', highC: 24, lowC: 11, conditionKey: 'cool-clear', conditionText: 'Windy & cold, clear night' },
  ],
  rubrics: [
    {
      id: 'ueberregional',
      title: 'THAILAND NATIONAL',
      subtitle: 'Cabinet Nicknames, Guilin Summit, DDPM Alert & Tourism Targets',
      editionPage: 'Pages 1–2',
      includeVideoPlaceholder: true,
      weather: {
        regionKey: 'national',
        regionName: 'National Trend (TMD)',
        currentC: 27,
        summary:
          'A strong high-pressure cold air mass from China grips upper Thailand through 30 December, according to the Thai Meteorological Department (TMD). Official cold conditions hit 51 provinces, Isaan drops 3 to 8 degrees, and the northeast monsoon whips Gulf waves up to 4 meters.',
        days: [
          { dayLabel: 'Sun 27.12.', conditionKey: 'cool-clear', conditionText: 'Strong cold front & gusts', highC: 27, lowC: 11, rainPct: 10 },
          { dayLabel: 'Mon 28.12.', conditionKey: 'cool-clear', conditionText: 'Clear, frosty peak nights', highC: 28, lowC: 12, rainPct: 10 },
          { dayLabel: 'Tue 29.12.', conditionKey: 'partly-cloudy', conditionText: 'Gradually milder centrally', highC: 30, lowC: 14, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'nat-1',
          kicker: 'Politics & Polling',
          headline: 'NIDA Poll & Cabinet Nicknames: 60.69% Cite Economic Pressure — Anutin Dubbed “Morning Meetings, Evening Tastings”',
          subheadline:
            'Bangkok’s Government House press corps delivers its cherished year-end satire as a fresh national survey highlights household worries',
          location: 'Bangkok',
          byline: 'By our Politics Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_nat_cremation',
          photoCaption: 'Journalists outside Government House: amid cold winds and poll pressure, year-end political satire arrives right on cue.',
          pullQuote:
            '“Whenever prices rise and promises soften, Thailand’s capital reporters reach unerringly for a sharp pencil.”',
          paragraphs: [
            'Bangkok — Nowhere else in Southeast Asia is year-end political critique served quite as charmingly — and sharply — as outside Government House in Bangkok. As The Nation and the Bangkok Post report, accredited reporters unveiled their traditional satirical nicknames for Prime Minister Anutin Charnvirakul and his cabinet over the weekend. The premier walked away with the cheeky label “Morning meetings, evening tastings,” a playful jab at policy days that remarkably often conclude at buzzing street-food stalls and night markets. Giving the entire administration lighthearted ribbing over unfinished economic pledges has been a cherished democratic ritual for decades.',
            'Behind the smiles, however, sit sobering economic anxieties revealed by the latest year-end survey from the National Institute of Development Administration (NIDA Poll). Interviewed between 16 and 22 December, a striking 60.69 percent of respondents named economic pressure — sluggish incomes paired with elevated living costs — as their single biggest frustration of 2026. High energy prices placed second at 35.04 percent, narrowly ahead of political turbulence at 33.21 percent. In the accompanying popularity ranking for preferred prime minister, Anutin slipped into fifth place at 10.24 percent.',
            'Anutin brushed off both the culinary moniker and the sliding poll numbers with theatrical calm, insisting he refuses to lose sleep over figures printed on paper. What matters, he argued, is practical governance that reaches ordinary households in daily life. Bangkok’s stock exchange projected a similarly stoic mood: the benchmark SET Index closed steady at 1,467.69 points (+0.23 percent), while the baht hovered near 36.40 per euro and 33.97 per US dollar. Citizens still hope that in 2027, stimulus packages will be served just as piping hot in the morning as the noodle soup is at night.',
          ],
        },
        {
          id: 'nat-2',
          kicker: 'Foreign Policy & Trade',
          headline: 'Guilin Summit Over Quick Border Reopening: PM Anutin Dampens Expectations on Cambodia Crossings',
          subheadline:
            'At the 5th Lancang-Mekong meeting in China, Bangkok prioritizes security and connectivity — land checkpoints stay closed for now',
          location: 'Bangkok / Guilin',
          byline: 'By our Correspondent',
          spanTwoColumns: false,
          photoSlotId: 'photo_nat_tourism_fee',
          photoCaption: 'Ahead of the Mekong summit in Guilin, Bangkok clarifies that border clarity and security precede reopened transit.',
          pullQuote:
            '“Negotiations proceed on the highest stage — reopening waits until every inch on the ground is settled.”',
          paragraphs: [
            'Bangkok / Guilin — Anyone in Thailand’s eastern provinces or southern Isaan hoping the festive season might bring an instant thaw along the Cambodian border was handed a sobering reality check on Sunday. Before departing for Guilin in southern China, Prime Minister Anutin Charnvirakul made clear, according to The Thaiger and The Nation, that land crossings will not be reopened in haste. From 27 to 29 December, he co-chairs the 5th Lancang-Mekong Cooperation Leaders’ Meeting alongside Chinese Premier Li Qiang. While informal sideline talks involving Cambodia remain possible, Bangkok emphasized that key demarcation steps remain unresolved.',
            'Approaching the first anniversary of the regional ceasefire, traders, freight operators, and hoteliers watch this diplomatic caution with mixed feelings. Security agencies continue clamping down on fuel smuggling and unauthorized cross-border shipments, yet small frontier markets still feel painful dips in daily foot traffic. Anutin reiterated that the long-term peace of mind of border communities cannot be traded for quick headlines. Even so, observers view the Guilin trip as a vital channel for keeping regional water, transport, and trade initiatives moving forward.',
            'For international travelers, the message brings clarity if not convenience: flights linking Bangkok, Phnom Penh, and Siem Reap continue uninterrupted, whereas overland itineraries across classic land borders should remain off the drawing board for now. The coming days in Guilin’s dramatic karst hills should show whether diplomacy can chart a realistic roadmap for 2027. Until then, barriers stay lowered, customs officers stay alert, and diplomatic smiles stay carefully measured.',
          ],
        },
        {
          id: 'nat-3',
          kicker: 'Disaster Safety & Fire Prevention',
          headline: 'Strict Pre-New-Year Safety Drive: DDPM Warns 68 Provinces Over Cold Snap, Gusts, and Fire Risk',
          subheadline:
            'The Interior Ministry orders nationwide checks at clubs, hotels, and rooftops covering exits, extinguishers, and crowd limits',
          location: 'Nationwide',
          byline: 'By our News Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_nat_3',
          photoCaption: 'Safety inspectors verify fire equipment and emergency exits across 68 provinces ahead of New Year’s Eve.',
          paragraphs: [
            'Bangkok — As the year draws to a close, Thailand is underlining that festive cheer and public safety should never be left to chance. According to The Nation, the Department of Disaster Prevention and Mitigation (DDPM) issued formal advisories for Bangkok and 68 provinces warning of brisk wind gusts, abrupt temperature drops, and heightened fire hazards. The cause is meteorological: dry high-pressure air sweeping down from China does more than chill the mornings — it turns brushland, dry grass, and timber roof frames into tinder within days. A single stray firecracker or overloaded power strip in a stiff breeze can spark a fast-moving blaze.',
            'Alongside the weather alert, the Interior Ministry launched a nationwide venue inspection campaign covering the New Year stretch from 31 December to 3 January. From Pattaya and Phuket to Chiang Mai and the capital, entertainment venues, hotels, and rooftop bars must prove their emergency exits remain unlocked, extinguishers hold valid inspection tags, and strict capacity limits are enforced. Structural loads on balconies and viewing decks are also facing closer scrutiny from municipal engineers following high-profile incidents abroad.',
            'Fireworks and floating sky lanterns face tighter regulation than in previous seasons, with local authorities threatening unauthorized organizers with immediate fines and venue closures. For residents and visitors alike, the payoff is straightforward: pack a light jacket against the evening wind, note the glowing red exit sign on arrival, and welcome 2027 without unnecessary drama.',
          ],
        },
        {
          id: 'nat-4',
          kicker: 'Tourism & Economy',
          headline: '2.82 Trillion Baht Target for 2027: Tourism Committee Eyes 33 Million Arrivals — New Year Seen Adding 20.44 Billion',
          subheadline:
            'Despite softer pockets in key markets, TAT backs flagship countdowns in Bangkok and Ayutthaya alongside strong peak-season spending',
          location: 'Bangkok / Ayutthaya',
          byline: 'By our Business Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_nat_4',
          photoCaption: 'Illuminated riverside landmarks are set to generate more than 20 billion baht over the four-day New Year break.',
          paragraphs: [
            'Bangkok — Between brisk winds and polling jitters, tourism delivered the weekend’s most upbeat numbers. Thailand’s National Tourism Policy Committee has set a 2027 revenue goal of 2.82 trillion baht — roughly US$83.16 billion — built on around 33 million international arrivals plus resilient domestic travel. The benchmark is deliberately ambitious after uneven recovery trends from China and Malaysia kept hoteliers and airline planners watching monthly bookings closely.',
            'The immediate stress test arrives during the four-day New Year holiday. According to The Nation, the Tourism Authority of Thailand (TAT) projects roughly 20.44 billion baht in tourism spending over the countdown period alone. To draw crowds to both the capital and its historic hinterland, authorities are spotlighting two national flagship spectacles: “Amazing Thailand Countdown @ Wat Arun” along the Chao Phraya and “Amazing Thailand Countdown in Ayothaya” beside the ancient spires of Wat Phra Si Sanphet.',
            'Industry associations welcome the emphasis on higher-value tourism and longer stays while urging predictable policies on visas, air quality, and everyday value for money. Today’s winter travelers from Europe, Australia, and Northeast Asia compare airfares and room rates faster than ever. If service, safety, and clear skies align, the countdown to 2027 should give Thai reception desks a lively head start.',
          ],
        },
        {
          id: 'nat-5',
          kicker: 'Remembrance & History',
          headline: '22 Years After the 26 December Tsunami: Moments of Silence and Prayers Along the Andaman Coast',
          subheadline:
            'In Phuket, Phang Nga, and Krabi, families, rescuers, and travelers gather quietly to honor victims of the 2004 catastrophe',
          location: 'Andaman Coast',
          byline: 'By our Southern Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_nat_5',
          photoCaption: 'White flowers beside the calm Andaman shoreline: 22 years after the giant wave, remembrance endures.',
          paragraphs: [
            'Krabi / Phang Nga / Phuket — While countdown stages rose elsewhere across the Kingdom, Thailand’s southwest paused in quiet reflection on 26 December. Marking the 22nd anniversary of the devastating 2004 Indian Ocean tsunami, local communities, emergency responders, bereaved relatives, and international visitors gathered to remember the thousands of lives lost. As The Thaiger and The Phuket News reported, solemn ceremonies took place in Patong, Khao Lak, and Ban Nam Khem featuring white flowers, candlelight vigils, and multi-faith prayers.',
            'Most shorelines devastated two decades ago now shine brightly in peak holiday season, humming with cafés, dive shops, and family resorts. Yet offshore warning buoys, beachside siren towers, and unmistakable blue evacuation arrows serve as daily reminders of why respect for the ocean remains indispensable. Regular school and hotel drills ensure that younger workers and residents alike know the uphill routes by heart.',
            'As every year, the quietest and most moving scenes unfolded when survivors reunited with Thai and overseas volunteers who have stayed in touch across more than twenty years. Preserving that spirit of dignity right in the middle of Thailand’s busiest holiday week speaks volumes about the resilience of Andaman coastal communities.',
          ],
        },
      ],
    },
    {
      id: 'bangkok',
      title: 'BANGKOK',
      subtitle: 'Crisp Morning Air, Mega Countdowns, DSI Probe & Late-Night Transit',
      editionPage: 'Page 3',
      weather: {
        regionKey: 'bangkok',
        regionName: 'Greater Bangkok',
        currentC: 29,
        summary:
          'Fresh northeast winds sweep haze away from the Chao Phraya. Morning lows dip to a pleasant 19–22°C before clear sunny skies lift afternoon highs near 30°C.',
        days: [
          { dayLabel: 'Sun 27.12.', conditionKey: 'cool-clear', conditionText: 'Breezy, crisp & sunny', highC: 30, lowC: 19, rainPct: 5 },
          { dayLabel: 'Mon 28.12.', conditionKey: 'cool-clear', conditionText: 'Fresh morning, clear views', highC: 30, lowC: 20, rainPct: 5 },
          { dayLabel: 'Tue 29.12.', conditionKey: 'sun', conditionText: 'Sunny, gentle breeze', highC: 31, lowC: 21, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'bkk-1',
          kicker: 'Weather & City Life',
          headline: 'A Brisk Touch on the Chao Phraya: Cold Front Drops Bangkok Mornings to 19°C With Crystal-Clear Views',
          subheadline:
            'Commuters, joggers, and street vendors savor a rare dry December spell — light knitwear suddenly returns as a capital status symbol',
          location: 'Bangkok',
          byline: 'By our Metro Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_bkk_rattanakosin',
          photoCaption: 'Razor-sharp skyline above the Chao Phraya: Chinese cold air treats Bangkok to a rare crisp winter morning.',
          pullQuote:
            '“At 19 degrees on the skywalk, some Bangkokians even unpack scarves untouched for three years.”',
          paragraphs: [
            'Bangkok — In a megacity that spends eleven months a year bouncing between tropical humidity and arctic office air-conditioning, a morning drop to 19°C feels practically like a civic holiday. Driven by the powerful high-pressure ridge from China, Bangkok awoke on Sunday under a spotless blue sky and a lively northeast breeze, according to the TMD. Afternoon highs quickly climb back toward a comfortable 29 to 31°C, yet dawn and dusk transform the capital: runners in Lumpini Park finish laps without drowning in sweat, and riverfront towers stand out sharply against the horizon.',
            'Air quality received an equally welcome holiday gift. Gusty winds pushed aside much of the lingering PM2.5 haze, noticeably brightening visibility along expressways and elevated rail corridors compared with a week ago. Pulmonologists still advise older residents and sensitive commuters to watch daily readings closely, noting that calmer January winds could let fine dust rebuild rapidly.',
            'Perhaps most endearing is Bangkok’s seasonal fashion pivot. The moment thermometers dip below 22°C, Asok, Siam, and Silom stations bloom with cozy cardigans, knitted beanies, and padded puffer vests better suited for Hokkaido ski lifts. Vendors ladling piping-hot ginger tea, soy milk, and grilled sticky-rice snacks report their briskest morning sales of the month. A hint of winter beneath the palms clearly suits the city.',
          ],
        },
        {
          id: 'bkk-2',
          kicker: 'New Year & Culture',
          headline: 'Twin Mega-Countdown Showdown: Wat Arun and ICONSIAM Deploy Light Shows and 240 AI Cameras',
          subheadline:
            'Final rehearsals accelerate along the Chao Phraya — visitors are urged to arrive early and rely on trains rather than cars',
          location: 'Bangkok Noi / Khlong San',
          byline: 'By our Culture Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_bkk_ferry',
          photoCaption: 'The glowing Temple of Dawn anchors Thailand’s flagship national New Year broadcast.',
          pullQuote:
            '“Heading to the river on New Year’s Eve calls for comfortable shoes far more than a parking spot.”',
          paragraphs: [
            'Bangkok — Over the coming nights, the Chao Phraya turns into Southeast Asia’s grandest open-air stage. On the west bank, TAT produces the official “Amazing Thailand Countdown @ Wat Arun,” illuminating the iconic Temple of Dawn with choreographed light projections, classical music, and lower-smoke fireworks. Diagonally across the water, ICONSIAM is deploying high-tech crowd management reported by The Thaiger: 240 AI-enabled cameras with facial-recognition capability alongside 510 security personnel keeping watch over hundreds of thousands of revelers.',
            'Ferries, river police, City Hall, and private venue managers are synchronizing final checkpoints minute by minute. Entry lanes are clearly marked, evacuation corridors widened, and rescue boats stationed on round-the-clock standby. Organizers strongly advise leaving bulky backpacks, glass bottles, and private fireworks at home to avoid frustrating slowdowns at screening gates.',
            'The smartest way to enjoy the spectacle remains BTS Skytrain, MRT, or extended evening river ferries. Riverfront rooftop tables and dinner cruises are effectively sold out, yet public riverside parks under this year’s crisp winter sky still promise spectacular views of the reflections dancing across the water.',
          ],
        },
        {
          id: 'bkk-3',
          kicker: 'Justice & Probes',
          headline: 'DSI and Police Trace Money Trails: Online Betting Probe Involving Activist “Gun Jompalang” Expands',
          subheadline:
            'Special investigators scrutinize multi-million-baht transfers and foundation structures ahead of further Bangkok interviews',
          location: 'Bangkok',
          byline: 'By our Justice Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_bkk_3',
          photoCaption: 'Forensic accountants and investigators review transaction files tied to sprawling online betting networks.',
          paragraphs: [
            'Bangkok — Away from the festive river lights, a high-profile financial investigation keeps Bangkok talking. According to the Bangkok Post, police and the Department of Special Investigation (DSI) are tracing layered money flows linked to multi-million-baht online gambling rings and prominent social-media figures. Media scrutiny continues to center partly on matters connected to well-known activist “Guntouch,” better known as “Gun Jompalang,” alongside affiliated foundation records and bank accounts.',
            'Special investigators emphasize that every transfer is being carefully verified and categorized before formal charging decisions are finalized. Financial forensic teams are cross-checking digital ledgers, account statements, and chat logs to distinguish private funds, charitable donations, and potentially illicit gambling proceeds. The intense public following reflects how influential Thai online personalities have become.',
            'Legal scholars urge calm across heated social-media threads, underlining the presumption of innocence until courts rule. At the same time, observers view the DSI and police review as a healthy signal that high visibility or charitable branding does not automatically exempt accounts from rigorous scrutiny. Additional witness interviews are slated in Bangkok in the weeks ahead.',
          ],
        },
        {
          id: 'bkk-4',
          kicker: 'Transit & Mobility',
          headline: 'Late-Night Trains and Toll-Free Highways: Bangkok Switches to Extended Holiday Mobility Mode',
          subheadline:
            'Longer rail hours and heavy arterial policing aim to ease both New Year’s Eve returns and outbound regional traffic',
          location: 'Bangkok',
          byline: 'By our Transit Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_bkk_4',
          photoCaption: 'Skytrains and outbound motorways prepare for millions of holiday journeys around the New Year turn.',
          paragraphs: [
            'Bangkok — Anyone celebrating New Year’s Eve away from home knows the classic capital predicament: at 12:30 a.m., every taxi suddenly vanishes or quotes creative holiday fares. To blunt the annual scramble, public rail operators are stretching operating schedules late into the night. Both BTS Skytrain and MRT trains will keep running well past midnight so countdown crowds can travel safely back toward residential neighborhoods and hotels.',
            'Meanwhile, a massive outbound wave rolled out along northern and northeastern expressways starting Sunday. Around Bang Pa-in and the approaches to the toll-free M6 motorway toward Korat, traffic police are guiding heavy trucks away from peak passenger lanes and selectively managing busy intersections to reduce gridlock. Extra tow crews and medical units remain positioned along outer ring roads.',
            'Even with the extra capacity, Bangkok’s golden rule still applies: leave at least an hour of buffer for evening countdown trips and favor rail over steering wheels. That way you greet 2027 watching fireworks overhead rather than from the back seat of a parked taxi stuck near Rama IV.',
          ],
        },
        {
          id: 'bkk-5',
          kicker: 'Media & Society',
          headline: 'A Cheeky Year-End Ritual: Government Spokespeople Take Cabinet Nicknames With Practiced Humor',
          subheadline:
            'Why the annual wordplay from Government House reporters serves as Thailand’s most charming political barometer',
          location: 'Bangkok',
          byline: 'By our Society Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_bkk_5',
          photoCaption: 'Microphones and sharp notebooks: Bangkok correspondents have turned friendly political ribbing into an art form.',
          paragraphs: [
            'Bangkok — New arrivals in Thailand are often delightfully surprised each December to see senior cabinet ministers standing before TV cameras gamely reacting to freshly minted nicknames handed out by journalists. Inside Government House, the annual press-corps tradition is a permanent fixture of the political calendar — and far shrewder than it first looks. When a premier gets teased for evening market stops and noodle tastings, the joke quietly mirrors public expectations that photo-ops must be matched by measurable reforms.',
            'Government spokespeople fielded Sunday’s list with polished good humor, calling the commentary friendly feedback that encourages ministers to keep pushing relief for households and small businesses. Privately, however, veteran political insiders acknowledge that a spot-on nickname often sticks in the public imagination far longer than any campaign poster.',
            'For readers, the yearly list offers a refreshingly candid recap of the previous twelve months. Amid serious budget talks, diplomacy, and cold weather, it reminds everyone that Thailand keeps its dry sense of irony intact even during tense times. Still, a minister ordering late-night soup this week may glance twice to make sure no reporter is taking notes from the corner table.',
          ],
        },
      ],
    },
    {
      id: 'pattaya',
      title: 'PATTAYA',
      subtitle: 'Club Raid, Khao Talo Reopens, Christmas Arrest & Beach Countdown',
      editionPage: 'Page 4',
      weather: {
        regionKey: 'pattaya',
        regionName: 'Pattaya & Eastern Seaboard',
        currentC: 29,
        summary:
          'Bright sunshine and a lively easterly breeze deliver textbook high-season weather across Pattaya, Jomtien, and Naklua. Open water toward Koh Larn can turn choppy in gusts.',
        days: [
          { dayLabel: 'Sun 27.12.', conditionKey: 'sun', conditionText: 'Sunny, brisk coastal wind', highC: 30, lowC: 21, rainPct: 10 },
          { dayLabel: 'Mon 28.12.', conditionKey: 'sun', conditionText: 'Clear & pleasantly dry', highC: 30, lowC: 21, rainPct: 10 },
          { dayLabel: 'Tue 29.12.', conditionKey: 'partly-cloudy', conditionText: 'Light clouds, mild', highC: 31, lowC: 22, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'pty-1',
          kicker: 'Police & Nightlife',
          headline: 'Raid Outside Party Zoning: Police Test 152 Guests in Pattaya — 24 Positive, 75 “Ketamine Vapes” Seized',
          subheadline:
            'Chonburi provincial officials and city police sweep an unlicensed central nightclub in the early morning hours',
          location: 'Central Pattaya',
          byline: 'By our Pattaya Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_pty_tomorrowland',
          photoCaption: 'Pre-New-Year crackdown: authorities cleared the venue operating outside approved entertainment zones.',
          pullQuote:
            '“Anyone treating Pattaya’s zoning rules as polite decoration received an unmistakable answer over the weekend.”',
          paragraphs: [
            'Pattaya — Days before the busiest nights of the year, eastern seaboard authorities sent a sharp warning shot. According to Pattaya Mail, Chonburi provincial administrative officials teamed up with city police in the early hours of 26 December to raid a central Pattaya nightclub operating outside official entertainment zoning. Officers administered rapid drug screenings to 152 patrons and staff members, uncovering 24 positive results.',
            'What followed during the interior sweep proved even more alarming. Officers seized not only assorted illicit substances but also 75 so-called “ketamine vapes” — tampered electronic cigarettes laced with the banned drug. Discreet devices like these have drawn intensifying alarm from both health officials and narcotics units because they blend effortlessly into loud club crowds and can be passed around unnoticed.',
            'Investigators are now reviewing operator licenses and supply links while promising additional unannounced checks across Bang Lamung through New Year’s week. Legitimate bar and restaurant owners actually tend to welcome firm enforcement, since headlines about illegal backroom venues stain the entire resort city’s reputation. Visitors simply seeking live music, sea air, and a legal drink are far safer sticking to licensed zones.',
          ],
        },
        {
          id: 'pty-2',
          kicker: 'Traffic & Infrastructure',
          headline: 'Khao Talo Railway Road Officially Reopens: Welcome Relief for Pattaya Drivers and Commuters',
          subheadline:
            'Just in time for heavy holiday volume, City Hall restores full access along the key east-side artery on 27 December',
          location: 'East Pattaya',
          byline: 'By our Local Reporter',
          spanTwoColumns: false,
          photoSlotId: 'photo_pty_2',
          photoCaption: 'Fresh asphalt reopens: the Khao Talo link visibly eases pressure on Sukhumvit Road.',
          pullQuote:
            '“During peak season on the eastern seaboard, every reopened cross-street feels like a small lottery win.”',
          paragraphs: [
            'Pattaya — Motorists, scooter riders, and commuters on the east side finally got a piece of purely good news with zero fine print. As Pattaya Mail reports, City Hall officially reopened the upgraded Khao Talo railway road to full traffic on 27 December. Extended roadworks and drainage upgrades had tested local patience for months, particularly during heavy rains and the opening weeks of high season.',
            'The timing could scarcely be better. Since Saturday, waves of holiday vehicles have rolled into Pattaya, creating sticky queues along Central Pattaya Road and parallel bypasses. Restoring the vital north-south corridor lets local drivers flow far more smoothly between East Pattaya, Sukhumvit Road, and residential neighborhoods lining the rail line.',
            'Police and municipal engineers still urge drivers not to confuse fresh asphalt with a racetrack and to respect posted limits near rail crossings. Christmas-to-New-Year traffic mixes familiar locals with vacationing drivers who sometimes obey GPS prompts at the very last second. A gentler right foot gets everyone to dinner faster.',
          ],
        },
        {
          id: 'pty-3',
          kicker: 'Crime & Justice',
          headline: 'Arrest After Fatal Christmas Shooting: Thai Man Held Over Death of Finnish Brother-in-Law',
          subheadline:
            'Following the Christmas Day tragedy, police secure forensic evidence and prepare to bring the suspect before court',
          location: 'Pattaya',
          byline: 'By our Courts Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_pty_3',
          photoCaption: 'Investigators continue building their case following the tragic Christmas Day family dispute.',
          paragraphs: [
            'Pattaya — A devastating family tragedy overshadowed Christmas in Pattaya and now moves before Chonburi prosecutors. According to Pattaya Mail, police arrested a Thai man suspected of fatally shooting his Finnish brother-in-law on Christmas Day. The incident deeply rattled both local residents and the international expat community, unfolding inside what neighbors described as a normally quiet residential area.',
            'Investigators collected forensic evidence at the scene, interviewed nearby witnesses, and examined the firearm recovered by responding officers. The suspect remains in custody while detectives reconstruct the precise domestic dispute and sequence of events leading up to the shooting. Authorities plan to release details on formal charges and the initial court appearance once questioning wraps up.',
            'Consular staff and community safety advisors urged families facing heated personal or financial disputes to step back and contact mediators, police, or support services before emotions boil over. When tempers ignite and weapons enter the room, both sides of a family suffer irreversible loss.',
          ],
        },
        {
          id: 'pty-4',
          kicker: 'Events & New Year',
          headline: 'Countdown 2027 at Central Pattaya Beach: 4EVE, Jeff Satur, URBOYTJ, LYKN & 600 Food Stalls Ready',
          subheadline:
            'Three free open-air festival nights run from 29 to 31 December capped by synchronized seaside fireworks',
          location: 'Central Pattaya Beach',
          byline: 'By our Events Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_pty_4',
          photoCaption: 'Three days of free beachfront concerts, street food, and fireworks kick off under swaying palms.',
          paragraphs: [
            'Pattaya — Anyone still searching for New Year’s plans in Pattaya merely has to follow the bassline and the aroma of grilled squid skewers. As The Thaiger reports, the free three-day lineup for “Pattaya Countdown 2027” from 29 to 31 December at Central Pattaya Beach is completely locked in. Headline acts including 4EVE, Jeff Satur, URBOYTJ, LYKN, and Pixel take turns on the giant oceanfront stage — admission free, sea breeze included.',
            'Surrounding the concerts, an impressive 600 local food stalls dish out everything from fiery papaya salad to crispy sweets, showcasing practically the entire culinary repertoire of the eastern seaboard. New Year’s Eve culminates in a synchronized fireworks show arcing over the Gulf of Thailand, backed by managed pedestrian lanes and first-aid posts along Beach Road.',
            'City Hall recommends approaching Beach Road early on foot or using designated shuttle parking lots outside the central strip. Those preferring breathing room over elbows often find calmer vantage points slightly further down Jomtien or Wong Amat, enjoying the sky ablaze without the squeeze.',
          ],
        },
        {
          id: 'pty-5',
          kicker: 'Weather & Beach Life',
          headline: 'Holiday Crowds Fill the Bay: Sunshine, 30°C & Brisk Easterly Breeze Brighten Jomtien and Naklua',
          subheadline:
            'Crisp dry weather treats beach cafés, swimmers, and ferry passengers heading toward Koh Larn to classic peak-season conditions',
          location: 'Jomtien / Naklua',
          byline: 'By our Travel Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_pty_5',
          photoCaption: 'Clear skies, sunshine, and a lively breeze frame Jomtien at its peak-season best.',
          paragraphs: [
            'Jomtien / Naklua — While northern Thailand reaches for wool blankets and the lower Gulf battles four-meter surf, Pattaya practically hit the weather jackpot. With 30°C afternoons, crisp 21°C mornings, and a lively easterly breeze, visitors across the bay enjoy sparkling visibility and comfortably dry air. Cafés, beach bars, and seaside walking paths along Jomtien and Naklua fill briskly before nine in the morning.',
            'The only minor note of caution applies to boat hops out to Koh Larn, where stronger gusts stir noticeable chop across open water. Large public passenger ferries continue operating reliably, yet smaller speedboats bounce briskly — travelers prone to seasickness are wise to grab the steadier upper deck of the classic ferry.',
            'Forecasts stay upbeat straight through New Year’s Eve with abundant sun and minimal rain risk. Resorts report brisk occupancy carrying well into January. Between clear skies, the reopened Khao Talo road, and 600 street-food stalls gearing up, the eastern seaboard rolls into 2027 with plenty of wind in its sails.',
          ],
        },
      ],
    },
    {
      id: 'koh-samui',
      title: 'KOH SAMUI',
      subtitle: 'Gulf Wave Warning, Ferry Buffers, Luxury Spas & Pier Inspections',
      editionPage: 'Page 5',
      weather: {
        regionKey: 'koh-samui',
        regionName: 'Koh Samui & Neighboring Islands',
        currentC: 27,
        summary:
          'A vigorous northeast monsoon whips up rough Gulf seas with 2 to 4 meter waves through 29 December. Small boats stay ashore while squally showers drift past.',
        days: [
          { dayLabel: 'Sun 27.12.', conditionKey: 'rain', conditionText: 'Rough, 2–4 m waves, showers', highC: 28, lowC: 24, rainPct: 70 },
          { dayLabel: 'Mon 28.12.', conditionKey: 'rain', conditionText: 'Windy & changeable', highC: 28, lowC: 24, rainPct: 60 },
          { dayLabel: 'Tue 29.12.', conditionKey: 'partly-cloudy', conditionText: 'Swell slowly easing', highC: 29, lowC: 24, rainPct: 40 },
        ],
      },
      articles: [
        {
          id: 'samui-1',
          kicker: 'Weather & Maritime',
          headline: 'Gulf Alert: Waves Up to Four Meters Ground Small Boats Around Samui, Phangan, and Koh Tao',
          subheadline:
            'TMD warns of strong northeast monsoon gusts and thunder squalls through 29 December — red flags fly along east-coast beaches',
          location: 'Koh Samui',
          byline: 'By our Island Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_samui_pier',
          photoCaption: 'Whitecaps across the Gulf: small boats and speedboats remain safely moored under the TMD advisory.',
          pullQuote:
            '“During winter monsoon weeks, the Gulf has the final say — smart skippers stay ashore with dry coffee.”',
          paragraphs: [
            'Koh Samui — Across the popular Gulf trio of Koh Samui, Koh Phangan, and Koh Tao, holiday weather is delivering far more theater than the travel brochure promised. As the Thai Meteorological Department (TMD) and regional outlets caution, cold air surging down from China is supercharging the northeast monsoon through at least 29 December. Open-sea waves are building between two and four meters, climbing even higher inside passing thunderstorm cells.',
            'Harbor authorities issued unambiguous guidance: small passenger craft, fishing boats, and private speedboats should remain securely in port until conditions ease. Red swimming-ban flags flutter across exposed eastern beaches where powerful rip currents can overwhelm even strong swimmers. Reputable tour operators proactively postponed or canceled snorkeling and outer-island boat trips.',
            'Even so, an island holiday need not stall. Samui’s winter monsoon rarely locks into nonstop gray downpours; between brisk squalls, dramatic golden light frequently breaks across the swaying coconut palms. Sheltered bays and lush hilltop viewpoints offer safe entertainment — proof that respect for the sea always outranks chasing a risky beach selfie.',
          ],
        },
        {
          id: 'samui-2',
          kicker: 'Transit & Ferries',
          headline: 'Choppier Crossing Schedules: Large Car Ferries Still Sailing, Travelers Urged to Add Buffer Time',
          subheadline:
            'Crews operating between Don Sak, Samui, and Koh Phangan monitor squalls constantly and adjust departures as needed',
          location: 'Nathon / Lipa Noi',
          byline: 'By our Maritime Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_samui_2',
          photoCaption: 'Heavy steel car ferries push steadily through choppy Gulf swells, though delays remain possible.',
          pullQuote:
            '“A tight flight connection without extra ferry buffer turns into an unnecessary adventure this week.”',
          paragraphs: [
            'Nathon — While nimble catamarans and compact tour boats tighten their mooring lines, large steel car ferries between Don Sak on the mainland and Koh Samui continue braving the white foam. Operators warn, however, that slower crossings, delays, or short-notice timetable shifts can arise whenever localized thunder squalls cut visibility. Travelers connecting to flights in Surat Thani should comfortably build in two to three extra hours.',
            'Extra staff at the piers circulate timely updates and assist guests rebooking onto later sailings. Over-the-counter motion-sickness tablets have quietly become a bestseller around the waiting lounges of Nathon and Lipa Noi — especially among holidaymakers who assumed “high season” automatically guaranteed mirror-flat lagoons.',
            'The comforting reality is that big vehicle ferries ride winter swells dramatically steadier than light speedboats. Checking operator feeds briefly before leaving the hotel saves wet nerves and needless hours standing in the gusty breeze.',
          ],
        },
        {
          id: 'samui-3',
          kicker: 'Tourism & Hospitality',
          headline: 'Booked-Out Luxury Villas Despite Rough Seas: Resorts Pivot Smoothly to Spas, Gala Dinners & Views',
          subheadline:
            'Samui’s upscale hospitality sector turns blustery afternoons into thriving wellness and dining business',
          location: 'Chaweng / Bophut',
          byline: 'By our Business Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_samui_3',
          photoCaption: 'Candlelit dining and panoramic lounges turn stormy Gulf evenings into sought-after New Year stages.',
          paragraphs: [
            'Bophut — Little trace of crisis gloom appears across Koh Samui’s upscale resorts despite four-meter waves churning beyond the reef. Most hillside villas and boutique properties remain virtually full over New Year’s, and guests are taking the moody weather remarkably well. With long catamaran charters on pause, demand surges for Thai massages, cooking classes, private yoga sessions, and leisurely afternoons inside sheltered panoramic lounges watching towering clouds sweep the horizon.',
            'Elaborate New Year’s Eve gala dinners draw equally brisk demand, with five-star properties commanding premium rates and maintaining waiting lists. Chefs stay nimble, ready to shift buffets and live bands gracefully from beachfront lawns beneath storm-proof pavilions if gusts sharpen.',
            'Smaller guesthouses without in-house spa amenities feel the wind slightly more keenly as travelers rearrange outdoor itineraries on the fly. Overall, Samui again proves its versatility: even when the ocean hits pause, Thai hospitality, cuisine, and hillside views deliver effortlessly.',
          ],
        },
        {
          id: 'samui-4',
          kicker: 'Safety & Enforcement',
          headline: 'Tighter Checks at Bars and Piers: Authorities Inspect Life Jackets, Exits, and Displayed Prices',
          subheadline:
            'Surat Thani provincial teams enforce Thailand’s nationwide New Year safety push across Samui and Koh Phangan',
          location: 'Koh Samui / Koh Phangan',
          byline: 'By our Local Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_samui_4',
          photoCaption: 'Officials inspect life vests and emergency gear carefully ahead of the peak year-end surge.',
          paragraphs: [
            'Koh Samui — Timed to the busiest travel and party week of the calendar, Surat Thani officials stepped up safety inspections across the Gulf islands. At passenger piers, teams check vessel capacity caps, navigation lights, and both the count and condition of onboard life vests. Under rough winter conditions, no captain is permitted to depart overloaded or poorly equipped.',
            'Ashore, beach clubs, night markets, and music bars face equally firm scrutiny. Inspectors verify unlocked emergency exits, properly serviced fire extinguishers, and clearly posted drink menus to spare revelers unpleasant bill shocks on New Year’s Eve. Unauthorized fireworks launched near dry palms or timber roofs draw immediate penalties.',
            'Responsible venue owners openly back the crackdown, aware that a single preventable accident damages the entire archipelago’s reputation for months. Travelers likewise appreciate discreet, professional checks that keep holiday nights relaxed and reassure families heading out across both sea and shore.',
          ],
        },
        {
          id: 'samui-5',
          kicker: 'Travel & Lifestyle',
          headline: 'Skip the Swim, Drive the Hills: Why Samui’s Windy South Draws Photographers and Coffee Lovers',
          subheadline:
            'Dramatic clouds, lush slopes, and specialty roasters see unexpected footfall while waves break offshore',
          location: 'South Samui',
          byline: 'By our Travel Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_samui_5',
          photoCaption: 'Hilltop cafés enjoy brisk crowds while white surf rolls across the Gulf below.',
          paragraphs: [
            'South Samui — The moment the sea turns too bouncy for floating loungers, visitors discover an entirely different side of Koh Samui. Across the green hills behind Lamai, Maenam, and the quiet south, cliffside cafés, specialty roasters, and family-run noodle shacks are enjoying brisk unexpected traffic. Amateur photographers rave about the brooding skies, slate-turquoise water, and crisp visibility free from shimmering midday heat.',
            'Landmark temples such as Big Buddha and Wat Plai Laem also gain from the cooler air, making temple staircases far more pleasant at 27°C in a steady breeze than under April’s blazing sun. Scooter travelers happily tuck a light rain shell under the seat and turn windy afternoons into scenic loops past hillside waterfalls.',
            'December’s quiet lesson is simple: a tropical island escape never ends at the edge of the sunbed. Sometimes it takes a proper monsoon gust to nudge travelers toward the most memorable views, waterfalls, and coffee terraces above the coast — places that stay remarkably peaceful even in peak week.',
          ],
        },
      ],
    },
    {
      id: 'koh-chang',
      title: 'KOH CHANG',
      subtitle: '1.5 km Ferry Queue, 90%+ Occupancy, East Border & Reef Protection',
      editionPage: 'Page 6',
      weather: {
        regionKey: 'koh-chang',
        regionName: 'Koh Chang & Trat Province',
        currentC: 29,
        summary:
          'Trat’s sheltered eastern islands enjoy noticeably brighter skies than the lower Gulf. Abundant sun, a dry breeze, and 30°C highs favor Kai Bae and White Sand Beach.',
        days: [
          { dayLabel: 'Sun 27.12.', conditionKey: 'sun', conditionText: 'Sunny, dry east breeze', highC: 30, lowC: 21, rainPct: 10 },
          { dayLabel: 'Mon 28.12.', conditionKey: 'sun', conditionText: 'Clear & warm, calm bay', highC: 30, lowC: 22, rainPct: 10 },
          { dayLabel: 'Tue 29.12.', conditionKey: 'partly-cloudy', conditionText: 'Bright with wispy clouds', highC: 31, lowC: 22, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'chang-1',
          kicker: 'Transit & Ferries',
          headline: '1.5-Kilometer Line of Cars at the Pier: Holiday Rush Stretches Wait Times at Ao Thammachat Ferry',
          subheadline:
            'Road-tripping families surge toward Koh Chang — officials urge patience and plenty of drinking water in the trunk',
          location: 'Laem Ngop / Trat',
          byline: 'By our East Coast Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_chang_bay',
          photoCaption: 'A test of patience in Trat: roughly 1.5 kilometers of cars queued for the crossing to Elephant Island.',
          pullQuote:
            '“Drivers taking cars onto Koh Chang right now should pack a great playlist and generous patience.”',
          paragraphs: [
            'Laem Ngop — Anyone choosing Koh Chang for laid-back calm met an ironic warm-up act on the drive in this weekend. As The Thaiger reports, private cars backed up roughly 1.5 kilometers along the approach road to Ao Thammachat ferry pier in Trat province. Thousands of Thai families and winter visitors loaded up right after Christmas to welcome the New Year on Thailand’s third-largest island.',
            'Ferry crews ran vessels in nonstop shuttle rotation to load vehicles as briskly as possible, while police and volunteers guided coastal-road queues to keep side entrances clear and discourage reckless overtaking. Despite the visible line, moods inside most cars stayed remarkably upbeat — knowing a 30-minute crossing ends beneath rainforest peaks and soft white sand rather than urban gridlock.',
            'For incoming travelers during the peak days ahead, island regulars offer timeless advice: walk-on passengers skip almost the entire vehicle line. Drivers who must bring a car do best arriving early in the morning or after the afternoon surge, carrying cool water and plenty of calm for the final stretch into holiday mode.',
          ],
        },
        {
          id: 'chang-2',
          kicker: 'Tourism & Occupancy',
          headline: 'Over 90 Percent Booked: Koh Chang, Koh Kood, and Koh Mak Enjoy Strong Year-End Surge',
          subheadline:
            'High southern airfares boost Trat’s drive-to islands with a powerful mix of domestic and long-haul travelers',
          location: 'Koh Chang / Koh Kood',
          byline: 'By our Business Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_chang_2',
          photoCaption: 'Sparkling bays and packed resorts rank Trat’s eastern islands among the season’s standout winners.',
          pullQuote:
            '“When peak flights to Phuket or Samui climb steeply, an easy road trip to Trat looks smarter by the day.”',
          paragraphs: [
            'Koh Chang — While some hoteliers nationwide fret over uneven rebounds in individual foreign markets, hosts across Koh Chang, Koh Kood, and Koh Mak have ample reason to smile. Industry estimates place New Year occupancy above 90 percent at numerous resorts. Drive-in accessibility from Bangkok and Pattaya plays a starring role, sparing budget-conscious families steep holiday airfares.',
            'Adding to the momentum is a loyal European crowd escaping cold winters for quieter coves, thick jungle interiors, and family-run bungalow properties. Restaurants, dive operators, and scooter rentals are humming near full capacity without losing the island’s easygoing character.',
            'The sole catch hits last-minute travelers: prime beachfront rooms for New Year’s Eve are scarce and noticeably pricier than in November. Flexible visitors can still uncover cozy second-row bungalows or peaceful guesthouses along the less hurried eastern shoreline right beside quiet fishing piers and mangrove boardwalks, where mornings begin unhurriedly over freshly brewed coffee.',
          ],
        },
        {
          id: 'chang-3',
          kicker: 'Regional Policy & Trade',
          headline: 'No Rapid Reopening Along Trat’s Eastern Border: Traders Watch Anutin’s Guilin Talks Closely',
          subheadline:
            'While offshore holiday islands boom, mainland frontier checkpoints and border shops remain stuck in pause mode',
          location: 'Trat',
          byline: 'By our Regional Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_chang_3',
          photoCaption: 'Packed island beaches contrast sharply with quiet mainland checkpoints along the Cambodian line.',
          paragraphs: [
            'Trat — Trat province currently reads like a textbook tale of two economies. Offshore resorts and beachfront cafés bustle nonstop, whereas mainland crossings into Cambodia sit in watchful stillness. Following Prime Minister Anutin Charnvirakul’s fresh reminder that land borders will not reopen prematurely, freight handlers and small shopkeepers follow every dispatch from the Lancang-Mekong summit in Guilin with keen attention.',
            'Provincial chamber leaders stress full respect for national security priorities while hoping for clearer economic signals heading into 2027. For years, dozens of small businesses tailored supply lines around steady local border commerce.',
            'Crucially, visitors on Koh Chang, Koh Kood, and Koh Mak experience zero disruption. Authorities reiterate that island travel remains completely safe, calm, and unaffected by mainland frontier policy, with ferries, resorts, and excursion boats running right on schedule throughout the entire New Year holiday week and supporting hundreds of coastal livelihoods.',
          ],
        },
        {
          id: 'chang-4',
          kicker: 'Beach & Leisure',
          headline: 'Dry Breeze and Clear Water at Kai Bae Beach: Ideal Kayaking and Family Conditions',
          subheadline:
            '30°C afternoons, scant rain, and sheltered west-coast coves invite paddlers, swimmers, and sunset watchers',
          location: 'Kai Bae Beach',
          byline: 'By our Travel Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_chang_4',
          photoCaption: 'Calm water at Kai Bae rewards families, paddleboarders, and relaxed sunset outings.',
          paragraphs: [
            'Kai Bae — Travelers seeking crystal-clear water paired with a gentle breeze struck gold along Koh Chang’s west coast. Around Kai Bae, Lonely Beach, and Klong Prao, late December looks lifted straight from a postcard: warm 30°C afternoons, refreshing 21°C evenings, and hardly a stray cloud dimming fiery sunsets behind offshore islets.',
            'Kayaks and stand-up paddleboards are enjoying banner business because the island’s mountain spine shelters west-facing bays from the choppy winter swells pounding the lower Gulf. Families glide out early toward Koh Man Nai before settling under swaying palms with fresh coconuts.',
            'Even in tranquil waters, lifeguards advise respecting midday sun intensity and wearing life jackets aboard small excursion boats. Sparkling visibility stretches effortlessly across the horizon — a vivid reward after wetter months and an unmistakable invitation to linger outdoors through every golden evening of the holiday break until the last lantern glows over the sand and gentle surf laps the shoreline.',
          ],
        },
        {
          id: 'chang-5',
          kicker: 'Environment & Reefs',
          headline: 'Rangers Tighten Patrols: Stricter Litter and Mooring Rules Protect Coral Reefs From Peak Crowds',
          subheadline:
            'Mu Ko Chang National Park teams reinforce buoy rules and reusable-bottle policies around Koh Rang',
          location: 'Mu Ko Chang National Park',
          byline: 'By our Environment Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_chang_5',
          photoCaption: 'Reusable cups, mooring buoys, and watchful rangers safeguard Koh Chang’s coral gardens.',
          paragraphs: [
            'Mu Ko Chang — Welcoming thousands of visitors inside a single week is both a blessing and a strain for any tropical reef. To carry coral gardens around Koh Rang and neighboring white-sand coves safely into 2027, Mu Ko Chang National Park rangers have stepped up active patrols. Captains must tie up strictly at designated mooring buoys rather than dropping anchors on fragile stony corals.',
            'Teams stationed at piers and picnic beaches also check closely against banned single-use plastics and foam coolers. Many responsible tour operators now join voluntarily, handing out refillable tumblers and organizing sunset beach cleanups alongside volunteers.',
            'Divers and snorkelers immediately notice the payoff beneath the surface: impressively crisp visibility and dense schools of reef fish. Practical conservation on Koh Chang no longer feels like red tape — it acts as smart insurance for the east coast’s brightest asset and guarantees healthy reefs for seasons to come as tourism climbs steadily each winter.',
          ],
        },
      ],
    },
    {
      id: 'phuket',
      title: 'PHUKET',
      subtitle: 'Jail for Scooter Father, Electric City Bus, Tsunami Tribute & Checks',
      editionPage: 'Page 7',
      weather: {
        regionKey: 'phuket',
        regionName: 'Phuket & Andaman Sea',
        currentC: 31,
        summary:
          'Unlike the stormy Gulf, Phuket’s west coast gleams with sunshine, warm 32°C highs, and mostly gentle seas. Open Andaman waters carry only brief passing squall risk.',
        days: [
          { dayLabel: 'Sun 27.12.', conditionKey: 'sun', conditionText: 'Sunny & warm, light breeze', highC: 32, lowC: 24, rainPct: 15 },
          { dayLabel: 'Mon 28.12.', conditionKey: 'sun', conditionText: 'Prime swimming weather', highC: 32, lowC: 24, rainPct: 15 },
          { dayLabel: 'Tue 29.12.', conditionKey: 'partly-cloudy', conditionText: 'Warm, scattered clouds', highC: 32, lowC: 24, rainPct: 20 },
        ],
      },
      articles: [
        {
          id: 'phuket-1',
          kicker: 'Courts & Traffic',
          headline: 'Four Months in Prison, No Suspension: Court Jails Russian Father Over Six-Year-Old Steering Scooter',
          subheadline:
            'A viral Christmas Day video along a busy Wichit road brings swift punishment and vehicle confiscation',
          location: 'Wichit / Phuket Town',
          byline: 'By our Phuket Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_phuket_traffic',
          photoCaption: 'Swift judicial response: child safety on Phuket roads carries zero holiday discount.',
          pullQuote:
            '“Putting a six-year-old at the handlebars on a main highway confuses vacation freedom with sheer recklessness.”',
          paragraphs: [
            'Phuket — Some holiday clips earn envious likes — others earn a criminal docket before breakfast. As The Phuket News and the Thai Examiner report, motorists on Christmas Day filmed a six-year-old boy steering a moving Honda ADV 160 along busy Chalerm Phrakiat Rama IX Road in Wichit while his father sat calmly behind him. The clip raced across Thai social media and sparked swift, stunned outrage.',
            'Wichit police acted rapidly, locating Russian national Boris Mersin and bringing him before Phuket Kwaeng Court the very next day. He confessed to charges including reckless driving, allowing an unlicensed person to operate a vehicle, and endangering a minor. The court handed down four months in prison without suspension and ordered the rented motorbike confiscated.',
            'For rental shops, visitors, and safety officers alike, the ruling sends an unmistakable peak-season message. Patience for reckless tourist behavior on Phuket’s roads has completely evaporated. Anyone mistaking Thai highways for a consequence-free playground learns differently remarkably fast.',
          ],
        },
        {
          id: 'phuket-2',
          kicker: 'Mobility & Transit',
          headline: 'Patong’s New Electric Loop Bus Enters Trials: 40 Baht Flat Fare Across Twelve Stops',
          subheadline:
            'After a three-year standoff with local tuk-tuk and taxi groups, the Blue Line e-bus launches with Wi-Fi, CCTV & app tracking',
          location: 'Patong',
          byline: 'By our Transit Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_phuket_2',
          photoCaption: 'Quiet, air-conditioned, and affordable: Patong’s electric loop bus wins rapid praise.',
          pullQuote:
            '“A 40-baht flat fare with zero haggling feels practically miraculous in Patong.”',
          paragraphs: [
            'Patong — For years, affordable public transit in Patong seemed as mythical as a polar bear wandering down Bangla Road. Following a nearly three-year tug-of-war with local tuk-tuk and taxi operators, the fully electric “Patong City Bus” (Blue Line) is finally rolling through live trials — and earning quick praise from residents and guests alike, according to The Phuket News.',
            'Charging a flat 40-baht fare, the air-conditioned EV links twelve stops across the busy beach district. Onboard perks include live app tracking, free Wi-Fi, and security cameras. For hotel workers, restaurant staff, and travelers skipping scooter rentals, the route plugs a glaring everyday gap.',
            'Planners hope steady adoption will gradually ease Patong’s notorious evening beach-road bottlenecks. If frequencies hold firm through New Year’s crowds, the compact blue loop could become a welcome template for other busy beach hubs around the island seeking reliable, meter-free public transit that works fairly for residents and travelers alike.',
          ],
        },
        {
          id: 'phuket-3',
          kicker: 'Remembrance & Community',
          headline: 'Quiet Tribute in Loma Park: Five Faiths Unite in Patong to Remember Tsunami Victims',
          subheadline:
            'Buddhist, Muslim, Christian, Brahman-Hindu, and Sikh representatives lay white flowers together on 26 December',
          location: 'Patong Beach',
          byline: 'By our Local Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_phuket_3',
          photoCaption: 'Morning stillness in Loma Park: five faith traditions united in remembrance of 2004.',
          paragraphs: [
            'Patong — Steps away from bustling beach cafés, respectful hush settled over Patong’s Loma Park on the morning of 26 December. Residents, officials, survivors, and international visitors gathered to mark 22 years since the catastrophic 2004 Indian Ocean tsunami. As The Phuket News reported, clergy representing five major faiths — Buddhism, Islam, Christianity, Brahman-Hinduism, and Sikhism — joined the interfaith ceremony.',
            'White flowers were laid gently during a shared moment of silence backed only by calm Andaman surf. For long-time islanders and bereaved families, the morning serves as a steady anchor illustrating how tightly shared memory binds the community together.',
            'Passing vacationers slowed spontaneously to pay silent tribute. Beneath bright December sun and peak-season energy, the service spoke eloquently of courage, solidarity, and a coastline rebuilt side by side by residents and friends from around the globe. Many attendees remained along the seawall afterward, sharing quiet memories of loved ones lost twenty-two years ago.',
          ],
        },
        {
          id: 'phuket-4',
          kicker: 'Police & Order',
          headline: 'Two Britons Cut Wheel Clamp — Illegal Tour Guides Nabbed at Chalong Bay: Phuket Police Crack Down',
          subheadline:
            'Bizarre pre-New-Year incidents meet zero tolerance from Mueang Phuket and marine police teams',
          location: 'Mueang Phuket / Chalong',
          byline: 'By our Crime Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_phuket_4',
          photoCaption: 'Chalong Pier and Phuket Town see heightened scrutiny from police and marine enforcement.',
          paragraphs: [
            'Phuket Town / Chalong — Anyone assuming the viral six-year-old scooter rider would stand alone as the weekend’s wildest police blotter entry underestimated Phuket. According to The Thaiger, two British tourists were arrested in Mueang Phuket after cutting through a police wheel clamp and chain with tools to free their illegally parked rental motorbike. Paying the modest parking ticket would have been vastly cheaper than facing property-damage charges.',
            'Almost simultaneously, marine police stepped in at bustling Chalong Bay Pier, arresting two Russian men aged 40 and 43 caught working without licenses or work permits as tour guides for Russian-speaking groups. Acting as a tour guide in Thailand remains legally reserved exclusively for Thai nationals.',
            'Patong police also intervened in a rental-shop altercation that left both a Turkish visitor and a Thai employee injured. The seasonal takeaway could hardly be plainer: Thai hospitality runs deep, yet the law applies identically to everyone — and officers plan visible patrols across nightlife zones right through the first week of January.',
          ],
        },
        {
          id: 'phuket-5',
          kicker: 'Road Safety & Holidays',
          headline: 'New Year Safety Center Opens: Phuket Tightens Drink-Driving, Speed, and Helmet Checks',
          subheadline:
            'Following five road deaths last New Year, authorities run intensive operations from 29 December to 4 January',
          location: 'Phuket',
          byline: 'By our Island Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_phuket_5',
          photoCaption: 'Helmets on and speeds down: Phuket’s checkpoints open ahead of New Year’s Eve.',
          paragraphs: [
            'Phuket — To keep sunny celebrations out of hospital emergency rooms, Phuket provincial authorities formally launched their New Year 2027 road-safety command center. As The Phuket News reports, the intensified push running from 29 December through 4 January targets a steep reduction in casualties compared with last year’s tally of five fatalities and 55 serious crashes.',
            'Checkpoints focus squarely on familiar culprits: impaired driving, speeding along winding coastal climbs, and riders skipping helmets. Harbor inspectors simultaneously check excursion boats at major piers for working safety equipment and sober crews.',
            'Bright 32°C skies tempt even careful travelers into relaxed shortcuts. Extra checkpoints lining main corridors are hardly party spoilers — they remain the surest safeguard keeping both residents and visitors healthy, alert, and safely on the road well into January. Choosing a taxi, rideshare, or the new Patong electric bus after evening drinks takes only minutes and removes unnecessary risk altogether.',
          ],
        },
      ],
    },
    {
      id: 'chiang-mai',
      title: 'CHIANG MAI',
      subtitle: 'Doi Inthanon Frost, Health Alerts, Fire Checks & Doi Tung Festival',
      editionPage: 'Page 8',
      weather: {
        regionKey: 'chiang-mai',
        regionName: 'Chiang Mai & Northern Thailand',
        currentC: 24,
        summary:
          'Deep winter grips the north: valleys wake to crisp 11–12°C air and bright midday sun, while high peaks including Doi Inthanon chill to 2°C with silver frost.',
        days: [
          { dayLabel: 'Sun 27.12.', conditionKey: 'cool-clear', conditionText: 'Cold & clear, summit frost', highC: 26, lowC: 12, rainPct: 5 },
          { dayLabel: 'Mon 28.12.', conditionKey: 'cool-clear', conditionText: 'Valley mist at dawn', highC: 26, lowC: 11, rainPct: 5 },
          { dayLabel: 'Tue 29.12.', conditionKey: 'sun', conditionText: 'Sunny & mild midday', highC: 27, lowC: 12, rainPct: 5 },
        ],
      },
      articles: [
        {
          id: 'cm-1',
          kicker: 'Weather & Nature',
          headline: 'Two Degrees and Frost on Doi Inthanon: Northern Peaks Draw Winter Crowds in Droves',
          subheadline:
            'Chinese cold air paints sparkling dawn frost across Thailand’s highest summit above golden seas of morning cloud through 30 December',
          location: 'Doi Inthanon / Chiang Mai',
          byline: 'By our Northern Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_cm_doitung',
          photoCaption: 'Silver frost above the cloud sea: Thailand’s highest peak shines during December’s crisp cold snap.',
          pullQuote:
            '“Anyone eager to see their own breath inside Thailand simply needs an early alarm for Doi Inthanon.”',
          paragraphs: [
            'Chiang Mai — While southern resorts leave air-conditioners humming nonstop, hikers atop Thailand’s highest peak watch their breath plume into morning sunlight. According to the TMD and The Nation, forceful high-pressure air sweeping south from China has dropped Doi Inthanon summit readings to a tingling 2 to 14°C. The chill brings the prized phenomenon of white frost — affectionately called “Mae Khaning” in Thai — glazing wild grass and timber boardwalks in silver.',
            'Before dawn breaks, lines of rental SUVs, minivans, and motorbikes wind steadily up toward viewpoints floating above golden cloud valleys. Visitors flying north from Bangkok proudly unpack wool beanies, scarves, and puffer coats finally getting proper work. National park staff report brisk peak-holiday turnout.',
            'Rangers advise sturdy footwear, layered clothing, and cautious steering on winding mountain curves where sudden mist trims visibility. Anyone willing to set an alarm for four in the morning collects one of Southeast Asia’s most striking natural vistas.',
          ],
        },
        {
          id: 'cm-2',
          kicker: 'Health & Daily Life',
          headline: 'Northern Health Advisory: Sharp Swings Between Cold Nights and Warm Midday Sun',
          subheadline:
            'Doctors urge elderly residents and highland villagers to layer up as blanket drives prepare for remote districts',
          location: 'Chiang Mai / Northern Provinces',
          byline: 'By our Health Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_cm_2',
          photoCaption: 'Warm blankets and steaming herbal tea carry northern hill villages through brisk morning hours.',
          pullQuote:
            '“Jumping from 12°C at six in the morning to 26°C by two tests even sturdy immune systems.”',
          paragraphs: [
            'Chiang Mai — Photogenic as northern winter skies appear, swift temperature swings between biting dawn air and warm afternoon sunshine bring genuine health risks. Public health offices and local administrations advised older residents, toddlers, and chronically ill patients over the weekend to guard against respiratory infections and morning chills. Charities and volunteer teams are dispatching extra blankets toward remote highland villages.',
            'Physicians recommend trusty layering: sweaters or windbreakers at dawn, breathable clothes under strong midday sun, and timely warm layers again once temperatures tumble steeply after 5 p.m. Authorities also repeat an urgent seasonal caution against burning open charcoal braziers indoors without ventilation.',
            'Travelers benefit from simple foresight too: tucking a light scarf into a daypack before hopping onto an open-back songthaew keeps an unforgettable holiday week free of unwelcome sneezes and sore throats. Local pharmacies also recommend steady hydration in the dry mountain air throughout the cold spell.',
          ],
        },
        {
          id: 'cm-3',
          kicker: 'Safety & Fire Checks',
          headline: 'Pre-New-Year Fire Sweep: Chiang Mai Inspects Bars, Rooftops, and Exits Around Old City',
          subheadline:
            'Nationwide safety orders extend to lantern controls inside airport flight paths and dry timber neighborhoods',
          location: 'Chiang Mai Old City',
          byline: 'By our City Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_cm_3',
          photoCaption: 'City engineers check exits, extinguishers, and crowd caps ahead of New Year’s celebrations.',
          paragraphs: [
            'Chiang Mai — Even Thailand’s famously relaxed northern rose city is tightening its safety vigilance before the year turns. Acting on Interior Ministry directives, joint teams of municipal engineers, firefighters, and police are inspecting clubs, hotels, and popular rooftop terraces around the Old City and Ping River. Clear escape routes, functional smoke alarms, and realistic guest caps top every checklist.',
            'Strict attention also focuses on glowing sky lanterns and private fireworks, which can swiftly ignite dry trees, overhead cables, or historic wooden eaves in low winter humidity. Releases remain tightly barred near airport flight corridors, with officers keeping closer watch on informal street vendors than in past seasons.',
            'Venue operators largely welcome the clarity: hosting guests safely wards off fines while protecting Chiang Mai’s cherished reputation for mellow charm. City Hall confirmed that mobile inspection teams will remain on standby across major countdown squares on New Year’s Eve itself.',
          ],
        },
        {
          id: 'cm-4',
          kicker: 'Culture & Travel',
          headline: '“Colors of Doi Tung” Hits Peak Stride: Chiang Rai Draws Crowds With Highland Culture and Clear Skies',
          subheadline:
            'The beloved winter festival unites hill-tribe crafts, blooms, and specialty coffee across Thailand’s northernmost province',
          location: 'Chiang Rai / Doi Tung',
          byline: 'By our Culture Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_cm_4',
          photoCaption: 'Vibrant mountain blooms beneath crisp blue skies make Chiang Rai’s winter festival a seasonal magnet.',
          paragraphs: [
            'Chiang Rai — While larger hubs wrestle heavy holiday congestion, Chiang Rai shines as a serene highland retreat. Headlining the weekend is the colorful “Colors of Doi Tung” festival celebrating ethnic highland traditions, woven crafts, terraced gardens, and homegrown Arabica coffee. National cultural calendars note brisk crowds drawn by pleasant 25°C afternoons and remarkably smog-free horizons.',
            'Beyond festival stages, travelers take advantage of crystalline visibility to explore the White Temple at Wat Rong Khun and terraced tea estates sweeping across misty ridges. Boutique lodges and mountain cabins report lively occupancy right through New Year’s week.',
            'Locals savor this peaceful crest before drier late-winter months settle in. Anyone hoping to experience northern Thailand vivid, blossoming, and refreshingly brisk finds December’s closing week practically unbeatable for an unforgettable mountain getaway — best enjoyed with sturdy walking shoes and an extra sweater saved for starlit evenings.',
          ],
        },
        {
          id: 'cm-5',
          kicker: 'Lifestyle & Dining',
          headline: 'Cardigans Over Air-Con: Nimman and Old City Cafés Report Surging Hot Latte Orders',
          subheadline:
            'Cool mornings briefly remake Chiang Mai’s famed coffee culture into an open-air winter lounge',
          location: 'Nimmanhaemin / Old City',
          byline: 'By our Lifestyle Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_cm_5',
          photoCaption: 'Steaming cappuccinos overtake iced coffee as brisk December shifts Thailand’s morning ritual.',
          paragraphs: [
            'Nimmanhaemin — Most months of the year, ordering hot coffee in Thailand feels as rare as spotting an empty Saturday market parking space — almost everyone instinctively asks for “yen,” poured over ice. This brisk late December, Chiang Mai’s indie roasters and courtyard cafés cheerfully flip the script. Baristas linking Nimman Road and Old City lanes report a lively spike in steaming lattes, matcha bowls, and hot cocoa.',
            'Across shaded wooden decks, digital nomads, university students, and holiday visitors sit side by side in knit cardigans savoring the rare week when “outdoor terrace” means crisp refreshment rather than tropical steam. Neighborhood bakeries even fire ovens an hour earlier to keep pace with warm pastry demand.',
            'Cold spells fade rapidly enough here — making late December all the sweeter while it lasts. Sometimes a single Chinese cold front is all it takes to turn a tropical city into Southeast Asia’s coziest open-air coffeehouse for a memorable week where locals and travelers swap tips over steaming mugs.',
          ],
        },
      ],
    },
    {
      id: 'isaan',
      title: 'ISAAN',
      subtitle: 'Cold Surge in Korat & Khon Kaen, Homebound Traffic, Border & Night Markets',
      editionPage: 'Page 9',
      weather: {
        regionKey: 'isaan',
        regionName: 'Northeast (Korat / Khon Kaen)',
        currentC: 23,
        summary:
          'Isaan absorbs the brunt of Chinese cold air: temperatures tumble 3 to 8°C. With breezy 11–12°C mornings, Korat and Khon Kaen sit squarely in official TMD winter mode.',
        days: [
          { dayLabel: 'Sun 27.12.', conditionKey: 'cool-clear', conditionText: 'Cold & windy, clear night', highC: 25, lowC: 11, rainPct: 5 },
          { dayLabel: 'Mon 28.12.', conditionKey: 'cool-clear', conditionText: 'Crisp morning, bright sky', highC: 26, lowC: 11, rainPct: 5 },
          { dayLabel: 'Tue 29.12.', conditionKey: 'sun', conditionText: 'Bright & slightly milder', highC: 28, lowC: 13, rainPct: 5 },
        ],
      },
      articles: [
        {
          id: 'isaan-1',
          kicker: 'Weather & Relief',
          headline: 'Drops of Up to Eight Degrees: Cold Wave Blankets Korat & Khon Kaen as Officials Distribute Blankets',
          subheadline:
            'TMD places both hubs inside official cold-weather range as stiff northeast winds sharpen morning chills',
          location: 'Korat / Khon Kaen',
          byline: 'By our Isaan Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_isaan_expo',
          photoCaption: 'Thick blankets and knit caps set the morning tone across the wide plains of the northeast.',
          pullQuote:
            '“Cruising a scooter through Khon Kaen in eleven-degree wind feels remarkably European this week.”',
          paragraphs: [
            'Korat / Khon Kaen — Nowhere else in Thailand bites the late-December cold front quite as fiercely as the sweeping plains of Isaan. According to the Thai Meteorological Department (TMD) and The Thaiger, temperatures in Nakhon Ratchasima (Korat) and Khon Kaen dropped three to eight degrees, formally placing both provinces inside official cold-weather status. Morning lows around 11 to 12°C feel even sharper across open rice flats swept by stiff northeast winds.',
            'District offices, village leaders, and disaster-relief crews moved swiftly to hand out warm blankets and winter clothing to elderly residents and low-income families across exposed communities. Health officials simultaneously stressed never keeping charcoal stoves or open fires burning inside closed bedrooms overnight, and urged sheltering pets and livestock from biting drafts.',
            'For travelers returning home from Bangkok, the weather offers a crisp contrast to sticky urban heat: spotless sunshine lifts afternoons to a breezy 25°C while keeping dust lighter than usual. Reaching for the motorbike key at dawn simply calls for a thick hoodie.',
          ],
        },
        {
          id: 'isaan-2',
          kicker: 'Traffic & Homecoming',
          headline: 'Wave Heading Home: Heavy New Year Traffic Rolls Up Mittraphap Road and Toll-Free M6 Stretch',
          subheadline:
            'Hundreds of thousands travel northeast for family reunions as extra highway patrols monitor bottleneck zones',
          location: 'Pak Chong / Korat',
          byline: 'By our Transit Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_isaan_2',
          photoCaption: 'The temporarily toll-free M6 motorway visibly relieves the iconic Mittraphap corridor.',
          pullQuote:
            '“Taking a break every two hours guarantees arriving safely in time for the family table.”',
          paragraphs: [
            'Pak Chong / Korat — Every late December turns legendary Mittraphap Road between Saraburi, Pak Chong, and Korat into Thailand’s busiest family artery. As Pattaya Mail and traffic services report, a dense convoy of sedans, pickups, and intercity coaches flowed northeast throughout the weekend. Substantial relief comes from the temporarily toll-free M6 intercity motorway tracing the scenic Lam Takhong reservoir.',
            'Even with the extra lanes, patience remains essential around ramps and service plazas where peak bursts trigger slow crawling queues. Highway police scaled up patrols, opened reversible lanes selectively, and steered heavy freight away from passenger peak hours.',
            'Traffic physicians remind drivers leaving Bangkok after work to schedule regular coffee breaks against microsleep. Stopping thirty minutes earlier barely alters arrival times — yet helps ensure every traveler reaches New Year’s dinner with loved ones completely unharmed and ready to celebrate the coming year together in good spirits.',
          ],
        },
        {
          id: 'isaan-3',
          kicker: 'Border & Regional Politics',
          headline: 'One Year After the Ceasefire: Why Cambodia Crossings in Southern Isaan Remain Closed',
          subheadline:
            'Border residents watch Anutin’s Guilin summit with measured patience and hopes for 2027 clarity',
          location: 'Southern Isaan',
          byline: 'By our Politics Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_isaan_3',
          photoCaption: 'Quiet fields and lowered barriers: southern Isaan waits patiently for clear 2027 milestones.',
          paragraphs: [
            'Southern Isaan — One year after the regional ceasefire, frontier villages lining Cambodia look toward Bangkok and Guilin with grounded pragmatism. Residents appreciate quiet roads and steady harvests, yet closed checkpoints still weigh on everyday cross-border trade. Prime Minister Anutin Charnvirakul reiterated over the weekend that reopening awaits completed border demarcation.',
            'Provincial agencies and chambers of commerce are offsetting sluggish border stalls by strengthening domestic farmers’ markets, local direct sales, and rural tourism beyond the checkpoints. Numerous small retailers pivoted inventories to serve the surge of holiday homecomers arriving from Bangkok.',
            'Locals track China’s Lancang-Mekong talks closely for any concrete 2027 timetable. Until then, pragmatic border wisdom holds steady: secure lasting stability first, rebuild local trade bridges carefully afterward, and keep supporting community markets in between so rural households can weather the quiet months with confidence.',
          ],
        },
        {
          id: 'isaan-4',
          kicker: 'Safety & Enforcement',
          headline: 'Fire and Crowd Checks in Korat & Khon Kaen: Clubs Ordered to Keep Emergency Exits Clear',
          subheadline:
            'Northeastern authorities carry out nationwide New Year venue inspections ahead of major concerts and galas',
          location: 'Korat / Khon Kaen',
          byline: 'By our Local Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_isaan_4',
          photoCaption: 'Urban hubs across the northeast keep exits and fire gear under tight pre-New-Year scrutiny.',
          paragraphs: [
            'Khon Kaen — The northeast’s two biggest cities expect tens of thousands of revelers crossing in from surrounding districts. To keep concerts, nightclubs, and hotel galas incident-free, Korat and Khon Kaen are applying the Interior Ministry’s nationwide inspection orders in full force. Firefighters and district teams check emergency exits, emergency lighting, suppression equipment, and safe crowd caps.',
            'Major public countdown squares also receive extra medical tents and vehicle barriers to keep impaired or speeding drivers well outside pedestrian zones. Operators of larger halls received reminders to inspect balconies and outdoor stages routinely.',
            'For local families and younger crowds, the measures feel reassuring rather than restrictive. On dry, breezy winter nights, rigorous fire readiness pays off twice over when thousands gather beneath open skies and expect to head home safely after midnight. Provincial inspectors confirmed mobile safety teams will remain active through the entire long weekend.',
          ],
        },
        {
          id: 'isaan-5',
          kicker: 'Cuisine & Community',
          headline: 'Steaming Soup Under Winter Skies: Isaan Night Markets Enjoy a Cozy Record December',
          subheadline:
            'At crisp 11–12°C evenings, classic Jim Joom clay-pot hotpot thrives as families huddle tightly around glowing embers',
          location: 'Korat / Khon Kaen',
          byline: 'By our Society Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_isaan_5',
          photoCaption: 'Cold weather boosts appetite: bubbling clay pots define December evenings across Isaan.',
          paragraphs: [
            'Khon Kaen / Korat — If the northeast’s cold wave deserves one undisputed winner, it is surely the vendors running evening soup and Jim Joom clay-pot markets. Once twilight nudges temperatures toward 12°C, plastic stools pack tightly around glowing charcoal pots shared by families, friends, and holiday returnees. Aromatic broth spiked with lemongrass, chili, and tender beef tastes twice as comforting beneath crisp stars.',
            'Market managers report brisk turnover as diners linger comfortably outdoors instead of darting home to air-conditioning. Stallholders selling wool beanies, socks, and bright hoodies set up right beside soup cauldrons — a pairing of winter apparel and hotpot utterly unimaginable during April’s blistering heat.',
            'Crisp morning chill, bright midday sun, and a bubbling pot ringed by loved ones at dusk: the northeast ends 2026 reminding returnees why nowhere quite beats home for ringing in the New Year in warm, unforgettable company beneath crystal-clear skies with steam rising into the cool night.',
          ],
        },
      ],
    },
  ],
};
