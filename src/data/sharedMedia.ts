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
export const CURRENT_ISSUE_NUMBER = 16;
export const CURRENT_ISSUE_DATE_LABEL = 'Montag, 28. Dezember 2026';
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

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue16_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue16_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 16 · 28. Dezember 2026).
 * Im Redaktionsmodus sichtbar, bis in der deutschen Hauptausgabe ein echtes Foto hinterlegt wird;
 * in der Live-Version werden alle nicht belegten Platzhalter und Prompts vollständig entfernt.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Authoritative editorial news photograph outside the Supreme Court of Thailand and modern Parliament dome along the Chao Phraya River in crisp morning light, neat rows of empty blue leather senate seats visible in soft architectural reflection symbolizing the suspension of 25 senators over 2024 election collusion petitions, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_nat_tourism_fee:
    'Editorial business and diplomatic news photograph along a quiet cross-border commercial street near the Thai-Cambodian frontier, neatly shuttered convenience store facade under calm blue late-December sky symbolizing corporate pullbacks and the EU ceasefire peace appeal, authentic 35mm press photography, no text overlays, no watermarks',
  photo_nat_3:
    'Editorial law-enforcement news photograph of uniformed Royal Thai Police officers conducting an orderly pre-New Year safety briefing beside neat patrol vehicles in Bangkok morning sunlight for the Safe Thailand Happy Journeys campaign, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_nat_4:
    'Crisp editorial economic photograph at a sunlit modern Thai PTT fuel station in Bangkok with motorists refueling family sedans ahead of the 1-baht New Year fuel discount, gleaming pumps and green palm backdrop, authentic 35mm press photography, no text overlays, no watermarks',
  photo_nat_5:
    'Dramatic split-mood Thai winter weather editorial photograph overlooking cool misty hills in upper Thailand at golden dawn, crisp pale sky above green ridges reflecting the late-December Chinese high-pressure cold front, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_bkk_rattanakosin:
    'Atmospheric editorial environmental photograph of the Bangkok skyline seen from a riverside footbridge at dawn, soft winter haze lingering above high-rise towers while commuters walk past wearing crisp protective masks and light jackets, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_ferry:
    'Dynamic editorial transit photograph of a sleek elevated Bangkok BTS Skytrain gliding above glowing expressway lanes packed with outbound New Year holiday sedans heading toward northern and northeastern Thailand at dusk, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_bkk_3:
    'Understated serious editorial news photograph outside a quiet mid-rise Bangkok hotel entrance in early morning shade, Thai forensic response van parked discreetly along the curb behind polite police tape during investigation, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_4:
    'Respectful documentary crime-beat photograph of a residential apartment lane in urban Bangkok in crisp daylight, calm uniformed Thai police officers walking along a quiet soi conducting neighborhood inquiries, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_5:
    'Lively editorial city photograph along Ratchaprasong avenue near CentralWorld in Bangkok at twilight, festive illuminated holiday arches glowing above neatly arranged safety barricades and patrolling officers ahead of New Year Eve, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_tomorrowland:
    'Dramatic coastal weather news photograph along Pattaya Beach and Bali Hai Pier with bright red warning flags whipping briskly in strong northeast gusts above choppy white-capped Gulf waves and grounded small speedboats, authentic 35mm press photography, no text overlays, no watermarks',
  photo_pty_2:
    'Understated serious editorial traffic-safety photograph along a tree-lined residential road near Mapprachan Reservoir in East Pattaya at early twilight, flashing amber warning lights illuminating a quiet stretch of asphalt, authentic 35mm press photography, no text overlays, no watermarks',
  photo_pty_3:
    'Editorial nightlife-patrol news photograph along a bustling neon-lit Pattaya side street and beachfront promenade at dusk, uniformed Thai tourist police officers walking calmly past lively holiday crowds, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_pty_4:
    'Vibrant twilight editorial photograph of final concert stage lighting checks along Central Pattaya Beach ahead of New Year Countdown 2027, palm trees framing neat rows of food stalls and calm crowds gathering by the shore, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_5:
    'Crisp daytime civic photograph along sunny Jomtien Beach promenade in Pattaya under deep cobalt sky, smiling holidaymakers strolling beneath swaying palms while a neat tourist police patrol car cruises along Beach Road, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_pier:
    'Powerful maritime weather photograph of towering 2-to-4-meter monsoon waves crashing against Koh Samui palm-fringed coast under windswept slate-blue skies, red swimming warning flag fluttering sharply in foreground, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_2:
    'Editorial ferry transport photograph at Donsak and Nathon piers showing a large sturdy car-and-passenger ferry easing carefully toward the concrete ramp amid white-capped Gulf swells while attentive travelers wait with luggage, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_3:
    'Hopeful golden-hour coastal photograph overlooking Koh Samui tranquil hillside bay as storm clouds part to reveal glowing late-afternoon sunbeams across calming turquoise waters ahead of New Year Eve, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_4:
    'Warm lifestyle editorial photograph inside an open-air hillside Thai cooking school and spa terrace on Koh Samui overlooking lush jungle palms, smiling international travelers preparing fresh herbs while sea breezes rustle outside, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_5:
    'Editorial safety-inspection photograph along a Koh Samui harbor walkway in bright morning light, uniformed Thai marine and immigration officers conducting friendly holiday document and boat-safety checks, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_bay:
    'Serene editorial travel photograph of Koh Chang peaceful white-sand bay and turquoise cove backed by emerald rainforest mountains, vacationers relaxing calmly beside wooden longtail boats illustrating safe island conditions, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_2:
    'Crisp holiday-transport photograph at Ao Thammachat ferry pier in Trat showing orderly lines of family sedans boarding a wide steel car ferry smoothly beneath sunny blue late-December skies and green palms, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_3:
    'Quiet documentary landscape photograph near the closed Ban Hat Lek border crossing in eastern Trat province, calm coastal highway winding beneath misty green hills symbolizing a full year of fragile ceasefire, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_4:
    'Editorial local-commerce photograph in a lively sunlit market town in Trat province, smiling local fruit and seafood vendors serving holiday motorists heading toward Koh Chang ferries amid shifting regional trade, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_5:
    'Idyllic tropical leisure photograph along Koh Kood and Koh Chang calm western beach at 30 degrees Celsius, crystal-clear emerald shallows with colorful kayaks and sun-dappled palm shadows inviting year-end swimmers, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_phuket_traffic:
    'Serious documentary night-patrol news photograph along a scenic coastal roundabout in Wichit, Phuket, uniformed Thai police officers standing beside neatly lined-up confiscated street motorbikes under warm streetlights, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_2:
    'Lighthearted daytime editorial street photograph along a busy palm-lined avenue near Patong Beach in Phuket, bright tropical sunshine and colorful tuk-tuks cruising beside a wide concrete landscaped road median evoking Phuket viral parking buzz, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_phuket_3:
    'Joyful celebratory cultural photograph of a vibrant concert stage spotlight illuminating a smiling young Thai female vocalist with microphone in warm golden stage lights evoking Phuket pride over The Voice Thailand 2026 victory, authentic 35mm editorial photography, no text overlays, no watermarks',
  photo_phuket_4:
    'Editorial coastal-patrol photograph along serene golden Khao Lak shoreline in Phang Nga north of Phuket, marine wildlife ranger launching a compact survey drone over calm turquoise Andaman shallows in crisp morning light, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_5:
    'Sunlit tropical Andaman coast photograph overlooking Kata and Patong bays in Phuket under bright blue December sky, sparkling calm emerald waters and catamarans anchored cleanly while fresh seasonal breeze ripples beach umbrellas, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_doitung:
    'Respectful dramatic mountain-road news photograph along a winding steep mist-fringed descent curve on Doi Inthanon in Chiang Mai at dawn, bright yellow hairpin-turn warning chevrons framed by cool mountain pines emphasizing road safety, authentic 35mm press photography, no text overlays, no watermarks',
  photo_cm_2:
    'Crisp breathtaking winter sunrise photograph from a northern Thai mountain ridge in Chiang Mai, delicate morning frost gleaming on alpine leaves above a golden sea of valley clouds as bundled hikers in knit hats gaze out, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_3:
    'Scenic northern Thailand highland travel photograph overlooking terraced strawberry hills and mountain viewpoints near Mon Jam and Doi Suthep under clear azure winter sky, happy families strolling along wooden viewing decks, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_4:
    'Editorial holiday road-safety photograph near Chiang Mai historic brick moat gate in crisp morning light, uniformed Thai traffic officers conducting polite helmet and sobriety awareness checks for New Year travelers, authentic 35mm press photography, no text overlays, no watermarks',
  photo_cm_5:
    'Cozy sunlit lifestyle photograph along a leafy Chiang Mai old-city lane and wooden specialty coffee terrace in clear winter air, locals in light knitwear enjoying steaming pour-over coffee beneath spotless blue December skies, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_expo:
    'Respectful understated documentary photograph of a quiet rural lane in Buriram province in northeastern Thailand at chilly misty sunrise, cool pale dawn mist drifting over palm trees and neat village homes reflecting the sudden winter cold snap, authentic 35mm press photography, no text overlays, no watermarks',
  photo_isaan_2:
    'Atmospheric early-morning winter photograph across open Isaan rice fields in Khon Kaen and Korat, villagers wearing warm wool beanies and colorful scarves warming hands beside a steaming morning market stall in crisp 10-degree air, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_3:
    'Festive twilight editorial photograph at Khon Kaen landmark city gate illuminated with warm silk-inspired festival lights and open-air concert stage preparations ahead of the Silk and Sound New Year countdown, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_4:
    'Stunning sunrise nature photograph across Udon Thani famous Red Lotus Sea (Talay Bua Daeng) carpeted with thousands of glowing pink lotus blossoms, wooden longtail boats gliding across calm misty water with bundled travelers photographing dawn, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_5:
    'Sweeping sunlit highway photograph of steady smooth holiday car traffic cruising along the scenic M6 intercity motorway curving past Lam Takhong reservoir toward Korat in northeastern Thailand under clear winter sky, authentic 35mm press photography, no text overlays, no watermarks',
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
