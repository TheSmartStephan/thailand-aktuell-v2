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
    'src/assets/images/thai_free_motorway_cartoon_1798013510269.jpg'
  );
  if (fs.existsSync(cartoonSource)) {
    fs.copyFileSync(cartoonSource, cartoonTarget);
  }

  // Preserve any existing uploaded photos in /img/ and videoUrl in shared-media.js
  const existingMedia = readDiskMediaState(ROOT_DIR);

  // Write central shared-media.js linked by all 7 static HTML editions
  const sharedMediaPath = path.join(ROOT_DIR, 'shared-media.js');
  fs.writeFileSync(
    sharedMediaPath,
    buildSharedMediaScript(existingMedia.staticImages, existingMedia.videoUrl),
    'utf8'
  );

  // Write self-contained current issue archive subfolder (e.g. ausgaben/ausgabe-6/) & update ausgaben/index.html
  const archive = syncCurrentIssueArchive(
    ROOT_DIR,
    existingMedia.staticImages,
    existingMedia.videoUrl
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
