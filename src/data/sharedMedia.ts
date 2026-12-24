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
export const CURRENT_ISSUE_NUMBER = 12;
export const CURRENT_ISSUE_DATE_LABEL = 'Donnerstag, 24. Dezember 2026';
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

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue12_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue12_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 12 · 24. Dezember 2026).
 * Im Redaktionsmodus sichtbar, bis in der deutschen Hauptausgabe ein echtes Foto hinterlegt wird;
 * in der Live-Version werden alle nicht belegten Platzhalter und Prompts vollständig entfernt.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Editorial photojournalism wide shot outside the modern Central Investigation Bureau and Department of Special Investigation headquarters in Bangkok on a crisp December morning, Thai press microphones and camera crews gathered neatly near official police vehicles under pale winter sunlight, serious documentary 35mm press photography, realistic proportions, no text overlays, no watermarks',
  photo_nat_tourism_fee:
    'Editorial business and trade photograph of Laem Chabang deep-sea container port in Thailand at sunrise, towering gantry cranes loading colorful export shipping containers onto cargo vessels destined for overseas markets, calm golden morning light over industrial docks, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_nat_3:
    'Editorial travel and customs news photograph inside the bright modern arrivals hall at Suvarnabhumi International Airport in Bangkok, international passengers pushing luggage trolleys smoothly past customs inspection lanes under sweeping steel-and-glass arches, crisp natural 35mm documentary press photography, no text overlays, no watermarks',
  photo_nat_4:
    'Editorial civic news photograph of the grand neoclassical Supreme Court of Thailand facade along Ratchadamnoen Avenue in Bangkok under a clear late-December morning sky, manicured tropical trees framing white stone columns and ceremonial plaza steps, serious 35mm documentary press photography, no text overlays, no watermarks',
  photo_nat_5:
    'Atmospheric twilight cultural news photograph of the illuminated ancient chedis of Wat Phra Si Sanphet inside Ayutthaya Historical Park, warm golden floodlights highlighting weathered brick stupas beneath a deep cobalt December dusk sky ready for New Year celebrations, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_bkk_rattanakosin:
    'Editorial environmental news photograph looking across Bangkok skyline in Pathum Wan and Silom on Christmas Eve morning, skyscrapers and BTS viaduct partially veiled in pale amber winter PM2.5 haze under a low hazy sun while commuters wear protective masks along a pedestrian skywalk, authentic 35mm documentary photojournalism, no text, no watermarks',
  photo_bkk_ferry:
    'Editorial urban news photograph of an active commercial construction site along an outer Bangkok avenue in Bang Khun Thian under morning light, steel scaffolding, concrete columns, and workers in safety helmets seen from a respectful street-level distance, crisp 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_bkk_3:
    'Vibrant twilight cultural news photograph of historic white-walled Mahakan Fort near Phan Fa Lilat Bridge in Bangkok Old Town illuminated by artistic Christmas contemporary light projections and golden lanterns with visitors strolling through the landscaped park, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_bkk_4:
    'Editorial travel and heritage photograph of the iconic porcelain-encrusted prang spire of Wat Arun Temple of Dawn glowing in warm late-afternoon golden light beside the Chao Phraya River in Bangkok, visitors dressed in colorful traditional Chud Thai silk outfits admiring the architecture, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_bkk_5:
    'Editorial city and river news photograph of high tidal water along the Chao Phraya River embankment in Bangkok with floodgates and sandbag barriers checked calmly beside river ferry piers and golden temple roofs in morning light, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_pty_tomorrowland:
    'Documentary maritime search news photograph of clear blue Gulf of Thailand waters surrounding rocky Koh Sak and Koh Larn islands off Pattaya on a bright December morning, a Thai marine rescue launch patrolling steadily past anchored dive boats under crisp sunshine, realistic 35mm press photography, no text, no watermarks',
  photo_pty_2:
    'Editorial road-safety news photograph of Jomtien Second Road in Pattaya during clear morning daylight, wide palm-lined multi-lane boulevard with commuter motorbikes and tourist traffic moving cautiously past tropical apartment buildings, realistic 35mm documentary press photography, no text overlays, no watermarks',
  photo_pty_3:
    'Lively street-level retail news photograph inside a bright contemporary sneaker and sportswear shop along Beach Road in Pattaya during the festive December week, neatly displayed shelves of athletic running shoes and cheerful holiday shoppers browsing, natural 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_pty_4:
    'Editorial urban order photograph of Pattaya Beach Road promenade in crisp late-December morning light, neatly organized sidewalk, parked municipal patrol scooters, and calm turquoise bay waters stretching toward Bali Hai Pier, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_pty_5:
    'Warm community and hospitality news photograph of an oceanfront terrace overlooking Pattaya Bay at sunset decorated with understated warm Christmas lights and festive dining tables overlooking calm evening waters, authentic 35mm lifestyle documentary photography, no text overlays, no watermarks',
  photo_samui_pier:
    'Editorial investigative architecture photograph of luxury concrete hillside villas perched steeply on lush green tropical mountain slopes overlooking the turquoise sea of Bo Phut on Koh Samui under dramatic late-December clouds, crisp aerial-angle 35mm documentary photojournalism, no text, no watermarks',
  photo_samui_2:
    'Atmospheric evening lifestyle news photograph of Fisherman Village Walking Street in Bophut on Koh Samui on Christmas Eve, warm glowing string lights above timber shophouses, bustling beachfront market stalls, and smiling holidaymakers strolling beside the sea, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_3:
    'Dramatic maritime weather photograph of brisk northeast monsoon waves rolling across the Gulf of Thailand off Koh Samui with white-capped swells approaching a ferry pier while wooden longtail boats rest safely pulled up onto dry beach sand, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_4:
    'Editorial island street-scene photograph near Thong Sala pier on Koh Phangan in bright December daylight, tidy rows of parked commuter scooters outside a sunlit rental shop overlooking swaying palms and calm coastal waters, realistic 35mm documentary press photography, no text overlays, no watermarks',
  photo_samui_5:
    'Wide scenic editorial photograph of Surat Thani ferry terminal and emerald hillside coastline of Koh Samui in soft morning light, highlighting the contrast between dense coconut groves and modern hillside construction, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_bay:
    'Editorial geopolitical and travel wide shot of crystal-clear turquoise bay and lush forested headlands of Koh Kood island in Trat province eastern Thailand under bright December morning light, wooden pier extending into calm emerald water with distant hills on the horizon, authentic 35mm documentary press photography, no text, no watermarks',
  photo_chang_2:
    'Energetic festive sports news photograph along sunny Kai Bae Beach on Koh Chang during Christmas Eve morning, cheerful international and Thai holiday runners jogging along smooth golden sand beside turquoise waves and swaying coconut palms, natural 35mm documentary press photography, no text overlays, no watermarks',
  photo_chang_3:
    'Editorial regional trade news photograph of the quiet Ban Hat Lek border market and coastal road in Khlong Yai district Trat province under crisp December morning sky, shuttered border trade booths and coastal fishing piers in calm daylight, realistic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_chang_4:
    'Editorial holiday transport photograph of passenger and car ferries departing Laem Ngop pier in Trat province toward the verdant jungle mountains of Koh Chang island under bright blue December skies, lively holiday travelers watching from the upper deck, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_5:
    'Documentary coastal environment photograph of a sandy eastern Trat beach lined with casuarina trees and weathered stone revetments where gentle turquoise waves meet shoreline erosion markers under clear sky, realistic 35mm press photojournalism, no text overlays, no watermarks',
  photo_phuket_traffic:
    'Editorial coastal news photograph of scenic Kata Beach on Phuket island in bright morning sunlight, curving golden sand bay with calm turquoise Andaman waters and lush green headland while tourist police patrol vehicles pass along the beachfront road, authentic 35mm documentary press photography, no text, no watermarks',
  photo_phuket_2:
    'Documentary environmental news photograph along the shoreline of Bang Tao Beach on Phuket after a tropical rainstorm, overcast silver clouds above damp golden sand where a coastal drainage channel meets Andaman Sea surf, realistic 35mm press photojournalism, no text overlays, no watermarks',
  photo_phuket_3:
    'Editorial civic news photograph of the historic cream-colored Phuket Provincial Hall facade framed by royal palms and tropical gardens under crisp December sunlight, serious institutional 35mm documentary press photography, no text overlays, no watermarks',
  photo_phuket_4:
    'Editorial road and coastal town photograph of the winding mountain road curving over Patong Hill on Phuket surrounded by dense green jungle slopes with distant rooftops and Andaman Sea visible below in clear morning light, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_phuket_5:
    'Warm festive lifestyle photograph of Laguna Beachfront in Cherng Talay Phuket at twilight decorated with golden Christmas lights, wooden acoustic stage lanterns, and families enjoying a breezy holiday evening by the ocean, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_doitung:
    'Crisp editorial winter weather photograph at Kew Mae Pan viewpoint and summit meadow of Doi Inthanon National Park in Chiang Mai at sunrise, delicate white frost crystals sparkling on highland grass at minus one degree Celsius beneath a glowing amber dawn sky and sea of valley clouds, authentic 35mm press photography, no text, no watermarks',
  photo_cm_2:
    'Documentary environmental news photograph of the tranquil Kok and Ruak rivers winding through misty forested hills of northern Thailand near Chiang Mai and Chiang Rai in cool morning sunlight, bamboo riverbanks and clear mountain ridges, realistic 35mm press photojournalism, no text overlays, no watermarks',
  photo_cm_3:
    'Documentary agricultural landscape photograph of terraced dry cornfields on steep northern Thai mountain slopes in Chiang Mai province after winter harvest, pale golden mist lingering in the valley below under crisp December sunlight, authentic 35mm editorial photojournalism, no text overlays, no watermarks',
  photo_cm_4:
    'Candid editorial street-food photograph of a bustling open-air Chiang Mai noodle shop at lunchtime, steaming stainless-steel broth pots, tidy wooden tables with condiment trays, and warm welcoming atmosphere along a leafy old-city lane, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_5:
    'Editorial urban modernization photograph of trendy Nimmanhaemin Road in Chiang Mai during crisp December daylight, stylish coffee shops, shaded tropical trees, and tidy newly cleared skyline views without tangled overhead power lines, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_isaan_expo:
    'Editorial infrastructure wide shot of Thailand newly opened elevated M6 intercity motorway curving panoramically beside sparkling Lam Takhong reservoir and rolling green hills entering Nakhon Ratchasima Korat under a brilliant blue December sky, smooth holiday traffic flowing toll-free, authentic 35mm press photography, no text, no watermarks',
  photo_isaan_2:
    'Somber respectful editorial news photograph of a quiet provincial police station courtyard in Nakhon Ratchasima Isaan during soft morning light, Thai national flag fluttering gently against clear pale-blue sky beside tropical shade trees, dignified 35mm documentary press photography, no text overlays, no watermarks',
  photo_isaan_3:
    'Understated documentary news photograph of a quiet leafy residential neighborhood street in Nakhon Ratchasima Korat at dusk, warm porch lights glowing along modest Thai single-story homes beneath a tranquil indigo evening sky, respectful 35mm press photojournalism, no text overlays, no watermarks',
  photo_isaan_4:
    'Atmospheric winter weather photograph across open rice fields and country lanes in Khon Kaen and Udon Thani Isaan at chilly early-morning sunrise, golden mist hovering above harvested paddies as villagers in warm knit sweaters cycle past, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_5:
    'Vibrant editorial regional-economy photograph of the colorful flower pavilions and international garden walkways at the Udon Thani Horticultural Expo in northeastern Thailand under crisp December sunshine, smiling Thai families exploring blooming winter displays, authentic 35mm documentary photography, no text overlays, no watermarks',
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
