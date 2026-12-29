import type { NewspaperEdition } from '../types';
import { VERIFIED_FRONT_WEATHER, VERIFIED_RUBRIC_WEATHER } from '../verifiedWeather';

export const EDITION_EN: NewspaperEdition = {
  lang: 'en',
  metaTitle: 'THAILAND AKTUELL — Issue No. 17 · Tuesday, 29 December 2026',
  metaDescription:
    'THAILAND AKTUELL, Issue No. 17 (29 December 2026) — Editor-in-Chief: Stephan Schmidt. Independent digital daily newspaper for Thailand.',
  ui: {
    mastheadTitle: 'THAILAND AKTUELL',
    mastheadSubtitle: 'INDEPENDENT DIGITAL DAILY NEWSPAPER FOR THE KINGDOM',
    issueLine: 'Issue No. 17 · Vol. 1',
    editorInChiefLine: 'Editor-in-Chief: Stephan Schmidt',
    dateLine: 'Tuesday, 29 December 2026 · Bangkok / Hanover',
    regionsBar: 'NATIONAL · BANGKOK · PATTAYA · KOH SAMUI · KOH CHANG · PHUKET · CHIANG MAI · ISAAN',
    languageBarLabel: 'Choose language edition',
    printPdfButton: 'Print / PDF',
    exportHtmlButton: 'Save HTML',
    exportAllButton: 'All 8 HTML files',
    marketsHeading: 'Markets, Currencies & Commodities',
    marketsSubheading: 'Bangkok Reference Rates · 29 Dec 2026 (SET, BOT, GTA, EPPO)',
    stockSectionLabel: 'Thai Stock Market',
    fxSectionLabel: 'Exchange Rates (Baht)',
    commoditiesSectionLabel: 'Gold & Crude Oil',
    fuelSectionLabel: 'Fuel Prices (Bangkok)',
    frontWeatherHeading: 'Weather in Thailand',
    frontWeatherSubheading: 'Overview of Classic Regions · 29–31 December 2026',
    forecastLabel: '3-Day Forecast',
    cartoonHeading: 'Cartoon of the Day',
    cartoonTitle: '“Isaan Fast-Charging” — When Bangkok Winter-Parka Drivers Run Out of Battery on the M6',
    cartoonCaption:
      'Two worlds collide along the toll-free M6 motorway toward Korat: a shivering Bangkok family wrapped in puffy winter parkas and bobble hats at 18 °C pushes their blinking empty electric SUV to the shoulder — while a smiling T-shirt-wearing Gai-Yang and Som-Tam roadside vendor cheerfully holds out an extension cord plugged into a small generator.',
    aiGeneratedCredit: 'AI-generated illustration',
    photoPlaceholderBadge: 'Photo Placeholder · Nano Banana 3',
    nanoBananaPromptLabel: 'English Image Prompt for Nano Banana 3:',
    copyPromptLabel: 'Copy Prompt',
    copiedPromptLabel: 'Copied',
    insertPhotoLabel: 'Insert Photo',
    replacePhotoLabel: 'Replace',
    removePhotoLabel: 'Remove',
    masterSyncHint: 'Added once in the German edition — automatically appears in all 8 language editions.',
    goToGermanMasterLabel: 'Insert in German Edition',
    photoModalTitle: 'Insert Editorial Photo (All 8 Editions)',
    photoModalUploadTab: 'Upload Image File',
    photoModalUrlTab: 'Paste Image URL',
    photoModalUrlPlaceholder: 'https://... or /images/my-photo.jpg',
    photoModalSave: 'Apply & Hide Prompt',
    photoModalCancel: 'Cancel',
    photoModalHint:
      'Once you apply the image, the Nano Banana 3 prompt disappears and the photo appears immediately across all eight language editions.',
    videoHeading: 'Editorial Video Report',
    videoPlaceholderTitle: 'Video Embed Placeholder (Thailand National)',
    videoPlaceholderDesc:
      'Paste a YouTube, Vimeo, or MP4 URL here to display a daily video report for Issue No. 17 right inside the national section.',
    videoCaption:
      'Editorial video overview covering the Seven Dangerous Days launch, the SET year-end rally, the Koh Samui tour-bus crash, and EV range woes on the M6.',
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
      'Issue No. 17 · Linked HTML editions: de.html · th.html · en.html · ru.html · zh.html · fr.html · es.html · it.html',
  },
  frontWeatherCities: VERIFIED_FRONT_WEATHER.en,
  rubrics: [
    {
      id: 'ueberregional',
      title: 'THAILAND NATIONAL',
      subtitle: 'Seven Dangerous Days, Tourism & SET Rally, Diplomacy, Senate Sushi Quip & Weather Alert',
      editionPage: 'Pages 1–2',
      includeVideoPlaceholder: true,
      weather: VERIFIED_RUBRIC_WEATHER.en['ueberregional'],
      articles: [
        {
          id: 'nat-1',
          kicker: 'Transport & Public Safety',
          headline: '“Seven Dangerous Days” Begin Nationwide: DDPM on High Alert With Tougher Repeat-DUI Jail Terms and Live Cell Broadcasts',
          subheadline:
            'Emergency centres nationwide activate full New Year road patrols from 29 December to 4 January while police also warn against celebratory gunfire',
          location: 'Bangkok',
          byline: 'By our National Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_nat_cremation',
          photoCaption: 'Nationwide New Year road campaign begins: thousands of checkpoints monitor highways and rural roads across Thailand from 29 December.',
          pullQuote:
            '“Caught driving drunk twice within two years? Your New Year toast could turn into up to two years behind bars.”',
          paragraphs: [
            'Bangkok — Tuesday morning marked the official start of the week Thailand approaches with equal parts festive anticipation and solemn vigilance: the “Seven Dangerous Days” running from 29 December 2026 through 4 January 2027. According to the Bangkok Post and The Nation, the Road Safety Directing Centre under the Department of Disaster Prevention and Mitigation (DDPM) has placed all provincial command posts on maximum alert. Thousands of sobriety, speeding, and helmet checkpoints now line major arteries and village connectors alike. For the first time during a New Year exodus, authorities are also leaning heavily on the Cell Broadcast alert system to push real-time warnings about fog, bottlenecks, and hazards straight to motorists’ mobile phones.',
            'Judges and police are taking an especially uncompromising stance toward drink-driving this season. Repeat offenders caught intoxicated behind the wheel twice within two years now face up to two years in prison alongside fines of up to 100,000 baht, while first-time offenders risk immediate licence suspensions and vehicle impoundment. National Police commanders simultaneously issued a stern warning against the reckless habit of celebratory gunfire at midnight. Firing bullets into the air that result in a fatality can carry up to ten years’ imprisonment — a reminder that gravity never observes holiday cheer.',
            'Behind the sweeping deployment of officers, volunteers, and paramedics sits an urgent ambition to push down Thailand’s historically grim New Year casualty toll. Many rural communities are pairing highway stops with neighbourhood “family checkpoints” where village heads gently separate tipsy revellers from their scooters before they hit the asphalt. Foreign visitors receive zero holiday exemptions at licence or breathalyser checks, so pacing the trip with coffee breaks and a rested, sober driver remains the wisest way into 2027.',
          ],
        },
        {
          id: 'nat-2',
          kicker: 'Economy & Tourism',
          headline: '31.07 Million Visitors and a Year-End Rally: TAT Bets on “Festival Economy” as SET Index Jumps to 1,484.52',
          subheadline:
            'Foreign arrivals sit roughly four percent below last year’s pace while Bangkok equities stage a lively late-December surge on Tuesday',
          location: 'Bangkok',
          byline: 'By our Business Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_nat_tourism_fee',
          photoCaption: 'Busy arrivals hall at Suvarnabhumi Airport: Thailand crossed 31 million international tourists shortly before New Year’s Eve.',
          pullQuote:
            '“Thirty-one million guests is hardly a slump — yet it gives Thailand plenty of incentive to dial up the festival magic in 2027.”',
          paragraphs: [
            'Bangkok — Thailand’s hospitality sector is tallying the final ledger of 2026 with a mix of relief and sharpened ambition. Data cited by the Ministry of Tourism and Sports and The Nation show the kingdom welcomed 31.07 million foreign arrivals through 26 December — a bustling figure, yet roughly four percent shy of the previous year’s tally and below early-year stretch targets. Industry analysts point to periodic caution in key Asian source markets, softer global growth, and stretches of baht strength. In response, the Tourism Authority of Thailand (TAT) is rallying behind its “Festival Economy” blueprint to turn cultural showcases, illuminated heritage landmarks, and year-round events into higher-spending draws.',
            'Over on the Bangkok trading floor, investors closed out Tuesday in a noticeably brighter mood. The benchmark SET Index climbed 1.06 percent — gaining 15.58 points — to finish at 1,484.52, while the blue-chip SET50 advanced 1.04 percent to 1,008.42. Brokers pointed to year-end institutional window-dressing and optimism that packed New Year resorts, airlines, and shopping malls will bolster fourth-quarter earnings. Currency markets stayed steady around 34.19 baht to the US dollar and 36.69 to the euro, with domestic gold holding firm near 60,400 baht per baht-weight.',
            'Looking ahead to 2027, tourism leaders agree the priority must shift from raw arrival counts to longer stays, regional dispersal, and smooth transport infrastructure. Hoteliers from Phuket to Chiang Mai report healthy first-quarter forward bookings from European winter travellers as well as regional visitors from India and ASEAN. If domestic politics steadies in the new year, Tuesday’s late equity bounce could prove an encouraging omen.',
          ],
        },
        {
          id: 'nat-3',
          kicker: 'Foreign Affairs',
          headline: 'Foreign Minister Sihasak Rejects Force Against Cuba While Guilin Talks Seek Lasting Border Peace',
          subheadline:
            'Bangkok cites the UN Charter and civilian protection on the global stage as PM Anutin joins Chinese and Cambodian counterparts in southern China',
          location: 'Bangkok / Guilin',
          byline: 'By our Diplomatic Correspondent',
          spanTwoColumns: false,
          photoSlotId: 'photo_nat_3',
          photoCaption: 'Diplomacy on two fronts: Thailand’s Foreign Ministry underscores international law while regional border dialogue continues.',
          pullQuote:
            '“Great-power rhetoric makes headlines, but for middle powers like Thailand the UN Charter remains the indispensable shield.”',
          paragraphs: [
            'Bangkok — Thailand’s foreign policy closed out December with a crisp assertion of principle paired with careful regional pragmatism. According to the Bangkok Post and Thai PBS World, Foreign Minister Sihasak Phuangketkeow publicly rejected potential United States military strikes against Cuba, insisting on strict adherence to the UN Charter, national sovereignty, and the protection of civilians. For a trading nation accustomed to cultivating cordial ties across Washington, Beijing, and Europe alike, invoking international law consistently is less idealism than strategic self-preservation.',
            'Closer to home, Bangkok’s diplomatic energy remained focused on the year-long stalemate along the eastern frontier with Cambodia. In Guilin, China, Prime Minister Anutin Charnvirakul met with Chinese Premier Li Qiang and Cambodian Prime Minister Hun Manet for trilateral talks aimed at turning a fragile twelve-month ceasefire into durable border stability. Beijing positioned itself as a constructive mediator encouraging confidence-building steps, even as Bangkok made clear that sensitive border checkpoints will not reopen hastily without ironclad security guarantees.',
            'Foreign-policy analysts in Bangkok view the twin tracks as evidence of a more assertive, balanced diplomatic posture heading into 2027. Working-level border commissions are expected to reconvene early in the new year to explore phased trade relief. Until concrete security benchmarks are met, however, patience remains the watchword for border provinces and diplomats alike.',
          ],
        },
        {
          id: 'nat-4',
          kicker: 'Politics & Satire',
          headline: 'Bizarre Senate “Sushi Theory” Sparks Online Ridicule While 25 Suspended Senators Stall the Upper House',
          subheadline:
            'Senator Decha Nutalai raises eyebrows during a birth-rate debate just a day after the Supreme Court sidelines a major bloc of lawmakers',
          location: 'Bangkok',
          byline: 'By our Political Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_nat_4',
          photoCaption: 'Thailand’s Sappaya-Sapasathan Parliament complex: between courtroom shocks and viral quips, the Senate rarely leaves the spotlight.',
          pullQuote:
            '“When demographic policy unexpectedly turns into a creative lecture on raw fish, social media gets its year-end gift.”',
          paragraphs: [
            'Bangkok — Thailand’s Senate already had more than enough sobering drama on its hands following Monday’s judicial thunderbolt, when the Supreme Court’s Election Cases Division suspended 25 seated senators over alleged collusion in the 2024 upper-house selection. Yet on Tuesday it was a startling culinary detour during a debate on Thailand’s falling birth rate that captured the nation’s scrolling thumbs. As Khaosod English and Thai Enquirer reported, Senator Decha Nutalai left listeners blinking by weaving an eccentric historical theory about Japanese sushi and past overpopulation into his parliamentary remarks.',
            'Within minutes, Thai social media erupted with dry wit from historians, chefs, and exasperated young workers alike. Commentators pointed out that Thailand’s shrinking birth rate has far more to do with stagnant wages, household debt, and expensive childcare than with creative theories about rice and sashimi. Even veteran parliamentary reporters marvelled at the Senate’s unique talent for pivoting effortlessly between constitutional gravity and unintentional stand-up comedy.',
            'Beneath the punchlines lies a genuine institutional headache for the kingdom. With 25 senators — including key committee chairs — suspended pending final court rulings, the Upper House faces a tricky start to 2027 on legislation and independent-agency appointments. For ordinary citizens, the irony is hard to miss: sushi sparks brisker debate in parliament than affordable family support.',
          ],
        },
        {
          id: 'nat-5',
          kicker: 'Weather & Public Health',
          headline: 'Cold Snap Eases Slightly as Rough Gulf Seas Persist: Officials Warn of 3-Metre Waves, Raw Pork Illness, and Dry-Air Fires',
          subheadline:
            'TMD forecasts +1–3 °C warming and light morning fog across upper Thailand while marine and medical agencies flag New Year hazards',
          location: 'Bangkok',
          byline: 'By our Environment Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_nat_5',
          photoCaption: 'Soft morning mist across the plains: the winter high-pressure system is weakening, yet Gulf seas and dry brush still demand caution.',
          pullQuote:
            '“A hot coffee cures morning fog, but only a hot pan protects New Year diners from raw pork bacteria.”',
          paragraphs: [
            'Bangkok — Residents across northern and northeastern Thailand who reached for a second blanket over the weekend can expect a gentle thaw heading into New Year’s Eve. The Thai Meteorological Department (TMD) reported Tuesday that the strong Chinese high-pressure mass is beginning to weaken, lifting daytime readings across upper Thailand by one to three degrees Celsius while bringing patchy morning fog. Cool mornings persist — with northern and Isaan mountaintops still dipping to 4–14 °C — while the Gulf of Thailand stays decidedly unruly under a strong northeast monsoon whipping up two- to three-metre waves and more than three metres in thundershowers. Small craft must remain ashore through Tuesday night before conditions ease on Wednesday.',
            'Alongside marine warnings, public health officials issued a blunt seasonal reminder ahead of holiday feasts: skip raw or undercooked pork. Medical authorities stressed that dishes featuring raw pork or shared grill chopsticks carry the risk of Streptococcus suis infection — locally known as “deafness fever” — which can trigger meningitis, permanent hearing loss, or fatal sepsis. Using separate tongs for raw meat at festive Moo Kratha barbecues takes seconds and keeps celebrations firmly out of the emergency ward.',
            'Disaster officials also flagged heightened dry-air fire hazards across upper Thailand, where parched grass, careless cigarette butts, and overloaded holiday fairy lights can ignite rapidly. A touch of common sense at the grill, the pier, and the electrical socket ensures the road into 2027 remains uneventful for all the right reasons.',
          ],
        },
      ],
    },
    {
      id: 'bangkok',
      title: 'BANGKOK',
      subtitle: 'Wat Arun & Ayutthaya Countdowns, Tuk-Tuk Relief, Morning Fog, Fire Inspections & Fuel Discount',
      editionPage: 'Page 3',
      weather: VERIFIED_RUBRIC_WEATHER.en['bangkok'],
      articles: [
        {
          id: 'bkk-1',
          kicker: 'New Year & Culture',
          headline: 'Double Countdown at Wat Arun and Ayutthaya: Capital Shifts Into New Year Gear With Security Zones and Late-Night Rail',
          subheadline:
            'TAT spotlights its “Festival Economy” along the Chao Phraya and historic temple ruins as BTS and MRT prepare extended holiday service',
          location: 'Bangkok',
          byline: 'By our Bangkok Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_bkk_rattanakosin',
          photoCaption: 'Golden centrepiece of New Year’s Eve: lighting crews and riverside venues prepare Wat Arun for the Amazing Thailand Countdown 2027.',
          pullQuote:
            '“When Wat Arun glows across the river and the Skytrain stays open past midnight, Bangkok delivers its finest spectacle.”',
          paragraphs: [
            'Bangkok — Thailand’s capital is pulling out all the stops to usher in 2027, transforming the banks of the Chao Phraya into a sweeping cultural stage. The Tourism Authority of Thailand (TAT) has anchored its flagship “Festival Economy” drive around a twin spectacle: “Amazing Thailand Countdown 2027” framed by the illuminated spires of Wat Arun alongside a heritage celebration inside the Ayutthaya Historical Park. Rather than relying solely on decibels, organisers promise choreographed light artistry, Thai classical fusion, drone formations, and eco-friendlier fireworks. Riverside hotels, dinner cruises, and rooftop lounges report near-total bookings.',
            'To keep hundreds of thousands of revellers moving safely without turning central Bangkok into a parking lot, municipal authorities and transit operators have rolled out an integrated crowd-and-rail plan. Layered security zones with bag checks, clear evacuation corridors, and extra police patrols surround Ratchaprasong, ICONSIAM, and the Wat Arun piers. Simultaneously, BTS Skytrain, MRT lines, and Airport Rail Link are extending late-night operating hours past midnight so residents can happily leave their cars parked at home.',
            'Culture seekers also enjoy a refreshing alternative just north of the metropolis, with Ayutthaya’s floodlit brick pagodas offering a calmer, atmospheric countdown reachable by train or river boat. Organisers offer one timeless tip: arrive early, wear comfortable shoes, and keep an eye on the final departure board before raising a midnight glass.',
          ],
        },
        {
          id: 'bkk-2',
          kicker: 'City Beat',
          headline: 'Relief After Tuk-Tuk Crash: Missing Indian Tourist Found Safe in Bangkok Hospital',
          subheadline:
            'Hours of family anxiety end well as Tourist Police 1155 remind travellers to keep hotel cards and emergency contacts handy',
          location: 'Bangkok',
          byline: 'By our Metro Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_bkk_ferry',
          photoCaption: 'Navigating city traffic safely: emergency medics swiftly took the injured visitor to a Bangkok clinic after the tuk-tuk mishap.',
          pullQuote:
            '“A simple hotel card in your pocket looks old-fashioned right up until a dead phone leaves loved ones guessing.”',
          paragraphs: [
            'Bangkok — A widely shared holiday search appeal ended with welcome relief on Tuesday after a missing Indian tourist was confirmed safe inside a Bangkok hospital. As The Thaiger and local police reported, the traveller had been involved in a tuk-tuk traffic accident and was promptly whisked away by paramedics for treatment, leaving him unable to alert his relatives right away. When he failed to return to his hotel as scheduled, worried family members raised the alarm across police channels and social networks.',
            'Swift coordination among hospital staff, consular liaisons, and Tourist Police officers soon connected the dots and confirmed the visitor was receiving steady care out of danger. The episode underlined how disorienting a sudden mishap in a megacity of ten million can become when an injured traveller arrives at an emergency room without reachable contacts or clear accommodation details.',
            'Tourist Police officials seized the happy outcome to share a practical pre-countdown checklist for every visitor: add an emergency contact to your phone’s lock screen, tuck a physical hotel business card into your wallet, and remember the 24-hour multilingual Tourist Police hotline at 1155. Sixty seconds of preparation can spare relatives half a world away hours of dread.',
          ],
        },
        {
          id: 'bkk-3',
          kicker: 'Air & Urban Climate',
          headline: 'Morning Mist at 19 °C and Lighter Winds: Bangkok PM2.5 Levels Fluctuate Ahead of New Year’s Eve',
          subheadline:
            'Commuters relish crisp winter mornings while easing northeast breezes allow localized pockets of fine dust across traffic and industrial districts',
          location: 'Bangkok',
          byline: 'By our Environment Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_bkk_3',
          photoCaption: 'Soft dawn haze over Bangkok’s skyline: cool morning air and lighter wind speeds create shifting air-quality readings across districts.',
          pullQuote:
            '“Whenever Bangkok’s northeast breeze takes a breather, winter crispness can quickly pick up a thin veil of dust.”',
          paragraphs: [
            'Bangkok — Early risers stepping onto Bangkok balconies on Tuesday greeted a delightfully cool 19–21 °C dawn wrapped in delicate mist before sunshine pushed afternoon temperatures to 31 °C. Yet air-quality monitors at the Bangkok Metropolitan Administration (BMA) urged residents to watch district-by-district readings closely. As the brisk northeast wind of recent days begins to relax, natural ventilation across the Chao Phraya basin slows down, allowing fine PM2.5 particulates to fluctuate in busy traffic corridors and suburban industrial zones.',
            'Health advisers recommend that sensitive groups — including children, older residents, and asthma sufferers — schedule outdoor jogs in Lumpini or Benjakitti Park during better-ventilated midday hours or carry an N95 mask when commuting along arterial roads. Municipal inspection teams also remain stationed at major intersections checking commercial trucks and buses for excessive black exhaust.',
            'One seasonal silver lining arrives just in time for Thursday night’s countdown: with millions of residents already heading out of town for the holidays, inner-city commuter traffic drops noticeably. Still, officials hope restrained firework use keeps the midnight air pleasant.',
          ],
        },
        {
          id: 'bkk-4',
          kicker: 'Safety & Nightlife',
          headline: 'Pre-Countdown Fire Sweep: Bangkok Inspectors Check Exits, Extinguishers, and Pyrotechnics Across Clubs and Rooftops',
          subheadline:
            'District authorities leave zero leeway on blocked emergency doors, crowd caps, and indoor sparklers before the busiest party night of the year',
          location: 'Bangkok',
          byline: 'By our Metro Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_bkk_4',
          photoCaption: 'Safety checks before midnight: Bangkok fire inspectors verify emergency exits and suppression gear across popular nightlife districts.',
          pullQuote:
            '“A blocked emergency exit is never mere clutter — in a packed club it is a disaster waiting for a spark.”',
          paragraphs: [
            'Bangkok — Before the champagne corks fly across Bangkok’s nightclubs, live-music halls, and sky-high rooftop bars, venue managers are getting an unannounced visit from inspectors armed with clipboards and flashlights. Joint teams from the BMA, Bangkok Fire and Rescue, and metropolitan police swept through Sukhumvit, Thonglor, RCA, Silom, and Khao San Road on Tuesday to audit fire readiness. Checks focus on unlocked emergency exits, working exit signage, serviced fire extinguishers, and strict adherence to maximum occupancy limits.',
            'Special scrutiny targets indoor pyrotechnics, bottle sparklers, and flammable acoustic foam panels near stages — hazards implicated in past nightlife tragedies across the region. Operators caught cutting corners face immediate compliance orders or temporary closure right ahead of their most lucrative night of the year. Several major venues welcomed the inspections openly, showcasing trained evacuation marshals and freshly tested sprinkler lines.',
            'Revellers can play a smart part too: taking three seconds upon entering any crowded venue to spot the nearest illuminated exit door spoils nobody’s fun and ensures the welcome to 2027 remains memorable only for the right reasons.',
          ],
        },
        {
          id: 'bkk-5',
          kicker: 'Travel & Prices',
          headline: 'Holiday Exodus Peaks at Mo Chit, Ekkamai, and Suvarnabhumi — PTT and Bangchak Cut Fuel by 1 Baht Tomorrow',
          subheadline:
            'Tens of thousands pack intercity terminals and airport halls while motorists enjoy five days of lower pump prices starting 30 December',
          location: 'Bangkok',
          byline: 'By our Transport Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_bkk_5',
          photoCaption: 'Peak year-end getaway: bus terminals and service stations across Greater Bangkok brace for surging homeward travellers.',
          pullQuote:
            '“Hold off on filling the tank until tomorrow morning and your fuel savings will comfortably buy a roadside iced coffee.”',
          paragraphs: [
            'Bangkok — Bangkok’s major transport hubs shifted into full year-end exodus mode on Tuesday morning. Mo Chit 2 Northern Bus Terminal, Ekkamai Eastern Terminal, Krung Thep Aphiwat Central Terminal, and both Suvarnabhumi and Don Mueang airports brimmed with families hauling gift boxes, coolers, and suitcases bound for every corner of the kingdom. State operator Transport Co. laid on hundreds of extra coaches while officials strictly screened drivers for fatigue and alcohol before departure.',
            'Motorists heading out by private car or pickup receive timely relief at the pump starting tomorrow. From Wednesday, 30 December through 3 January, energy giants PTT and Bangchak — partnering with the Ministry of Energy — are cutting retail prices for all standard fuels nationwide by one baht per litre. Gasohol 95, Gasohol 91, E20, and Diesel B7 all get cheaper for five full travel days, trimming costs on long runs north or northeast.',
            'Paired with toll-free passage along the M6, M7, and M81 motorways, the New Year travel package offers welcome breathing room for household budgets. Pack a little patience for the outbound merges, time your refuel for Wednesday morning, and the holiday getaway starts on a winning note.',
          ],
        },
      ],
    },
    {
      id: 'pattaya',
      title: 'PATTAYA',
      subtitle: 'Pattaya Countdown 2027, Huay Yai Raid, Street Dispute, Nong Prue Case & Koh Larn Ferries',
      editionPage: 'Page 4',
      weather: VERIFIED_RUBRIC_WEATHER.en['pattaya'],
      articles: [
        {
          id: 'pty-1',
          kicker: 'Events & Tourism',
          headline: '“Pattaya Countdown 2027” Kicks Off: Three-Day Beachfront Festival Opens With Concerts, Barriers, and Packed Sands',
          subheadline:
            'Central Pattaya Beach transforms into Thailand’s biggest free seaside party from 29 to 31 December under tight traffic diversions',
          location: 'Pattaya',
          byline: 'By our Eastern Seaboard Correspondent',
          spanTwoColumns: true,
          photoSlotId: 'photo_pty_tomorrowland',
          photoCaption: 'Stage lights over the bay: crowds pour onto Beach Road for the opening evening of the three-day Pattaya Countdown 2027.',
          pullQuote:
            '“Three nights of free concerts in the sand backed by hundreds of food stalls — no wonder Pattaya’s hotels are bursting.”',
          paragraphs: [
            'Pattaya — The wait is over along the Eastern Seaboard: Tuesday evening marks the opening night of the three-day “Pattaya Countdown 2027” mega-festival on Central Pattaya Beach. Running through New Year’s Eve, the free seaside celebration is projected to draw hundreds of thousands of domestic and overseas revellers for headline T-Pop, rock, and hip-hop sets right beneath the palms. Sound engineers tested massive stage arrays from midday while hundreds of street-food vendors fired up grills for squid skewers, pad thai, and mango sticky rice. Hotels from Naklua to Jomtien report near-complete occupancy.',
            'With vast crowds converging on the beachfront, normal traffic patterns give way to festival logistics. Each late afternoon through midnight, Beach Road around the main concert zone closes to general traffic and turns into a pedestrian promenade. Police and municipal marshals divert vehicles onto Second and Third Roads, urging visitors to rely on baht buses or arrive on foot. Entry checkpoints strictly screen out glass bottles, weapons, and private fireworks.',
            'Mother Nature even cooperated for opening night: sunny 31 °C daytime highs, zero rain, and breezy 23–25 °C evenings create textbook outdoor concert weather. Grab a spot on the sand early and pack a little patience for the post-encore stroll home.',
          ],
        },
        {
          id: 'pty-2',
          kicker: 'Crime & Policing',
          headline: 'Luxury Villa Raid in Huay Yai: Immigration Police Bust Illegal Call Centre Run by Five South Koreans',
          subheadline:
            'Chonburi officers move in on a quiet suburban residence and seize laptops, mobile phones, and scam scripts',
          location: 'Pattaya / Huay Yai',
          byline: 'By our Local Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_pty_2',
          photoCaption: 'Suburban enforcement: Chonburi immigration teams shut down an unlawful call-centre hub operating behind luxury villa walls in Huay Yai.',
          pullQuote:
            '“Behind some immaculate suburban pool walls sits not a quiet retirement, but a digital scam office.”',
          paragraphs: [
            'Pattaya — While concert basslines boom along Beach Road, immigration officers in Pattaya’s quieter eastern suburbs struck a very different chord. According to Pattaya Mail and provincial police, Chonburi Immigration officers teamed up with specialized units to raid a rented luxury pool villa in Huay Yai. Inside, investigators arrested five South Korean nationals allegedly operating an illicit call centre equipped with laptops, dozens of smartphones, and prepared scripts targeting overseas victims.',
            'Detectives had monitored the gated residence after receiving intelligence about suspicious comings and goings inconsistent with normal holiday stays. All electronic hardware was seized for digital forensic analysis to trace financial flows and potential ringleaders across the region. The five suspects face charges including working illegally without permits and related offences, with immigration authorities reviewing immediate visa revocations and blacklisting.',
            'The bust adds to a steady campaign against transnational scam syndicates hiding in residential estates along the Eastern Seaboard. Police reminded property landlords to file mandatory TM.30 guest reports promptly so peaceful neighbourhoods like Huay Yai remain welcoming for genuine families and retirees.',
          ],
        },
        {
          id: 'pty-3',
          kicker: 'Police Blotter',
          headline: 'After Late-Night Stiletto Clash on Pattaya Street: German Tourist Treated as Police Probe Conflicting Accounts',
          subheadline:
            'A heated 27 December altercation over payment and a mobile phone left a visitor with a head wound; CCTV footage is under review',
          location: 'Pattaya',
          byline: 'By our Local Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_pty_3',
          photoCaption: 'Night patrols along Pattaya’s lively corridors: Tourist Police handle a seasonal spike in late-night misunderstandings.',
          pullQuote:
            '“When a bill dispute erupts past midnight in Pattaya, heels occasionally fly faster than common sense.”',
          paragraphs: [
            'Pattaya — Pattaya police are piecing together the facts behind a heated late-night altercation from 27 December that left a German holidaymaker needing first aid for a bleeding head injury. According to local reports, rescue volunteers treated the visitor at the scene after a street argument over an unpaid sum and a disputed mobile phone escalated sharply, with a high-heeled shoe allegedly swung during the scuffle.',
            'At the police station, officers were handed two dramatically conflicting narratives. While the injured tourist described an unprovoked assault, the other party claimed the confrontation erupted over disrespectful behaviour and an unsettled agreement. Investigators promptly collected nearby CCTV recordings to verify the sequence of events objectively before deciding on formal charges or mediation.',
            'For seasoned officers patrolling Pattaya during peak holiday week, midnight billing disputes are an all-too-familiar headache. Tourist Police urge night-owl visitors to settle terms clearly upfront and summon uniformed officers whenever tensions rise — because street brawls have a habit of leaving everyone worse off by sunrise.',
          ],
        },
        {
          id: 'pty-4',
          kicker: 'Justice & Investigations',
          headline: 'Nong Prue Christmas Shooting Inquiry Advances: Thai Brother-in-Law Held in Custody Over Death of Finnish Man',
          subheadline:
            'Investigators compile ballistic evidence and witness statements following the fatal shooting of 32-year-old Roope Simpanen',
          location: 'Pattaya / Nong Prue',
          byline: 'By our Local Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_pty_4',
          photoCaption: 'Quiet residential lane in East Pattaya: detectives continue gathering statements following the tragic Christmas morning incident.',
          pullQuote:
            '“Behind the calm walls of a suburban estate, a simmering family dispute crossed an irreversible line.”',
          paragraphs: [
            'Pattaya — Criminal proceedings following the fatal Christmas morning shooting in East Pattaya’s Nong Prue subdistrict moved into their next legal phase on Tuesday. Local police confirmed that the Thai brother-in-law of 32-year-old Finnish victim Roope Simpanen remains remanded in custody by court order. The suspect had surrendered after the incident and admitted firing the fatal shots outside the residential area during an escalating family dispute.',
            'Forensic specialists are completing ballistic tests on the recovered firearm alongside formal interviews with relatives and neighbours to assemble a comprehensive case file for public prosecutors. Investigators are also verifying the legal registration of the weapon. Meanwhile, the Finnish Embassy in Bangkok remains in close contact with local authorities and the victim’s family to assist with consular procedures.',
            'Across East Pattaya’s normally tranquil residential villages, shock lingers days after the tragedy. Neighbours and expatriate residents expressed deep sorrow over the sudden outbreak of violence on Christmas Day as the case heads toward formal court proceedings in early 2027.',
          ],
        },
        {
          id: 'pty-5',
          kicker: 'Marine & Weather',
          headline: '31 °C Sunshine Amid Gulf Advisory: Koh Larn Ferries Operate Under Tight Wind and Wave Checks After Speedboat Halt',
          subheadline:
            'Brisk 20–35 km/h northeast winds push 1–2 m coastal waves past Bali Hai Pier as marine inspectors enforce life-jacket rules',
          location: 'Pattaya',
          byline: 'By our Environment Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_pty_5',
          photoCaption: 'Brisk breeze at Bali Hai Pier: large Koh Larn passenger ferries run steadily while smaller vessels follow strict harbour checks.',
          pullQuote:
            '“Spotless blue skies easily hide the whitecaps still rolling across the open Gulf outside the bay.”',
          paragraphs: [
            'Pattaya — Clear blue skies and sunny 31 °C warmth along Pattaya’s promenade might tempt beachgoers to assume the sea is mirror-calm. Out beyond the shelter of the bay, however, brisk northeast winds of 20 to 35 km/h continue kicking up one- to two-metre coastal waves. Following Monday’s precautionary halt on small speedboats, harbour officials maintained heightened oversight over all Tuesday crossings to Koh Larn.',
            'At bustling Bali Hai Pier, Marine Department inspectors closely checked passenger counts, life-jacket compliance, and vessel stability before granting departure clearance. Large double-decker passenger ferries ran reliably throughout the morning, delivering thousands of day-trippers safely to Koh Larn’s sheltered western coves such as Tawaen and Samae Beach, while smaller boats remained under strict wave-height restrictions.',
            'Relief is already on the horizon: meteorologists expect northeast gusts and Gulf swell to taper off from Wednesday, setting up smooth turquoise waters for New Year’s Eve. Until then, taking the steady 30-baht wooden ferry beats braving salty spray in a tiny speedboat.',
          ],
        },
      ],
    },
    {
      id: 'koh-samui',
      title: 'KOH SAMUI',
      subtitle: 'Highway 41 Tour-Bus Crash, Gulf Wave Warning, Trafficking Probe, Nominee Villas & NYE Outlook',
      editionPage: 'Page 5',
      weather: VERIFIED_RUBRIC_WEATHER.en['koh-samui'],
      articles: [
        {
          id: 'samui-1',
          kicker: 'Transport & Accident',
          headline: 'Double-Decker Tour Bus Veers Off Highway 41: 45 Travellers Bound for Koh Samui — 11 Foreigners Treated for Minor Injuries',
          subheadline:
            'Overnight coach departing Bangkok’s Khao San Road leaves the roadway early 29 December in Tha Chang, Surat Thani, ending without fatalities',
          location: 'Surat Thani / Koh Samui',
          byline: 'By our Southern Correspondent',
          spanTwoColumns: true,
          photoSlotId: 'photo_samui_pier',
          photoCaption: 'Early-morning rescue on Highway 41: highway police and medics assisted 45 island-bound tourists safely off the tilted coach in Tha Chang.',
          pullQuote:
            '“Walking away from a double-decker slide into a highway ditch with only minor scrapes felt like a New Year miracle.”',
          paragraphs: [
            'Surat Thani — A dream island getaway to Koh Samui and Koh Tao began with a frightening jolt early Tuesday morning for 45 international travellers. As the Bangkok Post and Khaosod English reported, a double-decker tourist coach that had departed Bangkok’s Khao San Road the previous evening veered off southbound Highway 41 in Surat Thani’s Tha Chang district. The tall bus slid off the tarmac and came to rest tilted along the roadside verge, prompting an immediate response from highway police and local rescue foundations.',
            'Despite the alarming sight, first responders delivered swift reassurance: eleven foreign passengers sustained minor bruises and abrasions and were treated at Tha Chang Hospital, while the remaining travellers escaped unhurt and were transferred onto replacement transport toward the Donsak ferry piers. Police questioned the driver and launched an inquiry into whether fatigue, speed, or damp early-morning asphalt caused the loss of control.',
            'Occurring in the opening hours of Thailand’s “Seven Dangerous Days,” the incident immediately revived debate over the stability of high-profile double-decker coaches on long-haul overnight routes. Transport officials vowed tighter checks on GPS speed logs and mandatory driver rest breaks on southern holiday corridors. For passengers, one rule remains timeless: buckle your coach seatbelt before drifting off to sleep.',
          ],
        },
        {
          id: 'samui-2',
          kicker: 'Marine Weather',
          headline: 'Strong NE Monsoon Grips the Gulf: TMD Maintains 2–3 m+ Wave Warning and Small-Boat Halt Through Tuesday',
          subheadline:
            'Mostly dry 30 °C skies ashore contrast sharply with rough offshore seas and coastal surges before calmer conditions arrive Wednesday',
          location: 'Koh Samui',
          byline: 'By our Environment Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_samui_2',
          photoCaption: 'Heavy surf along Samui’s eastern beaches: red warning flags remind swimmers to respect monsoon swells until seas calm.',
          pullQuote:
            '“Ashore it feels like flip-flop weather, yet offshore the northeast monsoon is still drawing bright red warning lines.”',
          paragraphs: [
            'Koh Samui — Tuesday brings another classic Gulf of Thailand weather contrast around Koh Samui, Koh Phangan, and Koh Tao. On dry land, holidaymakers enjoy warm 30 °C temperatures and mostly dry skies with just a 15 percent chance of a passing shower. Out on the open water, however, the Thai Meteorological Department (TMD) kept its marine warning firmly active as a brisk northeast monsoon drives two- to three-metre waves — exceeding three metres in thundershowers — and forceful inshore surges.',
            'Marine authorities in Surat Thani reiterated that small vessels and many speedboat excursions to Ang Thong Marine Park or Koh Tao must remain ashore through Tuesday evening. Eastern beaches such as Chaweng and Lamai display red warning flags cautioning swimmers against strong rip currents. Large steel car ferries linking Donsak and Nathon continue running steadily, albeit with an extra splash of swell.',
            'Happily, calmer waters are right around the corner: forecasts indicate the monsoon easing noticeably from Wednesday, setting up friendlier seas for New Year’s Eve. Meanwhile, Samui’s hillside temples, cooking schools, and spa sanctuaries make an inviting dry-land backup plan.',
          ],
        },
        {
          id: 'samui-3',
          kicker: 'Law Enforcement',
          headline: 'Southern Anti-Trafficking Probe Widens: National Police Confirm Officials Implicated Between Krabi and Koh Tao',
          subheadline:
            'Following the rescue of over 240 migrants, investigators trace collusion networks linking Andaman landing points to Gulf island routes',
          location: 'Surat Thani / Krabi',
          byline: 'By our National Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_samui_3',
          photoCaption: 'Coastal enforcement across the South: marine police and special investigators examine trafficking corridors linking Andaman and Gulf provinces.',
          pullQuote:
            '“When uniformed officials are suspected of looking away — or profiting — accountability becomes the ultimate test.”',
          paragraphs: [
            'Surat Thani — A sweeping human-trafficking investigation across southern Thailand is expanding rapidly and exposing troubling links inside state agencies. According to the Bangkok Post and Royal Thai Police briefings, investigators pursuing the network behind last week’s rescue of more than 240 migrants confirmed evidence implicating several government officials. Financial and logistical trails reportedly span from coastal camps in Krabi on the Andaman side across overland corridors toward Surat Thani and Koh Tao in the Gulf.',
            'A dedicated task force is auditing bank transfers, phone records, and transport operators suspected of moving vulnerable migrants through southern provinces. Senior police commanders in Bangkok pledged zero leniency for rogue officials, promising criminal prosecution, disciplinary dismissal, and asset seizures alongside efforts to protect Thailand’s international anti-trafficking standing.',
            'Across southern piers and resort towns, the crackdown translates into tighter routine checks on vessels and workplaces. Reputable hospitality operators welcome firm enforcement, noting that decisive justice is vital to safeguarding both human dignity and the region’s global reputation.',
          ],
        },
        {
          id: 'samui-4',
          kicker: 'Property & Regulation',
          headline: 'Koh Samui Nominee-Villa Crackdown Extends Into 2027: Authorities Keep Hillside Foreign-Owned Firms Under Scrutiny',
          subheadline:
            'DSI and provincial land teams signal ongoing audits of illegal Thai proxy companies and unpermitted luxury rental villas',
          location: 'Koh Samui',
          byline: 'By our Business Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_samui_4',
          photoCaption: 'Hillside luxury under review: regulators continue auditing ownership structures and building permits for upscale villas on Koh Samui.',
          pullQuote:
            '“Even the finest infinity pool loses its charm if the holding company underneath sits on legal quicksand.”',
          paragraphs: [
            'Koh Samui — Anyone browsing Koh Samui’s glossy hilltop villa listings over the holidays would do well to read the legal fine print before signing into 2027. Provincial land officers, revenue auditors, and Department of Special Investigation (DSI) teams have signalled that their crackdown on illegal Thai “nominee” shareholding companies will carry straight into the new year. Enforcement focuses on foreign investors using paper Thai proxies to circumvent statutory restrictions on freehold land ownership.',
            'Inspectors are simultaneously keeping a sharp eye on hillside construction limits, environmental zoning, and unlicensed daily villa rentals competing with registered hotels. High-profile prosecutions, tax assessments, and demolition orders throughout 2026 sent an unmistakable message across both Samui and Phuket. Property lawyers report growing investor preference for transparent long-term leaseholds and compliant condominium quotas.',
            'Established hoteliers contend that stricter rules ultimately strengthen the island’s long-term appeal by ensuring fair tax contributions and protecting Samui’s fragile emerald hillsides from unchecked development.',
          ],
        },
        {
          id: 'samui-5',
          kicker: 'Hospitality & New Year',
          headline: 'Festive Spirit Despite Rough Surf: Samui Resorts Pivot to Sheltered Bays, Gala Menus, and Calmer Seas From 30 December',
          subheadline:
            'With over 90 percent occupancy, boutique hotels and Fisherman’s Village restaurants ready candlelit celebrations for 2027',
          location: 'Koh Samui',
          byline: 'By our Southern Correspondent',
          spanTwoColumns: false,
          photoSlotId: 'photo_samui_5',
          photoCaption: 'Candlelit bay views: Samui’s resorts prepare gala dinners as forecasts point to calmer waters just in time for New Year’s Eve.',
          pullQuote:
            '“On Samui, nobody lets the monsoon spoil New Year’s Eve — you simply move the candles two metres behind the palms.”',
          paragraphs: [
            'Koh Samui — Rough whitecaps offshore have done little to dampen spirits across Koh Samui’s packed resorts and beachfront bistros. With peak-week occupancy topping 90 percent, hospitality teams from Bophut and Choeng Mon to Lipa Noi have pivoted effortlessly to sheltered bays, hillside sunset lounges, and fully booked wellness spas. Shuttle vans and local songthaews have stayed busy carrying holidaymakers between inland viewpoints, coconut-grove cafés, and evening night markets while offshore boat trips wait for calmer seas.',
            'Resort kitchens are already prepping lavish New Year’s Eve gala spreads featuring Andaman lobster, grilled tiger prawns, classic southern curries, fire dancers, and live jazz ensembles. News from meteorologists that monsoon winds will ease noticeably starting Wednesday has brought wide smiles to excursion captains and beachfront restaurateurs alike, allowing several properties to restore open-air beach seating plans for Thursday night.',
            'Visitors still hunting for a 31 December table — especially along Bophut’s atmospheric Fisherman’s Village — are wise to book today before the final waterfront seats vanish. Good food, warm smiles, and a calming Gulf horizon remain an unbeatable recipe for welcoming 2027.',
          ],
        },
      ],
    },
    {
      id: 'koh-chang',
      title: 'KOH CHANG',
      subtitle: '1.5 km Ferry Queue at Ao Thammachat, Ban Hat Lek Border, Laem Sok Rush, Trat Markets & Island Sun',
      editionPage: 'Page 6',
      weather: VERIFIED_RUBRIC_WEATHER.en['koh-chang'],
      articles: [
        {
          id: 'chang-1',
          kicker: 'Transport & Islands',
          headline: '1.5-Kilometre Car Queue at Ao Thammachat Pier: New Year Rush Forces Koh Chang Ferries Into Non-Stop Shuttle Mode',
          subheadline:
            'Steep holiday airfares steer tens of thousands of Bangkok motorists toward Trat’s island ferries with multi-hour waits',
          location: 'Trat / Koh Chang',
          byline: 'By our Eastern Correspondent',
          spanTwoColumns: true,
          photoSlotId: 'photo_chang_bay',
          photoCaption: 'Holiday patience under the palms: family cars stretch up to 1.5 kilometres along the approach to Ao Thammachat ferry pier.',
          pullQuote:
            '“Arriving at the Koh Chang ferry line in late December without roadside snacks is a rookie holiday mistake.”',
          paragraphs: [
            'Trat — Holidaymakers driving toward Koh Chang on Tuesday could practically smell the sea breeze long before their tyres touched the ferry ramp. At Ao Thammachat Pier in Laem Ngop district, New Year vehicle queues stretched up to 1.5 kilometres back down the approach road as families from Greater Bangkok and the Eastern Economic Corridor opted for road trips over pricey year-end domestic flights. Large steel car ferries operated continuously around the clock to clear the surging wave of SUVs and pickups.',
            'Even with waits stretching two to three hours during peak morning waves, spirits along the queue remained remarkably cheerful. Traffic police and ferry marshals kept lanes orderly while enterprising roadside vendors delivered iced coconuts, grilled pork skewers, and fresh fruit straight to car windows. On Koh Chang itself, tourism operators report occupancy above 90 percent across White Sand Beach, Klong Prao, and Lonely Beach.',
            'Ferry operators advise latecomers arriving Wednesday or Thursday to aim for pre-8:00 a.m. or late-afternoon crossings and to plan their 3 January return ahead of the afternoon crunch. Once the ramp lifts and salt air sweeps the upper deck, the wait melts away in minutes.',
          ],
        },
        {
          id: 'chang-2',
          kicker: 'Border & Politics',
          headline: 'No Quick Reopening at Ban Hat Lek: PM Anutin Rules Out Hasty Border Move Despite Trat Trade Strain',
          subheadline:
            'Phnom Penh pushes for fresh 2027 border talks while Bangkok insists security and anti-smuggling benchmarks come first',
          location: 'Trat / Ban Hat Lek',
          byline: 'By our Correspondent',
          spanTwoColumns: false,
          photoSlotId: 'photo_chang_2',
          photoCaption: 'Quiet eastern frontier: closed gates at Ban Hat Lek keep local mainland traders waiting for diplomatic breakthroughs.',
          pullQuote:
            '“Only a few dozen kilometres separate Trat’s booming resort islands from the hushed gates of its eastern border.”',
          paragraphs: [
            'Trat — Barely an hour’s drive from Trat’s bustling island piers, the Ban Hat Lek border crossing in Khlong Yai district remains conspicuously silent. Prime Minister Anutin Charnvirakul reiterated that Thailand will not rush to reopen land checkpoints with Cambodia until strict security assurances and anti-smuggling controls are firmly in place. Although Phnom Penh is pressing for renewed border discussions in 2027 following recent trilateral talks in Guilin, cross-border commerce stays on ice for now.',
            'Mainland logistics firms, wholesalers, and market stallholders near the frontier continue feeling the pinch, compounded by the withdrawal of major Thai retail chains from Cambodia earlier this month. Local chamber of commerce leaders have urged Bangkok to extend targeted soft loans or relief measures to affected small businesses until diplomatic talks yield a phased reopening roadmap.',
            'For travellers heading to Koh Chang, Koh Mak, or Koh Kood, officials underscore that island tourism remains completely peaceful and unaffected — only overland border crossings and visa runs via Ban Hat Lek remain suspended.',
          ],
        },
        {
          id: 'chang-3',
          kicker: 'Marine & Safety',
          headline: 'Peak Rush at Laem Sok Pier: Ferries to Koh Kood and Koh Mak Nearly Sold Out Amid Strict Life-Jacket Checks',
          subheadline:
            'Marine officers audit passenger manifests and safety gear as brisk 20–35 km/h breezes ripple eastern Gulf crossings',
          location: 'Trat / Laem Sok',
          byline: 'By our Eastern Correspondent',
          spanTwoColumns: false,
          photoSlotId: 'photo_chang_3',
          photoCaption: 'Full boats at Laem Sok Pier: holidaymakers board catamarans and ferries to Koh Kood and Koh Mak under attentive marine supervision.',
          pullQuote:
            '“Crystal lagoons draw the crowds, while properly fastened life jackets guarantee the calmest start to island life.”',
          paragraphs: [
            'Trat — Koh Chang is not the only eastern gem drawing crowds this week: Laem Sok Pier, the mainland launchpad for tranquil Koh Kood and Koh Mak, operated near maximum capacity on Tuesday. High-speed catamarans and passenger ferries sailed virtually sold out as travellers seeking serene wooden piers and glassy coves flocked to Trat’s outer islands.',
            'Because a crisp 20–35 km/h northeast breeze is stirring roughly one-metre coastal swells, Marine Department officers conducted rigorous pre-departure inspections at every jetty. Crews verified exact passenger counts, communications gear, and mandatory life-jacket use for the entire crossing — precautions welcomed by families travelling with young children.',
            'On Koh Kood and Koh Mak, beachfront resorts are preparing understated, atmospheric New Year’s Eve evenings built around acoustic music, charcoal-grilled seafood, and dazzling starlight. Anyone hoping for a last-minute crossing this week should lock in tickets online before driving to the pier.',
          ],
        },
        {
          id: 'chang-4',
          kicker: 'Local Economy',
          headline: 'A Tale of Two Economies in Trat: Border Trade Stalls, Yet Holiday Motorists Boost Local Fruit and Seafood Markets',
          subheadline:
            'Roadside orchards, seafood stalls, and family eateries along the ferry routes enjoy a welcome year-end windfall',
          location: 'Trat',
          byline: 'By our Business Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_chang_4',
          photoCaption: 'Lively holiday pit stops: Trat’s fruit growers and seafood vendors enjoy strong demand from motorists travelling to the islands.',
          pullQuote:
            '“Driving home from Koh Chang without a boot full of Trat pineapples and dried squid is practically unheard of.”',
          paragraphs: [
            'Trat — Year-end commerce in Trat province presents a striking contrast between stalled border crossings and thriving highway markets. While frontier wholesalers await diplomatic progress, tens of thousands of Thai motorists heading to Laem Ngop and Laem Sok piers are pouring brisk spending into mainland fruit stalls, seafood markets, and family-run eateries. Dried squid, shrimp paste, sweet Trat Gold pineapples, and fresh orchard fruit top nearly every traveller’s shopping list.',
            'Local growers selling directly from roadside stands enjoy healthy direct margins without middlemen, while town cafés, service stations, and night markets report their strongest week of the quarter. Provincial tourism offices have reinforced the trend with clear signage highlighting certified local OTOP crafts and culinary specialties.',
            'Regional economists note that vibrant domestic holiday spending provides a crucial lifeline for hundreds of family enterprises — and reminds island-bound visitors that Trat town itself is well worth an unhurried dinner stop.',
          ],
        },
        {
          id: 'chang-5',
          kicker: 'Weather & Beaches',
          headline: '30 °C and Dry Breezes on the Islands: White Sand Beach and Kai Bae Enjoy Wind-Sheltered New Year Skies',
          subheadline:
            'Koh Chang’s forested central spine shields its western bays from northeast gusts, delivering calm turquoise water and 0% rain risk',
          location: 'Koh Chang',
          byline: 'By our Environment Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_chang_5',
          photoCaption: 'Postcard calm on the west coast: shielded from northeast breezes, White Sand Beach and Kai Bae sparkle under dry December skies.',
          pullQuote:
            '“With a jungle-clad mountain ridge acting as a natural windbreaker, Koh Chang’s west coast wins December hands down.”',
          paragraphs: [
            'Koh Chang — Geography delivers an enviable holiday gift to Koh Chang’s western beaches this week. While the northeast monsoon churns up surf across the southern Gulf, the island’s steep, forested central spine neatly blocks prevailing gusts, leaving White Sand Beach, Klong Prao, and Kai Bae bathed in warm 30 °C sunshine, 0 percent rain probability, and remarkably gentle water. Kayakers and paddleboarders enjoyed near-glassy morning coves while families lingered along the sand well past sunset.',
            'Crisp 21 °C nights and low humidity also make inland jungle trails to Klong Plu Waterfall and scenic coastal viewpoints far more comfortable than during humid summer months. Mu Ko Chang National Park rangers remind snorkellers to use reef-safe sunscreen, avoid stepping on delicate hard coral, and keep single-use plastic waste off the sand and out of coastal waters.',
            'Forecasts hold dry and sunny straight through New Year’s Eve with even softer breezes from Wednesday onward — leaving little excuse not to book a toes-in-the-sand seafood table for Thursday night.',
          ],
        },
      ],
    },
    {
      id: 'phuket',
      title: 'PHUKET',
      subtitle: 'Black Monday Incidents, Danish Fugitive Arrest, Cannabis Raids, Old Town Bill Appeal & Safety Drill',
      editionPage: 'Page 7',
      weather: VERIFIED_RUBRIC_WEATHER.en['phuket'],
      articles: [
        {
          id: 'phuket-1',
          kicker: 'Accidents & Safety',
          headline: 'Black Monday on Phuket: Foreign Tourist Dies After Karon Beach Rescue, Rawai Pool Death, and 11 Injured in Pickup Rollover',
          subheadline:
            'Three separate emergencies within hours sober peak-season celebrations and prompt renewed beach and road safety appeals',
          location: 'Phuket',
          byline: 'By our Andaman Correspondent',
          spanTwoColumns: true,
          photoSlotId: 'photo_phuket_traffic',
          photoCaption: 'Sobering reminder on the west coast: lifeguards at Karon Beach and island rescue teams face intense peak-season demand.',
          pullQuote:
            '“Even beneath spotless sunshine, neither open Andaman currents nor curving hillside roads forgive a lapse in caution.”',
          paragraphs: [
            'Phuket — A sombre run of emergencies cast a shadow over peak-season festivities on Thailand’s premier resort island. According to The Phuket News and local rescue foundations, emergency crews responded to three serious incidents across Phuket on Monday. At Karon Beach, lifeguards pulled a struggling foreign swimmer from the surf and performed immediate CPR, yet the tourist later passed away despite hospital efforts. Elsewhere in Rawai, a Chinese female tourist was found dead in a private villa swimming pool, prompting police and forensic doctors to investigate the exact cause.',
            'Phuket’s roads also witnessed a major crash on Mueang Mai–Pa Khlok Road, where a pickup truck carrying construction workers lost control and overturned. Eleven Myanmar workers suffered injuries and were swiftly transported to nearby hospitals by rescue ambulances. Traffic police inspected the roadway for speed and tyre factors while urging contractors to uphold strict passenger-safety standards.',
            'In response to the grim cluster of incidents, provincial authorities issued urgent safety reminders on Tuesday. Swimmers along open western beaches such as Karon, Kata, and Surin are urged to respect lifeguard flags and hidden rip currents, while motorists entering the “Seven Dangerous Days” are reminded to slow down, wear helmets, and never drive impaired.',
          ],
        },
        {
          id: 'phuket-2',
          kicker: 'Immigration & Law',
          headline: 'Phuket Arrest: Immigration Captures 25-Year-Old Dane Wanted on Home Warrant and Revokes Visa',
          subheadline:
            'Officers track down suspect sought in Denmark for firearm offences and property damage and initiate deportation steps',
          location: 'Phuket',
          byline: 'By our Local Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_phuket_2',
          photoCaption: 'Cross-border policing: Phuket Immigration works closely with European partners to track international arrest warrants.',
          pullQuote:
            '“Tropical beaches no longer offer a quiet hiding spot in an era of biometric immigration checks.”',
          paragraphs: [
            'Phuket — A 25-year-old Danish national’s stay on Phuket came to an abrupt halt after immigration officers tracked him down on an overseas arrest warrant. As The Phuket News and Phuket Immigration reported, authorities in Denmark sought the man in connection with firearm use and serious property damage offences. Using biometric entry records, digital watchlists, and mandatory local TM.30 address reports, officers located the suspect on the island and arrested him calmly without incident.',
            'Immigration commanders moved swiftly to revoke his permission to stay and place him in custody pending formal deportation and handover procedures in coordination with Danish authorities and diplomatic liaisons. The suspect also faces permanent placement on Thailand’s immigration blacklist, barring future re-entry into the kingdom.',
            'Phuket’s immigration leadership highlighted the arrest as proof of close intelligence sharing with international police agencies during peak tourist season — reassuring law-abiding visitors and island residents that security screening remains vigilant behind the scenes.',
          ],
        },
        {
          id: 'phuket-3',
          kicker: 'Regulation & Inspections',
          headline: 'Phuket Cannabis Crackdown: Three Operators Arrested Over Missing or Revoked Licences',
          subheadline:
            'Joint police and public health teams tighten dispensary audits across busy resort corridors ahead of New Year',
          location: 'Phuket',
          byline: 'By our Local Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_phuket_3',
          photoCaption: 'Tighter oversight on resort streets: health and police inspectors audit Phuket dispensaries for valid operating licences.',
          pullQuote:
            '“The Wild West days of unchecked cannabis storefronts on Phuket are visibly drawing to a close.”',
          paragraphs: [
            'Phuket — Regulators are tightening the reins on unlicensed cannabis shops across Phuket’s bustling commercial districts just ahead of New Year’s Eve. Local media report that joint teams of police and provincial public health officers raided non-compliant outlets across Patong and neighbouring commercial strips, arresting three operators accused of selling cannabis flowers without valid licences or continuing to trade after permits had been revoked. Unauthorized stock and sales logs were seized as evidence.',
            'The enforcement sweep reflects Thailand’s stricter application of controlled-herb regulations governing sourcing records, mandatory age verification, certified practitioner requirements, and bans on in-shop smoking without proper clearance. Inspectors made plain that excuses about pending paperwork or seasonal demand will no longer stave off prosecution.',
            'Authorities also reminded holidaymakers that smoking in public streets, beaches, or non-designated hotel areas remains unlawful and subject to stiff fines — a simple rule worth keeping in mind before celebrating.',
          ],
        },
        {
          id: 'phuket-4',
          kicker: 'Community & Dining',
          headline: 'Dine-and-Dash Appeal in Phuket Old Town: Restaurateur Publicly Urges Foreign Guests to Settle Unpaid Tabs',
          subheadline:
            'Choosing polite persuasion over immediate shaming, a local eatery owner sparks an island-wide conversation on visitor respect',
          location: 'Phuket Town',
          byline: 'By our Andaman Correspondent',
          spanTwoColumns: false,
          photoSlotId: 'photo_phuket_4',
          photoCaption: 'Warm hospitality along Thalang Road: Phuket Old Town’s independent bistros call for fair play amid peak-season crowds.',
          pullQuote:
            '“Enjoying a memorable Thai dinner comes with one fairly basic expectation: paying the bill before stepping out.”',
          paragraphs: [
            'Phuket Town — A remarkably polite yet pointed appeal from a restaurateur in Phuket’s historic Old Town drew widespread sympathy across the island on Tuesday. As The Phuket News and The Thaiger reported, the business owner reached out via local media asking a group of foreign diners who walked out without paying for their meal and drinks to return and settle their tab. Rather than immediately publishing unblurred CCTV images, the owner opted first for goodwill and a gentle nudge.',
            'Fellow small-business owners across Phuket rallied behind the appeal, noting that crowded holiday nights make it all too easy for a handful of dishonest guests to slip away while staff race between tables. For family-run restaurants operating on tight margins, even a single skipped bill hurts deeply.',
            'Several Old Town venues have begun considering pay-as-you-go rounds for large unfamiliar groups — a practical safeguard, though most locals still hope genuine holiday spirit prompts the forgetful diners to make things right before 2027 arrives.',
          ],
        },
        {
          id: 'phuket-5',
          kicker: 'Preparedness & Weather',
          headline: 'Major Safety Drill at Central Phuket: Wichit Police Rehearse Fire Evacuation Ahead of Sunny 33 °C Countdown',
          subheadline:
            'Emergency responders test crowd readiness for tens of thousands of mall visitors while the Andaman coast gleams under mild seas',
          location: 'Phuket / Wichit',
          byline: 'By our Local Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_phuket_5',
          photoCaption: 'Practising calm under pressure: Wichit police, firefighters, and Central Phuket marshals rehearse New Year evacuation drills.',
          pullQuote:
            '“When seconds count in a packed mall, a smooth morning rehearsal is worth its weight in gold.”',
          paragraphs: [
            'Phuket — Ahead of massive year-end shopping crowds and outdoor countdown concerts, Wichit Police joined municipal firefighters, paramedics, and Central Phuket’s safety teams for a full-scale fire and evacuation exercise. Responders rehearsed rapid alert chains, orderly crowd guidance toward clearly marked outdoor assembly points, first-aid triage for simulated casualties, and emergency lane clearance amid heavy island traffic along Wichit’s main bypass corridor.',
            'Commanders praised seamless coordination between private mall marshals and public emergency units, noting that tens of thousands of residents and international tourists are expected around the flagship complex on 31 December. Visible, well-drilled preparedness helps families and staff focus on celebrating with genuine peace of mind.',
            'Meanwhile, Andaman weather stays firmly on Phuket’s side: warm 33 °C afternoons, balmy 25 °C nights, scattered clouds, just a 15 percent isolated shower chance, and manageable one- to two-metre waves promise an enviable transition into 2027.',
          ],
        },
      ],
    },
    {
      id: 'chiang-mai',
      title: 'CHIANG MAI',
      subtitle: 'NARIT Solves Fireball Mystery, Glow Countdown, Doi Inthanon Safety, Valley Mist & Smog-Free Skies',
      editionPage: 'Page 8',
      weather: VERIFIED_RUBRIC_WEATHER.en['chiang-mai'],
      articles: [
        {
          id: 'cm-1',
          kicker: 'Science & Curiosities',
          headline: 'Chiang Mai “Fireball” Mystery Solved: NARIT Astronomers Identify Glowing Streak as Sunlit Aircraft Contrail',
          subheadline:
            'Researchers in Mae Rim calm viral meteor speculation on Tuesday morning with a crisp lesson in winter optics',
          location: 'Chiang Mai',
          byline: 'By our Northern Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_cm_doitung',
          photoCaption: 'Winter sky illusion: low-angle sunlight turned an ordinary high-altitude jet contrail into a dazzling golden streak above Chiang Mai.',
          pullQuote:
            '“No meteorite, no stray rocket — just crisp winter air, a passenger jet, and theatrical sunrise lighting.”',
          paragraphs: [
            'Chiang Mai — For several lively hours, northern Thailand’s winter sky gave social media its favourite mystery of the week. Early risers across Chiang Mai filmed a blazing orange-gold streak drifting across spotless azure skies, sparking brisk online theories ranging from a falling meteorite to re-entering space debris. On Tuesday morning, however, astronomers at the National Astronomical Research Institute of Thailand (NARIT) in Mae Rim stepped in with a refreshingly down-to-earth verdict.',
            'After examining trajectories, wind layers, and solar angles, NARIT experts confirmed the glowing ribbon was simply a high-altitude aircraft contrail. Because upper-atmosphere air during December’s cold spell is unusually frigid and dry, ice crystals behind commercial jets linger in crisp, dense lines; when low-angle sunlight strikes them at dawn or dusk, they ignite visually like molten metal.',
            'Astronomers took the viral buzz in good humour, welcoming the fact that residents are looking up at northern Thailand’s spotless skies again. Anyone hoping for genuine shooting stars still has prime stargazing weather over Chiang Mai and Doi Inthanon all week.',
          ],
        },
        {
          id: 'cm-2',
          kicker: 'Culture & Festivals',
          headline: '“Glow Countdown” at One Nimman and Old City Promenades: Chiang Mai Celebrates Five Festive Days Into 2027',
          subheadline:
            'Live music, craft markets, Lanna lanterns, and sweater-weather charm pack boutique hotels across the Rose of the North',
          location: 'Chiang Mai',
          byline: 'By our Northern Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_cm_2',
          photoCaption: 'Festive glow in Nimman: live concerts, warm lights, and cool winter evenings draw crowds to One Nimman’s five-day countdown.',
          pullQuote:
            '“Khao Soi, a wool cardigan, and live music beneath clear mountain skies — that is Chiang Mai’s unbeatable December formula.”',
          paragraphs: [
            'Chiang Mai — While beach resorts turn up seaside bass, Thailand’s northern capital is welcoming 2027 with cool-season elegance and five straight days of creative celebration. Anchoring the festivities is the “Glow Countdown” inside One Nimman’s terracotta-arched courtyard, blending live bands, indie showcases, illuminated art installations, and artisan food stalls. Simultaneously, Tha Phae Gate and Old City lanes sparkle with Lanna lanterns, street musicians, and bustling night markets.',
            'Boutique hotels and neighbourhood cafés report brisk holiday bookings from Bangkok winter escapees alongside international visitors from Europe, Japan, and South Korea. With evening readings dipping into a crisp 17–20 °C range, revellers gladly show off scarves, knitwear, and denim jackets rarely seen elsewhere in the kingdom.',
            'City police have stepped up foot patrols and parking management around Nimmanhaemin Road and the moat while reminding guests that launching sky lanterns near airport flight corridors remains strictly prohibited.',
          ],
        },
        {
          id: 'cm-3',
          kicker: 'Mountain Road Safety',
          headline: 'Warning After Fatal Doi Inthanon Collision: Park Rangers and Police Urge Brake Discipline Near KM40',
          subheadline:
            'Following the 27 December motorcycle tragedy that killed one foreign tourist and injured two, checkpoints focus on steep descents',
          location: 'Chiang Mai / Doi Inthanon',
          byline: 'By our Northern Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_cm_3',
          photoCaption: 'Steep mountain curves: rangers on Doi Inthanon urge riders to use engine braking and cool overheated brakes on the descent.',
          pullQuote:
            '“Riding the brakes nonstop down Thailand’s highest mountain is the fastest way to lose them completely.”',
          paragraphs: [
            'Chiang Mai — The enchanting winter scenes atop Thailand’s highest peak carry a sobering reminder as New Year crowds surge upward. Following the fatal 27 December motorcycle crash near Kilometre 40 on Doi Inthanon — which claimed the life of a foreign visitor and injured two others — national park rangers and highway police intensified road-safety warnings on Tuesday. Thousands of rental scooters, motorcycles, and cars climb the 2,565-metre summit daily for sunrise views above the sea of clouds.',
            'Unfamiliar riders frequently underestimate the long, steep descent, tight hairpins, and damp morning tarmac. Automatic scooters lacking strong engine braking are especially prone to brake fade when riders keep levers squeezed continuously down the mountain. Rangers have posted additional warning marshals and cooling pull-offs where motorists can pause and inspect their brakes.',
            'Police advise visitors to rent well-maintained machines, engage low gears on descents, switch headlights on in valley mist — or simply hire a local Songthaew from Chom Thong and enjoy the mountain scenery worry-free.',
          ],
        },
        {
          id: 'cm-4',
          kicker: 'Weather & Highlands',
          headline: 'Morning Fog at 15 °C in the Valley, 4–12 °C on Peaks: Northern Cold Front Softens Slightly by Afternoon',
          subheadline:
            'TMD reports +1–3 °C daytime warming to 31 °C alongside picturesque mist across Chiang Mai and Chiang Rai',
          location: 'Chiang Mai / Chiang Rai',
          byline: 'By our Environment Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_cm_4',
          photoCaption: 'Golden winter dawn: soft mist blankets northern valleys before sunny afternoons climb comfortably past 30 degrees.',
          pullQuote:
            '“Beanie at sunrise, T-shirt by lunchtime — late December in northern Thailand rewards smart layering.”',
          paragraphs: [
            'Chiang Mai — After shivering through the weekend’s coldest snap, northern Thailand edges gently milder on Tuesday. The Thai Meteorological Department (TMD) notes that the Chinese high-pressure cell is weakening, nudging afternoon highs up by one to three degrees to a sunny 31 °C in Chiang Mai and 29 °C in Chiang Rai. Still, dawn remains bracingly fresh at 15 °C in Chiang Mai valley, 13 °C in Chiang Rai, and 4–12 °C across high northern summits such as Doi Inthanon and Doi Ang Khang.',
            'Mild warming also brings photogenic — yet occasionally vision-limiting — morning mist along river valleys and winding mountain highways toward Pai, Fang, and Chiang Dao. Early motorists are advised to switch on dipped headlights, leave extra travel margin, and maintain safe following distances until sunshine burns off the mist around 9:00 a.m.',
            'Health officials remind travellers that a 16-degree swing between dawn chill and midday warmth can trigger seasonal colds quickly, especially for young children and older relatives enjoying holiday outings.',
          ],
        },
        {
          id: 'cm-5',
          kicker: 'Lifestyle & Travel',
          headline: 'Crisp Winter Air Instead of Smog: Families and Coffee Lovers Revel in Crystal Visibility Across Chiang Mai and Chiang Rai',
          subheadline:
            'Months ahead of the spring haze season, highland roasteries, temples, and flower parks shine under spotless blue skies',
          location: 'Chiang Mai / Chiang Rai',
          byline: 'By our Northern Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_cm_5',
          photoCaption: 'Spotless blue winter skies: outdoor cafés along Chiang Mai’s moat and Chiang Rai’s hill plantations enjoy peak holiday bustle.',
          pullQuote:
            '“Anyone wanting to see northern Thailand at its absolute cleanest and brightest hits the jackpot in late December.”',
          paragraphs: [
            'Chiang Mai — Travellers familiar only with March’s smoky headlines barely recognize northern Thailand in these crystalline final days of December. Across Chiang Mai, Lampang, and Chiang Rai, deep cobalt skies reveal every forested ridgeline around Doi Suthep in razor-sharp detail. With agricultural burning season still months away and dry winter air prevailing, the North currently ranks among Southeast Asia’s most refreshing holiday retreats.',
            'The region’s thriving specialty-coffee scene is reaping the rewards. From highland Arabica farms on Doi Chang and Mae Kampong to award-winning Old City roasteries, baristas pour steaming filter brews and lattes for smiling terrace crowds enjoying rare outdoor sweater weather. Botanical gardens, Chiang Rai’s White Temple, and winter flower festivals are equally lively from morning till dusk.',
            'Northern tourism boards are seizing these glowing conditions to champion the November–January cool season as the kingdom’s premier showcase for sustainable, smog-free travel heading into 2027.',
          ],
        },
      ],
    },
    {
      id: 'isaan',
      title: 'ISAAN',
      subtitle: 'M6 EV Warning, The Mall Korat Closure, Fish Die-Off & Khmer Relic, Khon Kaen Chaos & Udon Thani Expo',
      editionPage: 'Page 9',
      weather: VERIFIED_RUBRIC_WEATHER.en['isaan'],
      articles: [
        {
          id: 'isaan-1',
          kicker: 'Traffic & Electric Vehicles',
          headline: 'Gridlock Alert on Toll-Free M6 Near Pak Chong: Police Warn EV Drivers After Multiple Flat-Battery Breakdowns',
          subheadline:
            'Holiday congestion near Chokchai Farm tests electric-car range along the 196-km motorway where roadside fast chargers remain scarce',
          location: 'Nakhon Ratchasima / Pak Chong',
          byline: 'By our Isaan Correspondent',
          spanTwoColumns: true,
          photoSlotId: 'photo_isaan_expo',
          photoCaption: 'New Year traffic wave on the M6: highway police advise EV owners to top up well before entering the 196-km northeast corridor.',
          pullQuote:
            '“Air-conditioning humming, bumper-to-bumper traffic ahead, and sparse fast chargers — the M6 just gave Thailand’s EV boom a real-world pop quiz.”',
          paragraphs: [
            'Pak Chong — The 196-kilometre toll-free M6 motorway toward Nakhon Ratchasima was built to speed Bangkok families home to Isaan, yet Tuesday’s holiday crush around Pak Chong and Chokchai Farm turned the scenic route into a stern test of electric-vehicle planning. According to The Nation and Highway Police, several EVs stalled along the motorway with depleted batteries and required recovery trucks. Because dedicated service plazas and fast-charging hubs along the newly opened stretches remain limited, queues at off-highway chargers grew long quickly.',
            'Highway Police promptly advised EV drivers heading toward Korat, Khon Kaen, and Udon Thani over the next two days to charge to at least 80 percent before entering the M6 near Bang Pa-in or Saraburi. Crawling through stop-and-go traffic with climate control running and luggage stacked high quietly chips away at remaining range — and turns optimism into roadside stress fast.',
            'Emergency patrol crews cleared stranded vehicles swiftly to keep lanes moving, yet the episode leaves Thailand’s fast-growing EV industry with a clear 2027 resolution: sleek new motorways are open, and high-speed charging plazas need to catch up just as quickly.',
          ],
        },
        {
          id: 'isaan-2',
          kicker: 'Retail & City Life',
          headline: 'Farewell After 26 Years: “The Mall Korat” to Close on 19 January 2027 as City Celebrates Countdown at Four Venues',
          subheadline:
            'Failed land-lease negotiations end a beloved retail era in Nakhon Ratchasima amid nostalgic tributes and New Year festivities',
          location: 'Nakhon Ratchasima (Korat)',
          byline: 'By our Isaan Correspondent',
          spanTwoColumns: false,
          photoSlotId: 'photo_isaan_2',
          photoCaption: 'One final festive season: generations of Korat residents share fond memories ahead of The Mall Korat’s January closing.',
          pullQuote:
            '“For half of Korat, The Mall was never just a shopping centre — it was the air-conditioned town square of a whole generation.”',
          paragraphs: [
            'Nakhon Ratchasima — A wave of genuine nostalgia swept through the gateway city of lower Isaan after confirmation that landmark shopping centre “The Mall Korat” will close permanently on 19 January 2027 after 26 years in business. Local business reports confirm that prolonged talks to renew the land lease failed to reach agreement. Opened in 2000, the sprawling mall served for a quarter-century as Nakhon Ratchasima’s favourite weekend hangout, cinema hub, and family dining landmark.',
            'Social media feeds across the province filled with vintage snapshots of school outings, first dates, and water-park afternoons. Tenants and loyal staff are spending the final three weeks hosting clearance sales and saying goodbye, while rival complexes such as Terminal 21 and Central Korat prepare for shifting footfall.',
            'Still, Korat refuses to let sentiment dampen New Year cheer: provincial and municipal organisers are hosting “Korat Countdown 2027” across four lively city venues with concerts, lights, and Isaan street food — pairing fond farewells with festive energy.',
          ],
        },
        {
          id: 'isaan-3',
          kicker: 'Nature & Heritage',
          headline: 'Cold Shock and Millennial Treasure in Korat: Over 10 Tonnes of Fish Die at Lam Chae Dam While 1,000-Year-Old Relief Enters Museum',
          subheadline:
            'Sharp temperature swings hit Khon Buri fish farmers hard as Maha Viravong National Museum secures an ancient Krishna-and-Kaliya sandstone carving',
          location: 'Nakhon Ratchasima',
          byline: 'By our Isaan Correspondent',
          spanTwoColumns: false,
          photoSlotId: 'photo_isaan_3',
          photoCaption: 'Millennial Khmer artistry: the intricately carved sandstone relief from Bu Tham is now safely housed at Korat’s national museum.',
          pullQuote:
            '“In a single province on a single morning, nature dealt a sharp blow while a thousand years of history stepped into the light.”',
          paragraphs: [
            'Nakhon Ratchasima — Two contrasting stories from Nakhon Ratchasima captured both the vulnerability of rural livelihoods and the enduring depth of Isaan’s heritage on Tuesday. At Lam Chae Dam in Khon Buri district, sudden nocturnal temperature drops caused water turnover and acute oxygen depletion, killing more than ten tonnes of caged tilapia overnight. The die-off dealt a painful financial blow to local fish-farming families right ahead of peak New Year sales, prompting fisheries officers to rush advice on protecting surviving stock.',
            'Hours later, cultural officials shared far brighter news: a nearly 1,000-year-old sandstone relief discovered in the Bu Tham area arrived safely at Maha Viravong National Museum in Korat. Fine Arts Department specialists dated the exquisite carving — depicting Krishna subduing the serpent Kaliya — to the classical Khmer period and praised community cooperation in preserving the relic.',
            'Curators will now conserve and study the sculpture for future public display, while warmer daytime temperatures of +1–3 °C bring overdue weather relief to farmers around the dam.',
          ],
        },
        {
          id: 'isaan-4',
          kicker: 'Police & Emergency',
          headline: 'Post-Crash Chaos in Khon Kaen: Drunk Motorcyclist Smashes Municipal Ambulance With Oxygen Tank',
          subheadline:
            'After arguing with relatives near Ban Nong Ping, an intoxicated rider shatters the rear window of a Sawathi rescue van sent to help him',
          location: 'Khon Kaen',
          byline: 'By our National Desk',
          spanTwoColumns: false,
          photoSlotId: 'photo_isaan_4',
          photoCaption: 'Tough holiday duty: rescue volunteers in Khon Kaen call for respect and safety after an ambulance was vandalized on scene.',
          pullQuote:
            '“Thanking paramedics with an oxygen cylinder shows a remarkable misunderstanding of first aid.”',
          paragraphs: [
            'Khon Kaen — Thailand’s hardworking rescue crews rarely ask for applause during New Year week, yet they certainly deserve better than an attack with medical gear. According to local Khon Kaen reports, emergency responders from Sawathi municipality answered a call near Ban Nong Ping to assist an intoxicated motorcyclist involved in a road spill. Instead of accepting treatment, the man erupted into a furious row with arriving relatives before turning his rage on the ambulance itself.',
            'Grabbing a portable oxygen cylinder, the suspect smashed the rear window and damaged the bodywork of the rescue van while startled medics stepped back and summoned police. Officers subdued the man and escorted him into custody for sobriety processing and formal questioning.',
            'Outraged residents flooded local pages with support for the paramedics. Municipal officials pledged to pursue full restitution and criminal charges for damaging public emergency property and drink-driving — stressing that during the “Seven Dangerous Days,” every ambulance belongs on patrol, not in the repair shop.',
          ],
        },
        {
          id: 'isaan-5',
          kicker: 'Immigration & Events',
          headline: '55-Day Overstay Halted at Udon Thani Bus Terminal — While Horticultural Expo 2026 Draws Holiday Crowds',
          subheadline:
            'Immigration officers arrest a 32-year-old Finnish national during routine checks as families flock to Kut Sa’s international flower showcase',
          location: 'Udon Thani',
          byline: 'By our Isaan Correspondent',
          spanTwoColumns: false,
          photoSlotId: 'photo_isaan_5',
          photoCaption: 'Winter blooms in Kut Sa: the Udon Thani International Horticultural Expo 2026 attracts families from across Isaan and neighbouring Laos.',
          pullQuote:
            '“Fifty-five days past a visa stamp catches up fast at a bus terminal — while outside, Udon Thani is in full bloom.”',
          paragraphs: [
            'Udon Thani — Upper Isaan offered a vivid snapshot of holiday enforcement alongside joyful winter tourism on Tuesday. During routine identity checks at Udon Thani’s bus terminal, local immigration officers inspected the passport of a 32-year-old Finnish traveller and discovered he had overstayed his visa by 55 days. Officers promptly arrested the man to face standard overstay penalties, prosecution, and deportation proceedings.',
            'Just outside the city in Kut Sa subdistrict, a far brighter scene unfolded as the “Udon Thani International Horticultural Expo 2026” drew throngs of holiday visitors from across northeastern Thailand and neighbouring Laos. Beneath crisp morning air and sunny 28 °C skies, families strolled through sweeping floral gardens, international pavilions, and lakeside agricultural exhibits.',
            'Local hotels, eateries, and craft vendors report a welcome year-end boost from the showcase. For visiting foreigners, the twin takeaway is delightfully straightforward: the flower expo is well worth a day trip, just check the stamp in your passport before boarding the bus.',
          ],
        },
      ],
    },
  ],
};
