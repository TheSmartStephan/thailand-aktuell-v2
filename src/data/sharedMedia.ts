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
export const CURRENT_ISSUE_NUMBER = 20;
export const CURRENT_ISSUE_DATE_LABEL = 'Freitag, 1. Januar 2027';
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

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue20_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue20_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 20 · 1. Januar 2027).
 * Im Redaktionsmodus sichtbar, bis in der deutschen Hauptausgabe ein echtes Foto hinterlegt wird;
 * in der Live-Version werden alle nicht belegten Platzhalter und Prompts vollständig entfernt.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Authoritative political editorial photograph outside Thailand Government House Thai Khu Fah building in Bangkok bathed in crisp golden New Year Day morning light with Thai national flags gently fluttering as Thailand launches its 2027 economic agenda and IMF World Bank host year, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_nat_tourism_fee:
    'Documentary road-safety press photograph along a major Thai highway on New Year Day morning showing highway police officers and emergency medical rescue teams inspecting holiday drivers at a Seven Dangerous Days safety checkpoint, crisp natural sunlight, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_nat_3:
    'Crisp economic and industrial editorial photograph of gleaming new electric vehicles lined up on a modern Thai auto showroom floor alongside an automated medical herb customs inspection lab symbolizing Thailand January 1 EV excise tax hike and digital cannabis export platform, authentic 35mm press photography, no text overlays, no watermarks',
  photo_nat_4:
    'Warm cultural New Year Day editorial photograph of smiling Thai families and foreign travelers strolling through the sunlit grounds of Bangkok National Museum and ancient Ayutthaya temples enjoying free January 1 admission under bright blue skies, authentic 35mm press photography, no text overlays, no watermarks',
  photo_nat_5:
    'Dramatic seasonal weather photograph overlooking Thailand northern highland ridge and central plains transitioning from warm hazy New Year Day sunshine into crisp blue winter winds ahead of the January 2 to 5 cold surge, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_bkk_rattanakosin:
    'Spectacular wide-angle midnight press photograph across Bangkok Chao Phraya River showing 1000 glowing golden synchronized drones and luminous temple spire projection mapping above Wat Arun framed by radiant 2027 New Year fireworks, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_ferry:
    'Dazzling riverside festival photograph outside ICONSIAM in Bangkok showing a 1400-meter low-smoke eco-friendly Thai sticky-rice fireworks arc reflecting on the Chao Phraya River above cheering concert crowds, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_3:
    'Electric urban celebration photograph at CentralWorld Ratchaprasong plaza in Bangkok packed with jubilant midnight revelers waving glow sticks beneath towering neon screens and confetti showers celebrating New Year 2027, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_4:
    'Clean late-night metropolitan transit photograph at Bangkok BTS Skytrain and MRT underground stations at 1:30 AM on January 1 showing orderly smiling revelers riding extended holiday rail services safely home without fireworks, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_bkk_5:
    'Atmospheric New Year morning urban photograph over central Bangkok skyline veiled in pale amber PM2.5 winter haze as morning joggers and commuters wear N95 face masks along Lumpini Park waiting for January 2 cold winds to clear the air, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_tomorrowland:
    'Vibrant New Year coastal celebration photograph along Pattaya Beach Road packed with cheering revelers beneath brilliant midnight fireworks bursting over Pattaya Bay during the MONOMAX Pattaya Countdown 2027 finale, authentic 35mm press photography, no text overlays, no watermarks',
  photo_pty_2:
    'Authoritative coastal-safety editorial photograph at Bali Hai Pier and Koh Larn ferry landing in Pattaya showing uniformed Tourist Police, marine officers, and paramedics guiding smiling New Year Day island-hoppers safely aboard white ferries, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_pty_3:
    'Crisp nightlife and traffic-enforcement editorial photograph along Pattaya Walking Street and Second Road showing Chonburi provincial police and immigration officers conducting calm New Year road-safety and sobriety checks, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_pty_4:
    'Lively New Year Day hospitality photograph along Pattaya bayfront resorts and Jomtien beach cafes fully booked with international families and retirees enjoying tropical brunch beneath swaying palm trees, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_5:
    'Sun-drenched New Year Day beach photograph overlooking calm turquoise waters of Pattaya Bay and Koh Larn under bright 33-degree sunshine with sailboats and beach strollers enjoying the mild pre-cold-front breeze, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_pier:
    'Serious documentary road-safety photograph along a rain-slicked low-lying stretch of Bo Phut road on Koh Samui with municipal workers clearing drainage grates and cautionary traffic cones guiding motorbike riders carefully, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_samui_2:
    'Crisp maritime infrastructure photograph at Nathon and Bangrak ferry piers on Koh Samui showing modern passenger gangways, docked Gulf ferries, and marine engineers surveying January pier upgrade preparations, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_3:
    'Refined architectural lifestyle photograph of luxury contemporary hillside pool villas overlooking Koh Samui turquoise northeast bay bathed in crisp New Year morning sunshine reflecting Thailand 2027 coastal property boom, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_4:
    'Cheerful holiday-travel photograph at Samui open-air tropical garden airport terminal showing arriving New Year vacationers walking past blooming orchids from a parked turboprop jet under bright island skies, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_5:
    'Peaceful tropical island horizon photograph along Chaweng and Bophut beaches on Koh Samui under partly sunny 31-degree New Year Day skies with light Gulf breezes before scattered monsoon clouds gather for January 2, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_bay:
    'Crisp holiday-logistics photograph at Ao Thammachat ferry pier in Trat showing continuous car ferry boarding ramps smoothly loading long lines of holiday vehicles bound for Koh Chang under warm January 1 sunlight, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_2:
    'Authoritative traffic-discipline editorial photograph on the approach road to Laem Ngop pier in Trat showing uniformed Thai highway police keeping holiday vehicle lanes strictly orderly and blocking queue-jumpers, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_chang_3:
    'Vibrant island-hopping photograph at Laem Sok and Bang Bao piers showing smiling travelers wearing bright orange lifejackets boarding high-speed catamarans bound for Koh Kood and Koh Mak across sparkling eastern Gulf waters, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_4:
    'Inviting eco-tourism photograph along Koh Chang lush rainforest coastline and White Sand Beach showing boutique timber resorts at peak New Year occupancy with families kayaking over calm clear bays, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_5:
    'Sunlit tropical coastal photograph overlooking Koh Chang western headland under warm 31-degree clear New Year Day skies with gentle calm waters and distant mainland ferries crossing smoothly, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_phuket_traffic:
    'Somber respectful photojournalism photograph along Karon Beach in Phuket at New Year morning showing yellow police safety tape, emergency rescue responders, and municipal safety inspectors reviewing midnight firework launch zones, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_phuket_2:
    'Joyful multicultural celebration photograph in Phuket Old Town and Patong beach plaza bathed in warm golden Sino-Portuguese heritage lanterns and festive New Year 2027 concert stage lighting, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_3:
    'Dynamic aviation-hub photograph inside Phuket International Airport arrivals hall teeming with international New Year holidaymakers and sunlit passenger jets taxiing outside the glass facade, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_4:
    'Authoritative international-aviation editorial photograph on the sunlit tarmac of Phuket International Airport showing civil aviation inspectors reviewing widebody aircraft documentation beneath clear tropical skies, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_phuket_5:
    'Radiant New Year Day Andaman seascape photograph overlooking Kata and Kamala beaches in Phuket under clear 33-degree sunshine and calm turquoise water with smiling beachgoers and cautious coastal road patrols, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_doitung:
    'Festive northern-Thailand editorial photograph around Chiang Mai Old City moat, One Nimman, and Think Park bustling with 250000 smiling New Year visitors enjoying winter street fairs, glowing lanterns, and artisan stalls, authentic 35mm press photography, no text overlays, no watermarks',
  photo_cm_2:
    'Crisp mountain-winter editorial photograph at Doi Inthanon viewpoint in Chiang Mai at sunrise showing bundled-up holiday visitors admiring golden rays piercing a sea of white valley clouds in chilly morning air, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_3:
    'Colorful botanical-garden editorial photograph at Chiang Mai Botanic Festival showcasing vibrant winter flower terraces, orchids, and eco-biodiversity pavilions explored by cheerful families on New Year Day, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_4:
    'Warm creative-economy editorial photograph inside a sunlit contemporary Lanna craft coffee roastery and design studio in Chiang Mai Nimman neighborhood welcoming New Year guests into 2027, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_5:
    'Serene crisp winter panorama overlooking Chiang Mai valley and pine-clad northern ridges bathed in cool 16-degree morning mist and bright blue skies ahead of the sharp January 2 cold front, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_expo:
    'Dynamic motorsport editorial photograph at Chang International Circuit in Buriram showing grandstands, sweeping asphalt curves, and racing heritage banners under bright Isaan sunlight symbolizing Thailand MotoGP commitment through 2031, authentic 35mm press photography, no text overlays, no watermarks',
  photo_isaan_2:
    'Vibrant provincial-festival photograph around Thao Suranari Monument and Korat City Hall in Nakhon Ratchasima illuminated by festive New Year lights, live music concert stages, and joyful families celebrating the 12-night fair, authentic 35mm press photography, no text overlays, no watermarks',
  photo_isaan_3:
    'Sweeping infrastructure photograph along Thailand elevated M6 Bang Pa-in to Nakhon Ratchasima motorway winding above green hills near Lam Takhong reservoir with smooth toll-free New Year holiday traffic flowing cleanly, authentic 35mm press photography, no text overlays, no watermarks',
  photo_isaan_4:
    'Lively regional-commerce photograph along a sunny commercial boulevard and bustling fresh market district in Nakhon Ratchasima reflecting upbeat local retail discussions and Isaan economic resilience entering 2027, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_5:
    'Crisp golden New Year morning photograph over Phu Kradueng sandstone cliffs and misty Loei pine highlands in Isaan with bundled-up campers enjoying brisk 17-degree air ahead of tomorrow sharp cold surge, authentic 35mm documentary photography, no text overlays, no watermarks',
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
