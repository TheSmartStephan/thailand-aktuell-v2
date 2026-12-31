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
export const CURRENT_ISSUE_NUMBER = 19;
export const CURRENT_ISSUE_DATE_LABEL = 'Donnerstag, 31. Dezember 2026';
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

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue19_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue19_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 19 · 31. Dezember 2026).
 * Im Redaktionsmodus sichtbar, bis in der deutschen Hauptausgabe ein echtes Foto hinterlegt wird;
 * in der Live-Version werden alle nicht belegten Platzhalter und Prompts vollständig entfernt.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Authoritative documentary road-safety photograph on New Year Eve during Thailand Seven Dangerous Days campaign, highway patrol officers and rescue ambulance teams coordinating smoothly beside a free-toll Motorway 7 checkpoint with mobile EV charging van nearby, crisp late-December sunlight, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_nat_tourism_fee:
    'Festive cultural twilight editorial photograph at Thailand Ayutthaya Historical Park and Wat Phra Sri Sanphet illuminated by warm golden spotlights as families enjoy free New Year Eve admission before midnight countdown festivities, authentic 35mm press photography, no text overlays, no watermarks',
  photo_nat_3:
    'Sweeping infrastructural documentary photograph overlooking the Mekong River corridor between Nong Khai in Thailand and Vientiane in Laos showing modern steel railway bridge spans and high-speed freight logistics under crisp winter skies, authentic 35mm press photography, no text overlays, no watermarks',
  photo_nat_4:
    'Crisp financial and civic editorial photograph inside Bangkok Stock Exchange trading hall and gilded Yaowarat gold shop display as Thailand SET index closes the year steady at 1487 while local gold prices dip sharply, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_nat_5:
    'Dramatic atmospheric weather photograph across upper Thailand showing warm hazy late-December sunset light over Bangkok skyline transitioning toward misty cool northern mountain ridges ahead of the January 2 cold front, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_bkk_rattanakosin:
    'Atmospheric early-morning urban photojournalism over Pathum Wan and Ratchaprasong in central Bangkok veiled in heavy orange-red PM2.5 New Year Eve winter haze as commuters wearing white N95 masks walk along the elevated skywalk beneath towering malls, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_bkk_ferry:
    'Dynamic night-transit editorial photograph at Bangkok Siam BTS Skytrain interchange glowing warmly after midnight with cheerful New Year Eve revelers tapping contactless bank cards and boarding late-night trains, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_3:
    'Spectacular wide-angle twilight editorial photograph spanning Bangkok Chao Phraya River with dazzling fireworks and synchronized drone formations glowing above ICONSIAM, Wat Arun, and One Bangkok skyline for Countdown 2027, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_4:
    'Charming heritage-meets-creative night photograph along historic Song Wat Road and Phra Sumen Fort in Bangkok Old Town with warm lantern-lit shophouses, specialty cafes, and smiling evening strollers celebrating Bangkok World Best City title, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_bkk_5:
    'Serious urban-security editorial photograph at Ratchaprasong intersection in Bangkok showing uniformed metropolitan traffic police directing evening pedestrian barriers and cyber-patrol cruisers ahead of midnight road closures, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_pty_tomorrowland:
    'Vibrant New Year Eve coastal editorial photograph along Central Pattaya Beach as a massive offshore fireworks barge floats illuminated on the calm Gulf bay opposite packed beachfront concert stages and palm-lined promenades, authentic 35mm press photography, no text overlays, no watermarks',
  photo_pty_2:
    'Lively colorful street-food editorial photograph along Pattaya Beach Road packed with hundreds of neat community food stalls grilling fresh seafood and mango sticky rice under string lights while municipal inspectors monitor drone-free zones, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_3:
    'Heartwarming candid editorial street-life photograph from the back seat of a clean Pattaya taxi cruising palm-lined coastal avenue at golden hour with a cheerful Thai driver smiling warmly and a smartphone GPS glowing on the dashboard, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_4:
    'Authoritative evening security photograph at Pattaya Walking Street entrance and South Pattaya Pier showing uniformed Tourist Police and provincial administrative officers conducting calm New Year Eve crowd-safety patrols, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_pty_5:
    'Sun-drenched tropical coastal photograph overlooking crystal-clear blue skies, 32-degree warm sunshine, and calm glassy turquoise waters as white ferries cross smoothly between Pattaya and Koh Larn on New Year Eve, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_pier:
    'Serious road-safety editorial photograph along Bo Phut ring road on Koh Samui with uniformed Thai traffic police and rescue volunteers inspecting passing motorbikes and urging helmet use under clear tropical sunlight, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_samui_2:
    'Documentary transport-safety photograph on Highway 41 in Surat Thani showing transport officials checking tire treads, brake discs, and driver logbooks of double-decker tour coaches headed toward Koh Samui ferry piers, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_3:
    'Electric beachfront celebration photograph along Chaweng Beach on Koh Samui at twilight with glowing beach-club stages, fire dancers, and festive New Year Eve crowds gathered beside palm trees under starry skies, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_4:
    'Breathtaking scenic tropical photograph of emerald limestone islands and turquoise lagoons in newly reopened Mu Ko Ang Thong National Marine Park near Koh Samui welcoming New Year island-hoppers, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_5:
    'Peaceful coastal horizon photograph overlooking Koh Samui eastern shore as easing 1-to-1.5-meter Gulf swells roll gently past sunlit coconut palms ahead of midnight beach fireworks, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_bay:
    'Crisp holiday-travel editorial photograph at Ao Thammachat ferry pier in Trat showing a long orderly 1.5-kilometer queue of vacation vehicles waiting patiently in tropical sunlight while traffic police enforce fair lane discipline for Koh Chang car ferries, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_2:
    'Inviting tropical resort photograph on Koh Chang west coast showing boutique beachfront bungalows at over 90 percent New Year occupancy with European and Thai travelers relaxing beside turquoise water and jungle hills, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_3:
    'Bustling maritime travel photograph at Laem Sok Pier in Trat with sleek modern high-speed catamarans boarding cheerful backpackers and families bound for Koh Kood and Koh Mak on sparkling blue seas, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_4:
    'Authoritative maritime-safety photograph at Trat eastern Gulf pier showing uniformed Marine Department inspectors checking passenger manifests and bright orange lifejackets before departure to Koh Chang and Koh Kood, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_chang_5:
    'Idyllic late-afternoon tropical photograph along White Sand Beach and Lonely Beach on Koh Chang bathed in warm 31-degree golden sunshine with calm glassy bays ready for New Year Eve dinners on the sand, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_phuket_traffic:
    'Authoritative aviation-diplomacy editorial photograph outside Phuket International Airport international terminal departures plaza showing parked widebody jets on the sunlit tarmac and busy New Year holiday travelers beneath clear skies, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_phuket_2:
    'Dazzling festive night photograph at the historic Chartered Bank intersection in Phuket Old Town illuminated by golden Sino-Portuguese facades, countdown stage lights, and joyful multicultural crowds celebrating Countdown 2027, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_3:
    'Crisp road-safety editorial photograph along Patong coastal road in Phuket where uniformed traffic police remind motorbike riders to fasten helmets and slow down during the Seven Dangerous Days holiday campaign, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_phuket_4:
    'Serious municipal-safety editorial photograph inside an upscale Patong and Kata entertainment venue in Phuket as uniformed fire-safety inspectors test illuminated emergency exits and electrical panels before midnight parties, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_5:
    'Radiant tropical lifestyle photograph overlooking turquoise Patong and Kamala bays in Phuket at 32 degrees Celsius with calm Andaman seas, longtail boats, and international winter vacationers soaking up New Year Eve sunshine, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_doitung:
    'Festive northern-Thailand editorial photograph along Chiang Mai Old City moat and Tha Phae Gate packed with smiling holiday visitors in light winter jackets celebrating beneath warm glowing Lanna paper lanterns, authentic 35mm press photography, no text overlays, no watermarks',
  photo_cm_2:
    'Scenic highland transport photograph at the mountain base of Doi Suthep and Doi Inthanon in Chiang Mai showing cheerful red local songthaew pickup taxis ferrying winter visitors safely up winding pine-lined roads instead of heavy tour buses, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_3:
    'Authoritative law-enforcement editorial photograph outside Chiang Mai Immigration Bureau and tranquil suburban villa gate showing uniformed Thai immigration officers symbolizing the arrest of a high-profile international fugitive, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_cm_4:
    'Charming modern heritage transit photograph of the new sleek electric sightseeing tram gliding quietly past historic Chiang Mai temple walls and artisan cafes during the sunny New Year holiday week, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_5:
    'Crisp highland weather photograph overlooking misty golden dawn above Doi Inthanon and Chiang Mai valley with cool 17-degree morning air and clear mountain vistas ahead of the upcoming January 2 cold snap, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_expo:
    'Vibrant civic-pride editorial photograph at a lively public square in Khon Kaen and Korat showing smiling Isaan residents, university students, and celebratory cultural dancers reflecting the upbeat mood of the annual Isan Poll 2026 awards, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_2:
    'Joyful human-interest editorial photograph inside a warm Nakhon Ratchasima family living room showing a smiling Thai father surrounded by colorful neatly stacked Thai baht banknotes saved over a full year beside a giant decorative cartoon piggy bank, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_3:
    'Vibrant New Year Eve civic photograph in downtown Nakhon Ratchasima showing glowing countdown stages near Thao Suranari monument and smooth late-December evening traffic flowing cleanly along elevated M6 motorway bridges, authentic 35mm press photography, no text overlays, no watermarks',
  photo_isaan_4:
    'Authoritative border-security and trade photograph along the Mekong River crossing in Nong Khai showing Thai border police officers on patrol near the Thai-Lao Friendship Bridge at dusk, authentic 35mm press photojournalism, no text overlays, no watermarks',
  photo_isaan_5:
    'Serene crisp winter-sunset photograph across rolling Isaan rice fields and Loei highland pine ridges bathed in golden late-December light as locals don warm scarves ahead of the sharp January 2 cold snap, authentic 35mm documentary photography, no text overlays, no watermarks',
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
