import fs from 'node:fs';
import path from 'node:path';
import { EDITIONS } from '../src/data/editions/index';
import { LANGUAGES } from '../src/data/types';
import { buildSharedMediaScript, buildStandaloneEditionHtml } from '../src/utils/htmlExporter';
import { syncCurrentIssueArchive } from '../src/utils/issueArchive';
import { readDiskMediaState } from '../src/utils/mediaDiskStore';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');

function main() {
  const imgDir = path.join(ROOT_DIR, 'img');
  fs.mkdirSync(imgDir, { recursive: true });

  // Sync the latest issue editorial cartoon into /img/cartoon.jpg
  const cartoonTarget = path.join(imgDir, 'cartoon.jpg');
  const cartoonSource = path.join(
    ROOT_DIR,
    'src/assets/images/new_year_thailand_cartoon_1798793060038.jpg'
  );
  if (fs.existsSync(cartoonSource)) {
    fs.copyFileSync(cartoonSource, cartoonTarget);
  }

  // Preserve any existing uploaded photos in /img/ (or recover from current ausgaben/ausgabe-N/img/) and videoUrl
  const existingMedia = readDiskMediaState(ROOT_DIR);

  // Re-write active local photo/video files in root /img/ so workspace sync & GitHub push always
  // pick up binary files originally uploaded via the running dev server outside an agent turn.
  const localMediaPaths = [
    ...Object.values(existingMedia.staticImages),
    existingMedia.videoUrl,
  ].filter((p): p is string => typeof p === 'string' && /^img\/[a-zA-Z0-9._-]+$/i.test(p));

  for (const relPath of localMediaPaths) {
    const absPath = path.join(ROOT_DIR, relPath);
    if (fs.existsSync(absPath)) {
      const bytes = fs.readFileSync(absPath);
      fs.writeFileSync(absPath, bytes);
    }
  }

  // Write central shared-media.js linked by all 7 static HTML editions
  const sharedMediaPath = path.join(ROOT_DIR, 'shared-media.js');
  fs.writeFileSync(
    sharedMediaPath,
    buildSharedMediaScript(
      existingMedia.staticImages,
      existingMedia.videoUrl,
      existingMedia.breakingTicker
    ),
    'utf8'
  );

  // Write self-contained current issue archive subfolder (e.g. ausgaben/ausgabe-16/) & update ausgaben/index.html
  const archive = syncCurrentIssueArchive(
    ROOT_DIR,
    existingMedia.staticImages,
    existingMedia.videoUrl,
    { breakingTicker: existingMedia.breakingTicker }
  );

  // Write all 7 standalone static HTML editions in project root with full archive list before Impressum
  const generated: string[] = ['shared-media.js'];
  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    const filename = `thailand-aktuell-${lang.code}.html`;
    const html = buildStandaloneEditionHtml(
      edition,
      existingMedia.staticImages,
      existingMedia.videoUrl,
      {
        archivedIssues: archive.archivedIssues,
        linkContext: 'root-static',
        breakingTicker: existingMedia.breakingTicker,
      }
    );
    fs.writeFileSync(path.join(ROOT_DIR, filename), html, 'utf8');
    generated.push(filename);
  }

  console.log(
    `Generated ${generated.length} static files (preserved ${Object.keys(existingMedia.staticImages).length} /img photos) + archive ausgaben/${archive.issueSlug}/ (${archive.archivedIssues.length} archived issue(s))`
  );
}

main();
