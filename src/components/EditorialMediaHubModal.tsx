import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Copy,
  Film,
  ImagePlus,
  Info,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  CURRENT_ISSUE_NUMBER,
  NANO_BANANA_PROMPTS,
  getEffectivePhotoSlotId,
} from '../data/sharedMedia';
import type { MediaSlotId, NewspaperEdition, RubricId } from '../data/types';
import { buildPrePublishChecklist } from '../utils/editorialChecklist';

export type MediaHubFilter = 'all' | 'lead' | 'lead-missing' | 'missing' | 'filled';

interface EditorialMediaHubModalProps {
  isOpen: boolean;
  edition: NewspaperEdition;
  sharedImages: Partial<Record<MediaSlotId, string>>;
  sharedVideoUrl: string;
  onClose: () => void;
  onOpenInsertPhoto: (slotId: MediaSlotId, caption: string) => void;
  onQuickSavePhoto: (slotId: MediaSlotId, dataUrl: string) => void;
  onRemovePhoto: (slotId: MediaSlotId) => void;
  onJumpToVideo: () => void;
}

interface MediaSlotEntry {
  slotId: MediaSlotId;
  articleId: string;
  headline: string;
  caption: string;
  rubricId: RubricId;
  rubricTitle: string;
  isPrimarySlot: boolean;
  prompt: string;
  imageSrc: string;
}

export function EditorialMediaHubModal({
  isOpen,
  edition,
  sharedImages,
  sharedVideoUrl,
  onClose,
  onOpenInsertPhoto,
  onQuickSavePhoto,
  onRemovePhoto,
  onJumpToVideo,
}: EditorialMediaHubModalProps) {
  const [filter, setFilter] = useState<MediaHubFilter>('all');
  const [rubricFilter, setRubricFilter] = useState<'all' | RubricId>('all');
  const [search, setSearch] = useState('');
  const [copiedSlot, setCopiedSlot] = useState<MediaSlotId | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [checklistOpen, setChecklistOpen] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const entries = useMemo<MediaSlotEntry[]>(() => {
    const rows: MediaSlotEntry[] = [];
    for (const rubric of edition.rubrics) {
      for (const article of rubric.articles) {
        const slotId = getEffectivePhotoSlotId(article);
        if (!slotId) continue;
        const prompt = NANO_BANANA_PROMPTS[slotId] ?? '';
        rows.push({
          slotId,
          articleId: article.id,
          headline: article.headline,
          caption: article.photoCaption ?? article.headline,
          rubricId: rubric.id,
          rubricTitle: rubric.title,
          isPrimarySlot: !/_[2-5]$/.test(slotId),
          prompt,
          imageSrc: sharedImages[slotId]?.trim() ?? '',
        });
      }
    }
    return rows;
  }, [edition, sharedImages]);

  const stats = useMemo(() => {
    const total = entries.length;
    const filled = entries.filter((e) => Boolean(e.imageSrc)).length;
    const primaryTotal = entries.filter((e) => e.isPrimarySlot).length;
    const primaryFilled = entries.filter((e) => e.isPrimarySlot && Boolean(e.imageSrc)).length;
    return { total, filled, primaryTotal, primaryFilled };
  }, [entries]);

  const checklist = useMemo(
    () => buildPrePublishChecklist(edition, sharedImages, sharedVideoUrl),
    [edition, sharedImages, sharedVideoUrl]
  );

  const filteredEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((entry) => {
      if (filter === 'lead' && !entry.isPrimarySlot) return false;
      if (filter === 'lead-missing' && (!entry.isPrimarySlot || Boolean(entry.imageSrc))) return false;
      if (filter === 'missing' && entry.imageSrc) return false;
      if (filter === 'filled' && !entry.imageSrc) return false;
      if (rubricFilter !== 'all' && entry.rubricId !== rubricFilter) return false;
      if (
        q &&
        !entry.headline.toLowerCase().includes(q) &&
        !entry.slotId.toLowerCase().includes(q) &&
        !entry.rubricTitle.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [entries, filter, rubricFilter, search]);

  if (!isOpen) return null;

  async function handleCopyPrompt(slotId: MediaSlotId, prompt: string) {
    if (!prompt) return;
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedSlot(slotId);
      setTimeout(() => setCopiedSlot((prev) => (prev === slotId ? null : prev)), 2000);
    } catch {
      // Clipboard blocked in sandbox — silently ignore
    }
  }

  async function handleCopyMissingPrompts() {
    const missing = entries.filter((e) => !e.imageSrc && e.prompt);
    const text = missing
      .map((e, i) => `${i + 1}. [${e.slotId}] ${e.rubricTitle} — ${e.headline}\n${e.prompt}`)
      .join('\n\n');
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2200);
    } catch {
      // Clipboard blocked — ignore
    }
  }

  function handleDirectFile(slotId: MediaSlotId, file: File | null) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onQuickSavePhoto(slotId, reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  const pct = stats.total > 0 ? Math.round((stats.filled / stats.total) * 100) : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-hub-title"
      data-testid="editorial-media-hub-modal"
      className="no-print fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-5xl max-h-[92vh] flex flex-col bg-[#F8F5EE] border-2 border-[#161412] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b-2 border-[#161412] bg-[#EFECE3] flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B1E24]">
              Redaktions-Medienzentrale · Ausgabe Nr. {CURRENT_ISSUE_NUMBER}
            </p>
            <h2
              id="media-hub-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#161412] mt-0.5 leading-tight"
            >
              Alle {stats.total} Bild-Slots & Video auf einen Blick
            </h2>
            <p className="font-serif text-xs sm:text-sm text-[#524B42] mt-1">
              Hier hochgeladene Fotos werden dauerhaft im Projekt gespeichert und automatisch in alle 8 Sprachausgaben sowie 320 Artikelseiten übernommen.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Medienzentrale schließen"
            data-testid="media-hub-close"
            className="p-1.5 text-[#524B42] hover:text-[#161412] hover:bg-[#F8F5EE] border border-transparent hover:border-[#CBC4B6] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Summary KPI Strip + Video Shortcut */}
        <div className="px-4 sm:px-6 py-3 border-b border-[#CBC4B6] bg-[#F8F5EE] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-mono text-[#161412] tabular-nums">
            <div>
              <span className="text-[#6E665B]">Gesamt: </span>
              <strong data-testid="media-hub-filled-count">
                {stats.filled}/{stats.total}
              </strong>{' '}
              <span className="text-[#6E665B]">({pct} %)</span>
            </div>
            <span aria-hidden="true" className="text-[#CBC4B6]">
              |
            </span>
            <div>
              <span className="text-[#6E665B]">Hauptartikel: </span>
              <strong>
                {stats.primaryFilled}/{stats.primaryTotal}
              </strong>
            </div>
            <span aria-hidden="true" className="text-[#CBC4B6]">
              |
            </span>
            <div className="inline-flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5 text-[#8B1E24]" aria-hidden="true" />
              <span className="text-[#6E665B]">Video:</span>
              <strong className={sharedVideoUrl ? 'text-[#185A37]' : 'text-[#524B42]'}>
                {sharedVideoUrl ? 'Aktiv' : 'Offen'}
              </strong>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToVideo();
                }}
                className="ml-1 font-sans text-[11px] font-semibold text-[#8B1E24] hover:underline cursor-pointer"
              >
                Zum Video-Slot ↗
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyMissingPrompts}
            disabled={stats.filled === stats.total}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#161412] bg-[#EFECE3] hover:bg-white disabled:opacity-50 font-sans text-xs font-semibold text-[#161412] transition-colors cursor-pointer whitespace-nowrap"
          >
            {copiedAll ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#185A37]" aria-hidden="true" />
                <span>Offene Prompts kopiert</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#8B1E24]" aria-hidden="true" />
                <span>Offene Prompts kopieren ({stats.total - stats.filled})</span>
              </>
            )}
          </button>
        </div>

        {/* Collapsible Pre-Publish Editorial Checklist (Editor Mode Only) */}
        <section
          aria-label="Redaktions-Checkliste vor Veröffentlichung"
          data-testid="media-hub-checklist"
          className="border-b border-[#CBC4B6] bg-[#F4F1E9]"
        >
          <button
            type="button"
            onClick={() => setChecklistOpen((prev) => !prev)}
            aria-expanded={checklistOpen}
            data-testid="media-hub-checklist-toggle"
            className="w-full px-4 sm:px-6 py-2 flex items-center justify-between gap-3 text-left hover:bg-[#EFECE3] transition-colors cursor-pointer"
          >
            <span className="inline-flex flex-wrap items-center gap-2 font-sans text-xs font-bold text-[#161412]">
              <ClipboardCheck className="w-3.5 h-3.5 text-[#8B1E24] shrink-0" aria-hidden="true" />
              <span className="uppercase tracking-[0.08em]">
                Redaktions-Checkliste vor Veröffentlichung
              </span>
              <span
                data-testid="media-hub-checklist-status"
                className={`px-1.5 py-0.5 font-mono text-[10px] font-bold border ${
                  checklist.readyForPublish
                    ? 'border-[#185A37] bg-[#185A37]/10 text-[#185A37]'
                    : 'border-[#8B1E24] bg-[#8B1E24]/10 text-[#8B1E24]'
                }`}
              >
                {checklist.readyForPublish
                  ? 'BEREIT FÜR GITHUB-PUSH'
                  : `AUFMACHER ${checklist.leadPhotosFilled}/${checklist.leadPhotosTotal}`}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 font-sans text-[11px] font-semibold text-[#524B42] shrink-0">
              <span>{checklistOpen ? 'Einklappen' : 'Prüfpunkte anzeigen'}</span>
              {checklistOpen ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </span>
          </button>

          {checklistOpen && (
            <div className="px-4 sm:px-6 pb-3 pt-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {checklist.items.map((item) => (
                <div
                  key={item.id}
                  data-testid={`checklist-item-${item.id}`}
                  className="bg-[#F8F5EE] border border-[#CBC4B6] px-2.5 py-2 flex items-start gap-2"
                >
                  {item.status === 'pass' ? (
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-[#185A37] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : item.status === 'warn' ? (
                    <AlertCircle
                      className="w-3.5 h-3.5 text-[#8B1E24] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Info
                      className="w-3.5 h-3.5 text-[#524B42] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="font-sans text-[11.5px] font-bold text-[#161412] leading-snug">
                      {item.label}
                    </div>
                    <p className="font-serif text-[11px] text-[#524B42] leading-snug mt-0.5">
                      {item.detail}
                    </p>
                    {item.actionFilter === 'lead-missing' && (
                      <button
                        type="button"
                        onClick={() => {
                          setRubricFilter('all');
                          setSearch('');
                          setFilter('lead-missing');
                        }}
                        data-testid="checklist-action-lead-missing"
                        className="mt-1 font-sans text-[10.5px] font-bold text-[#8B1E24] hover:underline cursor-pointer"
                      >
                        Offene Aufmacher filtern →
                      </button>
                    )}
                    {item.actionFilter === 'missing' && (
                      <button
                        type="button"
                        onClick={() => {
                          setRubricFilter('all');
                          setSearch('');
                          setFilter('missing');
                        }}
                        data-testid="checklist-action-missing"
                        className="mt-1 font-sans text-[10.5px] font-bold text-[#161412] hover:text-[#8B1E24] hover:underline cursor-pointer"
                      >
                        Offene Slots anzeigen →
                      </button>
                    )}
                    {item.actionFilter === 'video' && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onJumpToVideo();
                        }}
                        data-testid="checklist-action-video"
                        className="mt-1 font-sans text-[10.5px] font-bold text-[#8B1E24] hover:underline cursor-pointer"
                      >
                        Zum Video-Slot springen ↗
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Filter & Search Toolbar */}
        <div className="px-4 sm:px-6 py-2.5 border-b border-[#CBC4B6] bg-[#EFECE3]/60 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Medien-Filter">
            {(
              [
                ['all', `Alle (${stats.total})`],
                ['lead', `Aufmacher (${stats.primaryTotal})`],
                ...(stats.primaryTotal > stats.primaryFilled
                  ? ([['lead-missing', `Aufmacher offen (${stats.primaryTotal - stats.primaryFilled})`]] as const)
                  : []),
                ['missing', `Offen (${stats.total - stats.filled})`],
                ['filled', `Belegt (${stats.filled})`],
              ] as ReadonlyArray<readonly [MediaHubFilter, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                data-testid={`media-hub-filter-${key}`}
                onClick={() => setFilter(key)}
                className={`px-2.5 py-1 text-xs font-sans font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  filter === key
                    ? 'bg-[#161412] text-[#F8F5EE] border-[#161412]'
                    : 'bg-[#F8F5EE] text-[#26221E] border-[#CBC4B6] hover:border-[#161412]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 min-w-0 flex-1 sm:flex-initial justify-end">
            <select
              value={rubricFilter}
              onChange={(e) => setRubricFilter(e.target.value as 'all' | RubricId)}
              aria-label="Nach Rubrik filtern"
              className="bg-[#F8F5EE] border border-[#CBC4B6] px-2 py-1 font-sans text-xs text-[#161412] focus:border-[#161412] focus:outline-none cursor-pointer"
            >
              <option value="all">Alle 8 Rubriken</option>
              {edition.rubrics.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>

            <div className="relative min-w-[160px] flex-1 sm:w-52 sm:flex-initial">
              <Search
                className="w-3.5 h-3.5 text-[#6E665B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Artikel oder Slot suchen…"
                aria-label="Bild-Slots durchsuchen"
                className="w-full pl-8 pr-2.5 py-1 bg-[#F8F5EE] border border-[#CBC4B6] focus:border-[#161412] font-sans text-xs text-[#161412] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Scrollable List of Photo Slots */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-3 divide-y divide-[#DDD7C9]">
          {filteredEntries.length === 0 ? (
            <p className="py-10 text-center font-serif text-sm text-[#5C554B]">
              Keine Bild-Slots für den gewählten Filter gefunden.
            </p>
          ) : (
            filteredEntries.map((entry) => {
              const isCopied = copiedSlot === entry.slotId;
              return (
                <div
                  key={entry.slotId}
                  data-testid={`media-hub-row-${entry.slotId}`}
                  className="py-3 flex flex-col sm:flex-row sm:items-center gap-3"
                >
                  {/* Thumbnail or slot badge */}
                  <div className="w-full sm:w-24 h-16 shrink-0 border border-[#CBC4B6] bg-[#EFECE3] flex items-center justify-center overflow-hidden">
                    {entry.imageSrc ? (
                      <img
                        src={entry.imageSrc}
                        alt={entry.caption}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center px-1">
                        <ImagePlus className="w-4 h-4 text-[#8B1E24] mx-auto" aria-hidden="true" />
                        <span className="block font-mono text-[9px] text-[#6E665B] mt-0.5 truncate max-w-[84px]">
                          {entry.isPrimarySlot ? 'AUFMACHER' : 'OPTIONAL'}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Metadata & Prompt */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[10.5px] font-mono text-[#6E665B]">
                      <span className="font-sans font-bold uppercase tracking-[0.08em] text-[#8B1E24]">
                        {entry.rubricTitle}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.slotId}</span>
                      {entry.isPrimarySlot && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#161412]">Hauptartikel</span>
                        </>
                      )}
                      {entry.imageSrc && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#185A37]">Belegt</span>
                        </>
                      )}
                    </div>
                    <p className="font-display text-sm font-bold text-[#161412] leading-snug mt-0.5 line-clamp-1">
                      {entry.headline}
                    </p>
                    {entry.prompt && (
                      <p className="font-mono text-[10.5px] text-[#5C554B] mt-1 line-clamp-2 leading-relaxed">
                        {entry.prompt}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap sm:flex-col items-stretch sm:items-end gap-1.5 shrink-0">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopyPrompt(entry.slotId, entry.prompt)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#CBC4B6] bg-[#F8F5EE] hover:border-[#161412] font-sans text-[11px] font-semibold text-[#161412] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3 text-[#185A37]" aria-hidden="true" />
                            <span>Kopiert</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" aria-hidden="true" />
                            <span>Prompt</span>
                          </>
                        )}
                      </button>

                      <label className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#161412] bg-[#161412] text-[#F8F5EE] hover:bg-[#8B1E24] hover:border-[#8B1E24] font-sans text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap">
                        <Upload className="w-3 h-3" aria-hidden="true" />
                        <span>{entry.imageSrc ? 'Ersetzen' : 'Upload'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => {
                            const file = e.target.files?.[0] ?? null;
                            handleDirectFile(entry.slotId, file);
                            e.target.value = '';
                          }}
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenInsertPhoto(entry.slotId, entry.caption);
                        }}
                        className="inline-flex items-center gap-1 px-2 py-1.5 border border-[#CBC4B6] bg-[#EFECE3] hover:bg-white font-sans text-[11px] font-medium text-[#161412] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        URL
                      </button>

                      {entry.imageSrc && (
                        <button
                          type="button"
                          onClick={() => onRemovePhoto(entry.slotId)}
                          aria-label={`Foto für ${entry.headline} entfernen`}
                          title="Foto entfernen"
                          className="inline-flex items-center justify-center p-1.5 border border-[#CBC4B6] bg-[#F8F5EE] text-[#8B1E24] hover:bg-[#8B1E24] hover:text-[#F8F5EE] hover:border-[#8B1E24] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
