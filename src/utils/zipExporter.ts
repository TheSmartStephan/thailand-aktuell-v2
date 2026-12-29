import JSZip from 'jszip';
import { PUBLISHED_ISSUES_FALLBACK, type PublishedIssueEntry } from '../data/archiveCatalog';
import { EDITIONS } from '../data/editions/index';
import { CURRENT_ISSUE_SLUG } from '../data/sharedMedia';
import { LANGUAGES, type LangCode, type MediaSlotId } from '../data/types';
import { buildAllStandaloneArticlePagesForEdition } from './articlePages';
import { ARTICLE_PAGES_DIR } from './articleSeo';
import { buildSharedMediaScript, buildStandaloneEditionHtml } from './htmlExporter';
import { buildRobotsTxt, buildRssFeedXml, buildSitemapXml } from './seoFeeds';
import type { BreakingTickerConfig } from './breakingNewsTicker';

export interface DecodedImageBinary {
  ext: string;
  bytes: Uint8Array;
}

export interface ZipMediaMapping {
  /** Clean relative paths (e.g. 'img/photo_nat_cremation.jpg') written into all 7 HTML files & shared-media.js */
  htmlPaths: Partial<Record<MediaSlotId, string>>;
  /** Real image files extracted from uploaded data URLs to be written inside /img/ in the ZIP */
  extractedFiles: Array<{ filename: string; bytes: Uint8Array }>;
}

export interface StaticZipAssets {
  cartoonBytes?: Uint8Array | null;
  logoEmblemBytes?: Uint8Array | null;
  flags: Partial<Record<LangCode, string>>;
  readmeText?: string;
  /** Real image files already persisted in /img/ on disk (filename -> bytes) */
  diskPhotos?: Record<string, Uint8Array>;
  /** Optional local uploaded video persisted in /img/ (e.g. video_ueberregional.mp4) */
  localVideo?: { filename: string; bytes: Uint8Array } | null;
  /** Optional self-hosted font files (fonts.css + *.woff2) bundled under /fonts/ */
  fonts?: Record<string, Uint8Array>;
  /** Optional PWA files (manifest.webmanifest, sw.js, icon.svg, PNG icons) bundled at ZIP root */
  pwaFiles?: Record<string, Uint8Array>;
}

function decodeBase64ToBytes(base64: string): Uint8Array {
  const cleaned = base64.replace(/\s+/g, '');
  if (typeof atob === 'function') {
    const binary = atob(cleaned);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  return new Uint8Array(Buffer.from(cleaned, 'base64'));
}

export function dataUrlToBinary(dataUrl: string): DecodedImageBinary | null {
  const match = dataUrl.trim().match(/^data:image\/(jpeg|jpg|png|webp|gif|avif);base64,([A-Za-z0-9+/=\s]+)$/i);
  if (!match) return null;
  const rawExt = match[1].toLowerCase();
  const ext = rawExt === 'jpeg' ? 'jpg' : rawExt;
  try {
    const bytes = decodeBase64ToBytes(match[2]);
    if (bytes.byteLength === 0) return null;
    return { ext, bytes };
  } catch {
    return null;
  }
}

/**
 * Converts uploaded browser images (data URLs from localStorage) into clean `/img/<slotId>.<ext>` files
 * so every exported HTML file stays lightweight and links directly into the `/img/` folder.
 */
export function prepareZipMediaMapping(
  sharedImages: Partial<Record<MediaSlotId, string>>
): ZipMediaMapping {
  const htmlPaths: Partial<Record<MediaSlotId, string>> = {};
  const extractedFiles: Array<{ filename: string; bytes: Uint8Array }> = [];

  for (const [rawKey, rawVal] of Object.entries(sharedImages)) {
    const slotId = rawKey as MediaSlotId;
    const val = typeof rawVal === 'string' ? rawVal.trim() : '';
    if (!val) continue;

    const decoded = dataUrlToBinary(val);
    if (decoded) {
      const filename = `${slotId}.${decoded.ext}`;
      htmlPaths[slotId] = `img/${filename}`;
      extractedFiles.push({ filename, bytes: decoded.bytes });
    } else if (val.startsWith('/img/')) {
      htmlPaths[slotId] = val.slice(1);
    } else {
      htmlPaths[slotId] = val;
    }
  }

  return { htmlPaths, extractedFiles };
}

/**
 * Builds a complete, ready-to-upload static newspaper ZIP package containing:
 * - All 7 linked HTML editions (`thailand-aktuell-de.html` .. `thailand-aktuell-es.html`)
 * - Central `shared-media.js` pointing cleanly into `img/`
 * - `/img/` folder with all uploaded Nano Banana photos as real image files + cartoon.jpg + 7 flag SVGs
 */
export function buildWebPackageZip(
  sharedImages: Partial<Record<MediaSlotId, string>>,
  sharedVideoUrl: string,
  staticAssets: StaticZipAssets,
  archivedIssues?: PublishedIssueEntry[],
  breakingTicker?: BreakingTickerConfig
): { zip: JSZip; extractedPhotoCount: number } {
  const zip = new JSZip();
  const imgFolder = zip.folder('img');
  const { htmlPaths, extractedFiles } = prepareZipMediaMapping(sharedImages);
  const includedPhotoNames = new Set<string>();

  if (imgFolder) {
    if (staticAssets.cartoonBytes && staticAssets.cartoonBytes.byteLength > 0) {
      imgFolder.file('cartoon.jpg', staticAssets.cartoonBytes);
    }
    if (staticAssets.logoEmblemBytes && staticAssets.logoEmblemBytes.byteLength > 0) {
      imgFolder.file('logo-emblem.png', staticAssets.logoEmblemBytes);
    }
    for (const lang of LANGUAGES) {
      const svg = staticAssets.flags[lang.code];
      if (svg) {
        imgFolder.file(`flag-${lang.code}.svg`, svg);
      }
    }
    if (staticAssets.readmeText) {
      imgFolder.file('README.txt', staticAssets.readmeText);
    }
    if (staticAssets.diskPhotos) {
      for (const [filename, bytes] of Object.entries(staticAssets.diskPhotos)) {
        if (bytes.byteLength > 0) {
          imgFolder.file(filename, bytes);
          includedPhotoNames.add(filename);
        }
      }
    }
    for (const file of extractedFiles) {
      imgFolder.file(file.filename, file.bytes);
      includedPhotoNames.add(file.filename);
    }
    if (staticAssets.localVideo && staticAssets.localVideo.bytes.byteLength > 0) {
      imgFolder.file(staticAssets.localVideo.filename, staticAssets.localVideo.bytes);
    }
  }

  if (staticAssets.fonts) {
    const fontsFolder = zip.folder('fonts');
    if (fontsFolder) {
      for (const [filename, bytes] of Object.entries(staticAssets.fonts)) {
        if (bytes.byteLength > 0) {
          fontsFolder.file(filename, bytes);
        }
      }
    }
  }

  if (staticAssets.pwaFiles) {
    for (const [filename, bytes] of Object.entries(staticAssets.pwaFiles)) {
      if (bytes.byteLength > 0) {
        zip.file(filename, bytes);
      }
    }
  }

  const normalizedZipVideoUrl = sharedVideoUrl
    ? sharedVideoUrl.trim().replace(/^\/img\//i, 'img/').replace(/^\.\/img\//i, 'img/')
    : '';

  zip.file(
    'shared-media.js',
    buildSharedMediaScript(htmlPaths, normalizedZipVideoUrl, breakingTicker)
  );

  const articlesFolder = zip.folder(ARTICLE_PAGES_DIR);

  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    const html = buildStandaloneEditionHtml(edition, htmlPaths, normalizedZipVideoUrl, {
      archivedIssues,
      linkContext: 'archive-issue',
      fontsHref: 'fonts/fonts.css',
      pwaAssetPrefix: '',
      breakingTicker,
    });
    zip.file(`thailand-aktuell-${lang.code}.html`, html);
    zip.file(`feed-${lang.code}.xml`, buildRssFeedXml(edition, { issueSlug: CURRENT_ISSUE_SLUG }));

    if (articlesFolder) {
      const articlePages = buildAllStandaloneArticlePagesForEdition(edition, htmlPaths, {
        issueSlug: CURRENT_ISSUE_SLUG,
        fontsHref: '../fonts/fonts.css',
        pwaAssetPrefix: '../',
      });
      for (const page of articlePages) {
        articlesFolder.file(page.filename, page.html);
      }
    }
  }

  zip.file('robots.txt', buildRobotsTxt());
  zip.file(
    'sitemap.xml',
    buildSitemapXml(
      archivedIssues && archivedIssues.length > 0 ? archivedIssues : PUBLISHED_ISSUES_FALLBACK
    )
  );

  return { zip, extractedPhotoCount: includedPhotoNames.size };
}

async function fetchStaticAssetsFromOrigin(
  sharedImages: Partial<Record<MediaSlotId, string>>,
  sharedVideoUrl: string
): Promise<StaticZipAssets> {
  const flags: Partial<Record<LangCode, string>> = {};
  const diskPhotos: Record<string, Uint8Array> = {};
  let cartoonBytes: Uint8Array | null = null;
  let logoEmblemBytes: Uint8Array | null = null;
  let readmeText: string | undefined;
  let localVideo: { filename: string; bytes: Uint8Array } | null = null;

  const photoPathsToFetch = new Set<string>();
  for (const rawVal of Object.values(sharedImages)) {
    if (typeof rawVal !== 'string') continue;
    const trimmed = rawVal.trim();
    if (/^\/?img\/[a-zA-Z0-9._-]+$/i.test(trimmed)) {
      const filename = trimmed.replace(/^\/?img\//i, '');
      if (filename && filename !== 'cartoon.jpg' && filename !== 'logo-emblem.png') {
        photoPathsToFetch.add(filename);
      }
    }
  }

  const trimmedVideo = sharedVideoUrl.trim();
  const localVideoFilename =
    !trimmedVideo.includes('..') &&
    /^\/?img\/[a-zA-Z0-9._-]+\.(mp4|webm|ogg|mov)$/i.test(trimmedVideo)
      ? trimmedVideo.replace(/^\/?img\//i, '')
      : '';

  const tasks: Promise<void>[] = [
    fetch('/img/cartoon.jpg')
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => {
        if (buf) cartoonBytes = new Uint8Array(buf);
      })
      .catch(() => {}),
    fetch('/img/logo-emblem.png')
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => {
        if (buf) logoEmblemBytes = new Uint8Array(buf);
      })
      .catch(() => {}),
    fetch('/img/README.txt')
      .then((res) => (res.ok ? res.text() : undefined))
      .then((txt) => {
        if (txt) readmeText = txt;
      })
      .catch(() => {}),
    ...LANGUAGES.map((lang) =>
      fetch(`/img/flag-${lang.code}.svg`)
        .then((res) => (res.ok ? res.text() : undefined))
        .then((svg) => {
          if (svg) flags[lang.code] = svg;
        })
        .catch(() => {})
    ),
    ...Array.from(photoPathsToFetch).map((filename) =>
      fetch(`/img/${encodeURIComponent(filename)}`)
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .then((buf) => {
          if (buf) diskPhotos[filename] = new Uint8Array(buf);
        })
        .catch(() => {})
    ),
    ...(localVideoFilename
      ? [
          fetch(`/img/${encodeURIComponent(localVideoFilename)}`)
            .then((res) => (res.ok ? res.arrayBuffer() : null))
            .then((buf) => {
              if (buf) {
                localVideo = { filename: localVideoFilename, bytes: new Uint8Array(buf) };
              }
            })
            .catch(() => {}),
        ]
      : []),
  ];

  const fonts: Record<string, Uint8Array> = {};
  tasks.push(
    fetch('/fonts/fonts.css')
      .then((res) => (res.ok ? res.text() : null))
      .then(async (cssText) => {
        if (!cssText) return;
        fonts['fonts.css'] = new TextEncoder().encode(cssText);
        const woffNames = Array.from(
          new Set([...cssText.matchAll(/url\(\.\/([a-z0-9._-]+\.woff2)\)/gi)].map((m) => m[1]))
        );
        await Promise.all(
          woffNames.map((name) =>
            fetch(`/fonts/${encodeURIComponent(name)}`)
              .then((r) => (r.ok ? r.arrayBuffer() : null))
              .then((buf) => {
                if (buf) fonts[name] = new Uint8Array(buf);
              })
              .catch(() => {})
          )
        );
      })
      .catch(() => {})
  );

  const pwaFiles: Record<string, Uint8Array> = {};
  const pwaNames = [
    'manifest.webmanifest',
    'sw.js',
    'favicon.png',
    'icon.svg',
    'apple-touch-icon.png',
    'pwa-192x192.png',
    'pwa-512x512.png',
    'pwa-maskable-512x512.png',
  ];
  for (const name of pwaNames) {
    tasks.push(
      fetch(`/${name}`)
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .then((buf) => {
          if (buf) pwaFiles[name] = new Uint8Array(buf);
        })
        .catch(() => {})
    );
  }

  await Promise.all(tasks);
  return { cartoonBytes, logoEmblemBytes, flags, readmeText, diskPhotos, localVideo, fonts, pwaFiles };
}

export async function downloadWebPackageZip(
  sharedImages: Partial<Record<MediaSlotId, string>>,
  sharedVideoUrl: string,
  archivedIssues?: PublishedIssueEntry[],
  breakingTicker?: BreakingTickerConfig
): Promise<{ extractedPhotoCount: number; filename: string }> {
  const staticAssets = await fetchStaticAssetsFromOrigin(sharedImages, sharedVideoUrl);
  const { zip, extractedPhotoCount } = buildWebPackageZip(
    sharedImages,
    sharedVideoUrl,
    staticAssets,
    archivedIssues,
    breakingTicker
  );
  const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
  const filename = `thailand-aktuell-${CURRENT_ISSUE_SLUG}.zip`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);

  return { extractedPhotoCount, filename };
}
