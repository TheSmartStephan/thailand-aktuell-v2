import fs from 'node:fs';
import path from 'node:path';
import { EDITIONS } from '../data/editions/index';
import {
  CURRENT_ISSUE_NUMBER,
  CURRENT_ISSUE_SLUG,
  ISSUES_ARCHIVE_DIR,
  LOCAL_VIDEO_BASENAME,
  NANO_BANANA_PROMPTS,
  isLocalImgVideoPath,
  isSafeImageSource,
  normalizeEmbedVideoUrl,
  upgradeToHttpsUrl,
} from '../data/sharedMedia';
import { LANGUAGES, type MediaSlotId } from '../data/types';
import { buildSharedMediaScript, buildStandaloneEditionHtml } from './htmlExporter';
import { syncCurrentIssueArchive } from './issueArchive';
import { dataUrlToBinary } from './zipExporter';
import {
  getDefaultBreakingTickerConfig,
  sanitizeBreakingTickerConfig,
  type BreakingTickerConfig,
} from './breakingNewsTicker';

export const VALID_SLOT_IDS = new Set<string>(Object.keys(NANO_BANANA_PROMPTS));
export const ALLOWED_IMAGE_EXTS = ['jpg', 'png', 'webp', 'gif'] as const;
export const ALLOWED_VIDEO_EXTS = ['mp4', 'webm', 'ogg', 'mov'] as const;
export type AllowedVideoExt = (typeof ALLOWED_VIDEO_EXTS)[number];
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MB per uploaded photo
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB per uploaded local video

export interface DiskMediaState {
  /** Relative paths for static HTML & shared-media.js (e.g. 'img/photo_nat_cremation.jpg') */
  staticImages: Partial<Record<MediaSlotId, string>>;
  /** Root-relative paths for React SPA (e.g. '/img/photo_nat_cremation.jpg') */
  clientImages: Partial<Record<MediaSlotId, string>>;
  /** Relative path or external URL for static HTML & shared-media.js (e.g. 'img/video_ueberregional.mp4') */
  videoUrl: string;
  /** Root-relative path or external URL for React SPA (e.g. '/img/video_ueberregional.mp4') */
  clientVideoUrl: string;
  /** Editorial breaking news & weather ticker configuration persisted in shared-media.js */
  breakingTicker: BreakingTickerConfig;
}

export interface MediaSyncPatch {
  images?: Record<string, string | null>;
  videoUrl?: string | null;
  breakingTicker?: BreakingTickerConfig;
}

export interface MediaSyncResult extends DiskMediaState {
  savedSlots: MediaSlotId[];
  removedSlots: MediaSlotId[];
}

export function isValidImageMagicBytes(ext: string, bytes: Uint8Array): boolean {
  if (bytes.byteLength < 12) return false;
  switch (ext) {
    case 'jpg':
      return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    case 'png':
      return (
        bytes[0] === 0x89 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x4e &&
        bytes[3] === 0x47 &&
        bytes[4] === 0x0d &&
        bytes[5] === 0x0a &&
        bytes[6] === 0x1a &&
        bytes[7] === 0x0a
      );
    case 'gif':
      return bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38;
    case 'webp':
      return (
        bytes[0] === 0x52 &&
        bytes[1] === 0x49 &&
        bytes[2] === 0x46 &&
        bytes[3] === 0x46 &&
        bytes[8] === 0x57 &&
        bytes[9] === 0x45 &&
        bytes[10] === 0x42 &&
        bytes[11] === 0x50
      );
    default:
      return false;
  }
}

export function isValidVideoMagicBytes(ext: string, bytes: Uint8Array): boolean {
  if (bytes.byteLength < 12) return false;
  switch (ext) {
    case 'mp4':
    case 'mov':
      // ISO Base Media File Format (MP4 / QuickTime MOV) 'ftyp' box at offset 4..7
      // Some QuickTime files also start with 'moov', 'mdat', 'wide', or 'free'
      return (
        (bytes[4] === 0x66 && bytes[5] === 0x74 && bytes[6] === 0x79 && bytes[7] === 0x70) ||
        (ext === 'mov' &&
          ((bytes[4] === 0x6d && bytes[5] === 0x6f && bytes[6] === 0x6f && bytes[7] === 0x76) ||
            (bytes[4] === 0x6d && bytes[5] === 0x64 && bytes[6] === 0x61 && bytes[7] === 0x74) ||
            (bytes[4] === 0x77 && bytes[5] === 0x69 && bytes[6] === 0x64 && bytes[7] === 0x65) ||
            (bytes[4] === 0x66 && bytes[5] === 0x72 && bytes[6] === 0x65 && bytes[7] === 0x65)))
      );
    case 'webm':
      // EBML header: 1A 45 DF A3
      return bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3;
    case 'ogg':
      // OggS capture pattern: 4F 67 67 53
      return bytes[0] === 0x4f && bytes[1] === 0x67 && bytes[2] === 0x67 && bytes[3] === 0x53;
    default:
      return false;
  }
}

export function resolveVideoExtFromMeta(contentType?: string, filenameOrExt?: string): AllowedVideoExt | null {
  const mime = (contentType ?? '').split(';')[0].trim().toLowerCase();
  if (mime === 'video/mp4') return 'mp4';
  if (mime === 'video/webm') return 'webm';
  if (mime === 'video/ogg' || mime === 'application/ogg') return 'ogg';
  if (mime === 'video/quicktime') return 'mov';

  const rawHint = (filenameOrExt ?? '').trim().toLowerCase();
  const extMatch = rawHint.match(/(?:^|\.)(mp4|webm|ogg|mov)$/);
  if (extMatch) {
    return extMatch[1] as AllowedVideoExt;
  }
  return null;
}

function assertConfinedPath(baseDir: string, targetPath: string): string {
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(targetPath);
  if (!resolvedTarget.startsWith(resolvedBase + path.sep)) {
    throw new Error('Ungültiger Dateipfad außerhalb des /img-Ordners.');
  }
  return resolvedTarget;
}

function toClientMediaPath(staticPath: string): string {
  if (/^img\//i.test(staticPath)) {
    return `/${staticPath}`;
  }
  return staticPath;
}

function toStaticMediaPath(rawPath: string): string {
  const trimmed = upgradeToHttpsUrl(rawPath);
  if (trimmed.startsWith('/img/')) return trimmed.slice(1);
  if (trimmed.startsWith('./img/')) return trimmed.slice(2);
  return trimmed;
}

function getCurrentIssueImgDir(rootDir: string): string {
  return path.resolve(rootDir, ISSUES_ARCHIVE_DIR, CURRENT_ISSUE_SLUG, 'img');
}

function removeExistingVideoFiles(imgDir: string, archiveImgDir?: string): void {
  const dirs = archiveImgDir ? [imgDir, archiveImgDir] : [imgDir];
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    for (const ext of ALLOWED_VIDEO_EXTS) {
      const filePath = assertConfinedPath(dir, path.join(dir, `${LOCAL_VIDEO_BASENAME}.${ext}`));
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
  }
}

/**
 * Reads the persisted media mapping from `/img/`, `shared-media.js`, and (as self-healing fallback
 * when root `/img/` is missing files on CI) `ausgaben/<CURRENT_ISSUE_SLUG>/img/`.
 */
export function readDiskMediaState(rootDir: string): DiskMediaState {
  const imgDir = path.resolve(rootDir, 'img');
  const archiveImgDir = getCurrentIssueImgDir(rootDir);
  const sharedMediaPath = path.resolve(rootDir, 'shared-media.js');
  const archiveSharedMediaPath = path.resolve(rootDir, ISSUES_ARCHIVE_DIR, CURRENT_ISSUE_SLUG, 'shared-media.js');
  const staticImages: Partial<Record<MediaSlotId, string>> = {};
  let videoUrl = '';
  let breakingTicker: BreakingTickerConfig | null = null;

  const restoreFromArchiveIfMissing = (filename: string): boolean => {
    const archiveCandidate = assertConfinedPath(archiveImgDir, path.join(archiveImgDir, filename));
    if (!fs.existsSync(archiveCandidate)) return false;
    fs.mkdirSync(imgDir, { recursive: true });
    const rootDest = assertConfinedPath(imgDir, path.join(imgDir, filename));
    fs.copyFileSync(archiveCandidate, rootDest);
    return true;
  };

  // 1. Parse configured paths, videoUrl, and breakingTicker from shared-media.js
  for (const cfgPath of [sharedMediaPath, archiveSharedMediaPath]) {
    if (!fs.existsSync(cfgPath)) continue;
    const content = fs.readFileSync(cfgPath, 'utf8');
    for (const slotId of VALID_SLOT_IDS) {
      if (staticImages[slotId as MediaSlotId]) continue;
      const slotRegex = new RegExp(`\\b${slotId}\\s*:\\s*"([^"]*)"`);
      const match = content.match(slotRegex);
      if (match && match[1].trim()) {
        const candidate = match[1].trim();
        if (isSafeImageSource(candidate)) {
          staticImages[slotId as MediaSlotId] = toStaticMediaPath(candidate);
        }
      }
    }
    if (!videoUrl) {
      const videoMatch = content.match(/\bvideoUrl\s*:\s*"([^"]*)"/);
      if (videoMatch && videoMatch[1].trim()) {
        const candidate = upgradeToHttpsUrl(videoMatch[1]);
        const normalized = normalizeEmbedVideoUrl(candidate);
        if (normalized) {
          videoUrl = isLocalImgVideoPath(candidate) ? toStaticMediaPath(candidate) : candidate;
        }
      }
    }
    if (!breakingTicker) {
      const tickerMatch = content.match(
        /\/\*\s*BREAKING_TICKER_JSON_START\s*\*\/\s*([\s\S]*?)\s*\/\*\s*BREAKING_TICKER_JSON_END\s*\*\//
      );
      if (tickerMatch && tickerMatch[1]) {
        try {
          const parsedTicker = sanitizeBreakingTickerConfig(JSON.parse(tickerMatch[1]));
          const isStalePriorIssueDefaults =
            parsedTicker.items.length > 0 &&
            parsedTicker.items.every((item) => {
              const m = item.id.match(/^brk-(\d+)-/);
              return m !== null && Number(m[1]) < CURRENT_ISSUE_NUMBER;
            });
          if (!isStalePriorIssueDefaults) {
            breakingTicker = parsedTicker;
          }
        } catch {
          // Ignore malformed ticker JSON and fall back to defaults
        }
      }
    }
  }

  // 2. Verify local img/* references against /img/ (recovering from ausgaben/<current>/img/ if present)
  //    and detect any real files placed in /img/ or ausgaben/<current>/img/.
  const hasRootImg = fs.existsSync(imgDir);
  const hasArchiveImg = fs.existsSync(archiveImgDir);

  if (hasRootImg || hasArchiveImg) {
    for (const slotId of VALID_SLOT_IDS) {
      const existing = staticImages[slotId as MediaSlotId];
      if (existing && existing.startsWith('img/')) {
        const filename = existing.slice(4);
        const resolved = path.resolve(rootDir, existing);
        if (resolved.startsWith(imgDir + path.sep) && !fs.existsSync(resolved)) {
          const restored = hasArchiveImg && restoreFromArchiveIfMissing(filename);
          if (!restored) {
            delete staticImages[slotId as MediaSlotId];
          }
        }
      }
      if (!staticImages[slotId as MediaSlotId]) {
        for (const ext of ALLOWED_IMAGE_EXTS) {
          const filename = `${slotId}.${ext}`;
          const rootCandidate = assertConfinedPath(imgDir, path.join(imgDir, filename));
          if (fs.existsSync(rootCandidate)) {
            staticImages[slotId as MediaSlotId] = `img/${filename}`;
            break;
          }
          if (hasArchiveImg && restoreFromArchiveIfMissing(filename)) {
            staticImages[slotId as MediaSlotId] = `img/${filename}`;
            break;
          }
        }
      }
    }

    if (videoUrl && videoUrl.startsWith('img/')) {
      const filename = videoUrl.slice(4);
      const resolved = path.resolve(rootDir, videoUrl);
      if (resolved.startsWith(imgDir + path.sep) && !fs.existsSync(resolved)) {
        const restored = hasArchiveImg && restoreFromArchiveIfMissing(filename);
        if (!restored) {
          videoUrl = '';
        }
      }
    }
    if (!videoUrl) {
      for (const ext of ALLOWED_VIDEO_EXTS) {
        const filename = `${LOCAL_VIDEO_BASENAME}.${ext}`;
        const rootCandidate = assertConfinedPath(imgDir, path.join(imgDir, filename));
        if (fs.existsSync(rootCandidate)) {
          videoUrl = `img/${filename}`;
          break;
        }
        if (hasArchiveImg && restoreFromArchiveIfMissing(filename)) {
          videoUrl = `img/${filename}`;
          break;
        }
      }
    }
  }

  const clientImages: Partial<Record<MediaSlotId, string>> = {};
  for (const [k, v] of Object.entries(staticImages)) {
    if (v) {
      clientImages[k as MediaSlotId] = toClientMediaPath(v);
    }
  }

  const clientVideoUrl = videoUrl ? toClientMediaPath(videoUrl) : '';

  return {
    staticImages,
    clientImages,
    videoUrl,
    clientVideoUrl,
    breakingTicker: breakingTicker ?? getDefaultBreakingTickerConfig(),
  };
}

function removeExistingSlotFiles(imgDir: string, slotId: MediaSlotId, archiveImgDir?: string): void {
  const dirs = archiveImgDir ? [imgDir, archiveImgDir] : [imgDir];
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    for (const ext of ALLOWED_IMAGE_EXTS) {
      const filePath = assertConfinedPath(dir, path.join(dir, `${slotId}.${ext}`));
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
  }
}

function persistMediaOutputs(
  rootDir: string,
  staticImages: Partial<Record<MediaSlotId, string>>,
  staticVideoUrl: string,
  breakingTicker: BreakingTickerConfig,
  savedSlots: MediaSlotId[],
  removedSlots: MediaSlotId[]
): MediaSyncResult {
  const safeTicker = sanitizeBreakingTickerConfig(breakingTicker);
  // Persist central shared-media.js
  const sharedMediaPath = path.resolve(rootDir, 'shared-media.js');
  fs.writeFileSync(sharedMediaPath, buildSharedMediaScript(staticImages, staticVideoUrl, safeTicker), 'utf8');

  // Mirror current issue into its dedicated archive subfolder (ausgaben/ausgabe-N/) without touching older issues
  const archive = syncCurrentIssueArchive(rootDir, staticImages, staticVideoUrl, {
    breakingTicker: safeTicker,
  });

  // Regenerate all 7 static HTML editions so /img paths, ticker, hidden prompts & archive list are immediately up to date
  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    const html = buildStandaloneEditionHtml(edition, staticImages, staticVideoUrl, {
      archivedIssues: archive.archivedIssues,
      linkContext: 'root-static',
      breakingTicker: safeTicker,
    });
    fs.writeFileSync(path.resolve(rootDir, `thailand-aktuell-${lang.code}.html`), html, 'utf8');
  }

  const clientImages: Partial<Record<MediaSlotId, string>> = {};
  for (const [k, v] of Object.entries(staticImages)) {
    if (v) {
      clientImages[k as MediaSlotId] = toClientMediaPath(v);
    }
  }

  return {
    staticImages,
    clientImages,
    videoUrl: staticVideoUrl,
    clientVideoUrl: staticVideoUrl ? toClientMediaPath(staticVideoUrl) : '',
    breakingTicker: safeTicker,
    savedSlots,
    removedSlots,
  };
}

/**
 * Validates and persists a locally uploaded video directly into `/img/video_ueberregional.<ext>`,
 * preserves all existing photos in `/img/`, updates `shared-media.js`, mirrors into the current
 * issue archive, and regenerates all 7 static `thailand-aktuell-*.html` files.
 */
export function saveLocalVideoToDisk(
  rootDir: string,
  bytes: Uint8Array,
  ext: AllowedVideoExt
): MediaSyncResult {
  if (!(ALLOWED_VIDEO_EXTS as readonly string[]).includes(ext)) {
    throw new Error(`Videoformat .${ext} wird nicht unterstützt. Erlaubt sind MP4, WebM, OGG und MOV.`);
  }
  if (bytes.byteLength < 12) {
    throw new Error('Die hochgeladene Videodatei ist leer oder unvollständig.');
  }
  if (bytes.byteLength > MAX_VIDEO_BYTES) {
    throw new Error('Die Videodatei überschreitet das Limit von 50 MB.');
  }
  if (!isValidVideoMagicBytes(ext, bytes)) {
    throw new Error('Die Datei entspricht keiner gültigen MP4-, WebM-, OGG- oder MOV-Videodatei.');
  }

  const imgDir = path.resolve(rootDir, 'img');
  const archiveImgDir = getCurrentIssueImgDir(rootDir);
  fs.mkdirSync(imgDir, { recursive: true });

  const current = readDiskMediaState(rootDir);
  removeExistingVideoFiles(imgDir, archiveImgDir);

  const filename = `${LOCAL_VIDEO_BASENAME}.${ext}`;
  const destPath = assertConfinedPath(imgDir, path.join(imgDir, filename));
  fs.writeFileSync(destPath, bytes);

  const staticVideoPath = `img/${filename}`;
  return persistMediaOutputs(
    rootDir,
    { ...current.staticImages },
    staticVideoPath,
    current.breakingTicker,
    [],
    []
  );
}

/**
 * Validates and persists uploaded photos directly into `/img/<slotId>.<ext>`,
 * updates `shared-media.js`, and regenerates all 7 static `thailand-aktuell-*.html` files.
 */
export function syncMediaToDisk(rootDir: string, patch: MediaSyncPatch): MediaSyncResult {
  const imgDir = path.resolve(rootDir, 'img');
  const archiveImgDir = getCurrentIssueImgDir(rootDir);
  fs.mkdirSync(imgDir, { recursive: true });

  const current = readDiskMediaState(rootDir);
  const nextStaticImages: Partial<Record<MediaSlotId, string>> = { ...current.staticImages };
  let nextVideoUrl = current.videoUrl;
  let nextBreakingTicker = current.breakingTicker;
  const savedSlots: MediaSlotId[] = [];
  const removedSlots: MediaSlotId[] = [];

  if (patch.images && typeof patch.images === 'object') {
    for (const [rawSlotId, rawValue] of Object.entries(patch.images)) {
      if (!VALID_SLOT_IDS.has(rawSlotId)) {
        throw new Error(`Unbekannter Foto-Slot: ${rawSlotId}`);
      }
      const slotId = rawSlotId as MediaSlotId;

      if (rawValue === null || (typeof rawValue === 'string' && rawValue.trim() === '')) {
        removeExistingSlotFiles(imgDir, slotId, archiveImgDir);
        delete nextStaticImages[slotId];
        removedSlots.push(slotId);
        continue;
      }

      if (typeof rawValue !== 'string') {
        throw new Error(`Ungültiger Bildwert für Slot ${slotId}.`);
      }

      const trimmed = rawValue.trim();

      if (trimmed.startsWith('data:image/')) {
        const decoded = dataUrlToBinary(trimmed);
        if (!decoded) {
          throw new Error(`Ungültiges Bildformat für Slot ${slotId}.`);
        }
        if (!(ALLOWED_IMAGE_EXTS as readonly string[]).includes(decoded.ext)) {
          throw new Error(`Dateityp ${decoded.ext} wird nicht unterstützt.`);
        }
        if (decoded.bytes.byteLength > MAX_IMAGE_BYTES) {
          throw new Error(`Bilddatei für Slot ${slotId} überschreitet das Limit von 8 MB.`);
        }
        if (!isValidImageMagicBytes(decoded.ext, decoded.bytes)) {
          throw new Error(`Bilddaten für Slot ${slotId} entsprechen keiner gültigen Bilddatei.`);
        }

        removeExistingSlotFiles(imgDir, slotId, archiveImgDir);
        const filename = `${slotId}.${decoded.ext}`;
        const destPath = assertConfinedPath(imgDir, path.join(imgDir, filename));
        fs.writeFileSync(destPath, decoded.bytes);
        nextStaticImages[slotId] = `img/${filename}`;
        savedSlots.push(slotId);
        continue;
      }

      if (!isSafeImageSource(trimmed)) {
        throw new Error(`Unsichere Bildquelle für Slot ${slotId}.`);
      }

      nextStaticImages[slotId] = toStaticMediaPath(trimmed);
      savedSlots.push(slotId);
    }
  }

  if (patch.videoUrl !== undefined) {
    if (patch.videoUrl === null || patch.videoUrl.trim() === '') {
      removeExistingVideoFiles(imgDir, archiveImgDir);
      nextVideoUrl = '';
    } else if (typeof patch.videoUrl === 'string') {
      const trimmedVideo = upgradeToHttpsUrl(patch.videoUrl);
      const normalized = normalizeEmbedVideoUrl(trimmedVideo);
      if (!normalized) {
        throw new Error('Ungültige Video-URL. Erlaubt sind https://-Links oder lokale Videos aus /img/.');
      }
      if (isLocalImgVideoPath(trimmedVideo)) {
        nextVideoUrl = toStaticMediaPath(trimmedVideo);
      } else {
        removeExistingVideoFiles(imgDir, archiveImgDir);
        nextVideoUrl = trimmedVideo;
      }
    } else {
      throw new Error('Ungültige Video-URL.');
    }
  }

  if (patch.breakingTicker !== undefined) {
    nextBreakingTicker = sanitizeBreakingTickerConfig(patch.breakingTicker);
  }

  return persistMediaOutputs(
    rootDir,
    nextStaticImages,
    nextVideoUrl,
    nextBreakingTicker,
    savedSlots,
    removedSlots
  );
}
