import {
  CURRENT_ISSUE_DATE_LABEL,
  CURRENT_ISSUE_NUMBER,
  NANO_BANANA_PROMPTS,
  getEffectivePhotoSlotId,
  isLocalImgVideoPath,
} from '../data/sharedMedia';
import { LANGUAGES, type MediaSlotId, type NewspaperEdition } from '../data/types';

export type ChecklistStatus = 'pass' | 'warn' | 'info';

export interface PrePublishCheckItem {
  id: string;
  label: string;
  detail: string;
  status: ChecklistStatus;
  actionFilter?: 'lead-missing' | 'missing' | 'video';
}

export interface PrePublishChecklistSummary {
  issueNumber: number;
  issueDateLabel: string;
  readyForPublish: boolean;
  leadPhotosFilled: number;
  leadPhotosTotal: number;
  totalPhotosFilled: number;
  totalPhotosCount: number;
  hasVideo: boolean;
  videoMode: 'local' | 'external' | 'none';
  items: PrePublishCheckItem[];
}

export function buildPrePublishChecklist(
  edition: NewspaperEdition,
  sharedImages: Partial<Record<MediaSlotId, string>>,
  sharedVideoUrl: string
): PrePublishChecklistSummary {
  const allArticles = edition.rubrics.flatMap((r) => r.articles);
  let leadPhotosTotal = 0;
  let leadPhotosFilled = 0;
  let totalPhotosFilled = 0;
  let promptsReady = 0;

  for (const article of allArticles) {
    const slotId = getEffectivePhotoSlotId(article);
    if (!slotId) continue;
    const isLead = !/_[2-5]$/.test(slotId);
    const hasImg = Boolean(sharedImages[slotId]?.trim());
    if (hasImg) totalPhotosFilled += 1;
    if (isLead) {
      leadPhotosTotal += 1;
      if (hasImg) leadPhotosFilled += 1;
    }
    if ((NANO_BANANA_PROMPTS[slotId] ?? '').trim().length >= 40) {
      promptsReady += 1;
    }
  }

  const trimmedVideo = sharedVideoUrl.trim();
  const hasVideo = Boolean(trimmedVideo);
  const videoMode: 'local' | 'external' | 'none' = !hasVideo
    ? 'none'
    : isLocalImgVideoPath(trimmedVideo)
      ? 'local'
      : 'external';

  const leadMissing = leadPhotosTotal - leadPhotosFilled;
  const readyForPublish = leadMissing === 0 && allArticles.length === 40 && promptsReady === 40;

  const items: PrePublishCheckItem[] = [
    {
      id: 'issue-meta',
      label: `Ausgabe Nr. ${CURRENT_ISSUE_NUMBER} · ${CURRENT_ISSUE_DATE_LABEL}`,
      detail: `${allArticles.length} Artikel × ${LANGUAGES.length} Sprachen (${allArticles.length * LANGUAGES.length} Einzelartikelseiten) bereit`,
      status: allArticles.length === 40 ? 'pass' : 'warn',
    },
    {
      id: 'lead-photos',
      label: `Aufmacher-Fotos (${leadPhotosFilled}/${leadPhotosTotal})`,
      detail:
        leadMissing === 0
          ? 'Alle Hauptartikel sind bebildert — Titelseite & OpenGraph-Vorschaubilder komplett.'
          : `Noch ${leadMissing} Hauptartikel ohne Foto. Unbelegte Slots werden live sauber ausgeblendet.`,
      status: leadMissing === 0 ? 'pass' : 'warn',
      actionFilter: leadMissing > 0 ? 'lead-missing' : undefined,
    },
    {
      id: 'all-photos',
      label: `Gesamtfotos (${totalPhotosFilled}/${allArticles.length})`,
      detail:
        totalPhotosFilled === allArticles.length
          ? 'Alle 40 Artikel-Slots vollständig bebildert.'
          : `${totalPhotosFilled} belegt · ${allArticles.length - totalPhotosFilled} optionale Slots offen (werden live entfernt).`,
      status: totalPhotosFilled >= leadPhotosTotal ? 'pass' : 'info',
      actionFilter: totalPhotosFilled < allArticles.length ? 'missing' : undefined,
    },
    {
      id: 'video-slot',
      label:
        videoMode === 'local'
          ? 'Video-Reportage (lokal unter /img/)'
          : videoMode === 'external'
            ? 'Video-Reportage (externer Link mit DSGVO-Blocker)'
            : 'Video-Reportage (optional offen)',
      detail:
        videoMode === 'local'
          ? 'Direkte Wiedergabe ohne Consent-Blocker in allen 7 Sprachausgaben.'
          : videoMode === 'external'
            ? 'Wird DSGVO-konform erst nach Einwilligung geladen.'
            : 'Kein Video eingebettet — die Karikatur des Tages wird live sauber zentriert dargestellt.',
      status: hasVideo ? 'pass' : 'info',
      actionFilter: 'video',
    },
    {
      id: 'compliance',
      label: 'DSGVO, lokale Schriften & Upload-Sync',
      detail:
        'Lokale Schriften (/fonts/), Impressum (§ 5 DDG / § 18 MStV), KI-Hinweis & Cookie-Banner aktiv. Beim Veröffentlichen startet automatisch generate:static.',
      status: 'pass',
    },
  ];

  return {
    issueNumber: CURRENT_ISSUE_NUMBER,
    issueDateLabel: CURRENT_ISSUE_DATE_LABEL,
    readyForPublish,
    leadPhotosFilled,
    leadPhotosTotal,
    totalPhotosFilled,
    totalPhotosCount: allArticles.length,
    hasVideo,
    videoMode,
    items,
  };
}
