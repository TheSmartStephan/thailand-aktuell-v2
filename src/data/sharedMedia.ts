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
export const CURRENT_ISSUE_NUMBER = 15;
export const CURRENT_ISSUE_DATE_LABEL = 'Sonntag, 27. Dezember 2026';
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

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue15_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue15_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 15 · 27. Dezember 2026).
 * Im Redaktionsmodus sichtbar, bis in der deutschen Hauptausgabe ein echtes Foto hinterlegt wird;
 * in der Live-Version werden alle nicht belegten Platzhalter und Prompts vollständig entfernt.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Editorial political news photograph outside Government House Bangkok in crisp sunny morning light, Thai press corps journalists with notebooks and microphones gathered respectfully before classic Thai colonial facade symbolizing annual satirical cabinet nicknames and NIDA economic poll debate, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_nat_tourism_fee:
    'Editorial diplomatic news wide shot at an international airport tarmac and sunlit conference pavilion overlooking karst mountains in southern China, Thai diplomatic delegation preparing for Lancang-Mekong Cooperation summit talks with calm regional flags softly blurred, authentic 35mm press photography, no text overlays, no watermarks',
  photo_nat_3:
    'Editorial civil-safety photograph of Thai DDPM emergency response officers reviewing weather and fire-prevention maps outdoors in breezy clear late-December daylight across central Thailand, neat patrol truck nearby, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_nat_4:
    'Editorial tourism-economy photograph overlooking a vibrant festive riverfront plaza in Bangkok bathed in twilight gold as travelers stroll beside illuminated lanterns ahead of New Year 2027 holiday surge, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_nat_5:
    'Respectful solemn editorial photograph on a tranquil Andaman Sea beach in southern Thailand at dawn, white jasmine flowers and gentle candles laid quietly near the water honoring the 22nd anniversary of the 2004 Indian Ocean tsunami, natural 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_bkk_rattanakosin:
    'Crisp editorial Bangkok skyline photograph from a public skywalk overlooking Chao Phraya River and gleaming temple spires under bright cobalt December sky, breezy clear morning air with commuters wearing light sweaters and cardigans, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_bkk_ferry:
    'Dramatic twilight editorial photograph of Wat Arun Temple of Dawn glowing golden across the Chao Phraya River beside riverside promenade stage lighting and calm safety barriers ahead of New Year Countdown 2027, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_3:
    'Understated serious editorial crime-reporting photograph outside a modern Bangkok investigation bureau courthouse in morning daylight, Thai legal folders and plainclothes officers entering glass doors calmly symbolizing financial trail probes, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_4:
    'Atmospheric night-transit photograph of an elevated Bangkok BTS Skytrain and glowing expressway lanes guiding smooth holiday traffic out of the illuminated downtown skyline after dusk, crisp 35mm documentary photography, no text overlays, no watermarks',
  photo_bkk_5:
    'Warm editorial press-room photograph inside a sunlit Bangkok media pavilion with vintage microphones, fountain pens, and coffee cups arranged across a wooden table evoking traditional year-end satirical cabinet nicknames, natural 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_tomorrowland:
    'Serious documentary news photograph outside a dim side-street commercial building in central Pattaya at dawn with flashing blue-and-red Thai administrative patrol lights illuminating closed glass doors after nightlife inspection, authentic 35mm press photography, no text overlays, no watermarks',
  photo_pty_2:
    'Crisp civic transport photograph along the newly reopened Khao Talo railway-side road in East Pattaya on a bright Sunday morning, smooth steady car flow along clean asphalt framed by palm trees easing holiday congestion, natural 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_pty_3:
    'Respectful understated editorial news photograph outside a calm palm-lined suburban residential street in Pattaya in bright morning sunlight, Thai police patrol pickup parked discreetly during ongoing investigation, authentic 35mm press photography, no text overlays, no watermarks',
  photo_pty_4:
    'Festive twilight editorial photograph along Central Pattaya Beach promenade with open-air concert stage lighting, neat rows of street-food canopies preparing dishes, and palm trees glowing ahead of New Year Countdown 2027, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_5:
    'Sunny idyllic coastal photograph of Jomtien and Naklua beaches in Pattaya under crisp blue December sky, brisk coastal breeze rippling turquoise Gulf waters as holidaymakers relax peacefully under umbrellas, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_pier:
    'Dramatic maritime weather photograph of powerful two-to-four-meter northeast monsoon waves crashing near Koh Samui rocky shoreline under windswept grey-blue skies, small fishing boats hauled safely onto dry sand, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_2:
    'Editorial ferry transport photograph of a large sturdy car-and-passenger ferry gliding across choppy white-capped turquoise Gulf waters toward Koh Samui pier under breezy winter morning clouds, attentive deck crew guiding motorists, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_3:
    'Refined lifestyle editorial photograph of a sheltered luxury hillside infinity-pool terrace overlooking Koh Samui coconut groves and stormy horizon, warm evening lanterns framing a candlelit New Year gala table, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_4:
    'Editorial safety-inspection photograph along a Koh Samui harbor pier in bright daylight, uniformed maritime inspectors carefully checking bright orange life jackets and vessel mooring lines ahead of New Year holidays, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_5:
    'Cozy scenic travel photograph of a hillside specialty coffee cafe perched above lush green jungle slopes on southern Koh Samui, smiling travelers photographing dramatic windswept Gulf views through swaying palms, natural 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_bay:
    'Editorial holiday-traffic photograph from an elevated angle showing a long orderly queue of family cars lined up along the coastal approach road toward Ao Thammachat ferry pier in Trat under bright morning sunshine and green palms, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_2:
    'Idyllic peak-season aerial-style photograph of turquoise bays along Koh Chang and Koh Kood lined with white sand, lush rainforest ridges, and boutique beach bungalows humming with late-December vacationers, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_3:
    'Quiet documentary regional photograph along a calm eastern Trat border market street backed by misty green hills under crisp blue December sky, shuttered trade booths reflecting ongoing border closure wait, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_4:
    'Bright sunlit leisure photograph of Kai Bae Beach on Koh Chang with crystal-clear calm western cove waters, colorful kayaks drifting peacefully, and families relaxing under tropical palms at 30 degrees Celsius, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_5:
    'Editorial conservation photograph of uniformed Thai national park rangers inspecting clean wooden boat piers and floating mooring buoys protecting vibrant turquoise coral shallows around Koh Chang marine park, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_traffic:
    'Serious respectful editorial news photograph outside a provincial Thai courthouse facade in Phuket Town in crisp morning daylight, parked motorbike with warning tag symbolizing strict court enforcement against child endangerment on public roads, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_2:
    'Crisp green-transit editorial photograph of a sleek modern electric circular city bus painted crisp blue stopping cleanly along palm-lined Patong beachfront street as smiling commuters board on a sunny morning, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_phuket_3:
    'Solemn respectful editorial photograph at Loma Park beside Patong Beach in Phuket at golden morning light, white flowers laid gracefully near calm ocean waves during multi-faith tsunami remembrance ceremony, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_4:
    'Editorial law-enforcement news photograph near Chalong Bay Pier and Phuket Town street in clear daylight, Royal Thai Marine Police officers in crisp uniforms speaking calmly on sunlit harbor walkway during holiday crackdown, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_phuket_5:
    'Editorial road-safety checkpoint photograph along a sunny palm-fringed main avenue in Phuket heading into New Year week, smiling traffic officers checking motorcycle helmets beside calm blue Andaman horizon, authentic 35mm photojournalism, no text overlays, no watermarks',
  photo_cm_doitung:
    'Breathtaking crisp winter morning photograph atop Doi Inthanon peak in Chiang Mai, delicate white frost shimmering across alpine grass above a glowing golden sea of valley clouds as warmly dressed hikers watch sunrise, authentic 35mm press photography, no text overlays, no watermarks',
  photo_cm_2:
    'Warm community health editorial photograph in a misty northern Thai highland village at dawn, smiling elders wrapped in colorful woven shawls and wool beanies sipping warm herbal tea beside sunlit wooden veranda, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_3:
    'Editorial civic safety photograph inside a charming historic Chiang Mai boutique rooftop courtyard at dusk, inspectors calmly checking tidy fire extinguishers and clear emergency exit stairways framed by soft paper lanterns, authentic 35mm press photography, no text overlays, no watermarks',
  photo_cm_4:
    'Vibrant highland festival photograph in Chiang Rai during Colors of Doi Tung cool-season peak, terraced mountain flower gardens blooming brightly beneath crisp azure December sky and ethnic Lanna craft displays, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_5:
    'Cozy lifestyle editorial photograph along a tree-lined Nimmanhaemin cafe terrace in Chiang Mai on a crisp 12-degree morning, stylish locals in knit sweaters cradling steaming latte cups amid golden sunlight and potted greenery, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_expo:
    'Atmospheric early-morning winter documentary photograph across wide northeastern Thailand Isaan fields in Korat and Khon Kaen, crisp pale mist swirling around bundled villagers wearing bright wool hats and scarves collecting warm folded blankets, authentic 35mm press photography, no text overlays, no watermarks',
  photo_isaan_2:
    'Sweeping elevated highway photograph of the scenic M6 intercity motorway curving beside Lam Takhong lake and hills toward Korat under spotless blue winter sky, steady outbound stream of holiday sedans heading home to Isaan, authentic 35mm press photography, no text overlays, no watermarks',
  photo_isaan_3:
    'Serene documentary landscape photograph along quiet golden rice fields and rural crossroads near the southern Isaan borderlands under bright morning sunshine, calm village road echoing patience over closed trade checkpoints, authentic 35mm press photography, no text overlays, no watermarks',
  photo_isaan_4:
    'Editorial civic inspection photograph outside a lively evening hotel and convention hall facade in Khon Kaen and Korat, safety officers inspecting wide illuminated doorways and fire-safety hydrants ahead of New Year celebrations, authentic 35mm press photography, no text overlays, no watermarks',
  photo_isaan_5:
    'Warm lively night-market photograph in northeastern Thailand under crisp starry December sky, families wearing cozy hoodies and beanies smiling around steaming terracotta clay-pot hotpot tables glowing in amber lantern light, authentic 35mm documentary photography, no text overlays, no watermarks',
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
