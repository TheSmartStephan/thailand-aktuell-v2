import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { listArchivedIssues } from './src/utils/issueArchive.ts';
import {
  MAX_VIDEO_BYTES,
  readDiskMediaState,
  resolveVideoExtFromMeta,
  saveLocalVideoToDisk,
  syncMediaToDisk,
  type MediaSyncPatch,
} from './src/utils/mediaDiskStore.ts';

const ROOT_DIR = path.resolve(import.meta.dirname);
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

function isSameOriginRequest(req: express.Request): boolean {
  const origin = req.headers.origin;
  if (!origin) return true;
  const forwardedHost = req.headers['x-forwarded-host'];
  const hostHeader = (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost) || req.headers.host;
  if (!hostHeader) return false;
  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host.toLowerCase() === hostHeader.toLowerCase();
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '25mb' }));

  // Serve /img, /ausgaben, and /shared-media.js directly with no-cache so newly saved photos & videos render immediately
  app.use(
    '/img',
    express.static(path.join(ROOT_DIR, 'img'), {
      etag: true,
      setHeaders: (res) => {
        res.setHeader('Cache-Control', 'no-cache');
      },
    })
  );

  app.use(
    '/fonts',
    express.static(path.join(ROOT_DIR, 'public', 'fonts'), {
      etag: true,
      setHeaders: (res) => {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      },
    })
  );

  app.use(
    '/ausgaben',
    express.static(path.join(ROOT_DIR, 'ausgaben'), {
      etag: true,
      setHeaders: (res, filePath) => {
        const base = path.basename(filePath).toLowerCase();
        if (
          base === 'index.html' ||
          base === 'archiv.html' ||
          base === 'latest.json' ||
          base === 'archive-nav.js' ||
          base === 'shared-media.js' ||
          base === 'sitemap.xml' ||
          base === 'robots.txt' ||
          /^feed-[a-z]{2}\.xml$/.test(base)
        ) {
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
          res.setHeader('Pragma', 'no-cache');
          res.setHeader('Expires', '0');
        } else {
          res.setHeader('Cache-Control', 'no-cache');
        }
      },
    })
  );

  app.get('/shared-media.js', (_req, res) => {
    const sharedMediaPath = path.join(ROOT_DIR, 'shared-media.js');
    if (fs.existsSync(sharedMediaPath)) {
      res.setHeader('Cache-Control', 'no-cache');
      res.type('application/javascript').sendFile(sharedMediaPath);
    } else {
      res.status(404).end();
    }
  });

  app.get('/robots.txt', (_req, res) => {
    const robotsPath = path.join(ROOT_DIR, 'ausgaben', 'robots.txt');
    if (fs.existsSync(robotsPath)) {
      res.setHeader('Cache-Control', 'no-cache');
      res.type('text/plain; charset=utf-8').sendFile(robotsPath);
    } else {
      res.status(404).end();
    }
  });

  app.get('/sitemap.xml', (_req, res) => {
    const sitemapPath = path.join(ROOT_DIR, 'ausgaben', 'sitemap.xml');
    if (fs.existsSync(sitemapPath)) {
      res.setHeader('Cache-Control', 'no-cache');
      res.type('application/xml; charset=utf-8').sendFile(sitemapPath);
    } else {
      res.status(404).end();
    }
  });

  app.get(/^\/feed-(de|th|en|ru|zh|fr|es|it)\.xml$/, (req, res) => {
    const lang = req.params[0];
    const feedPath = path.join(ROOT_DIR, 'ausgaben', `feed-${lang}.xml`);
    if (fs.existsSync(feedPath)) {
      res.setHeader('Cache-Control', 'no-cache');
      res.type('application/rss+xml; charset=utf-8').sendFile(feedPath);
    } else {
      res.status(404).end();
    }
  });

  // Read dynamically discovered archived issues from /ausgaben/
  app.get('/api/archive', (_req, res) => {
    try {
      const issues = listArchivedIssues(ROOT_DIR);
      res.setHeader('Cache-Control', 'no-store');
      res.json({ issues });
    } catch {
      res.status(500).json({ error: 'Ausgaben-Archiv konnte nicht gelesen werden.' });
    }
  });

  // Read persisted media map & breaking ticker config from /img and shared-media.js
  app.get('/api/media', (_req, res) => {
    try {
      const state = readDiskMediaState(ROOT_DIR);
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        images: state.clientImages,
        videoUrl: state.clientVideoUrl,
        breakingTicker: state.breakingTicker,
        writable: !IS_PROD,
      });
    } catch {
      res.status(500).json({ error: 'Medienstatus konnte nicht gelesen werden.' });
    }
  });

  // Save uploaded photos, video URLs, or breaking ticker edits directly into /img/, update shared-media.js & regenerate all 7 static HTML pages
  app.post('/api/media/sync', (req, res) => {
    if (IS_PROD) {
      res.status(403).json({ error: 'Schreibzugriff auf /img ist in der veröffentlichten Ansicht deaktiviert.' });
      return;
    }

    if (req.headers['x-requested-with'] !== 'thailand-aktuell-editor' || !isSameOriginRequest(req)) {
      res.status(403).json({ error: 'Ungültige Anfragequelle.' });
      return;
    }

    const body = req.body as MediaSyncPatch | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Ungültiger Anfragekörper.' });
      return;
    }

    try {
      const result = syncMediaToDisk(ROOT_DIR, body);
      res.json({
        ok: true,
        images: result.clientImages,
        videoUrl: result.clientVideoUrl,
        breakingTicker: result.breakingTicker,
        savedSlots: result.savedSlots,
        removedSlots: result.removedSlots,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Speichern im /img-Ordner fehlgeschlagen.';
      res.status(400).json({ error: message });
    }
  });

  // Save a locally uploaded video file directly into /img/video_ueberregional.<ext> (binary stream, up to 50 MB)
  app.post(
    '/api/media/video',
    express.raw({
      type: ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime', 'application/octet-stream'],
      limit: MAX_VIDEO_BYTES + 1024 * 1024,
    }),
    (req, res) => {
      if (IS_PROD) {
        res.status(403).json({ error: 'Schreibzugriff auf /img ist in der veröffentlichten Ansicht deaktiviert.' });
        return;
      }

      if (req.headers['x-requested-with'] !== 'thailand-aktuell-editor' || !isSameOriginRequest(req)) {
        res.status(403).json({ error: 'Ungültige Anfragequelle.' });
        return;
      }

      if (!Buffer.isBuffer(req.body) || req.body.byteLength === 0) {
        res.status(400).json({ error: 'Keine gültige Videodatei empfangen.' });
        return;
      }

      const rawHint = typeof req.headers['x-video-ext'] === 'string' ? req.headers['x-video-ext'] : '';
      const ext = resolveVideoExtFromMeta(req.headers['content-type'], rawHint);
      if (!ext) {
        res.status(400).json({ error: 'Nicht unterstütztes Videoformat. Erlaubt sind MP4, WebM, OGG und MOV.' });
        return;
      }

      try {
        const result = saveLocalVideoToDisk(ROOT_DIR, new Uint8Array(req.body), ext);
        res.json({
          ok: true,
          images: result.clientImages,
          videoUrl: result.clientVideoUrl,
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Speichern der Videodatei fehlgeschlagen.';
        res.status(400).json({ error: message });
      }
    }
  );

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'mpa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('/', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`THAILAND AKTUELL server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
