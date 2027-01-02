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
export const CURRENT_ISSUE_NUMBER = 21;
export const CURRENT_ISSUE_DATE_LABEL = 'Samstag, 2. Januar 2027';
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

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue21_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue21_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 21 · 2. Januar 2027).
 * Im Redaktionsmodus sichtbar, bis in der deutschen Hauptausgabe ein echtes Foto hinterlegt wird;
 * in der Live-Version werden alle nicht belegten Platzhalter und Prompts vollständig entfernt.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Authoritative diplomatic press photograph inside Thailand Ministry of Foreign Affairs emergency crisis operations center in Bangkok showing senior Thai diplomats reviewing Middle East regional maps and consular evacuation rosters on wide screens, crisp editorial lighting, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_nat_tourism_fee:
    'Documentary highway road-safety press photograph along a major Thai expressway on January 2 showing uniformed Thai highway police officers and emergency rescue paramedics inspecting returning holiday motorists and motorcyclists at a Seven Dangerous Days checkpoint, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_nat_3:
    'Crisp economic and regulatory press photograph inside a modern Thai customs digital trade center and government laboratory symbolizing PM Anutin 2027 energy-transition agenda and Thailand live online National Single Window cannabis export portal, authentic 35mm press photography, no text overlays, no watermarks',
  photo_nat_4:
    'Warm civic service press photograph inside Thailand Department of Consular Affairs passport office in Bangkok showing smiling Thai citizens collecting crisp same-day express passports at orderly service counters during the January fee-waiver gift week, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_nat_5:
    'Dramatic seasonal weather landscape photograph over Thailand northern and northeastern ridges as brisk blue cold-front winds sweep across mountain valleys while dark monsoon clouds gather over the distant southern Gulf horizon, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_bkk_rattanakosin:
    'Busy metropolitan transit press photograph at Bangkok Mo Chit bus terminal and inbound elevated expressway on January 2 showing extra interprovincial coaches arriving and highway officers guiding heavy New Year return traffic into the capital, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_ferry:
    'Warm human-interest civic photograph in a sunlit Bangkok public park showing cheerful Thai schoolchildren painting and talking with city educators ahead of National Children Day 2027 emotional well-being theme, authentic 35mm editorial photojournalism, no text overlays, no watermarks',
  photo_bkk_3:
    'Crisp aviation-operations photograph inside Bangkok Suvarnabhumi International Airport departure concourse showing airline assistance desks helping international passengers adjust connecting itineraries amid Middle East flight rescheduling while Thai flights operate smoothly, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_4:
    'Dynamic behind-the-scenes cinema production photograph on a bustling Bangkok film set showing international camera crews, boom microphones, and lighting rigs filming along a colorful Chinatown street symbolizing Thailand 2027 foreign film-shoot boom, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_bkk_5:
    'Bright crisp afternoon cityscape photograph over central Bangkok skyline and Lumpini Park bathed in clear breezy blue skies as brisk northeast monsoon winds clear winter PM2.5 haze from the capital, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_tomorrowland:
    'Dramatic coastal-weather press photograph at Bali Hai Pier in Pattaya showing bright red marine warning flags fluttering sharply in brisk northeast winds above whitecapped choppy Gulf waves as marine officers regulate Koh Larn ferry departures, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_pty_2:
    'Authoritative tourist-safety editorial photograph along Pattaya Bali Hai Pier walkway showing uniformed Thai Tourist Police and municipal officers distributing orange life jackets and checking passenger counts for Koh Larn ferries, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_pty_3:
    'Crisp maritime-safety editorial photograph at Koh Loy Pier in Sriracha showing Chonburi police officers inspecting ferry safety gear and checking rental motorbikes near the waterfront with Koh Si Chang visible across the bay, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_pty_4:
    'Busy highway and resort-city photograph showing outbound holiday vehicles along Sukhumvit Road and Motorway 7 leaving Pattaya toward Bangkok under clear blue January 2 afternoon skies after Countdown 2027, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_5:
    'Sunlit breezy coastal photograph along Jomtien and Pattaya Beach showing swaying palm fronds, dry 32-degree sunny skies, whitecaps rolling across the bay, and beachgoers relaxing on loungers behind coastal safety markers, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_pier:
    'Serious respectful road-safety press photograph along a wet southern Thailand highway in Surat Thani showing emergency medical rescue teams and highway police assisting international passengers near a stopped tour coach bound for the Koh Samui ferry piers, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_samui_2:
    'Atmospheric monsoon seascape photograph over Koh Samui Chaweng and Bophut coastline under heavy slate-gray rain clouds, swaying coconut palms, and choppy white-crested Gulf of Thailand waves during the January 2 marine advisory, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_3:
    'Lively maritime-logistics photograph at Nathon and Donsak ferry terminals showing large white vehicle-and-passenger ferries docking steadily under overcast Gulf skies as marine crews secure mooring lines for post-New Year island transfers, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_4:
    'Inviting aviation-travel photograph inside Samui tropical garden open-air airport arrival pavilion showing smiling European vacationers walking smoothly past luggage carousels and digital arrival kiosks amid lush island greenery, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_5:
    'Moody tropical weather photograph overlooking Koh Samui forested hills shrouded in passing monsoon mist with glimpses of breaking silver sunlight over the Gulf signaling gradual improvement later in the week, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_bay:
    'Dramatic holiday-traffic press photograph at Ao Thammachat ferry pier in Trat showing a kilometer-long orderly queue of holiday cars and pickup trucks winding along palm-lined roads awaiting roll-on roll-off ferries to Koh Chang, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_chang_2:
    'Vibrant maritime-tourism photograph at Laem Sok Pier in Trat showing sleek high-speed catamarans loading international backpackers and European families wearing life jackets bound for Koh Kood and Koh Mak, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_3:
    'Crystal-clear tropical island photograph overlooking calm turquoise coves of Koh Kood and Koh Mak in Trat province with snorkelers and wooden longtail boats floating over bright coral reefs under sunny January skies, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_4:
    'Orderly highway-police editorial photograph on Trat mainland coastal highway showing uniformed Thai traffic officers coordinating staggered ferry-exit lanes as returning New Year motorists head north toward Bangkok, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_chang_5:
    'Sun-drenched tropical headland photograph over Koh Chang White Sand Beach and emerald rainforest hills under clear 31-degree dry eastern-Gulf skies and gentle offshore breezes, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_phuket_traffic:
    'Authoritative coastal-enforcement press photograph along Karon and Patong beaches in Phuket showing provincial safety inspectors and police officers checking beachfront stalls and enforcing strict bans on illegal fireworks and sky lanterns, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_phuket_2:
    'Crisp international-aviation photograph at Phuket International Airport tarmac and departure lounge showing widebody jets parked at sunlit gates and travelers checking flight boards during minor Middle East rerouting delays, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_3:
    'Authoritative law-enforcement editorial photograph outside Phuket Immigration Bureau and provincial police headquarters showing uniformed Thai immigration officers conducting high-season international security coordination, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_phuket_4:
    'Radiant high-season resort photograph across Phuket Kata Bay and Sino-Portuguese Old Town bustling with international winter holidaymakers enjoying beach promenades and boutique cafes during Thailand Winter Blast 2027, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_phuket_5:
    'Warm tropical coastal photograph over Phuket Kamala and Surin beaches on January 2 showing warm 33-degree dappled sunshine, mild Andaman breezes, and distant silver rain clouds building on the southwest horizon, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_doitung:
    'Authoritative northern-Thailand press photograph outside Mae On district office and Chiang Mai aviation perimeter showing municipal safety officials inspecting confiscated paper sky lanterns after unauthorized New Year Eve releases, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_cm_2:
    'Crisp highland-winter photograph at Doi Inthanon and Chiang Mai mountain viewpoint on January 2 morning showing bundled-up visitors in knit hats watching swirling white valley mist as the cold front drops summit lows toward 6 degrees, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_3:
    'Vibrant artisan and botanical festival photograph at Charming Chiang Mai Flower Festival and Baankangwat craft village showing blooming winter tulips, ceramic pottery stalls, and smiling visitors strolling beneath sunlit trees, authentic 35mm press photography, no text overlays, no watermarks',
  photo_cm_4:
    'Colorful traditional Lanna craft photograph inside Bo Sang village near Chiang Mai showing skilled artisans hand-painting bright bamboo paper umbrellas and festive banners preparing for the January Winter Fair and Umbrella Festival, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_5:
    'Documentary mountain-highway safety photograph along Highway 11 between Chiang Mai and Chiang Rai showing Thai highway police conducting strict speed and sobriety inspections for returning holiday traffic, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_isaan_expo:
    'Sweeping traffic-report press photograph over Thailand elevated M6 motorway and Mittraphap Road near Lam Takhong in Nakhon Ratchasima packed with slow-moving Bangkok-bound return traffic while roadside highway crews open emergency lanes and EV chargers, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_isaan_2:
    'Crisp winter morning photograph along a bustling morning market street in Khon Kaen and Nakhon Ratchasima showing cheerful Isaan residents wearing fleece jackets and wool beanies buying steaming grilled pork skewers in brisk 14-degree cold-front air, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_3:
    'Warm community-festival photograph at UD Town plaza in Udon Thani and Khon Kaen winter promenade showing lingering festive holiday lanterns, smiling homecoming families, and lively street food vendors enjoying crisp winter evenings, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_4:
    'Serene wellness-tourism editorial photograph at a contemporary herbal spa pavilion and lush lotus pond resort in upper Isaan near Udon Thani and Khon Kaen representing TAT 2027 longevity and wellness travel push, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_5:
    'Authoritative road-safety press photograph along a major Isaan highway intersection showing Thai traffic police and volunteer rescue teams operating a strict zero-tolerance Seven Dangerous Days helmet and breathalyzer checkpoint, authentic 35mm photojournalism, no text overlays, no watermarks',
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
