import { useEffect, useRef, useState } from 'react';
import { ImagePlus, Link2, Upload, X } from 'lucide-react';
import { isSafeImageSource, upgradeToHttpsUrl } from '../data/sharedMedia';
import type { EditionUI, MediaSlotId } from '../data/types';

interface PhotoInsertModalProps {
  isOpen: boolean;
  slotId: MediaSlotId | null;
  caption?: string;
  currentUrl?: string;
  ui: EditionUI;
  onClose: () => void;
  onSave: (slotId: MediaSlotId, imageUrl: string) => void;
}

/**
 * Compresses uploaded images neatly into a JPEG data URL (max 1200px wide)
 * so multiple inserted photos fit comfortably inside shared localStorage across all 7 HTML pages.
 */
function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Datei konnte nicht gelesen werden.'));
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        const maxWidth = 1200;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL('image/jpeg', 0.84));
        } catch {
          resolve(dataUrl);
        }
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function PhotoInsertModal({
  isOpen,
  slotId,
  caption,
  currentUrl,
  ui,
  onClose,
  onSave,
}: PhotoInsertModalProps) {
  const [mode, setMode] = useState<'upload' | 'url'>('upload');
  const [urlInput, setUrlInput] = useState(currentUrl || '');
  const [previewUrl, setPreviewUrl] = useState(currentUrl || '');
  const [errorMsg, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setUrlInput(currentUrl || '');
      setPreviewUrl(currentUrl || '');
      setErrorMsg('');
      setMode('upload');
    }
  }, [isOpen, currentUrl, slotId]);

  if (!isOpen || !slotId) return null;

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Bitte eine Bilddatei (JPG, PNG, WebP) auswählen.');
      return;
    }
    setBusy(true);
    setErrorMsg('');
    try {
      const compressed = await compressImageFile(file);
      setPreviewUrl(compressed);
    } catch {
      setErrorMsg('Bild konnte nicht verarbeitet werden.');
    } finally {
      setBusy(false);
    }
  }

  function handleApply() {
    const candidate = mode === 'url' ? urlInput.trim() : previewUrl.trim();
    if (!candidate) {
      setErrorMsg('Bitte zuerst eine Bilddatei hochladen oder eine Bild-URL eingeben.');
      return;
    }
    if (!isSafeImageSource(candidate)) {
      setErrorMsg('Ungültige Bildquelle. Erlaubt sind https://, lokale Pfade (/...) oder Bilddateien.');
      return;
    }
    onSave(slotId!, upgradeToHttpsUrl(candidate));
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 no-print"
    >
      <div className="w-full max-w-lg bg-[#F8F5EE] border-2 border-[#161412] p-5 shadow-xl">
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#CBC4B6]">
          <div>
            <h2 id="photo-modal-heading" className="font-display text-xl font-bold text-[#161412]">
              {ui.photoModalTitle}
            </h2>
            {caption && <p className="font-serif text-xs text-[#524B42] mt-1">{caption}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.photoModalCancel}
            className="p-1.5 text-[#524B42] hover:text-[#161412] border border-transparent hover:border-[#CBC4B6]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex gap-2 mt-4 border-b border-[#CBC4B6] pb-3">
          <button
            type="button"
            onClick={() => {
              setMode('upload');
              setErrorMsg('');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold border transition-colors ${
              mode === 'upload'
                ? 'bg-[#161412] text-[#F8F5EE] border-[#161412]'
                : 'bg-[#EFECE3] text-[#26221E] border-[#CBC4B6] hover:bg-white'
            }`}
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            {ui.photoModalUploadTab}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('url');
              setErrorMsg('');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold border transition-colors ${
              mode === 'url'
                ? 'bg-[#161412] text-[#F8F5EE] border-[#161412]'
                : 'bg-[#EFECE3] text-[#26221E] border-[#CBC4B6] hover:bg-white'
            }`}
          >
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            {ui.photoModalUrlTab}
          </button>
        </div>

        <div className="mt-4">
          {mode === 'upload' ? (
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
                id="photo-upload-input"
              />
              <label
                htmlFor="photo-upload-input"
                className="flex flex-col items-center justify-center border border-dashed border-[#8A8275] bg-[#EFECE3] hover:bg-[#EAE5D8] p-6 cursor-pointer transition-colors text-center"
              >
                <ImagePlus className="w-7 h-7 text-[#8B1E24] mb-2" aria-hidden="true" />
                <span className="font-sans text-xs font-semibold text-[#161412]">
                  {busy ? 'Bild wird verarbeitet…' : ui.photoModalUploadTab}
                </span>
                <span className="font-mono text-[11px] text-[#6E665B] mt-1">
                  JPG, PNG, WebP · Slot: {slotId}
                </span>
              </label>
            </div>
          ) : (
            <div>
              <label htmlFor="photo-url-input" className="block font-sans text-xs font-semibold text-[#161412] mb-1.5">
                {ui.photoModalUrlTab}
              </label>
              <input
                id="photo-url-input"
                type="text"
                value={urlInput}
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  setPreviewUrl(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder={ui.photoModalUrlPlaceholder}
                className="w-full px-3 py-2 text-xs font-mono bg-white border border-[#9A9184] text-[#161412] focus:outline-none focus:border-[#8B1E24]"
              />
            </div>
          )}

          {previewUrl && isSafeImageSource(previewUrl) && (
            <div className="mt-3 border border-[#CBC4B6] bg-white p-1.5">
              <img
                src={upgradeToHttpsUrl(previewUrl)}
                alt="Vorschau"
                referrerPolicy="no-referrer"
                className="w-full max-h-48 object-cover block"
              />
            </div>
          )}

          <p className="font-serif text-xs text-[#524B42] mt-3 leading-relaxed">{ui.photoModalHint}</p>

          {errorMsg && (
            <p role="alert" className="text-xs font-sans font-medium text-[#8B1E24] mt-2">
              {errorMsg}
            </p>
          )}
        </div>

        <div className="mt-5 pt-3 border-t border-[#CBC4B6] flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-sans font-medium text-[#26221E] border border-[#9A9184] bg-[#EFECE3] hover:bg-white transition-colors"
          >
            {ui.photoModalCancel}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={handleApply}
            className="px-4 py-2 text-xs font-sans font-semibold text-[#F8F5EE] bg-[#8B1E24] hover:bg-[#6E161B] disabled:opacity-50 transition-colors"
          >
            {ui.photoModalSave}
          </button>
        </div>
      </div>
    </div>
  );
}
