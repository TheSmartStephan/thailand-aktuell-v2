import { LANGUAGES, type LangCode, type MediaSlotId } from './types';

export interface SharedMediaState {
  images: Partial<Record<MediaSlotId, string>>;
  videoUrl: string;
}

export interface IssueArchiveLink {
  issueNumber: number;
  slug: string;
  dateLine: string;
  title: string;
}

export const SITE_BASE_URL = 'https://trindo.de';

/** Static editorial cartoon served from /img/cartoon.jpg (synced by scripts/generate-static.ts) */
export const CARTOON_IMAGE_PATH = '/img/cartoon.jpg';
export const STATIC_CARTOON_IMAGE_PATH = 'img/cartoon.jpg';

/** Current issue archive metadata — each new issue is stored in its own folder without overwriting older ones */
export const CURRENT_ISSUE_NUMBER = 13;
export const CURRENT_ISSUE_DATE_LABEL = 'Freitag, 25. Dezember 2026';
export const CURRENT_ISSUE_SLUG = `ausgabe-${CURRENT_ISSUE_NUMBER}`;
export const ISSUES_ARCHIVE_DIR = 'ausgaben';

/**
 * Normalizes public web URLs to HTTPS while preserving relative/root-relative paths (`img/...`, `/img/...`)
 * and inline data URIs. Prevents mixed-content warnings on HTTPS hosts such as https://trindo.de.
 */
export function upgradeToHttpsUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^http:\/\//i.test(trimmed)) {
    return trimmed.replace(/^http:\/\//i, 'https://');
  }
  return trimmed;
}

/**
 * Resolves a canonical absolute HTTPS URL on `SITE_BASE_URL` for SEO metadata (`canonical`, `og:url`, `og:image`, `hreflang`).
 */
export function resolvePublicHttpsUrl(
  relativeOrAbsolute: string,
  issueSlug?: string,
  baseUrl: string = SITE_BASE_URL
): string {
  const trimmed = relativeOrAbsolute.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return upgradeToHttpsUrl(trimmed);
  }
  const cleanBase = upgradeToHttpsUrl(baseUrl).replace(/\/+$/, '');
  const cleanRel = trimmed.replace(/^\.?\//, '');
  if (issueSlug) {
    const cleanSlug = issueSlug.replace(/^\/+|\/+$/g, '');
    return `${cleanBase}/${cleanSlug}/${cleanRel}`;
  }
  return `${cleanBase}/${cleanRel}`;
}

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue13_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue13_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 13 · 25. Dezember 2026).
 * Im Redaktionsmodus sichtbar, bis in der deutschen Hauptausgabe ein echtes Foto hinterlegt wird;
 * in der Live-Version werden alle nicht belegten Platzhalter und Prompts vollständig entfernt.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Editorial business and trade wide shot of Laem Chabang deep-sea container port in eastern Thailand at golden morning light, enormous gantry cranes unloading stacks of high-tech electronics and industrial machinery containers from cargo vessels, authentic 35mm documentary press photography, realistic proportions, no text overlays, no watermarks',
  photo_nat_tourism_fee:
    'Editorial nightlife safety news photograph outside a modern Bangkok rooftop lounge and hotel lobby at twilight, uniformed Thai safety inspectors reviewing fire exit signage and crowd barriers calmly amid understated Christmas lights, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_nat_3:
    'Dramatic editorial weather photograph looking across stormy turquoise Gulf of Thailand waves crashing near a wooden ferry pier during a strong northeast monsoon wind while small fishing boats stay moored ashore under windswept clouds, crisp 35mm documentary press photography, no text overlays, no watermarks',
  photo_nat_4:
    'Editorial travel news photograph at the busy Sadao southern Thailand land border checkpoint in morning sunlight, travelers passing neatly through immigration lanes flanked by lush tropical hills and holiday luggage trolleys, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_nat_5:
    'Editorial lifestyle and legal news photograph inside a sleek modern Bangkok livestream studio with ring lights, smartphone tripods, microphones, and city skyline glowing outside floor-to-ceiling windows at dusk, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_bkk_rattanakosin:
    'Editorial environmental news photograph from an elevated Bangkok skywalk overlooking Pathum Wan and Silom on Christmas morning, glassy skyscrapers and BTS train viaduct softened by thick amber-grey PM2.5 winter smog under a hazy pale sun while commuters walk wearing white masks, authentic 35mm documentary photojournalism, no text, no watermarks',
  photo_bkk_ferry:
    'Heartwarming editorial travel photograph inside the sweeping glass-and-steel arrivals hall at Suvarnabhumi Airport Bangkok, cheerful passengers smiling beside a luggage carousel decorated with festive Christmas ribbons and cute brown plush teddy bears waiting on suitcases, natural 35mm documentary press photography, no text overlays, no watermarks',
  photo_bkk_3:
    'Atmospheric night-transit news photograph of an illuminated modern MRT rapid transit train gliding along an elevated Bangkok viaduct at night above glowing festive avenue lights and quiet holiday streets, crisp 35mm documentary press photography, no text overlays, no watermarks',
  photo_bkk_4:
    'Respectful solemn editorial news photograph outside the grand neoclassical facade of the Bangkok Criminal Court in crisp morning sunlight, manicured tropical trees, muted quiet courtyard, serious 35mm documentary press photography, no text overlays, no watermarks',
  photo_bkk_5:
    'Vibrant twilight city photograph of Bangkok CentralWorld plaza and skywalk gleaming with golden Christmas lighting displays as a crisp cool evening breeze sweeps across the downtown skyline, families in light cardigans enjoying the festive air, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_tomorrowland:
    'Understated serious editorial news photograph along a quiet residential palm-lined soi in Nong Prue Pattaya on a bright Christmas morning, Thai police patrol vehicle parked calmly near a suburban housing estate entrance gate under clear blue sky, respectful 35mm documentary press photography, no text overlays, no watermarks',
  photo_pty_2:
    'Lively evening travel photograph along Pattaya Beach Road and the entrance plaza of Walking Street on Christmas Eve, warm golden holiday lights reflecting on palm trees, festive crowds strolling peacefully past bright storefront decorations, natural 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_pty_3:
    'Crisp architectural civic news photograph of a newly built clean modern public restroom pavilion at Laem Bali Hai Pier in Pattaya overlooking turquoise bay waters and ferries in bright December morning light, tidy stone walkway and tropical landscaping, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_4:
    'Editorial urban news photograph of Pattaya Beach Road promenade in clean morning light, organized street vending zones, municipal patrol motorbikes, and calm coastal bay stretching toward green hills, realistic 35mm documentary press photography, no text overlays, no watermarks',
  photo_pty_5:
    'Warm community holiday photograph along a sunlit Pattaya coastal promenade and community hall decorated with understated festive ribbons and gift baskets for local families, natural 35mm documentary lifestyle photography, no text overlays, no watermarks',
  photo_samui_pier:
    'Editorial law-enforcement and travel news photograph along a bustling Ban Tai beachfront street on Koh Phangan during bright morning light after a festive island night, palm-lined tropical guesthouse exterior beside parked police pickup trucks and scooters, realistic 35mm documentary press photography, no text overlays, no watermarks',
  photo_samui_2:
    'Editorial investigative architecture photograph of luxury concrete hillside villas perched steeply on emerald jungle mountain slopes above Bo Phut bay on Koh Samui under crisp morning clouds, sharp aerial-angle 35mm documentary photojournalism, no text, no watermarks',
  photo_samui_3:
    'Dramatic maritime weather photograph of choppy two-to-four-meter northeast monsoon swells breaking off Koh Samui coastline under breezy blue-grey skies, large passenger ferry navigating steadily while wooden longtail boats rest safely pulled up onto dry sand, authentic 35mm press photography, no text, no watermarks',
  photo_samui_4:
    'Atmospheric twilight holiday photograph of an upscale beachfront resort dining terrace on Koh Samui on Christmas Eve, soft glowing lantern tables set on golden sand overlooking gentle evening surf and palm silhouettes, natural 35mm lifestyle documentary photography, no text overlays, no watermarks',
  photo_samui_5:
    'Scenic aerial-angle editorial travel photograph of Koh Samui turquoise coastline framed by coconut groves, calm swimming bays, and boutique holiday resorts bustling during peak December season, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_bay:
    'Editorial regional-affairs photograph of Ban Hat Lek coastal border road and official inspection overlook in Khlong Yai district Trat province eastern Thailand under bright December sky, quiet coastal booths and green forested hills in calm morning light, realistic 35mm documentary press photography, no text, no watermarks',
  photo_chang_2:
    'Documentary coastal environment photograph along the eastern shoreline of Trat near Ban Hat Lek, sandy beach lined with weathered stone seawall erosion barriers and casuarina trees meeting clear turquoise Gulf waves under bright morning sunlight, realistic 35mm press photojournalism, no text overlays, no watermarks',
  photo_chang_3:
    'Bright idyllic editorial travel photograph of White Sand Beach on Koh Chang island in Trat province during peak Christmas week, shimmering emerald water, swaying coconut palms, smiling European and Thai holidaymakers relaxing peacefully under crisp sunny sky, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_4:
    'Editorial holiday transport photograph of passenger and car ferries departing Laem Ngop pier in Trat toward the lush jungle mountains of Koh Chang island under bright blue December skies, holiday travelers on upper deck enjoying the sea breeze, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_5:
    'Scenic afternoon editorial photograph of Koh Kood wooden pier stretching into crystal-clear turquoise bay water surrounded by lush forested headlands and calm holiday boats in bright breezy Christmas sunshine, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_phuket_traffic:
    'Editorial urban news photograph along classic Sino-Portuguese shophouse-lined Phang Nga Road in Phuket Old Town during bright morning daylight, red-and-white curb no-parking strip with parked scooters and a city traffic patrol officer checking the street, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_phuket_2:
    'Editorial aviation and border-security news photograph inside the bright modern Phuket International Airport arrivals concourse with immigration officers monitoring calm passenger lanes beneath clean glass architecture, crisp 35mm documentary press photography, no text overlays, no watermarks',
  photo_phuket_3:
    'Editorial maritime tourism news photograph at busy Chalong Bay Pier in Phuket on a sunny December morning, white speedboats and diving yachts lined neatly along floating pontoons beneath turquoise Andaman skies, realistic 35mm documentary press photography, no text overlays, no watermarks',
  photo_phuket_4:
    'Editorial civic infrastructure photograph of a large modern industrial waste-to-energy incinerator facility nearing completion in Phuket surrounded by green hills and blue sky, crisp engineering cranes and steel cladding gleaming in morning sunlight, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_phuket_5:
    'Idyllic sunny editorial travel photograph of Phuket calm turquoise Andaman Sea bay at Kamala and Kata beach on Christmas Day, luxury resort umbrellas lined along golden sand with sailboats gliding peacefully on crystal-clear water, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_doitung:
    'Crisp editorial winter weather photograph overlooking misty mountain ridges and pine forests of Chiang Mai and Doi Inthanon at sunrise, pale amber morning light breaking across cool valley mist as crisp northern wind clears the air, authentic 35mm press photography, no text, no watermarks',
  photo_cm_2:
    'Warm charming editorial wildlife photograph of a sturdy gray-white rhinoceros relaxing comfortably in a clean outdoor Chiang Mai Zoo enclosure lined with golden dry straw bedding and gentle warm winter sunlight under lush northern Thai trees, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_cm_3:
    'Positive civic community photograph outside a modern clean provincial hospital entrance pavilion in Chiang Rai northern Thailand framed by green mountains and clear December sunlight, neat landscaped courtyard ready for medical equipment delivery, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_cm_4:
    'Documentary environmental news photograph of the serene Kok and Ruak rivers winding past forested mountain slopes near Chiang Rai in crisp early morning light, clear riverbanks with bamboo groves beneath cool winter sky, realistic 35mm press photojournalism, no text overlays, no watermarks',
  photo_cm_5:
    'Atmospheric northern Thailand lifestyle photograph of a tranquil street along Mae Sai market and Chiang Mai historic lane decorated with subtle Lanna lanterns and winter floral planters under crisp blue December sky, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_expo:
    'Sweeping editorial winter weather photograph across wide rice plains and rural villages of Isaan northeastern Thailand at chilly sunrise, golden morning mist hovering over dry fields while smiling locals wear colorful knit sweaters and wool scarves riding bicycles along a quiet road, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_2:
    'Editorial infrastructure wide shot of the smooth elevated M6 intercity motorway curving past sparkling Lam Takhong reservoir and rolling green hills entering Nakhon Ratchasima Korat under a crisp blue December sky, steady holiday traffic gliding toll-free, authentic 35mm press photography, no text overlays, no watermarks',
  photo_isaan_3:
    'Respectful serious editorial news photograph outside a quiet provincial courthouse and community hall in Buriram northeastern Thailand under clear morning sky, subdued dignified atmosphere with swaying palm trees, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_isaan_4:
    'Editorial local news photograph of an outdoor festival vendor booth plaza in Nakhon Ratchasima Korat being set up for New Year Countdown celebrations, canvas market tents, utility cables, and festive stage trussing framed in late-afternoon sunlight, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_isaan_5:
    'Editorial civic and university photograph combining a leafy manicured university campus promenade in Khon Kaen northeastern Thailand with students strolling beneath golden winter sunlight and crisp cool breeze, authentic 35mm documentary press photography, no text overlays, no watermarks',
};

export const ALL_MEDIA_SLOT_IDS: MediaSlotId[] = Object.keys(NANO_BANANA_PROMPTS) as MediaSlotId[];

export function isValidMediaSlotId(value: string): value is MediaSlotId {
  return ALL_MEDIA_SLOT_IDS.includes(value as MediaSlotId);
}

/**
 * Resolves the unique shared photo slot ID for any of the 40 articles.
 * Featured articles retain their established legacy slot IDs (e.g. `photo_nat_cremation`),
 * while secondary articles automatically map to `photo_<article_id>` (e.g. `photo_nat_3`).
 */
export function getEffectivePhotoSlotId(article: { id: string; photoSlotId?: MediaSlotId }): MediaSlotId | undefined {
  if (article.photoSlotId && isValidMediaSlotId(article.photoSlotId)) {
    return article.photoSlotId;
  }
  const derived = `photo_${article.id.replace(/-/g, '_')}`;
  return isValidMediaSlotId(derived) ? derived : undefined;
}

/**
 * Resolves the best available image path for an article's SEO/OpenGraph preview:
 * 1. Article's own uploaded photo (if present)
 * 2. The rubric's lead uploaded photo (first article in the same rubric with an uploaded photo)
 * 3. Any uploaded edition lead photo (starting with `photo_nat_cremation`)
 * 4. Editorial cartoon fallback (`img/cartoon.jpg`)
 */
export function resolveArticleSeoImagePath(
  article: { id: string; photoSlotId?: MediaSlotId },
  rubricArticles: ReadonlyArray<{ id: string; photoSlotId?: MediaSlotId }>,
  sharedImages: Partial<Record<MediaSlotId, string>> = {},
  fallbackPath: string = STATIC_CARTOON_IMAGE_PATH
): string {
  const ownSlot = getEffectivePhotoSlotId(article);
  if (ownSlot && sharedImages[ownSlot]?.trim()) {
    return upgradeToHttpsUrl(sharedImages[ownSlot]!);
  }
  for (const sibling of rubricArticles) {
    const siblingSlot = getEffectivePhotoSlotId(sibling);
    if (siblingSlot && sharedImages[siblingSlot]?.trim()) {
      return upgradeToHttpsUrl(sharedImages[siblingSlot]!);
    }
  }
  if (sharedImages.photo_nat_cremation?.trim()) {
    return upgradeToHttpsUrl(sharedImages.photo_nat_cremation);
  }
  const anyUploaded = Object.values(sharedImages).find((val) => Boolean(val && val.trim()));
  if (anyUploaded) {
    return upgradeToHttpsUrl(anyUploaded);
  }
  return fallbackPath;
}

export function isSafeImageSource(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:image/')) return true;
  if (trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('img/')) {
    return !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const LOCAL_VIDEO_BASENAME = 'video_ueberregional';

export function isLocalImgVideoPath(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.includes('..')) return false;
  return /^\/?img\/video_ueberregional\.(mp4|webm|ogg|mov)$/i.test(trimmed);
}

export function normalizeEmbedVideoUrl(raw: string): { kind: 'iframe' | 'video'; src: string } | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Confined local video uploaded to /img/ (same-origin, zero third-party requests)
  if (isLocalImgVideoPath(trimmed)) {
    return { kind: 'video', src: trimmed };
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;

    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    // YouTube watch or short link
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const v = parsed.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{6,}$/.test(v)) {
        return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${v}` };
      }
      if (parsed.pathname.startsWith('/embed/')) {
        return { kind: 'iframe', src: `https://www.youtube-nocookie.com${parsed.pathname}` };
      }
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2];
        if (id) return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${id}` };
      }
    }
    if (host === 'youtu.be') {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (id && /^[a-zA-Z0-9_-]{6,}$/.test(id)) {
        return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${id}` };
      }
    }
    if (host === 'vimeo.com') {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (id && /^\d+$/.test(id)) {
        return { kind: 'iframe', src: `https://player.vimeo.com/video/${id}` };
      }
    }
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
      return { kind: 'video', src: upgradeToHttpsUrl(parsed.toString()) };
    }
    return null;
  } catch {
    return null;
  }
}

export function loadSharedMedia(storage?: Pick<Storage, 'getItem'>): SharedMediaState {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const empty: SharedMediaState = { images: {}, videoUrl: '' };
  if (!store) return empty;
  try {
    const rawImages = store.getItem(SHARED_MEDIA_STORAGE_KEY);
    const parsedImages = rawImages ? (JSON.parse(rawImages) as Record<string, string>) : {};
    const safeImages: Partial<Record<MediaSlotId, string>> = {};
    for (const [k, v] of Object.entries(parsedImages)) {
      if (typeof v === 'string' && isSafeImageSource(v)) {
        safeImages[k as MediaSlotId] = v;
      }
    }
    const rawVideo = store.getItem(SHARED_VIDEO_STORAGE_KEY) ?? '';
    return {
      images: safeImages,
      videoUrl: normalizeEmbedVideoUrl(rawVideo) ? rawVideo : '',
    };
  } catch {
    return empty;
  }
}

export function saveSharedImage(
  slotId: MediaSlotId,
  imageSrc: string | null,
  storage?: Pick<Storage, 'getItem' | 'setItem'>
): Partial<Record<MediaSlotId, string>> {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const current = loadSharedMedia(store);
  const nextImages = { ...current.images };
  if (!imageSrc) {
    delete nextImages[slotId];
  } else if (isSafeImageSource(imageSrc)) {
    nextImages[slotId] = imageSrc.trim();
  }
  if (store) {
    try {
      store.setItem(SHARED_MEDIA_STORAGE_KEY, JSON.stringify(nextImages));
    } catch {
      // Ignore quota errors gracefully
    }
  }
  return nextImages;
}

export function saveSharedVideo(
  videoUrl: string | null,
  storage?: Pick<Storage, 'getItem' | 'setItem'>
): string {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const clean = (videoUrl ?? '').trim();
  const valid = clean && normalizeEmbedVideoUrl(clean) ? clean : '';
  if (store) {
    try {
      store.setItem(SHARED_VIDEO_STORAGE_KEY, valid);
    } catch {
      // Ignore quota errors gracefully
    }
  }
  return valid;
}

export function getEditionFilename(lang: LangCode): string {
  const meta = LANGUAGES.find((l) => l.code === lang);
  return meta ? meta.href.replace(/^\//, '') : 'de.html';
}
