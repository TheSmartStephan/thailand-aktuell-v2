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
export const CURRENT_ISSUE_NUMBER = 14;
export const CURRENT_ISSUE_DATE_LABEL = 'Samstag, 26. Dezember 2026';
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

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue14_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue14_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 14 · 26. Dezember 2026).
 * Im Redaktionsmodus sichtbar, bis in der deutschen Hauptausgabe ein echtes Foto hinterlegt wird;
 * in der Live-Version werden alle nicht belegten Platzhalter und Prompts vollständig entfernt.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Editorial diplomatic and border-security news wide shot at a calm eastern Thailand border checkpoint overlooking forested hills near Trat in crisp morning December light, closed barrier gate beside Thai security inspection booth and quiet parked trucks, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_nat_tourism_fee:
    'Editorial economic news photograph inside Bangkok Ministry of Finance courtyard and modern retail shopping arcade at morning light, shoppers carrying discreet holiday bags past crisp contemporary glass architecture symbolizing Thailand steady 7 percent VAT policy, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_nat_3:
    'Serious respectful editorial civic photograph of a southern Thailand community dialogue meeting room with officials and local representatives seated around a wooden table beneath soft daylight, focus on political engagement and calm diplomacy, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_nat_4:
    'Editorial New Year traffic safety photograph along a broad multi-lane Thai highway heading north out of Bangkok at golden hour, Royal Thai Police patrol officers calmly checking passing cars and waving heavy trucks into an inspection lane, authentic 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_nat_5:
    'Editorial marine-security news photograph overlooking limestone karst islands off Krabi in the Andaman Sea at dawn, Thai maritime patrol boat gliding steadily past lush jungle shorelines under quiet pale sky, respectful 35mm documentary press photography, no text overlays, no watermarks',
  photo_bkk_rattanakosin:
    'Crisp editorial skyline photograph from an elevated Bangkok skywalk overlooking Lumpini and Pathum Wan on a breezy cool morning after PM2.5 haze cleared, sharp modern skyscrapers, bright blue sky, green trees, and cheerful commuters wearing light jackets, authentic 35mm documentary photojournalism, no text, no watermarks',
  photo_bkk_ferry:
    'Dramatic twilight editorial photograph along the Chao Phraya Riverfront facing ICONSIAM promenade in Bangkok during New Year safety rehearsals, uniformed security officers testing crowd barriers beside glowing waterfront lights and calm river reflections, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_bkk_3:
    'Charming morning street photograph in central Bangkok park during a late-December cold snap, grinning Thai joggers and office workers wrapped in colorful knit cardigans and light puffer jackets sipping hot coffee beneath crisp sunny trees, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_bkk_4:
    'Atmospheric night-transit news photograph of an illuminated Bangkok BTS Skytrain and elevated MRT line crossing above sparkling downtown holiday avenues after midnight, smooth urban mobility for New Year crowds, crisp 35mm documentary press photography, no text overlays, no watermarks',
  photo_bkk_5:
    'Sweeping aerial-angle editorial traffic photograph of the smooth elevated M6 intercity motorway near Bang Pa-in outside Bangkok flowing with outbound holiday sedans heading toward northeastern Thailand beneath bright blue winter sky, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_pty_tomorrowland:
    'Lively editorial retail photograph along Pattaya Beach Road and a modern shopping mall plaza bustling with cheerful holidaymakers and off-duty sailors carrying sports shoe bags under sunny palms and bright festive ribbons, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_pty_2:
    'Crisp civic transport photograph along the newly reopened Khao Talo railway-side road in East Pattaya on a bright high-season morning, smooth asphalt traffic flow beside neat street curbs and palm trees easing holiday congestion, natural 35mm documentary photojournalism, no text overlays, no watermarks',
  photo_pty_3:
    'Understated serious editorial news photograph outside a quiet palm-lined residential estate gate in Nong Prue Pattaya in crisp morning sunlight, Thai police patrol pickup parked calmly during ongoing investigation, respectful 35mm documentary press photography, no text overlays, no watermarks',
  photo_pty_4:
    'Editorial nightlife safety news photograph near the entrance plaza of Walking Street Pattaya at dusk, uniformed city safety inspectors checking brightly lit walkways and emergency exit lanes calmly before New Year crowds arrive, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_pty_5:
    'Bright idyllic high-season travel photograph of Jomtien and Naklua beach promenade in Pattaya under crisp blue December sky, calm turquoise bay waters, fluttering palm fronds, and smiling visitors lounging in fresh coastal breeze, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_pier:
    'Dramatic maritime weather photograph of powerful two-to-four-meter northeast monsoon waves rolling toward Koh Samui shoreline under windswept clouds, longtail boats pulled safely onto dry sand while ferry operators monitor pier flags, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_samui_2:
    'Upscale twilight resort photograph of a candlelit luxury beachfront dining terrace on Koh Samui prepared for New Year Eve gala dinner, pristine linen tables framed by swaying coconut palms and shimmering Gulf horizon, natural 35mm lifestyle documentary photography, no text overlays, no watermarks',
  photo_samui_3:
    'Editorial ferry transport photograph of a sturdy passenger vessel departing Koh Phangan pier toward Koh Samui across choppy white-capped turquoise Gulf waters under breezy morning sky, attentive crew assisting holiday travelers with life jackets, realistic 35mm press photography, no text overlays, no watermarks',
  photo_samui_4:
    'Scenic emerald lagoon wide photograph inside Ang Thong National Marine Park near Koh Samui after its December reopening, dramatic limestone islands rising from shimmering sea with a small tour boat cruising gently, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_samui_5:
    'Sunny holiday lifestyle photograph overlooking Fisherman Village beachfront in Koh Samui between passing winter clouds, smiling international tourists dining peacefully beneath warm lanterns and coconut palms during peak season, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_bay:
    'Editorial regional-affairs photograph of a quiet coastal trade street and border checkpoint road in Trat province near Ban Hat Lek at crisp morning light, shuttered border stalls contrasting with calm forested hills and bright blue sky, authentic 35mm documentary press photography, no text, no watermarks',
  photo_chang_2:
    'Wide scenic editorial infrastructure photograph overlooking the narrow emerald strait between Laem Ngop mainland in Trat and the lush jungle mountain silhouette of Koh Chang island in golden sunlight, calm ferry crossing hinting at proposed bridge debate, authentic 35mm press photography, no text overlays, no watermarks',
  photo_chang_3:
    'Idyllic peak-season travel photograph of Koh Chang and Koh Kood shoreline packed peacefully with vacationers enjoying white sand, crystal turquoise water, and swaying palms while family cars queue calmly near island resorts, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_4:
    'Bright leisure photograph along Kai Bae Beach on Koh Chang under crisp 30-degree December sunlight, colorful sea kayaks gliding across glassy clear shallow water backed by lush rainforest mountains, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_chang_5:
    'Editorial eco-tourism photograph of national park rangers briefing boat captains near a pristine wooden pier on Koh Chang eastern islands, clean mooring buoys and protected turquoise coral bay sparkling behind them, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_phuket_traffic:
    'Crisp editorial aviation photograph inside Phuket International Airport bright modern international departure hall during peak holiday surge, orderly traveler queues moving through new sleek security X-ray lanes with attentive airport officers and K9 dog team nearby, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_phuket_2:
    'Editorial green-mobility photograph of a sleek clean modern electric city bus parked near Patong beachfront avenue in Phuket during morning trial preparation, smiling local commuters and palm trees under crisp blue sky, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_phuket_3:
    'Serious understated editorial news photograph along a commercial side street in Patong Phuket in bright daylight, fire-safety officers examining electrical wiring and extinguisher placement outside a row of neat scooter rental shops, authentic 35mm documentary press photography, no text overlays, no watermarks',
  photo_phuket_4:
    'Documentary regional-security photograph along misty limestone hills and coastal bay connecting Krabi and Phuket at dawn, calm Thai law-enforcement patrol boat navigating tranquil waters framed by dense mangroves, respectful 35mm press photojournalism, no text overlays, no watermarks',
  photo_phuket_5:
    'Glorious sunny peak-season photograph of Kata and Kamala beaches in Phuket along the calm crystal-clear Andaman Sea, gentle turquoise waves, golden sand lined with neat umbrellas, sailboats resting on mirror-calm horizon, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_doitung:
    'Stunning crisp editorial winter landscape photograph atop Doi Inthanon mountain peak in Chiang Mai at sunrise, delicate white frost glistening on highland grass above a golden sea of valley fog as bundled travelers sip steaming coffee, authentic 35mm press photography, no text, no watermarks',
  photo_cm_2:
    'Vibrant street-life photograph of historic Chang Moi Road in Chiang Mai in soft afternoon sunlight, heritage teakwood shophouses and woven basket stalls blended seamlessly with stylish artisan cafes and strolling creative travelers, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_3:
    'Colorful festive twilight photograph of Sanpakoi and Chiang Mai winter flower festival gardens glowing with delicate golden Lanna lanterns, vibrant cool-season blossoms, and cheerful crowds enjoying crisp December evening air, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_4:
    'Serene dusk nature photograph overlooking dramatic limestone cliffs of Chiang Dao valley in northern Thailand beneath a crystal-clear twilight sky turning deep indigo with first winter stars above cozy minimalist hillside tents, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_cm_5:
    'Iconic crisp editorial photograph of gleaming white architectural spires of Wat Rong Khun White Temple in Chiang Rai mirrored softly in calm water under a pristine smog-free blue December winter sky, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_expo:
    'Atmospheric early-morning editorial winter photograph across open rural rice plains of Isaan northeastern Thailand, golden dawn mist hugging fields as cheerful villagers in knit sweaters, wool beanies, and scarves warm hands by a morning market stall, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_2:
    'Sweeping elevated infrastructure photograph of the toll-free M6 motorway curving gracefully beside Lam Takhong reservoir hills into Nakhon Ratchasima Korat under crystal-clear blue winter sky, steady line of holiday cars cruising smoothly, authentic 35mm press photography, no text overlays, no watermarks',
  photo_isaan_3:
    'Calm documentary regional photograph overlooking rural highway and community market along northeastern Thailand borderlands in crisp morning sunlight, serene green rice fields and peaceful everyday life marking one year of stability, authentic 35mm press photography, no text overlays, no watermarks',
  photo_isaan_4:
    'Dynamic outdoor adventure photograph of rock climbers bouldering atop sculpted sandstone formations in Nam Phong National Park Khon Kaen northeastern Thailand with sweeping panoramic lake and forest views in clear December sunshine, authentic 35mm documentary photography, no text overlays, no watermarks',
  photo_isaan_5:
    'Warm evening winter community photograph at an open-air night market in Korat and Khon Kaen, steaming clay-pot soup stalls glowing gently while families dressed in bright winter hoodies smile together in crisp 12-degree evening breeze, authentic 35mm documentary photography, no text overlays, no watermarks',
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
