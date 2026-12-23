import { useRef, useState } from 'react';
import { Film, Play, ShieldCheck, Trash2, Upload } from 'lucide-react';
import { PRIVACY_COPY } from '../data/privacyConsent';
import { isLocalImgVideoPath, normalizeEmbedVideoUrl } from '../data/sharedMedia';
import type { EditionUI, LangCode } from '../data/types';

const MAX_CLIENT_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB

interface VideoPlaceholderProps {
  activeLang: LangCode;
  ui: EditionUI;
  videoUrl: string;
  isLiveReadOnly?: boolean;
  allowExternalMedia?: boolean;
  onAllowExternalMedia?: () => void;
  onOpenCookieSettings?: () => void;
  onSaveVideo: (url: string | null) => void;
  onUploadLocalVideo?: (file: File) => Promise<{ ok: boolean; error?: string }>;
}

export function VideoPlaceholder({
  activeLang,
  ui,
  videoUrl,
  isLiveReadOnly = false,
  allowExternalMedia = false,
  onAllowExternalMedia,
  onOpenCookieSettings,
  onSaveVideo,
  onUploadLocalVideo,
}: VideoPlaceholderProps) {
  const [draftUrl, setDraftUrl] = useState(videoUrl);
  const [errorMsg, setErrorMsg] = useState('');
  const [showEditor, setShowEditor] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [videoVersion, setVideoVersion] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const normalized = videoUrl ? normalizeEmbedVideoUrl(videoUrl) : null;
  const isLocalFile = Boolean(videoUrl && isLocalImgVideoPath(videoUrl));
  const privacyCopy = PRIVACY_COPY[activeLang];

  if (isLiveReadOnly && !normalized) {
    return null;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = draftUrl.trim();
    if (!trimmed) {
      setErrorMsg('Bitte eine gültige Video-URL eingeben oder eine lokale Videodatei auswählen.');
      return;
    }
    const check = normalizeEmbedVideoUrl(trimmed);
    if (!check) {
      setErrorMsg('Ungültige URL. Unterstützt werden YouTube, Vimeo, MP4/WebM-Links oder lokale Videos aus /img/.');
      return;
    }
    setErrorMsg('');
    onSaveVideo(trimmed);
    setShowEditor(false);
  }

  async function handleLocalFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !onUploadLocalVideo) return;

    const extOk = /\.(mp4|webm|ogg|mov)$/i.test(file.name);
    const mimeOk = /^video\/(mp4|webm|ogg|quicktime)$/i.test(file.type);
    if (!extOk && !mimeOk) {
      setErrorMsg('Bitte eine gültige Videodatei auswählen (MP4, WebM, OGG oder MOV).');
      return;
    }
    if (file.size > MAX_CLIENT_VIDEO_BYTES) {
      setErrorMsg('Die Videodatei ist größer als 50 MB. Bitte eine kleinere Datei wählen.');
      return;
    }

    setErrorMsg('');
    setUploading(true);
    try {
      const result = await onUploadLocalVideo(file);
      if (result.ok) {
        setVideoVersion((v) => v + 1);
        setShowEditor(false);
      } else {
        setErrorMsg(result.error || 'Hochladen der Videodatei fehlgeschlagen.');
      }
    } finally {
      setUploading(false);
    }
  }

  const videoRenderSrc =
    normalized && normalized.kind === 'video' && isLocalFile && videoVersion > 0
      ? `${normalized.src}?v=${videoVersion}`
      : normalized?.src;

  return (
    <section
      aria-label={ui.videoHeading}
      data-testid="national-video-slot"
      className="h-full flex flex-col border border-[#161412] bg-[#EFECE3] p-4 sm:p-5 break-inside-avoid"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-3 border-b border-[#CBC4B6]">
        <div className="flex items-center gap-2">
          <Film className="w-4 h-4 text-[#8B1E24]" aria-hidden="true" />
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#161412]">
            {ui.videoHeading}
          </h3>
        </div>
        {!isLiveReadOnly && (
          <div className="flex items-center gap-2 no-print">
            {normalized ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setDraftUrl(isLocalFile ? '' : videoUrl);
                    setErrorMsg('');
                    setShowEditor((v) => !v);
                  }}
                  className="px-2.5 py-1 text-xs font-sans font-medium text-[#161412] border border-[#9A9184] bg-[#F8F5EE] hover:bg-white transition-colors whitespace-nowrap"
                >
                  {ui.videoInsertButton}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSaveVideo(null);
                    setDraftUrl('');
                    setErrorMsg('');
                    setShowEditor(false);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-sans font-medium text-[#8B1E24] border border-[#C8A4A6] bg-[#F8F5EE] hover:bg-white transition-colors whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {ui.videoRemoveButton}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setErrorMsg('');
                  setShowEditor((v) => !v);
                }}
                className="px-3 py-1 text-xs font-sans font-medium text-[#F8F5EE] bg-[#161412] hover:bg-[#332E29] transition-colors whitespace-nowrap"
              >
                {ui.videoInsertButton}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="w-full">
        {normalized ? (
          normalized.kind === 'iframe' && !allowExternalMedia ? (
            <div
              data-testid="video-consent-gate"
              className="aspect-video w-full border border-[#161412] bg-[#F8F5EE] flex flex-col items-center justify-center p-6 text-center"
            >
              <ShieldCheck className="w-7 h-7 text-[#8B1E24] mb-2" aria-hidden="true" />
              <p className="font-display text-base sm:text-lg font-bold text-[#161412]">
                {privacyCopy.videoGateTitle}
              </p>
              <p className="font-serif text-xs sm:text-sm text-[#524B42] max-w-md mt-1.5 leading-relaxed">
                {privacyCopy.videoGateBody}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                {onAllowExternalMedia && (
                  <button
                    type="button"
                    onClick={onAllowExternalMedia}
                    className="px-4 py-2 text-xs font-sans font-semibold text-[#F8F5EE] bg-[#161412] hover:bg-[#332E29] transition-colors"
                  >
                    {privacyCopy.videoGateAllowButton}
                  </button>
                )}
                {onOpenCookieSettings && (
                  <button
                    type="button"
                    onClick={onOpenCookieSettings}
                    className="px-3.5 py-2 text-xs font-sans font-semibold text-[#161412] border border-[#161412] bg-[#EFECE3] hover:bg-white transition-colors"
                  >
                    {privacyCopy.cookieSettingsButton}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="aspect-video w-full bg-[#161412] border border-[#161412] overflow-hidden">
              {normalized.kind === 'video' ? (
                <video
                  key={videoRenderSrc}
                  src={videoRenderSrc}
                  controls
                  playsInline
                  preload="metadata"
                  data-testid="embedded-local-video"
                  className="w-full h-full object-contain"
                />
              ) : (
                <iframe
                  src={normalized.src}
                  title={ui.videoHeading}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          )
        ) : (
          <div className="aspect-video w-full border border-dashed border-[#8A8275] bg-[#F8F5EE] flex flex-col items-center justify-center p-5 text-center">
            <div className="w-11 h-11 border border-[#161412] flex items-center justify-center mb-2.5 bg-[#EFECE3]">
              <Play className="w-5 h-5 text-[#8B1E24] ml-0.5" aria-hidden="true" />
            </div>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#524B42]">
              16:9 · Video-Platzhalter
            </span>
            <span className="font-mono text-[11px] text-[#6E665B] mt-1">
              YouTube / Vimeo / Lokales Video (MP4, WebM, MOV)
            </span>
          </div>
        )}
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#D6D0C4] flex flex-col justify-between flex-1">
        <div>
          {!normalized && (
            <p className="font-display text-base sm:text-lg font-bold text-[#161412] leading-snug text-balance mb-1">
              {ui.videoPlaceholderTitle}
            </p>
          )}
          <p className="font-serif italic text-xs sm:text-sm text-[#3A352E] leading-relaxed">
            {ui.videoCaption}
          </p>
          {isLocalFile && !isLiveReadOnly && (
            <p className="font-mono text-[11px] text-[#524B42] mt-1.5 no-print">
              Lokales Video aktiv: <span className="text-[#161412]">{videoUrl}</span>
            </p>
          )}
        </div>

        {showEditor && !isLiveReadOnly && (
          <div className="mt-3 pt-3 border-t border-[#CBC4B6] space-y-3 no-print" data-testid="video-editor-panel">
            {onUploadLocalVideo && (
              <div className="p-3 border border-dashed border-[#8A8275] bg-[#F8F5EE]">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/mp4,video/webm,video/ogg,video/quicktime,.mp4,.webm,.ogg,.mov"
                  onChange={handleLocalFileChange}
                  disabled={uploading}
                  data-testid="local-video-file-input"
                  className="sr-only"
                />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div>
                    <p className="font-sans text-xs font-semibold text-[#161412]">
                      Lokale Videodatei direkt einbetten
                    </p>
                    <p className="font-sans text-[11px] text-[#524B42] mt-0.5">
                      MP4, WebM, OGG oder MOV (max. 50 MB) · wird in <span className="font-mono">/img/</span> gespeichert &amp; in allen 7 Sprachen angezeigt.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => fileInputRef.current?.click()}
                    data-testid="upload-local-video-button"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-sans font-semibold bg-[#161412] text-[#F8F5EE] hover:bg-[#332E29] disabled:opacity-60 transition-colors whitespace-nowrap"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    {uploading ? 'Wird hochgeladen…' : 'Lokales Video wählen'}
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#524B42] mb-1.5">
                Oder Video-URL einbinden (YouTube / Vimeo / MP4-Link)
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <label htmlFor="national-video-url-input" className="sr-only">
                  {ui.videoInsertButton}
                </label>
                <input
                  id="national-video-url-input"
                  type="text"
                  value={draftUrl}
                  onChange={(e) => {
                    setDraftUrl(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder={ui.videoUrlPlaceholder}
                  disabled={uploading}
                  className="flex-1 min-w-0 px-3 py-2 text-xs font-mono bg-[#F8F5EE] border border-[#9A9184] text-[#161412] focus:outline-none focus:border-[#8B1E24]"
                />
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-4 py-2 text-xs font-sans font-semibold bg-[#8B1E24] text-[#F8F5EE] hover:bg-[#6E161B] disabled:opacity-60 transition-colors whitespace-nowrap"
                >
                  {ui.videoInsertButton}
                </button>
              </div>
            </form>

            {errorMsg && (
              <p role="alert" className="text-xs font-sans text-[#8B1E24]">
                {errorMsg}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
