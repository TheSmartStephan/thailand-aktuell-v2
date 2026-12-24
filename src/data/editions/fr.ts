import type { NewspaperEdition } from '../types';

export const EDITION_FR: NewspaperEdition = {
  lang: 'fr',
  metaTitle: 'THAILAND AKTUELL — Édition n° 12 · Jeudi 24 décembre 2026',
  metaDescription:
    'THAILAND AKTUELL, Édition n° 12 du 24 décembre 2026 — Rédacteur en chef : Stephan Schmidt. Quotidien numérique indépendant couvrant toute la Thaïlande.',
  ui: {
    mastheadTitle: 'THAILAND AKTUELL',
    mastheadSubtitle: 'QUOTIDIEN NUMÉRIQUE INDÉPENDANT POUR LE ROYAUME',
    issueLine: 'Édition n° 12 · 1re année',
    editorInChiefLine: 'Rédacteur en chef : Stephan Schmidt',
    dateLine: 'Jeudi 24 décembre 2026 · Bangkok / Hanovre',
    regionsBar: 'NATIONAL · BANGKOK · PATTAYA · KOH SAMUI · KOH CHANG · PHUKET · CHIANG MAI · ISAAN',
    languageBarLabel: 'Choisir la langue',
    printPdfButton: 'Imprimer / PDF',
    exportHtmlButton: 'Enregistrer HTML',
    exportAllButton: 'Les 7 fichiers HTML',
    marketsHeading: 'Bourse, Devises & Matières premières',
    marketsSubheading: 'Cours indicatifs Bangkok · État au 24.12.2026 (SET, BOT, GTA, EPPO)',
    stockSectionLabel: 'Bourse thaïlandaise',
    fxSectionLabel: 'Taux de change (Baht)',
    commoditiesSectionLabel: 'Or & Pétrole brut',
    fuelSectionLabel: 'Carburants (Bangkok)',
    frontWeatherHeading: 'Météo en Thaïlande',
    frontWeatherSubheading: 'Aperçu des grandes régions · 24–26 décembre 2026',
    forecastLabel: 'Prévisions à 3 jours',
    cartoonHeading: 'Dessin du jour',
    cartoonTitle: '« 18 degrés : sortez la doudoune, servez le thé glacé ! » — La vague de froid préférée de Thaïlande',
    cartoonCaption:
      'Pendant que le givre scintille par −1 °C sur le sommet du Doi Inthanon et qu’un nouveau front froid approche dès le 27 décembre, Chiang Mai rejoue son spectacle de décembre favori : doudounes épaisses, bonnets et thé glacé à 18 °C face à un visiteur européen médusé en short.',
    aiGeneratedCredit: 'Illustration générée par IA',
    photoPlaceholderBadge: 'Emplacement photo · Nano Banana 3',
    nanoBananaPromptLabel: 'Prompt anglais pour Nano Banana 3 :',
    copyPromptLabel: 'Copier le prompt',
    copiedPromptLabel: 'Copié',
    insertPhotoLabel: 'Insérer une photo',
    replacePhotoLabel: 'Remplacer',
    removePhotoLabel: 'Supprimer',
    masterSyncHint: 'Insérée une seule fois dans l’édition allemande – synchronisée automatiquement dans les 7 langues.',
    goToGermanMasterLabel: 'Insérer dans l’édition allemande',
    photoModalTitle: 'Insérer une photo éditoriale (7 éditions)',
    photoModalUploadTab: 'Importer un fichier image',
    photoModalUrlTab: 'Coller une URL d’image',
    photoModalUrlPlaceholder: 'https://... ou /images/ma-photo.jpg',
    photoModalSave: 'Valider et masquer le prompt',
    photoModalCancel: 'Annuler',
    photoModalHint:
      'Dès validation, le prompt Nano Banana 3 disparaît et la photo s’affiche immédiatement dans les sept éditions linguistiques.',
    videoHeading: 'Reportage vidéo de la rédaction',
    videoPlaceholderTitle: 'Emplacement vidéo intégrée (Thaïlande National)',
    videoPlaceholderDesc:
      'Collez ici une URL YouTube, Vimeo ou MP4 pour diffuser un reportage vidéo lié à l’édition n° 12 directement dans la rubrique nationale.',
    videoCaption:
      'Aperçu vidéo de la rédaction : arrestation de l’influenceur « Gun Jompalang », pic de particules PM2.5 à Bangkok pour le réveillon et deuxième givre de la saison au Doi Inthanon.',
    videoInsertButton: 'Intégrer une URL vidéo',
    videoRemoveButton: 'Retirer la vidéo',
    videoUrlPlaceholder: 'https://www.youtube.com/watch?v=... ou https://.../video.mp4',
    impressumHeading: 'Mentions légales',
    impressumAiNotice:
      'Les articles de cette page sont rédigés à l’aide de l’intelligence artificielle et vérifiés par la rédaction avant publication. (Die Beiträge auf dieser Seite werden mithilfe künstlicher Intelligenz erstellt und vor der Veröffentlichung redaktionell geprüft.)',
    impressumLegalIntro: 'Informations selon l’art. 5 DDG et responsabilité éditoriale selon l’art. 18 al. 2 MStV :',
    impressumResponsibleLabel: 'Rédaction en chef & Éditeur',
    impressumContactLabel: 'Contact',
    impressumDisclaimerTitle: 'Clause de non-responsabilité & Sources',
    impressumDisclaimerText:
      'Toutes les informations sont recherchées quotidiennement auprès de sources thaïlandaises et internationales publiques, résumées de manière indépendante et relues par la rédaction. Malgré tout le soin apporté, aucune garantie n’est donnée pour les cours boursiers, taux de change, prix des carburants ou prévisions météo. Les liens externes relèvent de la seule responsabilité de leurs exploitants.',
    impressumCopyrightTitle: 'Droits d’auteur & Mention des images',
    impressumCopyrightText:
      'Les textes originaux et la mise en page sont protégés par le droit d’auteur. Toutes les illustrations éditoriales et images générées par IA sont signalées discrètement comme telles dans leur légende.',
    backToTopLabel: 'Haut de page',
    editionsLinkedNote: 'Édition n° 12 · Éditions HTML liées : de.html · th.html · en.html · ru.html · zh.html · fr.html · es.html',
  },
  frontWeatherCities: [
    { city: 'Bangkok', highC: 33, lowC: 23, conditionKey: 'partly-cloudy', conditionText: 'Brume matinale, PM2.5 (23 dist.)' },
    { city: 'Pattaya', highC: 31, lowC: 23, conditionKey: 'sun', conditionText: 'Ensoleillé, air clair de Noël' },
    { city: 'Hua Hin', highC: 30, lowC: 22, conditionKey: 'partly-cloudy', conditionText: 'Venteux et majoritairement clair' },
    { city: 'Phuket', highC: 32, lowC: 25, conditionKey: 'partly-cloudy', conditionText: 'Lumineux, rares averses brèves' },
    { city: 'Krabi', highC: 32, lowC: 24, conditionKey: 'sun', conditionText: 'Chaud & ensoleillé, mer calme' },
    { city: 'Koh Samui', highC: 27, lowC: 24, conditionKey: 'rain', conditionText: 'Averses de mousson, vagues 2–3 m' },
    { city: 'Koh Chang', highC: 31, lowC: 23, conditionKey: 'sun', conditionText: 'Soleil radieux, brise fraîche d’est' },
    { city: 'Hat Yai', highC: 29, lowC: 23, conditionKey: 'rain', conditionText: 'Fortes pluies dans 6 prov. sud' },
    { city: 'Chiang Mai', highC: 29, lowC: 16, conditionKey: 'cool-clear', conditionText: 'Frais, −1 °C et givre au Doi Inthanon' },
    { city: 'Chiang Rai', highC: 27, lowC: 13, conditionKey: 'cool-clear', conditionText: 'Clair & glacial sur les crêtes' },
    { city: 'Isaan (Korat)', highC: 28, lowC: 15, conditionKey: 'cool-clear', conditionText: 'Frais, −3 à −7 °C dès le 27 déc.' },
    { city: 'Khon Kaen', highC: 28, lowC: 14, conditionKey: 'cool-clear', conditionText: 'Sec & frais, front froid proche' },
  ],
  rubrics: [
    {
      id: 'ueberregional',
      title: 'THAÏLANDE NATIONAL',
      subtitle: 'Justice, Commerce, Économie, Sécurité et Météo des fêtes',
      editionPage: 'Pages 1–2',
      includeVideoPlaceholder: true,
      weather: {
        regionKey: 'national',
        regionName: 'Tendance nationale (TMD)',
        currentC: 31,
        summary:
          'Le département météorologique thaïlandais (TMD) relève pour le réveillon une brume matinale au centre et des orages dans six provinces du Sud. Du 27 au 30 décembre, une puissante vague de froid venue de Chine fera chuter le mercure de 3 à 7 °C en Isaan et de 2 à 5 °C dans le Nord et autour de Bangkok.',
        days: [
          { dayLabel: 'Jeu 24 déc.', conditionKey: 'partly-cloudy', conditionText: 'Brume matinale, averses au Sud', highC: 31, lowC: 16, rainPct: 20 },
          { dayLabel: 'Ven 25 déc.', conditionKey: 'sun', conditionText: 'Jour de Noël lumineux et doux', highC: 31, lowC: 15, rainPct: 15 },
          { dayLabel: 'Sam 26 déc.', conditionKey: 'cool-clear', conditionText: 'Vent soutenu avant le coup de froid', highC: 30, lowC: 14, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'nat-1',
          kicker: 'Justice & Scandale médiatique',
          headline: '46 millions de bahts gelés : le DSI et le CIB arrêtent l’influenceur vedette « Gun Jompalang » à Bangkok',
          subheadline:
            'Des enquêteurs spéciaux interviennent à Pinklao — le militant caritatif risque des poursuites pour fraude publique, blanchiment et cybercriminalité',
          location: 'Bangkok',
          byline: 'Par notre rédaction politique et justice',
          spanTwoColumns: true,
          photoSlotId: 'photo_nat_cremation',
          photoCaption: 'Séisme sur les réseaux sociaux thaïlandais : le DSI et le Bureau central d’enquête épluchent des flux financiers de plusieurs dizaines de millions de bahts.',
          pullQuote:
            '« Quand on prêche la morale devant les caméras pendant des années, le silence se fait soudain très pesant dès que 46 millions de bahts sont gelés par la justice. »',
          paragraphs: [
            'À la veille de Noël, une arrestation retentissante a brutalement tiré l’opinion publique thaïlandaise de la torpeur des fêtes. Des agents du Département des enquêtes spéciales (DSI) et du Bureau central d’enquête (CIB) ont interpellé dans le quartier bangkokoïs de Pinklao le célèbre influenceur et militant caritatif Kanthas Pongpaiboonwet, connu dans tout le pays sous le pseudonyme « Gun Jompalang ». Selon The Nation et le Bangkok Post, l’opération faisait suite au gel d’environ 46 millions de bahts sur des comptes bancaires liés au suspect. Le mandat d’arrêt vise des chefs particulièrement lourds, dont la fraude publique, le blanchiment d’argent et des infractions à la loi sur la criminalité informatique.',
            'Durant des années, cette star d’Internet s’était forgé une réputation de justicier intrépide au service des victimes d’escroqueries et des plus démunis, à grand renfort de directs filmés au smartphone et d’appels aux dons. Précisément parce que des millions d’abonnés avaient transféré de petites ou grandes sommes en toute confiance, ce revirement touche une corde très sensible dans le royaume. Les enquêteurs analysent désormais relevés bancaires, circuits de virement et échanges numériques afin de déterminer quels montants sont réellement parvenus aux bénéficiaires et lesquels auraient été détournés, tandis que d’autres témoins seront auditionnés durant les fêtes.',
            'Sur les réseaux sociaux, l’affaire relance un débat vif sur le marché non encadré des cagnottes en ligne par QR code. Les associations de consommateurs réclament depuis des mois des audits indépendants obligatoires pour tout fonds privé collectant des millions en quelques heures. Si la présomption d’innocence demeure intacte jusqu’au jugement, l’époque où une vidéo émouvante suffisait à remplacer une comptabilité transparente semble bel et bien révolue en Thaïlande.',
          ],
        },
        {
          id: 'nat-2',
          kicker: 'Commerce extérieur & Conjoncture',
          headline: 'Face aux droits de douane américains : la Thaïlande demande d’ici le 5 janvier des exemptions pour sept filières',
          subheadline:
            'La ministre du Commerce Suphajee Suthumpun rejette les accusations de surcapacité, tandis que la Banque de Thaïlande maintient son taux à 1,00 % et relève sa prévision 2027 à 2,4 %',
          location: 'Bangkok',
          byline: 'Par notre rédaction économique',
          photoSlotId: 'photo_nat_tourism_fee',
          photoCaption: 'Fin d’année sous tension à l’export : les négociateurs commerciaux de Bangkok cherchent à obtenir des exemptions ciblées auprès de Washington.',
          paragraphs: [
            'Alors que le papier cadeau bruisse déjà en Occident, les imprimantes tournent à plein régime au ministère thaïlandais du Commerce. Comme le rapporte The Thaiger, Bangkok soumettra au plus tard le 5 janvier 2027 une réponse formelle à Washington afin de réfuter les accusations américaines de surcapacités industrielles. La ministre du Commerce, Suphajee Suthumpun, a précisé que le royaume sollicite des exemptions tarifaires ciblées pour six à sept catégories stratégiques de produits thaïlandais, tandis que les équipes juridiques des deux pays finalisent l’examen d’un projet d’accord pour protéger les exportateurs.',
            'Cet optimisme prudent a reçu un solide renfort de la Banque de Thaïlande. Lors de sa dernière réunion monétaire de l’année, la banque centrale a maintenu son taux directeur à 1,00 % tout en relevant sa prévision de croissance pour 2027 à 2,4 %. Parallèlement, selon Thai Enquirer, le ministère des Finances étudie une nouvelle relance fiscale dès le premier trimestre 2027 sur le modèle des programmes populaires de déduction d’impôt « Shop Dee Mee Khuen » ou « Easy E-Receipt » afin de dynamiser commerces, restaurants et hôtels.',
            'À la Bourse de Bangkok, ce mélange de stabilité monétaire et d’espoirs de relance a maintenu les écrans au vert jeudi. L’indice SET a progressé à 1 459,25 points (+0,32 %), tandis que le baht restait ferme à 36,35 pour un euro et 34,01 pour un dollar américain. Le baril de Brent a nettement reflué à 90,15 dollars et l’or thaïlandais (96,5 %) s’est ajusté à 58 550 bahts par baht-poids. Entre lettres douanières et coups de pouce fiscaux, le royaume compense les vents contraires extérieurs par la demande intérieure.',
          ],
        },
        {
          id: 'nat-3',
          kicker: 'Douanes & Immigration',
          headline: '66 800 euros non déclarés en valise : la douane de Suvarnabhumi saisit 2,51 millions de bahts en espèces',
          subheadline:
            'Un passager arrivé de Mumbai choisit le couloir vert — les autorités rappellent aussi la différence stricte entre visa Non-B et permis de travail',
          location: 'Samut Prakan',
          byline: 'Par notre rédaction nationale',
          paragraphs: [
            'À l’aéroport international de Suvarnabhumi, franchir le couloir vert « Rien à déclarer » n’est recommandé que si votre valise ne renferme pas le chiffre d’affaires annuel d’une petite entreprise en billets neufs. Comme le rapporte The Thaiger, des douaniers thaïlandais vigilants ont intercepté un passager indien en provenance de Mumbai après avoir repéré d’importantes liasses non déclarées dans ses bagages. Le décompte officiel a révélé exactement 66 800 euros, soit près de 2,51 millions de bahts. Faute de déclaration réglementaire, l’intégralité de la somme a été confisquée et une procédure pénale douanière immédiatement ouverte.',
            'En vertu de la législation thaïlandaise, toute somme en devises étrangères excédant l’équivalent de 20 000 dollars américains à l’entrée ou à la sortie doit impérativement être déclarée ; la formalité est gratuite, alors que l’omission coûte remarquablement cher. En cette semaine très fréquentée de Noël et du Nouvel An, les douanes et la police de l’immigration ont renforcé leurs contrôles de profilage dans tous les aéroports internationaux contre le blanchiment et les passeurs de fonds.',
            'Dans le même élan, les autorités d’immigration ont adressé un rappel ferme aux expatriés et entrepreneurs étrangers : un visa Non-Immigrant B ne donne à lui seul aucun droit de travailler dans le royaume. Seul le permis de travail (Work Permit) délivré séparément légalise une activité professionnelle ; à défaut, amendes lourdes, révocation de visa et interdiction de territoire attendent les contrevenants.',
          ],
        },
        {
          id: 'nat-4',
          kicker: 'Tribunaux & Politique',
          headline: 'Deux ans de prison sous l’article 112 et dossier sur l’élection sénatoriale : journée judiciaire électrique avant Noël',
          subheadline:
            'Le tribunal pénal condamne trois militants tandis que la Cour suprême reçoit les preuves relatives aux soupçons de fraude sénatoriale',
          location: 'Bangkok',
          byline: 'Par notre rédaction politique',
          paragraphs: [
            'Dans les couloirs de la justice thaïlandaise, ce jeudi de veille de Noël n’avait rien d’une trêve paisible. Selon le Bangkok Post, le tribunal pénal de Bangkok a condamné trois militants prodémocratie à deux ans d’emprisonnement chacun pour infraction à l’article 112 du Code pénal. Ce jugement s’inscrit dans une longue série de procès politiquement très sensibles suivis avec attention tant dans le royaume que par les observateurs internationaux des droits humains. Les avocats de la défense ont aussitôt annoncé leur intention de faire appel et de déposer des demandes de mise en liberté sous caution.',
            'Presque simultanément, un autre dossier politique de premier plan a atterri sur le bureau des plus hauts magistrats du pays : des éléments de preuve formels concernant de présumées manipulations lors des élections sénatoriales controversées ont été soumis à la Cour suprême. Depuis des mois, le débat enfle autour de blocs de votes coordonnés qui auraient faussé le scrutin indirect de la chambre haute. Si les juges jugent le dossier solide, l’équilibre parlementaire de 2027 pourrait connaître de sérieux remous.',
            'Pour nourrir encore les conversations de la capitale, l’ancien Premier ministre Thaksin Shinawatra a une nouvelle fois balayé les rumeurs d’un retour aux affaires courantes en affirmant en avoir fini avec la politique active — une formule accueillie à Bangkok avec ce sourire entendu qui place discrètement des guillemets autour du mot « fini ».',
          ],
        },
        {
          id: 'nat-5',
          kicker: 'Front froid & Nouvel An',
          headline: 'Chute des températures dès le 27 décembre et « Amazing Thailand Countdown » à Ayutthaya : le royaume prépare 2027',
          subheadline:
            'Le TMD annonce jusqu’à sept degrés en moins dans le Nord-Est, tandis que l’office du tourisme TAT illumine le temple historique Wat Phra Si Sanphet pour le réveillon',
          location: 'Ayutthaya / Bangkok',
          byline: 'Par notre rédaction nationale',
          paragraphs: [
            'Quiconque croyait l’hiver thaïlandais déjà essoufflé ferait bien de garder son gilet à portée de main. Selon un bulletin d’alerte du Département météorologique thaïlandais (TMD) relayé par Thai PBS World, une nouvelle et puissante masse d’air froid venue de Chine déferlera sur le royaume du 27 au 30 décembre. Les températures devraient plonger de 3 à 7 degrés dans le Nord-Est (Isaan), et de 2 à 5 degrés dans le Nord, le Centre — Bangkok compris — ainsi que sur la côte Est. Parallèlement, la mousson de nord-est maintient des vagues de 2 à 3 mètres dans le golfe de Thaïlande et des pluies orageuses sur six provinces du Sud.',
            'Pour accompagner cette brise festive, l’Autorité du tourisme de Thaïlande (TAT) a présenté son événement phare de la Saint-Sylvestre : « Amazing Thailand Countdown in Ayothaya 2027 ». Du 27 au 31 décembre, le site majestueux du temple Wat Phra Si Sanphet, au cœur du parc historique d’Ayutthaya, se transformera en scène culturelle à ciel ouvert mêlant illuminations architecturales, arts traditionnels, spécialités culinaires royales et rituels de Nouvel An.',
            'Pour les millions de voyageurs prenant la route des vacances ou visitant le pavillon mémoriel de Sanam Luang — déjà franchi par plus de 150 000 personnes —, ce duo de fraîcheur sèche et de patrimoine lumineux offre une conclusion idéale à l’année 2026.',
          ],
        },
      ],
    },
    {
      id: 'bangkok',
      title: 'BANGKOK',
      subtitle: 'Qualité de l’air, vie urbaine, culture et Chao Phraya',
      editionPage: 'Pages 3–4',
      weather: {
        regionKey: 'bangkok',
        regionName: 'Grand Bangkok (TMD)',
        currentC: 32,
        summary:
          'Pour le réveillon, la brume matinale et l’absence de vent maintiennent un pic de particules PM2.5 dans 23 districts. Journées chaudes (32–33 °C) jusqu’au 26 décembre, avant un vent frais de nord-est dès le 27 qui nettoiera le ciel et rafraîchira l’air de 2 à 5 °C.',
        days: [
          { dayLabel: 'Jeu 24 déc.', conditionKey: 'partly-cloudy', conditionText: 'Brume, alerte PM2.5 (23 dist.)', highC: 33, lowC: 23, rainPct: 10 },
          { dayLabel: 'Ven 25 déc.', conditionKey: 'sun', conditionText: 'Chaud, légère brise l’après-midi', highC: 32, lowC: 22, rainPct: 10 },
          { dayLabel: 'Sam 26 déc.', conditionKey: 'cool-clear', conditionText: 'Vent en hausse, ciel plus clair', highC: 31, lowC: 21, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'bkk-1',
          kicker: 'Environnement & Santé',
          headline: 'Cloche de smog pour le réveillon : les particules PM2.5 dépassent les seuils dans 23 districts de Bangkok',
          subheadline:
            'En 24 heures, le nombre de quartiers touchés bondit de deux à 23 — Pathum Wan et Nong Khaem basculent en zone orange nocive pour la santé',
          location: 'Bangkok',
          byline: 'Par notre rédaction locale',
          spanTwoColumns: true,
          photoSlotId: 'photo_bkk_rattanakosin',
          photoCaption: 'Cadeau trouble sur la skyline : l’absence de vent et l’inversion thermique font grimper en flèche les taux de PM2.5 au cœur de Bangkok le 24 décembre.',
          pullQuote:
            '« À Pathum Wan, les étoiles de Noël des grands magasins brillent de mille feux — dommage qu’il faille les contempler à travers un voile de PM2.5. »',
          paragraphs: [
            'Au lieu d’un air hivernal cristallin, Bangkok a accueilli ses habitants et ses visiteurs le matin du 24 décembre sous une familière et indésirable cloche grise. Comme le rapportent The Nation et Asia News Network, les concentrations de particules fines PM2.5 ont dépassé jeudi les seuils de sécurité dans pas moins de 23 districts de la capitale, contre seulement deux la veille. Cette envolée soudaine s’explique avant tout par un calme plat atmosphérique emprisonnant les polluants au-dessus de la métropole, avec des pics atteignant le niveau orange nocif dans le cœur commercial de Pathum Wan ainsi qu’à Nong Khaem, à l’ouest.',
            'L’administration métropolitaine (BMA) a conseillé aux enfants, aux personnes âgées et aux patients souffrant de troubles respiratoires de réduire les efforts physiques prolongés en extérieur et de porter un masque filtrant bien ajusté près des grands axes. Les contrôles d’émissions sur les vieux poids lourds diesel et les chantiers ont été renforcés, même si les chercheurs rappellent que des masses d’air venues des plaines agricoles voisines aggravent aussi le mélange. Autour de Siam et Ratchaprasong, le contraste bangkokoïs classique bat donc son plein : climatisation polaire dans les galeries, brume piquante dès le pas de la porte.',
            'Heureusement, les météorologues du TMD annoncent une date précise pour le soulagement : dès le 27 décembre, de puissants vents de nord-est liés au prochain front froid chinois balaieront la plaine centrale et chasseront rapidement le smog vers le golfe. D’ici là, un coup d’œil à l’application de qualité de l’air s’impose avant tout footing au parc Lumphini.',
          ],
        },
        {
          id: 'bkk-2',
          kicker: 'Coup de filet',
          headline: 'Après 17 ans de cavale : la police de l’immigration arrête un Sud-Coréen de 65 ans sur un chantier de Bangkok',
          subheadline:
            'Recherché à Séoul pour plus de 300 millions de wons d’escroqueries, le fugitif s’est fait cueillir sur Ekkachai–Bang Khun Thian Road après une discrète surveillance',
          location: 'Bangkok (Bang Khun Thian)',
          byline: 'Par notre rédaction locale',
          photoSlotId: 'photo_bkk_ferry',
          photoCaption: 'Fin d’une cavale presque vicennale : à Bang Khun Thian, les enquêteurs ont refermé la nasse sur un escroc présumé en fuite depuis 17 ans.',
          paragraphs: [
            'Pendant dix-sept longues années, un ressortissant sud-coréen de 65 ans semblait s’être volatilisé dans les immenses faubourgs de Bangkok. Juste avant Noël, sa cavale record a pourtant pris fin brusquement au milieu des bétonnières et des échafaudages. Selon The Thaiger, des enquêteurs de la police thaïlandaise de l’immigration ont localisé et interpellé sans incident le fugitif sur un chantier de construction situé le long d’Ekkachai–Bang Khun Thian Road, au sud-ouest de la capitale. L’homme faisait l’objet en Corée du Sud de plusieurs mandats d’arrêt pour fraude grave portant sur plus de 300 millions de wons, soit environ sept millions de bahts.',
            'Pour échapper aux radars pendant près de deux décennies, le suspect avait soigneusement évité les résidences luxueuses, les comptes bancaires officiels et les quartiers touristiques, vivant de petits emplois dans le bâtiment tout en changeant régulièrement de logement modeste. Le partage numérique renforcé entre la police sud-coréenne, Interpol et l’immigration thaïlandaise a finalement permis de remonter sa piste et d’organiser une arrestation matinale en civil.',
            'Le sexagénaire répondra d’abord devant la justice thaïlandaise de son séjour illégal prolongé (Overstay) avant d’être extradé vers Séoul. L’opération confirme une nouvelle fois que la mégapole de dix millions d’habitants n’est plus une cachette paisible pour les fugitifs internationaux.',
          ],
        },
        {
          id: 'bkk-3',
          kicker: 'Culture & Noël',
          headline: 'Art lumineux plutôt que foule des malls : le fort historique Mahakan offre trois soirées gratuites de Noël',
          subheadline:
            'Baptisé « Silpa Jab Jai », le festival marie du 25 au 27 décembre projections contemporaines et arts de la scène thaïlandais dans la vieille ville',
          location: 'Bangkok (Vieille ville)',
          byline: 'Par notre rédaction culturelle',
          paragraphs: [
            'Celles et ceux qui souhaitent célébrer Noël à Bangkok loin des rennes en plastique géants et des centres commerciaux bondés disposent d’une alternative pleine de grâce aux portes de la vieille ville. Comme le rapporte The Thaiger, le fort blanc Mahakan du XVIIIe siècle et l’esplanade voisine de Lan Phlapphla Maha Chetsadabodin, près du pont Phan Fa Lilat, deviennent du 25 au 27 décembre une scène artistique à ciel ouvert. Placé sous le thème « Silpa Jab Jai » (« L’art qui touche le cœur »), l’événement propose trois soirées consécutives de projections lumineuses gratuites sur les remparts historiques.',
            'Le charme du rendez-vous tient à son dialogue subtil entre l’esprit festif de fin d’année et la vitalité de la culture thaïlandaise. En marge du mapping vidéo, le public profitera de spectacles classiques, de musique live et d’ateliers conviviaux pensés autant pour les voyageurs que pour les familles locales. L’entrée est entièrement libre et la situation sur l’avenue Ratchadamnoen invite à prolonger la balade vers le Mont d’Or (Wat Saket) ou les célèbres gargotes nocturnes de Pratu Phi.',
            'Pour Rattanakosin, cette initiative prouve que l’on peut faire vibrer le patrimoine sans tomber dans le tape-à-l’œil. Une veste légère suffira dès le 25 décembre au soir pour redécouvrir le visage le plus apaisant de Bangkok.',
          ],
        },
        {
          id: 'bkk-4',
          kicker: 'Célébrités & Tourisme',
          headline: 'Paris Hilton en Chud Thai au Wat Arun : un succès viral qui illumine les temples de Bangkok pour les fêtes',
          subheadline:
            'La vedette américaine publie ses photos de famille en soie traditionnelle au temple de l’Aube — un lancement rêvé avant la nouvelle Journée nationale du Chud Thai',
          location: 'Bangkok (Bangkok Yai)',
          byline: 'Par notre rédaction culture et société',
          paragraphs: [
            'Il arrive qu’une seule publication Instagram de célébrité accomplisse davantage pour l’image touristique d’un pays qu’une campagne publicitaire à plusieurs millions dans les salons européens. Selon VnExpress et la presse thaïlandaise, l’Américaine Paris Hilton a déclenché une vague d’enthousiasme en ligne juste avant Noël en partageant ses souvenirs de vacances à Bangkok. Aux côtés de ses enfants devant l’emblématique temple de l’Aube (Wat Arun), elle apparaît non pas en tenue balnéaire tape-à-l’œil, mais élégamment vêtue d’un ensemble traditionnel en soie Chud Thai.',
            'En quelques heures, les clichés devant les tours prang incrustées de porcelaine sur la rive ouest du Chao Phraya ont récolté des centaines de milliers de mentions « j’aime » et de commentaires ravis d’internautes thaïlandais. Les boutiques de location de costumes traditionnels autour de l’embarcadère de Wat Arun, déjà très prisées toute l’année, se frottent les mains face à cet élan inespéré — d’autant plus opportun que le gouvernement vient tout juste d’instaurer le 8 janvier comme Journée nationale du Chud Thai.',
            'Voir des figures internationales célébrer avec naturel le raffinement de la soie thaïlandaise soutient pleinement la montée en gamme culturelle souhaitée par Bangkok. Même si l’on se doute qu’un van climatisé attendait non loin par 33 °C, le spectacle au bord du fleuve prouve que les joyaux classiques de la capitale n’ont besoin d’aucun filtre artificiel.',
          ],
        },
        {
          id: 'bkk-5',
          kicker: 'Fleuve & Aviation',
          headline: 'Grandes marées sur le Chao Phraya et débat sur les issues de secours en avion : le guide pratique des voyageurs',
          subheadline:
            'La protection civile maintient son alerte inondation jusqu’à début janvier, tandis que Thai Airways et AirAsia précisent les règles des rangées Exit Row',
          location: 'Bangkok',
          byline: 'Par notre rédaction locale et transports',
          paragraphs: [
            'Deux sujets très concrets occupent en cette veille de Noël autant les riverains du fleuve que les milliers de passagers transitant par les aéroports de Bangkok. D’une part, le Département de prévention et d’atténuation des catastrophes (DDPM) maintient, selon The Nation, son alerte aux marées exceptionnellement hautes sur le Chao Phraya pour la capitale et six provinces centrales voisines. Cet épisode se prolongera jusqu’aux tout premiers jours de janvier et expose les berges basses, ruelles hors digues et certains embarcadères à de brefs débordements aux heures de pleine mer.',
            'D’autre part, dans les airs, une vive discussion s’est allumée au cours des dernières 24 heures autour des sièges prisés situés aux rangées d’issue de secours. Comme le relate The Thaiger, des compagnies majeures telles que Thai Airways et AirAsia ont clarifié la réglementation internationale : les voyageurs de forte corpulence peuvent parfaitement occuper une Exit Row s’ils sont physiquement aptes à manœuvrer la porte d’urgence. En revanche, dès qu’une rallonge de ceinture (Seatbelt Extender) est nécessaire, les normes de sécurité aérienne interdisent strictement ces places pour éviter tout risque de trébuchement lors d’une évacuation.',
            'Les habitués saluent cette mise au point limpide : rien ne retarde davantage l’embarquement qu’un débat houleux en rangée 12. Entre marée haute et consigne de cabine, le conseil de Noël est simple : vérifiez les règles avant d’embarquer et évitez vos baskets blanches neuves sur les ferries du fleuve.',
          ],
        },
      ],
    },
    {
      id: 'pattaya',
      title: 'PATTAYA',
      subtitle: 'Côte Est, sécurité maritime, commerce et saison des fêtes',
      editionPage: 'Page 5',
      weather: {
        regionKey: 'pattaya',
        regionName: 'Pattaya & Côte Est (TMD)',
        currentC: 31,
        summary:
          'Pattaya et Jomtien célèbrent le réveillon sous un généreux soleil, 31 °C l’après-midi et une brise sèche de côte Est. Dès le 27 décembre, le front froid offrira des nuits plus fraîches autour de 20–21 °C et une superbe visibilité sur la baie.',
        days: [
          { dayLabel: 'Jeu 24 déc.', conditionKey: 'sun', conditionText: 'Ensoleillé, air limpide de Noël', highC: 31, lowC: 23, rainPct: 10 },
          { dayLabel: 'Ven 25 déc.', conditionKey: 'sun', conditionText: 'Ciel bleu radieux, baie paisible', highC: 31, lowC: 22, rainPct: 10 },
          { dayLabel: 'Sam 26 déc.', conditionKey: 'cool-clear', conditionText: 'Brise agréable et temps sec', highC: 30, lowC: 21, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'pty-1',
          kicker: 'Disparition au large de Koh Larn',
          headline: 'Sixième jour de recherches près de Koh Sak : la police interroge le guide après la disparition d’une plongeuse indienne de 31 ans',
          subheadline:
            'Les secours poursuivent les recherches pour retrouver Saranya Ravichandiran — son accompagnateur est remonté seul en évoquant un souci d’équipement',
          location: 'Pattaya / Koh Sak',
          byline: 'Par notre rédaction Côte Est',
          spanTwoColumns: true,
          photoSlotId: 'photo_pty_tomorrowland',
          photoCaption: 'Attente angoissée dans la baie de Pattaya : depuis six jours, vedettes et plongeurs passent au peigne fin les eaux autour de Koh Sak et Koh Larn.',
          pullQuote:
            '« Lorsqu’un moniteur de plongée remonte seul à la surface, de brèves explications ne suffisent plus — chaque maillon de la sécurité doit être vérifié. »',
          paragraphs: [
            'Une ombre pesante plane ce 24 décembre sur l’atmosphère festive de la baie de Pattaya. Jeudi, l’important dispositif de recherche et de sauvetage déployé autour du petit îlot de Koh Sak, près de Koh Larn, est entré dans son sixième jour consécutif. La vacancière indienne Saranya Ravichandiran, âgée de 31 ans, demeure introuvable depuis sa participation à une sortie de plongée encadrée le 20 décembre. Selon VnExpress et The Federal, unités maritimes, plongeurs spécialisés et bénévoles poursuivent leurs patrouilles au gré des courants, même si l’espoir s’amenuise d’heure en heure.',
            'En parallèle, le déroulement exact de l’immersion se trouve désormais au cœur de l’enquête policière. D’après les premiers éléments recueillis, le guide accompagnateur était remonté seul à la surface avant d’invoquer devant les autorités un problème soudain de matériel. Les enquêteurs de la police de Pattaya interrogent minutieusement le moniteur, l’équipage du bateau et l’opérateur afin de vérifier le respect des normes d’encadrement, des briefings et de l’entretien des bouteilles. Les proches de la disparue réclament toute la lumière sur ce drame.',
            'Chez les clubs de plongée sérieux de la côte Est, l’inquiétude grandit de voir des prestataires négligents ternir toute l’image des sports nautiques autour de Koh Larn. Les autorités promettent des inspections renforcées des licences et équipements durant toute la période des fêtes.',
          ],
        },
        {
          id: 'pty-2',
          kicker: 'Sécurité routière',
          headline: 'Accident mortel de moto sur Jomtien Second Road : un Néerlandais de 64 ans perd la vie avant Noël',
          subheadline:
            'Une violente collision endeuille la communauté internationale — la police appelle à la plus grande prudence sur les grands boulevards côtiers',
          location: 'Pattaya (Jomtien)',
          byline: 'Par notre rédaction Côte Est',
          paragraphs: [
            'Un grave accident de la circulation sur le large boulevard Jomtien Second Road a profondément attristé la communauté expatriée de Pattaya à la veille de Noël. Selon le Pattaya Mail, un ressortissant néerlandais de 64 ans a succombé à ses blessures après une violente collision à moto. Malgré l’intervention rapide des secouristes de la fondation Sawang Boriboon et des équipes médicales d’urgence, rien n’a pu être fait pour le sauver. La police a procédé aux relevés sur place et examine les caméras de vidéosurveillance des résidences voisines afin d’établir les circonstances exactes du drame.',
            'Bien que rectiligne et dotée de plusieurs voies, Jomtien Second Road pousse régulièrement les conducteurs à des pointes de vitesse imprudentes et à des demi-tours brusques à la tombée de la nuit. En cette semaine de haute fréquentation, résidents aguerris et vacanciers découvrant la conduite à gauche sur scooter de location se partagent la chaussée. Les autorités rappellent avec insistance de porter un casque bien attaché et d’anticiper chaque intersection.',
            'Les contrôles renforcés contre l’alcool au volant et les excès de vitesse sont déjà en place entre Pattaya Nord et Na Jomtien. Cette tragédie rappelle combien quelques kilomètres-heure de moins peuvent sauver des vies pendant les fêtes.',
          ],
        },
        {
          id: 'pty-3',
          kicker: 'Commerce & Insolite',
          headline: 'Ruée sur les baskets grâce aux Marines américains : les boutiques de chaussures de Pattaya tournent à plein régime',
          subheadline:
            'Plus de 4 000 marins en permission ne remplissent pas seulement bars et steakhouses — sneakers et vêtements décontractés s’arrachent en deux jours',
          location: 'Pattaya',
          byline: 'Par notre rédaction Côte Est',
          paragraphs: [
            'Quand plusieurs milliers de marins et de Marines américains débarquent à Pattaya juste avant Noël, on imagine d’abord des tabourets de bar complets, des grillades et des t-shirts souvenirs. Cette semaine pourtant, selon le Pattaya Mail, un tout autre rayon du commerce de détail a enregistré des ventes spectaculaires : les magasins de baskets et de vêtements de sport le long de Beach Road et dans les grands centres commerciaux. Après des mois en mer chaussés de lourdes bottes réglementaires, des centaines de membres d’équipage de l’USS Boxer ont profité de leur permission pour s’offrir des chaussures de course légères et des tenues civiles.',
            'Les vendeurs racontent avec le sourire que les pointures masculines les plus demandées se sont retrouvées en rupture de stock en quarante-huit heures, imposant des réapprovisionnements d’urgence depuis Chonburi et Bangkok. Tailleurs, barbiers, salons de massage et cafés profitent également de ces quelque 4 000 visiteurs réputés courtois et généreux en pourboires — un véritable plan de relance de fin d’année sans la moindre paperasse.',
            'La mairie et la police touristique ont par ailleurs salué la tenue disciplinée de l’escale, appuyée par des patrouilles militaires américaines. Désormais, à chaque navire gris à l’horizon, les marchands de chaussures vérifieront d’instinct leurs stocks en taille 45.',
          ],
        },
        {
          id: 'pty-4',
          kicker: 'Ordre public',
          headline: 'Raids contre les jeux en ligne illégaux et stationnement strict : Pattaya serre la vis pour la haute saison',
          subheadline:
            'La police interpelle des suspects chinois et indonésiens tandis que la mairie encadre plus fermement vendeurs de rue et véhicules mal garés',
          location: 'Pattaya',
          byline: 'Par notre rédaction Côte Est',
          paragraphs: [
            'Durant la semaine la plus lucrative de l’année, Pattaya ne laisse rien au hasard et agit sur deux fronts à la fois. Comme l’indique le Pattaya Mail, des perquisitions ciblées ont permis de démanteler de nouveaux réseaux clandestins de paris en ligne et d’arrêter plusieurs ressortissants chinois et indonésiens. Dans les locaux loués, les enquêteurs ont saisi ordinateurs, smartphones et registres d’opérations fonctionnant jour et nuit. Outre les poursuites pénales pour jeu illégal et travail sans permis, les suspects encourent la révocation immédiate de leurs visas.',
            'Parallèlement, la municipalité et la police routière renforcent la discipline dans l’espace public en contrôlant plus sévèrement le stationnement gênant et l’emprise des vendeurs ambulants le long de Beach Road et Second Road. Lorsque des milliers de promeneurs gagnent le front de mer en soirée, trois camionnettes mal garées suffisent habituellement à paralyser tout un quartier.',
            'Hôteliers et restaurateurs applaudissent cette fermeté — en espérant qu’elle survive au mois de janvier. Car tout habitué de Pattaya sait que les campagnes d’ordre de décembre sont toujours impeccables, mais que le vrai test commence en février.',
          ],
        },
        {
          id: 'pty-5',
          kicker: 'Solidarité & Fêtes',
          headline: 'Cadeaux solidaires du Rotary et galas complets face au golfe : Pattaya entre générosité et haute saison',
          subheadline:
            'Les clubs caritatifs distribuent vivres et jouets aux enfants défavorisés pendant que des établissements phares comme le Royal Cliff affichent complet',
          location: 'Pattaya',
          byline: 'Par notre rédaction société',
          paragraphs: [
            'Quiconque réduit Pattaya aux clichés nocturnes passe à côté de l’engagement caritatif profondément ancré dans sa communauté internationale à l’approche de Noël. Selon le Pattaya Mail, les membres du Rotary Club Eastern Seaboard et d’autres associations locales ont une fois encore distribué colis alimentaires, fournitures scolaires et cadeaux aux orphelinats et familles vulnérables des environs. Pour de nombreux résidents européens, australiens et américains, ce partage discret fait autant partie du 24 décembre que le sapin au salon.',
            'À quelques kilomètres de là, sur les falaises dominant le golfe de Thaïlande, la haute saison tourne quant à elle à plein régime. D’après The Pattaya News, des adresses historiques comme le Royal Cliff ainsi que les resorts de Wongamat à Jomtien affichent quasiment complet pour les dîners du réveillon et les soirées du Nouvel An. L’air sec et doux ainsi que le retour massif d’une clientèle internationale poussent les hôteliers à revoir leurs prévisions à la hausse.',
            'En cette veille de Noël, glamour balnéaire et solidarité discrète cohabitent harmonieusement sur la côte Est, rappelant que Pattaya recèle bien plus de nuances que ses néons.',
          ],
        },
      ],
    },
    {
      id: 'koh-samui',
      title: 'KOH SAMUI',
      subtitle: 'Politique insulaire, urbanisme, houle dans le golfe et fêtes',
      editionPage: 'Page 6',
      weather: {
        regionKey: 'samui',
        regionName: 'Koh Samui & Koh Phangan (TMD)',
        currentC: 27,
        summary:
          'Une mousson de nord-est active assure à Samui et Phangan une fraîcheur agréable de 27 °C, mais apporte aussi passages nuageux, averses venteuses et vagues de 2 à 3 mètres. Les grands ferries circulent normalement ; les petites embarcations restent à quai.',
        days: [
          { dayLabel: 'Jeu 24 déc.', conditionKey: 'rain', conditionText: 'Averses de mousson, vagues 2–3 m', highC: 27, lowC: 24, rainPct: 45 },
          { dayLabel: 'Ven 25 déc.', conditionKey: 'partly-cloudy', conditionText: 'Venteux, éclaircies et ondées', highC: 28, lowC: 24, rainPct: 35 },
          { dayLabel: 'Sam 26 déc.', conditionKey: 'partly-cloudy', conditionText: 'Plus clément, mer encore agitée', highC: 29, lowC: 24, rainPct: 25 },
        ],
      },
      articles: [
        {
          id: 'samui-1',
          kicker: 'Urbanisme & Scandale',
          headline: '95 000 bahts la nuit malgré un ordre de démolition : le Médiateur somme les autorités de Koh Samui d’agir',
          subheadline:
            'Des inspecteurs découvrent que des villas de luxe mises sous scellés à Bo Phut et Mae Ret restaient louées aux touristes — ultimatum au 25 décembre',
          location: 'Koh Samui',
          byline: 'Par notre rédaction Sud-Thaïlande',
          spanTwoColumns: true,
          photoSlotId: 'photo_samui_pier',
          photoCaption: 'Luxe hors-la-loi : sur les collines escarpées de Koh Samui, la poursuite de la location de villas frappées de démolition déclenche une tempête administrative.',
          pullQuote:
            '« Si un scellé officiel ne tient que jusqu’à la prochaine réservation à 95 000 bahts la nuit, il est temps pour l’État de couper l’eau et l’électricité. »',
          paragraphs: [
            'Une visite d’inspection venue de Bangkok a fait monter la rougeur aux joues des administrations de Koh Samui. Le 23 décembre, des représentants du Bureau du Médiateur thaïlandais (Ombudsman) se sont rendus sur place pour comprendre pourquoi des ordres définitifs de démolition visant des villas illégales sur les hauteurs de Bo Phut et Mae Ret — dont le projet controversé « Ariya Residence » depuis 2019 — restaient lettre morte depuis deux ans. Ce qu’ils ont découvert dépasse l’entendement selon le Bangkok Post et ASEAN Now : malgré l’interdiction d’exploitation et les scellés municipaux, plusieurs villas avaient été rouvertes sans complexe et proposées à la location touristique en ligne.',
            'Loin de modestes bungalows, ces propriétés de grand standing affichaient des tarifs avoisinant 95 000 bahts la nuit, et les registres de l’immigration ont confirmé que des dizaines de vacanciers étrangers y avaient effectivement séjourné. La délégation a mis un terme au ping-pong bureaucratique en donnant aux services locaux jusqu’au 25 décembre pour déposer l’ensemble des dossiers d’exécution prêts à signer sur le bureau du gouverneur de Surat Thani.',
            'La coupure d’électricité et d’eau figure désormais parmi les mesures immédiates envisagées si les exploitants persistent à défier la loi. Les hôteliers respectueux des règles saluent ce sursaut indispensable pour préserver la crédibilité d’une île haut de gamme.',
          ],
        },
        {
          id: 'samui-2',
          kicker: 'Noël sur l’île',
          headline: 'Réveillon animé à Fisherman’s Village et Lamai : marchés nocturnes et resorts tournent à plein régime',
          subheadline:
            'Réseau électrique stable et tables de plage très prisées assurent autour de Bophut et Chaweng une fête de Noël chaleureuse sous les cocotiers',
          location: 'Koh Samui (Bophut / Lamai)',
          byline: 'Par notre rédaction Sud-Thaïlande',
          paragraphs: [
            'Loin des tempêtes juridiques sur les collines, Koh Samui offre en cette veille de Noël son visage le plus accueillant. D’après les bulletins locaux Samui Status et MyKeyThai, le réseau électrique et les infrastructures de l’île fonctionnent avec une parfaite stabilité, permettant aux hôtels, restaurants et boutiques d’aborder sereinement la semaine la plus intense de l’année. L’ambiance culmine le long de la rue piétonne de Fisherman’s Village à Bophut et au marché de nuit de Lamai, où guirlandes, crevettes grillées, mangue au riz gluant et menus festifs se mêlent dans une atmosphère joyeuse.',
            'De nombreux resorts de bord de mer proposent le 24 décembre buffets de gala, concerts acoustiques et spectacles de feu sur le sable — un contraste délicieux pour les visiteurs venus d’un hiver européen maussade. L’aéroport-jardin de Samui et les grands ferries depuis Don Sak tournent à cadence soutenue, confirmant que la haute saison 2026/27 renoue avec les meilleurs crus d’avant-pandémie.',
            'Seuls les retardataires sans réservation dans les adresses prisées devront faire preuve d’un soupçon de patience — bien plus facile à garder par 25 °C au bord de l’eau, une noix de coco fraîche à la main plutôt qu’une pelle à neige.',
          ],
        },
        {
          id: 'samui-3',
          kicker: 'Météo marine & Ferries',
          headline: 'Alerte houle dans le golfe : le TMD appelle les petits bateaux à la prudence entre Samui, Phangan et le continent',
          subheadline:
            'La mousson de nord-est soulève des vagues de 2 à 3 mètres — les grands car-ferries assurent le service, mais les excursions ajustent leurs parcours',
          location: 'Golfe de Thaïlande',
          byline: 'Par notre rédaction Sud-Thaïlande',
          paragraphs: [
            'Le mois de décembre dans le golfe de Thaïlande reste fidèle à sa réputation capricieuse : un rayon de soleil sur Bophut peut céder la place trente minutes plus tard à une rafale de mousson blanchissant la baie d’écume. Selon le dernier bulletin du TMD relayé par Thai PBS World, la mousson de nord-est maintient autour de Koh Samui, Koh Phangan et Koh Tao une houle de 2 à 3 mètres, dépassant parfois ce seuil sous les grains orageux. Les autorités portuaires renouvellent donc leur appel à maintenir les petites embarcations et longtails à quai.',
            'Les voyageurs munis de billets pour les grands ferries n’ont toutefois pas lieu de s’alarmer : les gros car-ferries et catamarans reliant Don Sak à Nathon, Lipa Noi et Thong Sala continuent d’opérer régulièrement, sous réserve d’ajustements horaires ponctuels. En revanche, les sorties snorkeling vers le parc marin d’Ang Thong et les transferts en vedette rapide sur les secteurs exposés subissent plus fréquemment reports ou changements d’itinéraire.',
            'Les habitués conseillent deux réflexes simples : prévoir un remède contre le mal de mer avant la traversée et respecter scrupuleusement les drapeaux rouges sur les plages orientales de Chaweng et Lamai, où les courants de retour ne prennent jamais de vacances.',
          ],
        },
        {
          id: 'samui-4',
          kicker: 'Épilogue à Koh Phangan',
          headline: 'Après la fuite à la nage de 500 mètres à Koh Phangan : les loueurs de scooters renforcent contrats et traceurs GPS',
          subheadline:
            'L’arrestation rocambolesque d’un Japonais de 40 ans au large de Thong Sala pousse les professionnels des îles à mieux sécuriser leurs flottes',
          location: 'Koh Phangan',
          byline: 'Par notre rédaction Sud-Thaïlande',
          paragraphs: [
            'Sur l’île voisine de Koh Phangan, un fait divers hors norme alimente encore les sourires dans les cafés de plage ce 24 décembre. Rattrapé dans une auberge par la police touristique pour le vol du scooter Honda Click loué par une vacancière russe, un ressortissant japonais de 40 ans, Yusuke Nagata, avait choisi de prendre la fuite non pas sur le bitume mais en nageant 500 mètres vers le large. Des volontaires du sauvetage maritime avaient finalement repêché le fugitif épuisé pour le ramener sur la plage de Thong Sala, comme l’avait relaté The Thaiger.',
            'Alors que le suspect affronte désormais la justice thaïlandaise, de nombreux loueurs de Koh Phangan et Koh Samui profitent de cette péripétie pour moderniser leurs pratiques. En pleine frénésie des soirées de décembre, trop de deux-roues sont encore confiés sur simple photo floue de passeport et laissés sans antivol devant les bars. La profession encourage désormais l’équipement en traceurs GPS discrets et des contrats dûment vérifiés.',
            'Côté vacanciers, la prévention reste élémentaire : bloquer la direction, ne jamais oublier la clé sur le contact et photographier son stationnement. Tous les voleurs n’ont pas la sportivité de s’offrir un marathon aquatique sous les yeux de la police.',
          ],
        },
        {
          id: 'samui-5',
          kicker: 'Province de Surat Thani',
          headline: 'Pression sur Surat Thani avant 2027 : pourquoi le béton illégal en colline menace l’avenir de Samui',
          subheadline:
            'Les instances nationales exigent de la province fermeté sur les permis de construire en zone verte et fluidité sécurisée dans les ports de ferries',
          location: 'Surat Thani / Koh Samui',
          byline: 'Par notre rédaction Sud-Thaïlande',
          paragraphs: [
            'Le rappel à l’ordre cinglant du Médiateur à Koh Samui résonne bien au-delà de quelques villas de luxe, jusqu’au siège provincial de Surat Thani. Comme l’analyse le Bangkok Post, autorités provinciales, services d’urbanisme et agences environnementales subissent une pression croissante de Bangkok pour solder enfin des dossiers anciens de constructions sans permis sur les pentes boisées. Chaque épisode pluvieux majeur de ces dernières années a démontré combien le déboisement sauvage sans drainage conforme déclenche vite coulées de boue et routes submergées.',
            'Dans le même temps, Surat Thani profite du retour vigoureux de résidents aisés et d’investisseurs attirés précisément par cet écrin tropical verdoyant. Les défenseurs de l’environnement rappellent ainsi que dynamisme touristique et respect strict du droit de l’urbanisme vont de pair : fermer les yeux sur le béton illégal aujourd’hui revient à scier la branche économique de demain.',
            'Parallèlement, la province mobilise ses équipes pour sécuriser l’afflux de dizaines de milliers de passagers sur les embarcadères de Don Sak et Samui entre Noël et le Nouvel An, clé d’un démarrage réussi pour 2027.',
          ],
        },
      ],
    },
    {
      id: 'koh-chang',
      title: 'KOH CHANG',
      subtitle: 'Trat, Koh Kood, politique frontalière, ferries et vie de plage',
      editionPage: 'Page 7',
      weather: {
        regionKey: 'chang',
        regionName: 'Koh Chang & Trat (TMD)',
        currentC: 31,
        summary:
          'Météo de rêve pour Noël sur l’île de l’Éléphant, Koh Kood et Koh Mak : 31 °C, grand soleil et douce brise d’est offrent plages sèches et excellente visibilité sous-marine pour le snorkeling.',
        days: [
          { dayLabel: 'Jeu 24 déc.', conditionKey: 'sun', conditionText: 'Soleil idéal pour le Bikini Run', highC: 31, lowC: 23, rainPct: 10 },
          { dayLabel: 'Ven 25 déc.', conditionKey: 'sun', conditionText: 'Ciel pur, plages ouest calmes', highC: 31, lowC: 22, rainPct: 10 },
          { dayLabel: 'Sam 26 déc.', conditionKey: 'cool-clear', conditionText: 'Sec et brise agréablement douce', highC: 30, lowC: 21, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'chang-1',
          kicker: 'Politique & Souveraineté',
          headline: '« Koh Kood reste thaïlandaise » : le Premier ministre Anutin écarte toute réouverture hâtive de la frontière à Trat',
          subheadline:
            'Lors de sa tournée en hélicoptère à Ban Hat Lek et sur Koh Kood, le chef du gouvernement coupe court aux rumeurs d’assouplissement immédiat avec le Cambodge',
          location: 'Trat / Koh Kood',
          byline: 'Par notre rédaction politique et Côte Est',
          spanTwoColumns: true,
          photoSlotId: 'photo_chang_bay',
          photoCaption: 'Message souverain au-dessus des eaux turquoise : en visite à Trat et sur Koh Kood, le Premier ministre Anutin a réaffirmé la fermeté de Bangkok.',
          pullQuote:
            '« Koh Kood appartient à la Thaïlande — quelles que soient les lignes tracées sur telle ou telle carte maritime. »',
          paragraphs: [
            'Par un déplacement très remarqué à l’extrême est du royaume juste avant le réveillon, le Premier ministre Anutin Charnvirakul a coupé court aux spéculations sur un revirement rapide à la frontière cambodgienne. Comme le rapportent The Nation et The Star, le chef du gouvernement a d’abord inspecté la zone frontalière de Ban Hat Lek dans le district de Khlong Yai avant de rejoindre en hélicoptère l’île paradisiaque de Koh Kood. Il y a tenu des propos sans équivoque sur le dossier sensible des frontières maritimes dans le golfe : Koh Kood appartient et continuera d’appartenir pleinement à la Thaïlande.',
            'Anutin a également démenti que sa venue à Trat ou ses échanges courtois avec des représentants cambodgiens en marge des funérailles de l’ancien Premier ministre Chavalit Yongchaiyudh annoncent une réouverture imminente des postes frontaliers fermés. Toute future évolution diplomatique ou frontalière, a-t-il souligné le 24 décembre, suivra strictement les voies officielles, les impératifs de sécurité et l’avis des populations locales.',
            'Pour les vacanciers séjournant sur Koh Chang, Koh Kood et Koh Mak, l’essentiel reste fort rassurant : les débats géopolitiques demeurent très loin des criques immaculées. Sous 31 °C et une mer d’huile, l’archipel de Trat profite d’un réveillon parfaitement paisible.',
          ],
        },
        {
          id: 'chang-2',
          kicker: 'Sport & Bonne humeur',
          headline: 'Foulées sur le sable plutôt que vin chaud : le « Koh Chang Bikini Run » anime Kai Bae Beach pour le réveillon',
          subheadline:
            'Le 24 décembre, des centaines de vacanciers et d’insulaires marient bonnet du Père Noël, baskets et tenues de plage dans la joie',
          location: 'Koh Chang (Kai Bae Beach)',
          byline: 'Par notre rédaction Côte Est',
          paragraphs: [
            'Tandis que l’Europe glisse les derniers paquets sous le sapin, Koh Chang cultive une tradition de Noël nettement plus solaire. Comme le rapporte le Bangkok Post, la populaire plage de Kai Bae sert de décor multicolore ce 24 décembre au « Koh Chang Bikini Run 2026 ». Des centaines de touristes internationaux, d’habitants de Bangkok en escapade et d’insulaires souriants lacent leurs baskets au bord de l’eau turquoise, associant bonnets de Noël et tenues d’été pour lancer les fêtes de façon sportive.',
            'Cette course conviviale est devenue pour l’association touristique locale une vitrine charmante de la haute saison, fidèle à l’atmosphère décontractée et familiale de l’île de l’Éléphant. Sur tout le parcours, personnels hôteliers et cafés de plage applaudissent les participants, accueillis à l’arrivée non pas avec des pâtisseries lourdes mais avec pastèque fraîche, noix de coco glacées et musique jusqu’au coucher du soleil.',
            'Pour les restaurateurs de Kai Bae, Klong Prao et White Sand Beach, l’événement donne le coup d’envoi parfait d’un week-end de Noël complet : après quelques kilomètres dans le sable le matin, le barbecue du soir au bord de l’eau a encore meilleure saveur.',
          ],
        },
        {
          id: 'chang-3',
          kicker: 'Économie régionale',
          headline: '100 milliards de bahts de pertes commerciales à la frontière Est : les entreprises de Trat demandent de la visibilité',
          subheadline:
            'La fermeture prolongée des postes avec le Cambodge pèse lourdement sur le marché de Ban Hat Lek et la logistique — Anutin promet d’écouter les habitants',
          location: 'Trat (Khlong Yai)',
          byline: 'Par notre rédaction économique',
          paragraphs: [
            'Derrière la carte postale insulaire de Trat se cache sur le continent une réalité économique beaucoup plus âpre. Comme le rapportent le Bangkok Post et Thai PBS World à l’occasion de la visite du Premier ministre Anutin, le maintien de la fermeture des postes frontaliers avec le Cambodge représente pour le royaume un manque à gagner commercial estimé à près de 100 milliards de bahts par an. Le choc est particulièrement visible au marché frontalier historique de Ban Hat Lek, dans le district de Khlong Yai, où commerçants et transporteurs font face depuis des mois à des rideaux baissés et des allées clairsemées.',
            'Les représentants patronaux locaux ont profité de la venue du chef du gouvernement pour alerter sur la fragilisation de l’emploi, de la logistique halieutique et du petit commerce transfrontalier. Tout en reconnaissant la priorité absolue accordée à la souveraineté et à la sécurité, ils réclament des aides transitoires ou un cap plus clair. Anutin a reconnu ces difficultés et assuré que la voix des riverains pèsera dans toute décision future.',
            'Ce contraste souligne aussi le rôle d’amortisseur vital joué par le tourisme insulaire : les hôtels pleins de Koh Chang, Koh Mak et Koh Kood compensent une partie du manque à gagner, sans pouvoir remplacer entièrement le fret terrestre de Khlong Yai.',
          ],
        },
        {
          id: 'chang-4',
          kicker: 'Voyages & Ferries',
          headline: 'Ferries complets vers Koh Chang, Koh Kood et Koh Mak : plus de 90 % d’occupation hôtelière pour Noël',
          subheadline:
            'Affluence record aux embarcadères de Laem Ngop et Laem Sok — les automobilistes ont tout intérêt à arriver dès le matin pour traverser sereinement',
          location: 'Trat / Laem Ngop',
          byline: 'Par notre rédaction Côte Est',
          paragraphs: [
            'L’archipel de Trat retrouve en ce Noël 2026 une ferveur digne de ses meilleures années d’avant-crise. D’après les professionnels locaux, le taux d’occupation des hôtels sur Koh Chang, Koh Kood et Koh Mak dépasse solidement la barre des 90 % sur toute la semaine festive. Aux terminaux de car-ferries de Laem Ngop comme à l’embarcadère rapide de Laem Sok, voitures familiales, minivans et autocars affluent dès l’aube, poussant les compagnies maritimes à ajouter des rotations supplémentaires pour fluidifier les embarquements.',
            'L’un des atouts majeurs de l’archipel reste son accès aisé en voiture depuis Bangkok, d’autant plus attractif que les billets d’avion vers le Sud ont grimpé pendant les vacances. Les familles de la capitale apprécient ce trajet de quatre à cinq heures à travers les vergers tropicaux, troquant la pollution urbaine contre eau limpide et forêt primaire. Entre le 24 et le 31 décembre, mieux vaut toutefois rejoindre Laem Ngop en matinée et éviter les derniers bateaux du soir pour le retour du Nouvel An.',
            'Une fois sur les îles, l’étendue des plages absorbe remarquablement la foule : entre l’énergie de White Sand Beach et les pontons paisibles de Koh Mak, chacun trouve encore son hamac au calme.',
          ],
        },
        {
          id: 'chang-5',
          kicker: 'Littoral & Nature',
          headline: 'Érosion côtière et drapeaux rouges : Trat veille sur l’équilibre fragile entre plages de rêve et vents d’hiver',
          subheadline:
            'Après l’inspection de zones érodées et de brise-lames dans la province, les experts plaident pour une gestion douce du littoral et le respect des consignes de baignade',
          location: 'Trat / Koh Chang',
          byline: 'Par notre rédaction environnement',
          paragraphs: [
            'Au-delà des dossiers frontaliers, la tournée ministérielle à Trat a aussi mis en lumière des préoccupations très concrètes liées à la sauvegarde du littoral. Selon The Nation, des responsables ont réexaminé plusieurs segments de plage fragilisés par l’érosion côtière et les perturbations de courants provoquées par des brise-lames voisins. Les spécialistes marins préviennent depuis longtemps que des ouvrages en dur mal coordonnés perturbent le transit naturel du sable et peuvent grignoter des plages entières en quelques moussons.',
            'En parallèle, les gardes du parc national et les sauveteurs de Koh Chang surveillent attentivement l’évolution de la mer. Si la côte ouest reste calme et propice à la baignade autour du réveillon, un renforcement du vent de nord-est peut vite générer des courants imprévisibles dans les baies exposées et les sites de snorkeling au large, rendant essentiel le respect des drapeaux de plage.',
            'Pour une province dont le trésor premier réside dans sa jungle préservée, ses récifs coralliens et ses anses naturelles, cette vigilance est la meilleure garantie de rester l’alternative apaisée aux grands pôles bétonnés.',
          ],
        },
      ],
    },
    {
      id: 'phuket',
      title: 'PHUKET',
      subtitle: 'Côte d’Andaman, sécurité, environnement et haute saison de Noël',
      editionPage: 'Page 8',
      weather: {
        regionKey: 'phuket',
        regionName: 'Phuket & Côte d’Andaman (TMD)',
        currentC: 32,
        summary:
          'Noël chaud et lumineux à 32 °C sous un ciel clément ponctué de rares ondées brèves. La mer d’Andaman reste nettement plus calme que le golfe, offrant des conditions idéales à Kata, Karon et Laguna.',
        days: [
          { dayLabel: 'Jeu 24 déc.', conditionKey: 'partly-cloudy', conditionText: 'Lumineux, 20 % brèves averses', highC: 32, lowC: 25, rainPct: 20 },
          { dayLabel: 'Ven 25 déc.', conditionKey: 'sun', conditionText: 'Grand soleil et brise tiède', highC: 33, lowC: 25, rainPct: 15 },
          { dayLabel: 'Sam 26 déc.', conditionKey: 'sun', conditionText: 'Mer calme, chaud et ensoleillé', highC: 32, lowC: 24, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'phuket-1',
          kicker: 'Disparition à Kata Beach',
          headline: 'La police touristique recherche une Américaine disparue à Kata Beach — appel à témoins urgent à Phuket',
          subheadline:
            'Plus aucune nouvelle de Gia Angelique Bonilla, 27 ans, depuis le 22 décembre — amis et enquêteurs mobilisent hôtels et habitants de l’île',
          location: 'Phuket (Kata Beach)',
          byline: 'Par notre rédaction Andaman',
          spanTwoColumns: true,
          photoSlotId: 'photo_phuket_traffic',
          photoCaption: 'Recherches en pleine haute saison : autour de Kata Beach, la police touristique de Phuket visionne les caméras et sollicite le moindre témoignage.',
          pullQuote:
            '« En cette semaine de Noël très animée, chaque détail observé compte — la ligne 1155 de la police touristique répond 24 heures sur 24. »',
          paragraphs: [
            'Au cœur de l’effervescence festive de Phuket, des recherches urgentes ont été lancées pour retrouver une vacancière portée disparue. Selon The Nation, la police touristique de l’île a diffusé un appel à témoins public concernant Gia Angelique Bonilla, une ressortissante américaine de 27 ans. La jeune femme a été vue pour la dernière fois le 22 décembre dans le secteur très fréquenté de Kata Beach avant que tout contact ne soit rompu. Très inquiets pour sa sécurité et son bien-être psychologique, ses amis ont alerté les autorités et relayé l’avis de recherche sur les réseaux sociaux.',
            'Les enquêteurs de la police touristique et du commissariat de Karon passent méthodiquement au crible les enregistrements des caméras publiques et hôtelières autour de Kata, Karon et des accès aux plages. Les hôtels, maisons d’hôtes, cliniques, loueurs de scooters et chauffeurs de taxi ont également reçu son signalement. Dans une station balnéaire aussi animée, l’observation d’un employé de café ou d’un passant peut s’avérer décisive.',
            'Les autorités prient toute personne ayant aperçu Gia Angelique Bonilla depuis le 22 décembre ou détenant un indice de composer immédiatement le numéro national multilingue 1155 de la police touristique. Habitants et visiteurs espèrent tous en ce réveillon un dénouement rapide et heureux.',
          ],
        },
        {
          id: 'phuket-2',
          kicker: 'Environnement & Plages',
          headline: 'Eaux usées noires sur Bang Tao Beach : la commune de Cherng Talay invoque les pluies diluviennes',
          subheadline:
            'Le responsable local Manoch Phanchalad pointe des canaux de drainage saturés, tandis que la critique enfle face au retard des réseaux d’assainissement',
          location: 'Phuket (Bang Tao)',
          byline: 'Par notre rédaction Andaman',
          paragraphs: [
            'Sur l’une des plages les plus huppées et prisées de Phuket, des coulées d’eau noirâtre traversant le sable clair jusqu’à la mer d’Andaman ont suscité une vive colère juste avant Noël. Après la diffusion virale de photos et vidéos de l’incident à Bang Tao Beach, la municipalité a dû réagir sans délai. Comme le rapporte The Phuket News, le chef de l’administration locale de Cherng Talay (OrBorTor), Manoch Phanchalad, a expliqué que de fortes averses récentes avaient saturé les canaux de drainage, entraînant vers le rivage sédiments sombres et eaux stagnantes accumulées.',
            'Si la commune insiste sur un débordement d’origine météorologique et promet des ajustements techniques, associations écologistes et baigneurs restent largement sceptiques. Bang Tao et Cherng Talay connaissent depuis des années une frénésie immobilière faite de résidences luxueuses, de beach clubs et d’hôtels cinq étoiles, sans que les stations d’épuration et réseaux d’évacuation ne suivent la cadence. Au moindre gros grain tropical, l’addition d’années de retard s’étale sans fard devant les transats.',
            'Restaurateurs et hôteliers de la baie réclament enfin des bassins de rétention et des équipements de traitement durables : à 15 000 bahts la nuit, le client s’attend légitimement à une mer turquoise plutôt qu’à une démonstration des limites de la tuyauterie locale.',
          ],
        },
        {
          id: 'phuket-3',
          kicker: 'Politique insulaire',
          headline: 'L’ex-gouverneur Chotnarin contre-attaque en justice : plaintes en diffamation contre un député et des pages Facebook',
          subheadline:
            'Après sa mutation soudaine à Bangkok, l’ancien chef de province défend son bilan et invoque la loi sur la cybercriminalité',
          location: 'Phuket',
          byline: 'Par notre rédaction politique et Andaman',
          paragraphs: [
            'La mutation surprise du gouverneur de Phuket, Chotnarin Kerdsom, décidée par le ministère de l’Intérieur, est loin de s’être éteinte dans la trêve des confiseurs. Comme le rapportent The Phuket News et The Thaiger, le haut fonctionnaire muté à Bangkok a décidé de répliquer sur le terrain judiciaire. Par l’intermédiaire de son avocat, il a déposé des plaintes pénales pour diffamation et violation de la loi sur la criminalité informatique contre un député local ainsi que plusieurs pages Facebook, accusés d’avoir diffusé des allégations fausses et attentatoires à son honneur.',
            'Chotnarin a vigoureusement défendu son action à la tête de la province et rejeté toute insinuation reliant son transfert à un manque d’efficacité ou à une faute. Dans une province au poids économique aussi stratégique que Phuket, les intérêts immobiliers, touristiques et partisans s’entrechoquent durement, amplifiés sans pitié par les réseaux sociaux. En saisissant la justice, l’ancien gouverneur montre qu’il refuse de laisser ses détracteurs écrire seuls le bilan de son mandat.',
            'Les milieux d’affaires locaux espèrent pour leur part que cette transition administrative ne ralentira pas les dossiers urgents — embouteillages chroniques et sociétés écrans — en pleine saison record.',
          ],
        },
        {
          id: 'phuket-4',
          kicker: 'Police & Sécurité',
          headline: 'Électrocution mortelle à Kamala, sortie de route à Patong Hill et don de 60 000 bahts pour « Phuket Eye »',
          subheadline:
            '24 heures chargées sur l’île : drame sur un lieu de travail, fausse alerte après une vidéo virale à Wichit et soutien chinois au réseau de vidéosurveillance',
          location: 'Phuket (Kamala / Patong)',
          byline: 'Par notre rédaction Andaman',
          paragraphs: [
            'Les dernières vingt-quatre heures n’ont laissé aucun répit aux policiers et secouristes de Phuket. Comme le relate The Phuket News, un ouvrier birman de 47 ans est décédé le 23 décembre dans un hôtel de Kamala d’une électrocution présumée alors qu’il nettoyait les feuilles d’un réservoir d’eau ; une enquête examine la conformité électrique de l’installation. Sur la route sinueuse et redoutée de Patong Hill près du temple du Tigre, une sortie de route à moto a blessé deux femmes transportées à l’hôpital. Bonne nouvelle toutefois à Wichit : une vidéo virale montrant un chauffeur de van quittant une villa avec une vacancière philippine, qui avait fait craindre un enlèvement, s’est révélée après enquête policière être une aide tout à fait bénigne.',
            'En parallèle, le programme public de vidéosurveillance « Phuket Eye » a reçu un appui financier notable : l’ambassadeur de Chine en Thaïlande, Zhang Jianwei, a remis un don de 60 000 bahts lors d’une rencontre avec les associations thaïlando-chinoises de l’île afin de renforcer ce réseau précieux pour la sécurité des visiteurs.',
            'Entre accident tragique, virages piégeux et caméras connectées, ces faits divers rappellent le travail incessant accompli par les équipes de terrain derrière la carte postale.',
          ],
        },
        {
          id: 'phuket-5',
          kicker: 'Solidarité & Festivités',
          headline: 'Cagnotte de 60 000 livres pour un Écossais dans le coma et « Christmas Beach Fest » à Laguna',
          subheadline:
            'Des amis mobilisés pour financer des soins intensifs après un grave accident, tandis que la côte ouest célèbre le réveillon en musique sous les étoiles',
          location: 'Phuket (Laguna)',
          byline: 'Par notre rédaction société et Andaman',
          paragraphs: [
            'Un appel à la solidarité poignant rappelle cette semaine combien la frontière entre vacances de rêve et urgence médicale peut être mince. Selon The Thaiger, les proches d’un touriste écossais victime d’un grave accident à Phuket ont lancé une collecte de fonds visant 60 000 livres sterling (environ 2,6 millions de bahts). Souffrant d’un traumatisme crânien sévère et plongé dans le coma, le patient nécessite des soins intensifs coûteux ainsi qu’un éventuel rapatriement sanitaire. Consulats et assureurs insistent à nouveau : ne jamais partir en Thaïlande sans assurance santé complète couvrant les deux-roues et le rapatriement.',
            'Au même moment, la côte ouest ensoleillée vit au rythme des célébrations de Noël pour des dizaines de milliers d’estivants. D’après Time Out, le domaine balnéaire de Laguna accueille notamment le « Christmas Beach Fest », mêlant concerts live, gastronomie de plage et animations familiales dans une douce soirée tropicale, tandis que Patong, Surin et Phuket Old Town vibrent tard dans la nuit.',
            'Émotion et allégresse se côtoient ainsi à Phuket en ce réveillon, unies par un même vœu : que les fêtes se déroulent en toute sécurité pour chacun.',
          ],
        },
      ],
    },
    {
      id: 'chiang-mai',
      title: 'CHIANG MAI',
      subtitle: 'Nord de la Thaïlande, givre des sommets, écologie et vie urbaine',
      editionPage: 'Page 9',
      weather: {
        regionKey: 'chiang-mai',
        regionName: 'Chiang Mai & Nord (TMD)',
        currentC: 27,
        summary:
          'Hiver de carte postale dans le Nord : au matin du 24 décembre, la température au sol sur le Doi Inthanon a chuté à −1 °C avec un véritable givre (5 °C dans l’air). Dans la vallée de Chiang Mai, temps limpide de 16 à 29 °C avant la nouvelle poussée froide du 27 décembre.',
        days: [
          { dayLabel: 'Jeu 24 déc.', conditionKey: 'cool-clear', conditionText: 'Givre −1 °C au sommet, vallée fraîche', highC: 29, lowC: 16, rainPct: 0 },
          { dayLabel: 'Ven 25 déc.', conditionKey: 'cool-clear', conditionText: 'Sec et ciel limpide de Noël', highC: 28, lowC: 15, rainPct: 0 },
          { dayLabel: 'Sam 26 déc.', conditionKey: 'cool-clear', conditionText: 'Matin frais, coup de froid proche', highC: 28, lowC: 14, rainPct: 0 },
        ],
      },
      articles: [
        {
          id: 'cm-1',
          kicker: 'Merveille hivernale du Nord',
          headline: 'Moins un degré au sol : le deuxième givre de la saison enchante le sommet du Doi Inthanon pour le réveillon',
          subheadline:
            'Par 5 °C dans l’air, le « Moei Khap » blanchit les prairies d’altitude dès l’aube du 24 décembre — des milliers de visiteurs affluent vers le parc national',
          location: 'Chiang Mai (Doi Inthanon)',
          byline: 'Par notre rédaction Nord-Thaïlande',
          spanTwoColumns: true,
          photoSlotId: 'photo_cm_doitung',
          photoCaption: 'Noël blanc sur le toit de la Thaïlande : un degré sous zéro au ras de l’herbe a paré les prés du Doi Inthanon de cristaux scintillants.',
          pullQuote:
            '« Inutile de voler jusqu’aux Alpes pour goûter au gel : le plus haut sommet de Thaïlande offre des brins d’herbe givrés gratuits le matin du réveillon. »',
          paragraphs: [
            'Pile à l’heure pour le 24 décembre, le nord de la Thaïlande a offert aux voyageurs une touche authentique de Noël blanc — tout du moins sur les prairies du plus haut sommet du royaume. Comme le rapporte The Nation, le parc national de Doi Inthanon a enregistré jeudi matin le deuxième épisode de givre (« Moei Khap ») de la saison hivernale. Tandis que l’air descendait à un vif 5 °C, la température au niveau de l’herbe a plongé jusqu’à −1 °C, recouvrant en quelques minutes pelouses, rambardes en bois et toits de voitures de fins cristaux blancs sous un ciel azur sans nuage.',
            'Pour les familles thaïlandaises venues de Bangkok ou du Sud, ce phénomène rare constitue l’apogée de l’année. Dès avant l’aube, les voitures remplies de visiteurs emmitouflés dans des doudounes colorées, bonnets de laine et moufles ont convergé vers le belvédère de Kew Mae Pan pour admirer le lever du soleil sur une mer de nuages immaculée — offrant aux rares Européens en pull léger un spectacle aussi joyeux qu’attendrissant.',
            'Avec la nouvelle vague froide attendue dès le 27 décembre, les gardes du parc anticipent encore plusieurs matins givrés autour du Nouvel An. Mieux vaut partir tôt, vérifier ses freins avant la descente et glisser une vraie veste dans le sac : à 2 565 mètres d’altitude, même les touristes en tongs les plus bravaches capitulent vite.',
          ],
        },
        {
          id: 'cm-2',
          kicker: 'Environnement & Rivières',
          headline: 'Consultations pour les rivières Kok, Sai et Ruak : le Nord veut classer les cours d’eau pollués en zones de contrôle',
          subheadline:
            'Les autorités environnementales de Chiang Mai lancent des auditions publiques face aux taux de métaux lourds et d’arsenic liés à des mines au Myanmar voisin',
          location: 'Chiang Mai / Chiang Rai',
          byline: 'Par notre rédaction Nord-Thaïlande',
          paragraphs: [
            'Derrière l’idylle hivernale du Nord couve une menace écologique majeure qui entre désormais dans une phase juridique décisive. Selon les autorités régionales et The Thaiger, le bureau des ressources naturelles et de l’environnement de Chiang Mai a ouvert des auditions publiques en vue de classer officiellement en zones de contrôle de la pollution les secteurs à risque des rivières Kok, Sai et Ruak. En cause : des inquiétudes persistantes sur la présence de métaux lourds et d’arsenic, que scientifiques et riverains relient à des activités minières peu encadrées en amont dans le nord du Myanmar.',
            'Ce statut formel doterait Chiang Mai et Chiang Rai de moyens légaux et financiers nettement renforcés pour multiplier les analyses en laboratoire, déployer des mesures de protection de l’eau potable et de l’irrigation agricole, et appuyer la diplomatie de Bangkok auprès des pays voisins. Agriculteurs, pêcheurs et villages riverains ont réclamé lors des débats une transparence totale sur chaque série de relevés ainsi que des solutions d’irrigation sûres.',
            'Pour une région fière de son agriculture de qualité et de son écotourisme, l’heure n’est plus aux reports : des rivières saines ne naissent pas de slogans mais de mesures scientifiques rigoureuses et d’une coopération transfrontalière ferme.',
          ],
        },
        {
          id: 'cm-3',
          kicker: 'Smog & Enquête agricole',
          headline: 'Du maïs pour la viande, de la fumée pour la ville : une enquête éclaire les chaînes cachées derrière le smog de Chiang Mai',
          subheadline:
            'Un rapport de Mongabay montre comment la culture sur brûlis du maïs fourrager en montagne alimente les grands groupes de la filière viande',
          location: 'Chiang Mai',
          byline: 'Par notre rédaction environnement',
          paragraphs: [
            'Chiang Mai respire encore un air hivernal délicieux, mais à quelques semaines seulement de la redoutée saison des brûlis, une enquête fouillée vient rappeler de gênantes réalités. Publié le 23 décembre par la plateforme environnementale Mongabay, le dossier décortique les chaînes d’approvisionnement agricoles tapies derrière la crise annuelle des fumées du Nord. Au cœur du mécanisme figure la culture extensive de maïs fourrager sur des versants escarpés, où les résidus de récolte restent massivement brûlés par économie avant les semailles suivantes.',
            'Les auteurs soulignent qu’il serait trop facile de rejeter toute la faute sur de petits paysans étranglés par l’endettement et la pression sur les prix. D’immenses volumes de ce maïs de montagne rejoignent par l’intermédiaire de courtiers l’industrie de l’alimentation animale et de la viande de grands conglomérats, souvent sans traçabilité garantissant l’absence de brûlis. Les économistes environnementaux plaident donc, au-delà des interdictions de feu, pour une traçabilité obligatoire, des prix d’achat équitables pour le maïs sans fumée et des machines abordables transformant les résidus en biomasse.',
            'Pour les habitants, hôteliers et expatriés de Chiang Mai, l’avertissement est clair avant le printemps 2027 : tant que le feu coûtera moins cher que la récolte propre, la lutte pour un ciel pur restera un éternel recommencement.',
          ],
        },
        {
          id: 'cm-4',
          kicker: 'Insolite en vieille ville',
          headline: 'Client insolite dans les bars à nouilles : un étranger mange à répétition les restes d’autres tables à Chiang Mai',
          subheadline:
            'Une chaîne locale de soupes demande conseil aux autorités après plusieurs épisodes déroutants — les réseaux hésitent entre compassion et stupéfaction',
          location: 'Chiang Mai',
          byline: 'Par notre rédaction Nord-Thaïlande',
          paragraphs: [
            'La scène gastronomique vibrante de Chiang Mai a vu passer bien des voyageurs excentriques, mais l’épisode rapporté le 24 décembre par Khaosod English a laissé même les serveurs les plus aguerris sans voix. Dans plusieurs établissements d’une chaîne locale appréciée de soupes de nouilles, un étranger est entré à maintes reprises pour se diriger droit vers des tables tout juste libérées et finir paisiblement les nouilles et le bouillon laissés dans les bols d’inconnus, avant de repartir avant que le personnel ne sache comment intervenir poliment.',
            'Devant la répétition de la scène dans plusieurs succursales et la gêne compréhensible des autres convives, les gérants ont sollicité via la presse et les autorités locales un avis sur la manière la plus digne et humaine de gérer la situation. Derrière cet acte déconcertant peuvent en effet se cacher une détresse financière réelle ou une fragilité psychologique autant qu’une avarice extrême. Sur les forums thaïlandais, les réactions ont oscillé entre appels à une aide consulaire et plaisanteries ironiques sur le « backpacking extrême ».',
            'L’affaire illustre une fois encore la remarquable patience thaïlandaise : plutôt que de recourir à la brutalité, les restaurateurs ont cherché conseil auprès des services sociaux. Dans une capitale mondiale de la cuisine de rue, personne ne devrait manger les restes d’autrui — un bol fumant de khao soi tout neuf coûte à peine cinquante bahts.',
          ],
        },
        {
          id: 'cm-5',
          kicker: 'Urbanisme & Tourisme du Nord',
          headline: 'Câbles enterrés à Nimman et nouveau pavillon royal à Chiang Rai : le Nord se met sur son trente-et-un pour 2027',
          subheadline:
            'Entre chantiers passagers dans le quartier branché, nouveaux cafés de spécialité et inauguration culturelle chez le voisin Chiang Rai, la saison bat son plein',
          location: 'Chiang Mai / Chiang Rai',
          byline: 'Par notre rédaction Nord-Thaïlande',
          paragraphs: [
            'Se promener en cette fin décembre dans le quartier branché de Nimmanhaemin à Chiang Mai révèle le double rythme d’une ville en pleine transformation. Selon le Chiang Mai Brief et les chroniques locales, les nouveaux cafés de spécialité, marchés artisanaux et concerts en plein air fleurissent à la faveur de la saison fraîche, tandis que se poursuit le vaste chantier d’enfouissement des célèbres enchevêtrements aériens de câbles électriques et Internet. Si quelques trottoirs restent temporairement rétrécis, les tronçons déjà achevés offrent enfin une vue dégagée sur le ciel bleu, les arbres et la silhouette du Doi Suthep.',
            'Un peu plus au nord, la province voisine de Chiang Rai célèbre également un nouvel attrait culturel juste avant le Nouvel An : l’inauguration solennelle d’un pavillon mémoriel dédié au Prince-Père de la médecine moderne thaïlandaise et à la Princesse-Mère, dans le prolongement des célèbres projets royaux de Doi Tung. Les professionnels du tourisme tablent déjà sur des milliers de visiteurs thaïlandais supplémentaires entre Noël et le 1er janvier.',
            'Avec un air sec, des après-midi sous les 30 °C et des marchés nocturnes créatifs, Chiang Mai et Chiang Rai rayonnent — tandis que les fameux nœuds de câbles noirs entreront bientôt au musée des souvenirs.',
          ],
        },
      ],
    },
    {
      id: 'isaan',
      title: 'ISAAN',
      subtitle: 'Nord-Est, autoroute M6, sécurité, vague de froid et grands événements',
      editionPage: 'Page 10',
      weather: {
        regionKey: 'isaan',
        regionName: 'Isaan / Nord-Est (TMD)',
        currentC: 27,
        summary:
          'Une brise hivernale sèche et fraîche souffle sur le Nord-Est avec 14 à 15 °C au petit matin. Dès le 27 décembre, le front froid chinois frappera l’Isaan de plein fouet : le TMD prévoit une chute marquée de 3 à 7 °C.',
        days: [
          { dayLabel: 'Jeu 24 déc.', conditionKey: 'cool-clear', conditionText: 'Sec et frais, ciel limpide', highC: 28, lowC: 15, rainPct: 0 },
          { dayLabel: 'Ven 25 déc.', conditionKey: 'cool-clear', conditionText: 'Ensoleillé, nuits fraîches', highC: 28, lowC: 14, rainPct: 0 },
          { dayLabel: 'Sam 26 déc.', conditionKey: 'cool-clear', conditionText: 'Venteux, −3 à −7 °C dès le 27', highC: 26, lowC: 13, rainPct: 0 },
        ],
      },
      articles: [
        {
          id: 'isaan-1',
          kicker: 'Jalon routier',
          headline: '196 kilomètres gratuits dès le 25 décembre : l’autoroute M6 vers Korat ouvre 24h/24 et sans péage',
          subheadline:
            'Le département des routes DOH libère l’intégralité du tracé de Bang Pa-in à Nakhon Ratchasima afin de briser les embouteillages historiques de Mittraphap Road',
          location: 'Nakhon Ratchasima (Korat)',
          byline: 'Par notre rédaction Isaan',
          spanTwoColumns: true,
          photoSlotId: 'photo_isaan_expo',
          photoCaption: 'Soulagement pour des millions de familles : le spectaculaire viaduc de la M6 longeant le réservoir de Lam Takhong ouvre gratuitement dès le 25 décembre.',
          pullQuote:
            '« Quiconque a déjà rampé huit heures sur Mittraphap Road célébrera à juste titre cette M6 de 196 kilomètres comme le plus beau cadeau de Noël du Nord-Est. »',
          paragraphs: [
            'Pour les millions de familles quittant le Grand Bangkok vers leurs provinces natales du Nord-Est pour le Nouvel An, la nouvelle résonne mieux que n’importe quel chant de Noël. Comme l’annoncent The Nation et The Thaiger, le Département des routes (DOH) ouvre à compter du 25 décembre 2026 la totalité des 196 kilomètres de la nouvelle autoroute interurbaine M6 entre Bang Pa-in et Nakhon Ratchasima (Korat), 24 heures sur 24 et entièrement sans péage. Cette mise en service intégrale pour les fêtes vise à désengorger enfin le célèbre goulot d’étranglement de Mittraphap Road (Route 2) dans les collines de Pak Chong.',
            'Le joyau du parcours demeure le viaduc vertigineux longeant le lac de retenue de Lam Takhong, offrant un panorama spectaculaire sur l’eau, les éoliennes et les crêtes verdoyantes digne d’une autoroute alpine. Les autorités ont aménagé aires de repos temporaires, sanitaires, dépanneuses et radars, tout en exhortant fermement les automobilistes à ne pas s’arrêter sur la bande d’arrêt d’urgence pour prendre des selfies face au réservoir — une habitude qui avait provoqué plusieurs frayeurs lors des ouvertures partielles précédentes.',
            'Pour l’économie, le tourisme et les retrouvailles familiales de tout l’Isaan, cette ouverture continue marque un tournant concret : Korat se rapproche de la capitale et le riz gluant fumant chez les grands-parents arrivera enfin chaud sur la table.',
          ],
        },
        {
          id: 'isaan-2',
          kicker: 'Deuil à Korat',
          headline: 'Émotion à Korat : le policier de la route grièvement blessé par balle, le lieutenant Wutthi, succombe à ses blessures',
          subheadline:
            'Six jours après les tirs lors d’un contrôle d’alcoolémie, l’officier meurt à l’hôpital — le suspect, un ancien ranger, est déjà écroué',
          location: 'Nakhon Ratchasima',
          byline: 'Par notre rédaction Isaan',
          paragraphs: [
            'Une profonde tristesse enveloppe la police et les habitants de Nakhon Ratchasima en ce 24 décembre. Selon Khaosod English, le lieutenant de police Wutthi Yayiram est décédé jeudi à l’hôpital des suites de ses graves blessures par balle. L’officier dévoué avait lutté six jours en soins intensifs après avoir été atteint de trois balles à bout portant le 18 décembre alors qu’il menait un contrôle d’alcoolémie de routine en bord de route. Collègues, supérieurs et citoyens ont rendu un hommage appuyé à son sens du devoir.',
            'Le tireur présumé — présenté par les enquêteurs comme un ancien ranger paramilitaire — avait été interpellé quelques heures après l’attaque. À la suite du décès du policier, les chefs d’accusation sont requalifiés en meurtre d’un agent public dans l’exercice de ses fonctions. Le drame relance partout dans le royaume le débat sur l’équipement de protection aux barrages nocturnes et sur la prolifération d’armes à feu.',
            'À l’heure où des milliers de policiers prennent leur poste contre l’alcool au volant pour les fêtes, le destin du lieutenant Wutthi rappelle le courage discret de ceux qui veillent pour que les autres rentrent sains et saufs.',
          ],
        },
        {
          id: 'isaan-3',
          kicker: 'Faits divers à Korat',
          headline: 'L’appel déchirant d’une mère : traque du meurtrier de l’étudiante de 20 ans « Nong Ice » à Korat',
          subheadline:
            'Une semaine après le crime brutal du 17 décembre, la famille sollicite publiquement tout témoignage tandis que la police resserre l’enquête',
          location: 'Nakhon Ratchasima',
          byline: 'Par notre rédaction Isaan',
          paragraphs: [
            'Un second drame familial tient en haleine la population de Nakhon Ratchasima ce jeudi. Comme le rapporte Khaosod English, la mère de « Nong Ice », une étudiante en lycée professionnel âgée de 20 ans, a lancé le 24 décembre un appel public poignant aux enquêteurs et aux voisins afin d’obtenir enfin justice une semaine après le meurtre brutal de sa fille. La jeune femme avait été retrouvée sans vie à son domicile le 17 décembre dans des circonstances ayant bouleversé tout le quartier.',
            'Les enquêteurs provinciaux poursuivent l’exploitation des traces scientifiques, relevés téléphoniques et caméras de surveillance des rues voisines, après avoir déjà auditionné de nombreuses connaissances de la victime. Aucune arrestation n’ayant encore été annoncée, l’attente devient insoutenable pour les proches à l’approche des fêtes. La mère supplie quiconque aurait remarqué un véhicule ou un comportement suspect le 17 décembre de briser le silence.',
            'À Korat, la solidarité citoyenne grandit autour de la famille endeuillée, avec l’espoir partagé que la police parvienne rapidement à traduire le coupable devant les juges.',
          ],
        },
        {
          id: 'isaan-4',
          kicker: 'Vague de froid au Nord-Est',
          headline: 'Jusqu’à sept degrés de moins dès le 27 décembre : l’Isaan face au plus fort coup de froid de la semaine',
          subheadline:
            'Le TMD alerte les provinces de Loei à Ubon Ratchathani sur le vent glacial, la sécheresse de l’air et les risques d’incendie — les restaurants moo krata se réjouissent',
          location: 'Khon Kaen / Udon Thani',
          byline: 'Par notre rédaction Isaan',
          paragraphs: [
            'Aucune région du royaume ne ressent aussi franchement l’hiver thaïlandais que le vaste plateau de l’Isaan — et dès le lendemain de Noël, la nature accentue encore le contraste. Selon Thai PBS World citant le Département météorologique (TMD), un puissant anticyclone chinois balaiera directement le Nord-Est du 27 au 30 décembre, faisant chuter le thermomètre de 3 à 7 °C sous un vent sec de nord-est. Sur les hauteurs de Loei et Phu Kradueng, les minimales matinales devraient repasser sous les dix degrés, tandis que Korat, Khon Kaen et Udon Thani s’éveilleront par 11 à 13 °C.',
            'Les autorités sanitaires appellent à protéger les seniors et les enfants du froid nocturne et rappellent les risques accrus d’incendie dans l’air très sec, autour des feux de camp villageois comme des rizières moissonnées. En revanche, les marchés du soir et barbecues de table moo krata jubilent : rien n’ouvre davantage l’appétit pour un grill fumant qu’une soirée limpide sous les 15 °C.',
            'Les voyageurs empruntant la nouvelle M6 vers l’Isaan feraient donc bien de glisser un gros pull et des chaussettes chaudes à côté des cadeaux : la nuit sur une terrasse carrelée du Nord-Est, les clichés tropicaux s’évaporent en un clin d’œil.',
          ],
        },
        {
          id: 'isaan-5',
          kicker: 'Économie, Salons & Culture',
          headline: 'The Mall Korat reste ouvert et l’Expo horticole d’Udon Thani se modernise : vent favorable pour le Nord-Est',
          subheadline:
            'Le géant commercial balaie les rumeurs de fermeture à Korat, Udon Thani améliore l’accueil de son exposition jusqu’en mars et la TAT met en avant Khon Kaen',
          location: 'Korat / Udon Thani / Khon Kaen',
          byline: 'Par notre rédaction Isaan',
          paragraphs: [
            'Pour clore l’année, le Nord-Est enregistre une série réjouissante de bonnes nouvelles économiques et culturelles. À Nakhon Ratchasima, le groupe The Mall a apporté, selon Der Farang, un grand soulagement aux salariés, locataires et clients : contrairement aux rumeurs persistantes, « The Mall Korat » restera bel et bien ouvert normalement au-delà de janvier 2027 pendant la poursuite constructive des discussions sur le bail. Des fêtes hivernales comme le festival de Sung Noen et de nouveaux passages souterrains routiers soutiennent parallèlement le commerce provincial.',
            'Plus au nord, l’Exposition internationale d’horticulture d’Udon Thani (du 1er novembre 2026 au 14 mars 2027) s’impose comme un puissant aimant touristique. Tenant compte des premiers retours du public, les organisateurs ont rapidement amélioré les navettes internes, la signalétique et les espaces de détente pour rendre les visites familiales des fêtes encore plus fluides.',
            'Cette dynamique est renforcée par la campagne de la TAT valorisant Khon Kaen aux côtés du site UNESCO de Ban Chiang comme destination authentique hors des sentiers battus. Avec la M6 gratuite en prime, l’Isaan prouve avec assurance qu’il est devenu une destination de premier plan.',
          ],
        },
      ],
    },
  ],
};
