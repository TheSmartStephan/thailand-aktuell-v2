import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CloudLightning,
  Eye,
  EyeOff,
  Plus,
  RotateCcw,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import { LANGUAGES, type LangCode, type RubricSectionData } from '../data/types';
import {
  addBreakingNewsItem,
  extractActiveWeatherTickerItems,
  formatCurrentBangkokTimeLabel,
  getDefaultBreakingTickerConfig,
  moveBreakingNewsItem,
  removeBreakingNewsItem,
  toggleBreakingNewsItem,
  toggleTickerEnabled,
  toggleTickerWeatherAlerts,
  type BreakingItemKind,
  type BreakingItemSeverity,
  type BreakingTickerConfig,
} from '../utils/breakingNewsTicker';

interface BreakingTickerEditorModalProps {
  open: boolean;
  activeLang: LangCode;
  config: BreakingTickerConfig;
  rubrics: RubricSectionData[];
  saving?: boolean;
  onUpdateConfig: (next: BreakingTickerConfig, statusText: string) => void;
  onClose: () => void;
}

const OTHER_LANGS = LANGUAGES.filter((l) => l.code !== 'de');

export function BreakingTickerEditorModal({
  open,
  activeLang,
  config,
  rubrics,
  saving = false,
  onUpdateConfig,
  onClose,
}: BreakingTickerEditorModalProps) {
  const [primaryText, setPrimaryText] = useState('');
  const [kind, setKind] = useState<BreakingItemKind>('breaking');
  const [severity, setSeverity] = useState<BreakingItemSeverity>('urgent');
  const [timestamp, setTimestamp] = useState(() => formatCurrentBangkokTimeLabel());
  const [targetAnchor, setTargetAnchor] = useState('#article-nat-1');
  const [showTranslations, setShowTranslations] = useState(false);
  const [translations, setTranslations] = useState<Partial<Record<LangCode, string>>>({});
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (!open) return;
    setTimestamp(formatCurrentBangkokTimeLabel());
    setValidationError('');
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const autoWeatherEntries = extractActiveWeatherTickerItems(activeLang);

  function handleAddSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = primaryText.trim();
    if (!cleaned) {
      setValidationError('Bitte geben Sie zuerst einen kurzen Eilmeldungs-Text ein.');
      return;
    }
    setValidationError('');
    const next = addBreakingNewsItem(config, {
      primaryText: cleaned,
      translations: { de: cleaned, ...translations },
      kind,
      severity,
      timestamp: timestamp.trim() || formatCurrentBangkokTimeLabel(),
      targetAnchor,
    });
    onUpdateConfig(next, 'Eilmeldung hinzugefügt — in allen 8 Sprachausgaben synchronisiert.');
    setPrimaryText('');
    setTranslations({});
    setShowTranslations(false);
    setTimestamp(formatCurrentBangkokTimeLabel());
  }

  return (
    <div
      className="no-print fixed inset-0 z-[950] bg-[#161412]/70 flex items-center justify-center p-3 sm:p-5"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ticker-editor-heading"
        data-testid="ticker-editor-modal"
        className="w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#F8F5EE] text-[#161412] border-2 border-[#161412] shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 bg-[#EFECE3] border-b border-[#161412] shrink-0">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8B1E24]">
              <Zap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Redaktions-Steuerung · Alle 8 Sprachen</span>
            </div>
            <h2
              id="ticker-editor-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[#161412] leading-tight mt-0.5"
            >
              Eilmeldungs-Ticker verwalten
            </h2>
            <p className="font-sans text-xs text-[#524B42] mt-1">
              Meldungen hinzufügen, ein- oder ausblenden, sortieren und automatisch in allen 8 statischen HTML-Ausgaben aktualisieren.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Ticker-Editor schließen"
            data-testid="ticker-editor-close"
            className="p-1.5 border border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:border-[#8B1E24] hover:text-[#8B1E24] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Global Visibility & TMD Weather Alerts Switches */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                const next = toggleTickerEnabled(config);
                onUpdateConfig(
                  next,
                  next.enabled
                    ? 'Eilmeldungs-Ticker eingeblendet (alle 8 Ausgaben).'
                    : 'Eilmeldungs-Ticker ausgeblendet (alle 8 Ausgaben).'
                );
              }}
              aria-pressed={config.enabled}
              data-testid="ticker-global-toggle"
              className={`flex items-center justify-between gap-3 px-4 py-3 border text-left transition-colors cursor-pointer ${
                config.enabled
                  ? 'border-[#185A37] bg-[#E7F3EC] text-[#123E26]'
                  : 'border-[#CBC4B6] bg-[#EFECE3] text-[#524B42]'
              }`}
            >
              <div className="min-w-0">
                <div className="font-sans text-xs font-bold uppercase tracking-[0.06em]">
                  Ticker-Leiste global
                </div>
                <div className="font-sans text-[11px] opacity-85 mt-0.5">
                  {config.enabled
                    ? 'Aktiv ganz oben über dem Zeitungskopf'
                    : 'Aktuell für Leser ausgeblendet'}
                </div>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase shrink-0">
                {config.enabled ? (
                  <>
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Aktiv</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Aus</span>
                  </>
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                const next = toggleTickerWeatherAlerts(config);
                onUpdateConfig(
                  next,
                  next.includeWeatherAlerts
                    ? 'Akute TMD-Unwetterwarnungen im Ticker aktiviert.'
                    : 'Automatische Unwetterwarnungen im Ticker deaktiviert.'
                );
              }}
              aria-pressed={config.includeWeatherAlerts}
              data-testid="ticker-weather-toggle"
              className={`flex items-center justify-between gap-3 px-4 py-3 border text-left transition-colors cursor-pointer ${
                config.includeWeatherAlerts
                  ? 'border-[#8B1E24] bg-[#F7ECEA] text-[#5E1418]'
                  : 'border-[#CBC4B6] bg-[#EFECE3] text-[#524B42]'
              }`}
            >
              <div className="min-w-0">
                <div className="font-sans text-xs font-bold uppercase tracking-[0.06em]">
                  Akute Unwetterwarnungen
                </div>
                <div className="font-sans text-[11px] opacity-85 mt-0.5">
                  {autoWeatherEntries.length} aktive TMD-Warnungen aus dem Wetter-Studio
                </div>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase shrink-0">
                <CloudLightning className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{config.includeWeatherAlerts ? 'An' : 'Aus'}</span>
              </span>
            </button>
          </div>

          {/* Add New Breaking News Item Form */}
          <form
            onSubmit={handleAddSubmit}
            className="p-4 border border-[#CBC4B6] bg-[#EFECE3]/65 space-y-3"
            noValidate
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.1em] text-[#8B1E24]">
                Neue Eilmeldung einfügen
              </h3>
              <span className="font-mono text-[10.5px] text-[#6E665B]">
                Ohne Einzelübersetzung gilt der Haupttext für alle 8 Sprachen
              </span>
            </div>

            <div>
              <label
                htmlFor="ticker-new-text"
                className="block font-sans text-xs font-semibold text-[#161412] mb-1"
              >
                Meldungstext (Deutsch / Haupttext)
              </label>
              <input
                id="ticker-new-text"
                type="text"
                value={primaryText}
                onChange={(e) => {
                  setPrimaryText(e.target.value);
                  if (validationError) setValidationError('');
                }}
                maxLength={190}
                placeholder="z. B. Flughafen Suvarnabhumi meldet Rekordabfertigung zum Jahreswechsel"
                data-testid="ticker-new-text-input"
                className="w-full px-3 py-2 bg-[#F8F5EE] border border-[#9A9184] focus:border-[#161412] font-sans text-sm text-[#161412]"
              />
              {validationError && (
                <p
                  role="alert"
                  data-testid="ticker-validation-error"
                  className="mt-1 font-sans text-xs font-semibold text-[#8B1E24]"
                >
                  {validationError}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label
                  htmlFor="ticker-new-kind"
                  className="block font-sans text-[11px] font-semibold text-[#524B42] mb-1"
                >
                  Kategorie
                </label>
                <select
                  id="ticker-new-kind"
                  value={`${kind}:${severity}`}
                  onChange={(e) => {
                    const [k, s] = e.target.value.split(':') as [
                      BreakingItemKind,
                      BreakingItemSeverity,
                    ];
                    setKind(k);
                    setSeverity(s);
                  }}
                  className="w-full px-2.5 py-1.5 bg-[#F8F5EE] border border-[#9A9184] font-sans text-xs text-[#161412]"
                >
                  <option value="breaking:urgent">Eilmeldung (dringend)</option>
                  <option value="breaking:info">Redaktions-Update</option>
                  <option value="weather:warning">Unwetterwarnung</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="ticker-new-time"
                  className="block font-sans text-[11px] font-semibold text-[#524B42] mb-1"
                >
                  Uhrzeit (Ortszeit)
                </label>
                <input
                  id="ticker-new-time"
                  type="text"
                  value={timestamp}
                  onChange={(e) => setTimestamp(e.target.value)}
                  maxLength={20}
                  placeholder="18:30 ICT"
                  className="w-full px-2.5 py-1.5 bg-[#F8F5EE] border border-[#9A9184] font-mono text-xs text-[#161412]"
                />
              </div>

              <div>
                <label
                  htmlFor="ticker-new-target"
                  className="block font-sans text-[11px] font-semibold text-[#524B42] mb-1"
                >
                  Sprungziel bei Klick
                </label>
                <select
                  id="ticker-new-target"
                  value={targetAnchor}
                  onChange={(e) => setTargetAnchor(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-[#F8F5EE] border border-[#9A9184] font-sans text-xs text-[#161412]"
                >
                  <option value="service:weather">Wetter-Studio (Service-Bereich)</option>
                  {rubrics.map((rubric) => (
                    <optgroup key={rubric.id} label={rubric.title}>
                      {rubric.articles.map((article) => (
                        <option key={article.id} value={`#article-${article.id}`}>
                          {article.headline.slice(0, 62)}
                          {article.headline.length > 62 ? '…' : ''}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            </div>

            {/* Optional Manual Translations for the other 7 Languages */}
            <div>
              <button
                type="button"
                onClick={() => setShowTranslations((prev) => !prev)}
                aria-expanded={showTranslations}
                className="font-sans text-xs font-semibold text-[#8B1E24] hover:underline underline-offset-2 cursor-pointer"
              >
                {showTranslations
                  ? '▾ Eigene Übersetzungen (TH, EN, RU, ZH, FR, ES, IT) ausblenden'
                  : '▸ Optional: Eigene Übersetzungen für TH, EN, RU, ZH, FR, ES, IT eintragen'}
              </button>

              {showTranslations && (
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {OTHER_LANGS.map((lang) => (
                    <div key={lang.code}>
                      <label
                        htmlFor={`ticker-tr-${lang.code}`}
                        className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#524B42] mb-0.5"
                      >
                        {lang.code.toUpperCase()} · {lang.nativeLabel}
                      </label>
                      <input
                        id={`ticker-tr-${lang.code}`}
                        type="text"
                        value={translations[lang.code] ?? ''}
                        onChange={(e) =>
                          setTranslations((prev) => ({
                            ...prev,
                            [lang.code]: e.target.value,
                          }))
                        }
                        maxLength={190}
                        placeholder="Leer lassen = Haupttext verwenden"
                        className="w-full px-2.5 py-1.5 bg-[#F8F5EE] border border-[#CBC4B6] font-sans text-xs text-[#161412]"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={saving}
                data-testid="ticker-add-submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#8B1E24] hover:bg-[#6E161B] text-[#F8F5EE] font-sans text-xs font-semibold uppercase tracking-[0.06em] transition-colors disabled:opacity-60 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Eilmeldung veröffentlichen</span>
              </button>
            </div>
          </form>

          {/* Editorial Breaking Items List */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.1em] text-[#161412]">
                Redaktionelle Eilmeldungen ({config.items.length})
              </h3>
              <button
                type="button"
                onClick={() => {
                  onUpdateConfig(
                    getDefaultBreakingTickerConfig(),
                    'Standard-Eilmeldungen der Ausgabe Nr. 19 wiederhergestellt.'
                  );
                }}
                data-testid="ticker-reset-defaults"
                className="inline-flex items-center gap-1 font-sans text-[11px] font-semibold text-[#524B42] hover:text-[#8B1E24] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Standard wiederherstellen</span>
              </button>
            </div>

            {config.items.length === 0 ? (
              <div className="p-4 border border-[#CBC4B6] bg-[#EFECE3]/40 text-center font-sans text-xs text-[#524B42]">
                Derzeit keine manuellen Eilmeldungen hinterlegt.{' '}
                {config.includeWeatherAlerts
                  ? 'Es laufen nur die automatischen TMD-Unwetterwarnungen.'
                  : 'Der Ticker bleibt ausgeblendet, bis Sie eine Meldung hinzufügen.'}
              </div>
            ) : (
              <ul className="divide-y divide-[#CBC4B6] border border-[#CBC4B6] bg-[#F8F5EE]">
                {config.items.map((item, idx) => (
                  <li
                    key={item.id}
                    data-testid={`ticker-editor-row-${item.id}`}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3.5 py-2.5 ${
                      item.enabled ? '' : 'opacity-60 bg-[#EFECE3]/50'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] text-[#6E665B]">
                        <span
                          className={`font-bold uppercase ${
                            item.kind === 'weather' ? 'text-[#A15E14]' : 'text-[#8B1E24]'
                          }`}
                        >
                          {item.kind === 'weather' ? 'Unwetter' : 'Eilmeldung'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.timestamp}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.targetAnchor === 'service:weather' ? 'Wetter-Studio' : item.targetAnchor}</span>
                      </div>
                      <p className="font-sans text-xs sm:text-sm font-medium text-[#161412] mt-0.5 leading-snug">
                        {item.texts[activeLang] || item.texts.de}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateConfig(
                            moveBreakingNewsItem(config, item.id, -1),
                            'Reihenfolge im Eilmeldungs-Ticker aktualisiert.'
                          )
                        }
                        disabled={idx === 0}
                        aria-label={`Meldung nach oben verschieben: ${item.texts.de}`}
                        className="p-1.5 border border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:border-[#161412] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateConfig(
                            moveBreakingNewsItem(config, item.id, 1),
                            'Reihenfolge im Eilmeldungs-Ticker aktualisiert.'
                          )
                        }
                        disabled={idx === config.items.length - 1}
                        aria-label={`Meldung nach unten verschieben: ${item.texts.de}`}
                        className="p-1.5 border border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:border-[#161412] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateConfig(
                            toggleBreakingNewsItem(config, item.id),
                            item.enabled
                              ? 'Eilmeldung ausgeblendet.'
                              : 'Eilmeldung wieder eingeblendet.'
                          )
                        }
                        aria-pressed={item.enabled}
                        aria-label={`${item.enabled ? 'Ausblenden' : 'Einblenden'}: ${item.texts.de}`}
                        data-testid={`ticker-item-toggle-${item.id}`}
                        className={`inline-flex items-center gap-1 px-2 py-1.5 border font-sans text-[11px] font-semibold cursor-pointer ${
                          item.enabled
                            ? 'border-[#185A37] bg-[#E7F3EC] text-[#123E26]'
                            : 'border-[#CBC4B6] bg-[#EFECE3] text-[#524B42]'
                        }`}
                      >
                        {item.enabled ? (
                          <>
                            <Eye className="w-3 h-3" aria-hidden="true" />
                            <span>Sichtbar</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3 h-3" aria-hidden="true" />
                            <span>Aus</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateConfig(
                            removeBreakingNewsItem(config, item.id),
                            'Eilmeldung entfernt — alle 8 Ausgaben aktualisiert.'
                          )
                        }
                        aria-label={`Löschen: ${item.texts.de}`}
                        data-testid={`ticker-item-delete-${item.id}`}
                        className="p-1.5 border border-[#CBC4B6] bg-[#F8F5EE] text-[#8B1E24] hover:border-[#8B1E24] hover:bg-[#8B1E24] hover:text-[#F8F5EE] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Live Preview of Auto-Extracted TMD Weather Alerts */}
          {config.includeWeatherAlerts && autoWeatherEntries.length > 0 && (
            <div className="p-3.5 border border-[#CBC4B6] bg-[#EFECE3]/50">
              <div className="flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#A15E14] mb-1.5">
                <CloudLightning className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Automatisch eingeblendete TMD-Unwetterwarnungen</span>
              </div>
              <ul className="space-y-1">
                {autoWeatherEntries.map((entry) => (
                  <li key={entry.id} className="font-sans text-xs text-[#3A352E] flex items-baseline gap-2">
                    <span className="font-mono text-[10px] text-[#6E665B] shrink-0">
                      {entry.timestamp}
                    </span>
                    <span>{entry.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-5 py-3 bg-[#EFECE3] border-t border-[#CBC4B6] shrink-0">
          <span className="font-mono text-[11px] text-[#524B42]">
            {saving
              ? 'Synchronisiere mit shared-media.js & 8 HTML-Ausgaben…'
              : 'Änderungen werden sofort gespeichert & für alle 8 Sprachen übernommen.'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-[#161412] text-[#F8F5EE] hover:bg-[#8B1E24] font-sans text-xs font-semibold transition-colors cursor-pointer"
          >
            Fertig
          </button>
        </div>
      </div>
    </div>
  );
}
