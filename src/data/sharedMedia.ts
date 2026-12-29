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
export const CURRENT_ISSUE_NUMBER = 17;
export const CURRENT_ISSUE_DATE_LABEL = 'Dienstag, 29. Dezember 2026';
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

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue17_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue17_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 17 · 29. Dezember 2026).
 * Im Redaktionsmodus sichtbar, bis in der deutschen Hauptausgabe ein echtes Foto hinterlegt wird;
 * in der Live-Version werden alle nicht belegten Platzhalter und Prompts vollständig entfernt.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Authoritative editorial road-safety photograph at dusk along a major Thai highway checkpoint during the New Year Seven Dangerous Days campaign, uniformed Royal Thai Police officers with glowing traffic batons conducting orderly sobriety checks beside illuminated patrol vehicles, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_nat_tourism_fee:
    'Crisp editorial economic and travel photograph inside Suvarnabhumi Airport international arrivals hall in Bangkok filled with cheerful year-end holidaymakers rolling suitcases beside festive winter decor reflecting Thailand 31 million tourist milestone and SET year-end rally, authentic 35mm press photography, no text overlays, no watermarks',
  photo_nat_3:
    'Formal diplomatic editorial photograph outside the neoclassical facade of Thailand Ministry of Foreign Affairs on Sri Ayudhya Road in Bangkok under crisp morning sky, national flags fluttering calmly symbolizing Thailand UN Charter peace stance, authentic 35mm press photography, no text overlays, no watermarks',
  photo_nat_4:
    'Architectural editorial news photograph of Thailand modern Sappaya-Sapasathan Parliament House golden spire overlooking the Chao Phraya River in morning sunlight, evoking lively Senate floor debates and suspended Upper House seats, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_nat_5:
    'Atmospheric Thai winter morning photograph of delicate mist drifting over green central plains and distant northern hills at golden sunrise as the late-December cold front begins to soften while southern Gulf winds stay brisk, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_bkk_rattanakosin:
    'Spectacular twilight editorial photograph of Wat Arun Temple of Dawn glowing golden along the Chao Phraya River in Bangkok as festive lighting rigs and river barges prepare for the Amazing Thailand Countdown 2027 celebration, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_ferry:
    'Candid urban editorial photograph along a lively Bangkok street near a modern private hospital entrance in soft daylight, a classic blue-and-yellow Thai tuk-tuk parked peacefully beside tropical trees illustrating holiday road safety, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_bkk_3:
    'Atmospheric early-morning cityscape photograph over downtown Bangkok high-rises wrapped in light winter mist and subtle seasonal haze at dawn, commuters crossing an elevated skywalk in light jackets and protective masks, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_4:
    'Editorial civic-safety photograph of uniformed Bangkok fire-safety inspectors checking illuminated emergency exit corridors and fire extinguishers inside a stylish rooftop entertainment venue ahead of New Year Eve crowds, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_bkk_5:
    'Bustling holiday-exodus editorial photograph at Bangkok Mo Chit intercity bus terminal and nearby modern PTT fuel station in warm afternoon sunlight as travelers prepare for the 1-baht New Year fuel discount, authentic 35mm press photography, no text overlays, no watermarks',
  photo_pty_tomorrowland:
    'Vibrant twilight editorial photograph of Central Pattaya Beach Road bursting with festive energy as the three-day Pattaya Countdown 2027 concert stage illuminates palm trees, food stalls, and orderly crowds gathering along the promenade, authentic 35mm press photography, no text overlays, no watermarks',
  photo_pty_2:
    'Serious documentary law-enforcement photograph outside a quiet gated luxury residential villa in Huay Yai near Pattaya in daylight, uniformed Thai immigration officers walking calmly along the driveway after a call-center raid, authentic 35mm press photography, no text overlays, no watermarks',
  photo_pty_3:
    'Editorial night-patrol photograph along a busy Pattaya side street and palm-lined beachfront avenue after sunset, calm uniformed Tourist Police officers walking past glowing storefronts keeping holiday nightlife orderly, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_pty_4:
    'Understated serious documentary photograph along a quiet tree-lined residential housing estate street in Nong Prue, East Pattaya in soft morning shade reflecting ongoing police inquiries, authentic 35mm press photography, no text overlays, no watermarks',
  photo_pty_5:
    'Crisp coastal editorial photograph at Bali Hai Pier in Pattaya under bright blue late-December skies, brisk northeast gusts rippling turquoise water and ferry crews checking safety gear ahead of Koh Larn crossings, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_pier:
    'Serious respectful road-safety editorial photograph along tree-lined Highway 41 in Surat Thani province in early morning mist, emergency rescue vehicles and polite highway police directing traffic smoothly along the southern route to Koh Samui ferries, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_2:
    'Dramatic maritime weather photograph along Koh Samui eastern coastline with powerful 2-to-3-meter white-capped Gulf monsoon waves rolling ashore beneath windswept coconut palms and bright red warning flags, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_3:
    'Authoritative editorial news photograph of a serene southern Thai coastal harbor in Surat Thani and Andaman waters at dawn, uniformed marine police patrol boat moored beside wooden pier evoking regional anti-trafficking enforcement, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_4:
    'Architectural editorial photograph overlooking upscale hillside infinity-pool villas nestled among lush green coconut groves on Koh Samui overlooking the shimmering Gulf of Thailand, illustrating regulatory scrutiny of nominee real estate, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_5:
    'Warm luxury hospitality photograph at a sheltered sunset terrace restaurant on Koh Samui with flickering candlelit tables prepared for New Year Eve gala dinners overlooking calm bay reflections, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_bay:
    'Editorial holiday-transport photograph at Ao Thammachat ferry pier in Trat showing a long orderly 1.5-kilometer queue of family cars waiting patiently under palm trees to board a wide steel Koh Chang car ferry in bright December sunshine, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_2:
    'Quiet documentary landscape photograph near the shuttered Ban Hat Lek eastern border checkpoint in Trat province beneath emerald hills and clear winter sky symbolizing continued border closures, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_3:
    'Lively maritime travel photograph at Laem Sok Pier in Trat showing neatly docked passenger ferries and smiling island holidaymakers boarding with lifejackets for Koh Kood and Koh Mak amid brisk breezes, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_4:
    'Warm local-commerce photograph at a bustling sunny roadside fruit and seafood market in Trat province with cheerful vendors serving holiday car travelers heading toward Koh Chang ferries, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_5:
    'Idyllic tropical beach photograph along Koh Chang wind-sheltered White Sand and Kai Bae bays at 30 degrees Celsius, sparkling turquoise water, wooden longtail boats, and relaxed sunbathers under clear blue sky, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_phuket_traffic:
    'Respectful serious coastal-safety photograph along sweeping Karon Beach in Phuket in soft golden morning light, red-and-yellow lifeguard tower standing watchful beside gently rolling Andaman surf, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_2:
    'Editorial law-enforcement photograph outside Phuket Immigration Office in Phuket Town under crisp tropical morning light, neat patrol vehicles parked along the palm-lined frontage symbolizing international warrant cooperation, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_3:
    'Documentary urban-regulation photograph along a vibrant commercial street in Phuket with uniformed Thai officers walking past colorful shophouses conducting routine dispensary license inspections, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_4:
    'Charming editorial street photograph along historic Thalang Road in Phuket Old Town with pastel Sino-Portuguese shophouses and inviting open-air bistros setting tables for evening diners, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_phuket_5:
    'Crisp civic-preparedness photograph outside a modern flagship shopping mall in Wichit, Phuket during an orderly daytime fire-safety and evacuation training exercise with smiling safety marshals and police officers, authentic 35mm press photography, no text overlays, no watermarks',
  photo_cm_doitung:
    'Striking early-morning sky photograph above Chiang Mai mountain silhouettes and historic temple rooftops with a single glowing golden-lit high-altitude jet contrail streaking across clear winter azure skies, evoking the NARIT fireball mystery solved, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_2:
    'Festive twilight editorial photograph at One Nimman courtyard in Chiang Mai illuminated with warm European-style brick arches, glowing holiday string lights, and live music stage ready for the Glow Countdown, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_3:
    'Scenic mountain road-safety photograph along a winding pine-lined descent curve near KM40 on Doi Inthanon in Chiang Mai wrapped in cool morning mist with bright warning reflectors along the guardrail, authentic 35mm press photography, no text overlays, no watermarks',
  photo_cm_4:
    'Peaceful winter-dawn photograph overlooking a misty northern valley in Chiang Mai and Chiang Rai with golden sunlight piercing cool highland fog above terraced hills and bundled travelers in wool sweaters, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_5:
    'Inviting lifestyle photograph along a sunlit historic moat café terrace in Chiang Mai Old City with locals enjoying steaming artisanal coffee beneath spotless blue winter skies and lush tropical trees, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_expo:
    'Sweeping editorial highway photograph along the scenic toll-free M6 motorway curving past rolling green hills near Pak Chong toward Korat packed with slow-moving New Year family cars and modern electric SUVs under crisp winter sun, authentic 35mm press photography, no text overlays, no watermarks',
  photo_isaan_2:
    'Nostalgic urban-commerce photograph outside a bustling landmark shopping mall plaza in Nakhon Ratchasima (Korat) decorated with bright New Year arches and festive shoppers gathering at dusk, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_3:
    'Museum-grade cultural heritage photograph of an intricately carved thousand-year-old ancient Khmer sandstone lintel displayed with warm museum lighting inside a quiet gallery in Nakhon Ratchasima, authentic 35mm editorial photography, no text overlays, no watermarks',
  photo_isaan_4:
    'Editorial night-response photograph along a quiet suburban avenue in Khon Kaen with amber emergency lights reflecting off clean asphalt beside a parked municipal rescue van, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_isaan_5:
    'Colorful sunlit editorial photograph across the blooming flower gardens and architectural pavilions of the Udon Thani International Horticultural Expo 2026 in Kut Sa with families strolling in pleasant winter sunshine, authentic 35mm documentary photography, no text overlays, no watermarks',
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
