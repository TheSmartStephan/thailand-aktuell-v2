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
export const CURRENT_ISSUE_NUMBER = 11;
export const CURRENT_ISSUE_DATE_LABEL = 'Mittwoch, 23. Dezember 2026';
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

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue11_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue11_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 11 · 23. Dezember 2026).
 * Im Redaktionsmodus sichtbar, bis in der deutschen Hauptausgabe ein echtes Foto hinterlegt wird;
 * in der Live-Version werden alle nicht belegten Platzhalter und Prompts vollständig entfernt.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Editorial photojournalism wide shot of a modern Thai expressway toll plaza outside Bangkok during late-December holiday travel, open barriers with smooth traffic of family cars and pickups heading northeast under a crisp clear morning sky, warm sunrise light over elevated highway arches, authentic 35mm documentary press photography, realistic proportions, no text overlays, no watermarks',
  photo_nat_tourism_fee:
    'Documentary medical news photograph inside a bright modern Thai public hospital pharmacy counter in Bangkok, a pharmacist neatly arranging medicine boxes and digital prescription records behind glass while patients wait calmly in soft background blur, natural clean daylight, realistic 35mm photojournalism, no text overlays, no watermarks',
  photo_nat_3:
    'Editorial documentary photograph of dense tropical coastal rainforest hills and mangrove coastline in Krabi southern Thailand at dawn, morning mist drifting over limestone karst cliffs and emerald Andaman Sea inlets, Thai coastal patrol boat silhouetted in the distance, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_nat_4:
    'Editorial cultural news photograph of master Thai silk weavers inspecting intricate handwoven golden-red traditional Chud Thai silk fabric draped gracefully on a wooden loom in a sunlit workshop, rich metallic brocade patterns gleaming in soft warm window light, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_nat_5:
    'Editorial weather and travel news photograph of commuters in Bangkok and northern Thailand wearing light winter jackets during a crisp late-December cool morning sunrise, pale golden rays piercing cool mist over tropical trees and city rooftops, realistic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_bkk_rattanakosin:
    'Editorial science and culture photograph inside the newly renovated Bangkok Planetarium dome theater, visitors gazing upward in wonder at a dazzling high-resolution starry galaxy and nebula projection curving overhead inside the darkened dome, subtle warm rim lighting on curved seats, authentic documentary 35mm photography, no text, no watermarks',
  photo_bkk_ferry:
    'Warm documentary street news photograph of smiling Bangkok municipal street sweepers in neat reflective vests pausing along a tree-lined avenue in early morning golden sunlight after cleaning the sidewalk, historic Bangkok shophouses and tropical foliage in soft background blur, dignified authentic 35mm photojournalism, no text, no watermarks',
  photo_bkk_3:
    'Warm human-interest documentary news photograph of a classic bright green-and-yellow Bangkok meter taxi parked beside a leafy city avenue in soft afternoon sunlight, a friendly Thai taxi driver standing proudly beside the open rear door, authentic 35mm urban photojournalism, no text overlays, no watermarks',
  photo_bkk_4:
    'Editorial urban transit photograph of a sleek Bangkok BTS Skytrain gliding along an illuminated elevated viaduct above glittering Christmas and New Year lights in the Siam and Ratchaprasong district at blue hour dusk, crisp architectural reflections, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_5:
    'Atmospheric twilight cityscape photograph along the Chao Phraya River in Bangkok during the winter solstice longest night, golden temple spires and modern skyline lights reflecting on calm dark river water beneath a deep indigo December sky, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_tomorrowland:
    'Editorial coastal photojournalism wide shot of Pattaya Bay in bright sunny late-December weather, bustling palm-lined Beach Road promenade filled with holiday visitors and lively seaside cafes overlooking calm turquoise water with distant ships on the horizon, crisp natural morning sunlight, authentic 35mm press photography, no text, no watermarks',
  photo_pty_2:
    'Editorial courthouse news photograph of the dignified modern white-and-cream provincial courthouse facade in Pattaya Chonburi Thailand under a crisp clear December sky, neatly manicured tropical lawn and stone steps leading to tall columns, serious documentary 35mm press photography, no text overlays, no watermarks',
  photo_pty_3:
    'Nighttime editorial street news photograph of an organized Thai traffic police checkpoint along a palm-lined boulevard in Pattaya, reflective cones and amber warning lights illuminating parked commuter motorbikes during a calm late-evening noise inspection, realistic 35mm documentary press photography, no text overlays, no watermarks',
  photo_pty_4:
    'Editorial crime-beat exterior photograph of quiet contemporary tropical townhomes along a leafy residential side street in South Pattaya during morning light, wrought-iron gates and parked scooters framed by bougainvillea, understated documentary 35mm press photography, no text overlays, no watermarks',
  photo_pty_5:
    'Documentary maritime rescue news photograph of calm blue waters around scenic Koh Sak island off Pattaya coast under bright December sun, a white Thai marine patrol vessel scanning the horizon near rocky coves and coral reefs, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_samui_pier:
    'Dramatic coastal news photograph of Thong Sala and Haad Rin shoreline on Koh Phangan in the Gulf of Thailand, wind-whipped monsoon waves rolling toward a sandy cove with a Thai marine rescue boat gliding through choppy turquoise water under silver-blue clouds, swaying coconut palms, realistic 35mm press photography, no text, no watermarks',
  photo_samui_2:
    'Editorial real-estate and architecture photograph of a modern hillside tropical villa on Koh Samui with an infinity pool overlooking panoramic turquoise Gulf of Thailand waters and coconut palm groves in clear morning light, authentic 35mm documentary architectural photography, no text overlays, no watermarks',
  photo_samui_3:
    'Editorial infrastructure news photograph of Nathon Pier on the west coast of Koh Samui, a large passenger-and-car ferry approaching the concrete jetty with misty island hills and dramatic late-December clouds in the background, authentic 35mm coastal press photography, no text overlays, no watermarks',
  photo_samui_4:
    'Dramatic weather news photograph of strong northeast monsoon surf crashing onto a palm-fringed beach on Koh Samui, rows of colorful traditional longtail boats pulled safely high onto dry sand beneath brisk windblown clouds, realistic 35mm photojournalism, no text overlays, no watermarks',
  photo_samui_5:
    'Editorial hospitality photograph of an upscale beachfront resort dining terrace on Koh Samui at sunset, softly glowing warm lanterns strung between tall coconut palms overlooking twilight waves ready for festive year-end dinners, authentic 35mm lifestyle documentary photography, no text overlays, no watermarks',
  photo_chang_bay:
    'Editorial travel news photograph of Laem Sok and Koh Chang coastal waters in Trat province during peak December holiday season, colorful passenger ferries and sleek speedboats moored along a sunlit pier with lush emerald island hills rising across calm blue water, crisp clear sky, realistic 35mm documentary photography, no text, no watermarks',
  photo_chang_2:
    'Editorial transport news photograph of holiday family vehicles and SUVs lined up neatly at the sunlit Koh Chang car ferry terminal in Laem Ngop Trat province, a double-deck vehicle ferry loading smoothly against lush green island mountains across the channel, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_3:
    'Documentary environmental news photograph along a sandy eastern Gulf shoreline in Trat province showing natural coastal erosion near weathered stone breakwaters and leaning casuarina pines beside gentle turquoise waves, crisp daylight, realistic 35mm press photojournalism, no text overlays, no watermarks',
  photo_chang_4:
    'Wide aerial-perspective editorial landscape photograph of the narrow turquoise sea strait separating mainland Trat province from the lush emerald rainforest peaks of Koh Chang island under bright December sunlight, tiny ferries crossing the channel, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_5:
    'Serene editorial travel photograph of a tranquil white-sand bay on Koh Mak and Koh Chang in Trat province during sunny late-December winter, relaxed holidaymakers strolling beside clear shallow turquoise water and swaying coconut palms, natural 35mm documentary photography, no text overlays, no watermarks',
  photo_phuket_traffic:
    'Editorial news photograph of a luxury tropical pool villa complex in Phuket framed by tall palms, limestone walls, and tranquil turquoise pool water in crisp morning sunlight, quiet upscale resort atmosphere, sharp architectural documentary 35mm press photography, no text, no watermarks',
  photo_phuket_2:
    'Editorial aviation and travel news photograph of the modern glass-and-steel international terminal exterior at Phuket International Airport under a bright blue December sky, tropical palms framing arriving passengers with suitcases, crisp 35mm documentary press photography, no text overlays, no watermarks',
  photo_phuket_3:
    'Editorial street-scene news photograph of a lively coastal boulevard near Patong and Karon on Phuket in warm afternoon light, international holidaymakers walking past tropical cafes and scooters under swaying palms, candid 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_phuket_4:
    'Editorial business-district news photograph of historic colorful Sino-Portuguese shophouses along Thalang Road in Phuket Old Town in crisp morning sunlight, local cafe owners opening wooden shutters along the clean heritage street, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_phuket_5:
    'Scenic editorial coastal photograph of peaceful Laem Panwa peninsula in southern Phuket overlooking sparkling Andaman Sea bays and distant islands in soft morning light, a white tourist minivan parked cleanly along the scenic coastal road, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_doitung:
    'Documentary environmental news photograph of the scenic Kok River winding through misty northern Thai hills near Chiang Rai and Chiang Mai in cool December morning light, riverbanks lined with bamboo and mountain greenery under a pale blue winter sky, calm reflective water, authentic 35mm press photography, no text, no watermarks',
  photo_cm_2:
    'Vibrant editorial culture photograph of the Charming Chiang Mai Flower Festival park in late December, sweeping beds of colorful winter tulips, marigolds, and illuminated floral arches framed by traditional Lanna lanterns at golden hour dusk, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_cm_3:
    'Documentary regional highway news photograph of a scenic mountain highway checkpoint winding southward from Chiang Rai toward central Thailand in crisp early-morning mist, golden dawn light illuminating forested northern ridges, realistic 35mm press photography, no text overlays, no watermarks',
  photo_cm_4:
    'Atmospheric editorial weather photograph of a cool December sunrise over Chiang Mai and Doi Suthep mountain ridge, sea of soft white winter mist drifting through valley pine trees while visitors in knit sweaters enjoy the crisp 12-degree morning air, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_cm_5:
    'Editorial botanical and lifestyle photograph of the glasshouse canopy walkway at Queen Sirikit Botanic Garden in Mae Rim Chiang Mai surrounded by sunlit tropical orchids and cool misty northern forest ridges, natural morning light, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_expo:
    'Documentary regional news photograph of a sunlit provincial supermarket parking lot in Nakhon Ratchasima Isaan Thailand during a crisp cool winter morning, local motorists standing thoughtfully beside parked sedans and pickup trucks holding modern car key fobs under a clear blue sky, authentic Southeast Asian 35mm photojournalism, no text, no watermarks',
  photo_isaan_2:
    'Atmospheric editorial weather photograph of rural rice fields and palm-lined village lanes in Udon Thani and Khon Kaen Isaan at cool winter dawn, golden low sun shining through crisp morning haze as villagers wear warm fleece jackets along the road, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_3:
    'Editorial civic news photograph of the grand neoclassical Bangkok and regional courthouse architecture in crisp December daylight, calm public plaza and tropical trees in front of balanced white facade columns, dignified 35mm documentary press photography, no text overlays, no watermarks',
  photo_isaan_4:
    'Colorful editorial agriculture and horticulture photograph of sunlit flower pavilions and modern smart-farming greenhouse displays at an outdoor regional expo in Udon Thani and Khon Kaen Isaan Thailand, vibrant winter blossoms under clear blue sky, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_5:
    'Editorial holiday-travel photograph of Thailand elevated M6 intercity motorway curving gracefully beside Lam Takhong reservoir and rolling green hills near Nakhon Ratchasima gateway to Isaan, smooth festive traffic flowing beneath a clear December sky, authentic 35mm documentary press photography, no text overlays, no watermarks',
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
