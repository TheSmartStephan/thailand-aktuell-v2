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
export const CURRENT_ISSUE_NUMBER = 18;
export const CURRENT_ISSUE_DATE_LABEL = 'Mittwoch, 30. Dezember 2026';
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

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue18_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue18_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 18 · 30. Dezember 2026).
 * Im Redaktionsmodus sichtbar, bis in der deutschen Hauptausgabe ein echtes Foto hinterlegt wird;
 * in der Live-Version werden alle nicht belegten Platzhalter und Prompts vollständig entfernt.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Authoritative editorial road-safety photograph on Day 2 of Thailand New Year Seven Dangerous Days campaign, uniformed Royal Thai Police officers inspecting holiday exodus traffic at a sunlit highway checkpoint with cones and patrol cars, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_nat_tourism_fee:
    'Crisp editorial photograph combining Thailand 1-baht New Year fuel discount at a bright modern PTT petrol station forecourt with cheerful holiday drivers refueling before heading upcountry, warm late-December sunlight, authentic 35mm press photography, no text overlays, no watermarks',
  photo_nat_3:
    'Vibrant editorial aviation and tourism photograph inside Suvarnabhumi Airport international arrivals concourse in Bangkok filled with smiling holiday visitors wheeling luggage beneath festive New Year lighting as Thailand nears 31.5 million arrivals, authentic 35mm press photography, no text overlays, no watermarks',
  photo_nat_4:
    'Modern high-tech industrial editorial photograph inside an immaculate Thai electronics manufacturing cleanroom producing AI server circuit boards for BOI-backed digital infrastructure investment, crisp documentary lighting, authentic 35mm press photography, no text overlays, no watermarks',
  photo_nat_5:
    'Graceful cultural heritage editorial photograph of Thai artisans and visitors wearing exquisite handwoven silk Chud Thai traditional attire walking past gilded temple colonnades in morning sunlight celebrating UNESCO Intangible Cultural Heritage recognition, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_bkk_rattanakosin:
    'Dramatic twilight editorial photograph of Bangkok Chao Phraya River between illuminated Wat Arun and glowing ICONSIAM riverfront promenade as barge crews and lighting technicians rehearse for New Year Eve fireworks, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_ferry:
    'Atmospheric early-morning urban photograph overlooking western Bangkok Chao Phraya skyline veiled in soft orange-zone PM2.5 winter haze while BTS Skytrain glides past commuters wearing protective masks, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_bkk_3:
    'Warm family-friendly editorial photograph outside the freshly renovated Bangkok Planetarium in Ekkamai with smiling parents and children entering the iconic white dome under bright December skies for free holiday star shows, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_bkk_4:
    'Dynamic holiday-exodus editorial photograph inside Bangkok gleaming Krung Thep Aphiwat Central Terminal and busy Mo Chit coach departure bays packed with families carrying New Year gift baskets onto upcountry trains and buses, authentic 35mm press photography, no text overlays, no watermarks',
  photo_bkk_5:
    'Serious civic-safety editorial photograph of uniformed Bangkok Metropolitan Administration fire inspectors checking illuminated emergency exit signage and extinguishers inside a chic rooftop venue before New Year Eve crowds arrive, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_pty_tomorrowland:
    'Energetic twilight editorial photograph along Central Pattaya Beach Road illuminated by soaring Countdown concert stages, palm trees, and lively crowds strolling beside the calm Gulf bay, authentic 35mm press photography, no text overlays, no watermarks',
  photo_pty_2:
    'Scenic coastal editorial photograph of the newly opened 390-meter Naklua Fishing Pier in North Pattaya stretching into shimmering Gulf waters with colorful wooden Thai fishing boats unloading fresh crab and strolling sunset visitors, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_3:
    'Calm authoritative editorial night-patrol photograph along palm-lined Jomtien and Pattaya Beach Road showing uniformed Royal Thai Police and Tourist Police officers patrolling brightly lit sidewalks, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_pty_4:
    'Sun-drenched coastal lifestyle photograph overlooking crystal-clear blue skies and sparkling turquoise water along Wong Amat and Jomtien beaches in Pattaya at dry 30 degrees Celsius winter sunshine, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_5:
    'Lively maritime-safety editorial photograph at Bali Hai Pier in Pattaya as uniformed Marine Department inspectors check bright orange lifejackets and passenger counts boarding large wooden Koh Larn ferries on calm seas, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_pier:
    'Serious road-safety editorial photograph along palm-lined Highway 41 in Surat Thani where highway police and transport inspectors conduct strict brake and driver sobriety checks on interprovincial tour coaches bound for Koh Samui piers, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_2:
    'Inviting aviation-lifestyle photograph at Koh Samui open-air tropical garden airport with thatched pavilions, hibiscus flowers, and cheerful international winter travelers arriving seamlessly on codeshare flights, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_3:
    'Festive tropical resort editorial photograph overlooking Chaweng Bay and Fisherman Village on Koh Samui with lantern-lit beachfront tables prepared for sold-out New Year Eve gala dinners, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_4:
    'Crisp coastal weather photograph along Koh Samui eastern shoreline showing dry sunlit coconut palms and easing 1.5-to-2-meter Gulf whitecaps with yellow caution flags reminding small longtail boats to wait one more day, authentic 35mm press photography, no text overlays, no watermarks',
  photo_samui_5:
    'Radiant evening cultural-festival photograph in southern Thailand glowing with ornate light tunnels, street-food lanterns, and happy Thai and Malaysian holiday families celebrating winter festivals from Hat Yai to Surat Thani, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_bay:
    'Editorial holiday-travel photograph along the sunlit palm-lined approach road to Ao Thammachat ferry pier in Trat showing a 1.5-kilometer orderly queue of family cars waiting to roll onto a spacious Koh Chang car ferry, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_2:
    'Wide aerial-perspective documentary landscape photograph of the emerald channel between Trat mainland and mountainous jungle-clad Koh Chang with white steel car ferries crossing turquoise water, evoking the ongoing island bridge debate, authentic 35mm editorial photography, no text overlays, no watermarks',
  photo_chang_3:
    'Tranquil tropical island photograph on Koh Mak and Koh Kood in Trat province with crystal-clear shallow turquoise water, wooden piers, cyclists, and relaxed holidaymakers enjoying peak winter season far from border headlines, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_4:
    'Colorful warm local-commerce photograph of smiling Trat roadside vendors under umbrellas handing chilled young coconuts, sweet golden Trat pineapples, and iced Thai coffee through car windows along the ferry approach road, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_5:
    'Idyllic sunny beach photograph on Koh Chang west coast at White Sand and Klong Prao Beach with calm glassy turquoise bay, lush jungle backdrop, and relaxed travelers basking in dry 30-degree December weather, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_phuket_traffic:
    'Crisp aviation and hospitality editorial photograph outside Phuket International Airport arrivals plaza with Nordic winter holidaymakers in light linen clothes greeting tropical sunshine after nonstop Scandinavian flights from Copenhagen, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_2:
    'Vibrant editorial evening photograph along historic Thalang Road in Phuket Old Town with glowing pastel Sino-Portuguese shophouses, buzzing cafes, and international New Year holidaymakers strolling happily, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_phuket_3:
    'Respectful authoritative civic editorial photograph along Krabi and Andaman coastal harbor at morning light with uniformed provincial aid coordinators and marine rescue officers symbolizing humanitarian protection praised by UNHCR, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_4:
    'Clear road-safety editorial photograph along Phuket winding Patong Hill and Thepkrasattri Road checkpoint where uniformed traffic police check motorbike helmets and tourist minivan brakes under bright tropical daylight, authentic 35mm press photography, no text overlays, no watermarks',
  photo_phuket_5:
    'Warm golden-hour coastal photograph overlooking Promthep Cape and Kata Beach in Phuket with 31-degree tropical sunshine, dramatic fluffy passing shower clouds on the Andaman horizon, and calm turquoise coves, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_doitung:
    'Breathtaking winter-dawn photograph atop Doi Inthanon in Chiang Mai as bundled Thai and international travelers in knit beanies hold steaming local Arabica coffee watching golden sunrise over a glowing sea of highland mist, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_2:
    'Atmospheric mountain road-safety photograph along the winding forest climb toward Wat Phra That Doi Suthep wrapped in thick morning valley mist with vehicles cautiously using low-beam headlights on damp curves, authentic 35mm press photography, no text overlays, no watermarks',
  photo_cm_3:
    'Crystal-clear panoramic editorial photograph over Chiang Mai Old City moat and lush green Doi Suthep mountain ridge beneath spotless blue December skies as northern provinces prepare proactive spring haze-prevention plans, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_4:
    'Warm civic road-safety editorial photograph along Superhighway 11 near Chiang Mai where police officers and vocational student volunteers inspect tires and hand hot coffee to New Year drivers at an orange-cone service tent, authentic 35mm press photography, no text overlays, no watermarks',
  photo_cm_5:
    'Festive cultural editorial photograph in front of historic red-brick Tha Phae Gate in Chiang Mai showing proud Lanna families dressed in handwoven traditional Chud Thai silk sinh skirts beneath warm glowing New Year lanterns, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_expo:
    'Heartwarming dignified editorial portrait-style news photograph along a sunlit ceremonial parade ground in Nakhon Ratchasima with smartly uniformed young Thai army cadets standing proudly beneath clear winter skies symbolizing Korat viral doughnut boy inspiring rise to officer, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_2:
    'Sweeping highway editorial photograph along Thailand Mittraphap Highway and elevated scenic M6 motorway overlooking Lam Takhong reservoir in Pak Chong filled with New Year homebound family cars and reversible lanes under crisp winter sun, authentic 35mm press photography, no text overlays, no watermarks',
  photo_isaan_3:
    'Inviting winter-morning editorial photograph at a lively open-air morning market in Khon Kaen with smiling locals in cozy light jackets enjoying steaming rice soup and warm soy milk in crisp 14-degree sunlit highland air, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_4:
    'Adventurous nature-travel editorial photograph of rock climbers and hikers admiring dramatic sculpted sandstone boulders and pine ridges in Phu Pha Man and Khon Kaen under dry clear blue winter skies, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_5:
    'Serene golden-hour heritage photograph combining ancient rose-sandstone Khmer sanctuaries of Phanom Rung and peaceful wooden Mekong riverside promenades in Nong Khai and Chiang Khan bathed in warm late-December sunset light, authentic 35mm documentary photography, no text overlays, no watermarks',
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
