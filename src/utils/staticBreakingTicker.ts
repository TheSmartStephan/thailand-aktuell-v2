import type { LangCode } from '../data/types';
import {
  BREAKING_TICKER_LABELS,
  getDefaultBreakingTickerConfig,
  resolveBreakingTickerEntries,
  sanitizeTargetAnchor,
  type BreakingTickerConfig,
  type ResolvedTickerEntry,
} from './breakingNewsTicker';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildBreakingTickerCss(): string {
  return `
    /* ==========================================================================
       BREAKING NEWS & ACUTE WEATHER ALERT TICKER BAR (Top Broadsheet Ribbon)
       ========================================================================== */
    .breaking-ticker-bar { display:flex; align-items:stretch; background:#161412; color:#F8F5EE; border-bottom:1px solid #352F29; font-family:system-ui,-apple-system,sans-serif; min-height:36px; overflow:hidden; }
    .breaking-ticker-bar[hidden] { display:none !important; }
    .breaking-ticker-badge { display:inline-flex; align-items:center; gap:6px; padding:0 12px; background:#8B1E24; color:#F8F5EE; font-size:10.5px; font-weight:800; text-transform:uppercase; letter-spacing:.12em; white-space:nowrap; flex-shrink:0; border-right:1px solid rgba(248,245,238,.18); }
    .breaking-ticker-viewport { position:relative; flex:1 1 auto; min-width:0; overflow:hidden; display:flex; align-items:center; }
    .breaking-ticker-track { display:inline-flex; align-items:center; width:max-content; will-change:transform; animation:ta-ticker-scroll var(--ta-ticker-duration,44s) linear infinite; }
    .breaking-ticker-bar:hover .breaking-ticker-track,
    .breaking-ticker-bar:focus-within .breaking-ticker-track,
    .breaking-ticker-bar.is-paused .breaking-ticker-track { animation-play-state:paused; }
    .breaking-ticker-group { display:inline-flex; align-items:center; flex-shrink:0; }
    .breaking-ticker-item { display:inline-flex; align-items:center; gap:7px; padding:6px 14px; color:#F8F5EE; text-decoration:none; font-size:12px; line-height:1.25; white-space:nowrap; transition:color .15s ease; }
    .breaking-ticker-item:hover, .breaking-ticker-item:focus-visible { color:#F2C57C; text-decoration:underline; text-underline-offset:3px; }
    .breaking-ticker-tag { font-family:'IBM Plex Mono',monospace; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:#E88A84; }
    .breaking-ticker-item.is-weather .breaking-ticker-tag { color:#F2C57C; }
    .breaking-ticker-time { font-family:'IBM Plex Mono',monospace; font-size:10.5px; color:#B5ADA0; font-variant-numeric:tabular-nums; }
    .breaking-ticker-text { font-weight:500; color:#F8F5EE; }
    .breaking-ticker-sep { color:#5A5349; font-size:11px; user-select:none; }
    .breaking-ticker-controls { display:inline-flex; align-items:center; flex-shrink:0; border-left:1px solid #352F29; background:#161412; }
    .breaking-ticker-btn { display:inline-flex; align-items:center; gap:5px; height:100%; padding:0 11px; background:transparent; border:0; color:#E2DCD0; font-family:system-ui,sans-serif; font-size:11px; font-weight:600; white-space:nowrap; cursor:pointer; transition:background .15s,color .15s; }
    .breaking-ticker-btn:hover { background:#2A2622; color:#FFFFFF; }
    .breaking-ticker-btn[aria-pressed="true"] { background:#8B1E24; color:#F8F5EE; }
    @keyframes ta-ticker-scroll {
      0% { transform:translate3d(0,0,0); }
      100% { transform:translate3d(-50%,0,0); }
    }
    html[data-reading-theme="sepia"] .breaking-ticker-bar { background:#2B2118; border-bottom-color:#4A3A2B; color:#F6ECD9; }
    html[data-reading-theme="sepia"] .breaking-ticker-controls { background:#2B2118; border-left-color:#4A3A2B; }
    html[data-reading-theme="dark"] .breaking-ticker-bar { background:#221F1B; border-bottom-color:#3D3831; color:#ECE6DB; }
    html[data-reading-theme="dark"] .breaking-ticker-badge { background:#9F2930; }
    html[data-reading-theme="dark"] .breaking-ticker-controls { background:#221F1B; border-left-color:#3D3831; }
    @media (prefers-reduced-motion: reduce) {
      .breaking-ticker-viewport { overflow-x:auto; scrollbar-width:thin; }
      .breaking-ticker-track { animation:none !important; }
      .breaking-ticker-group[data-ticker-clone="true"] { display:none !important; }
    }
    @media (max-width: 640px) {
      .breaking-ticker-badge { padding:0 9px; font-size:9.5px; letter-spacing:.09em; }
      .breaking-ticker-item { font-size:11.5px; padding:6px 10px; }
      .breaking-ticker-btn-label { display:none; }
      .breaking-ticker-btn { padding:0 10px; }
    }
    @media print {
      .breaking-ticker-bar { display:none !important; }
    }
  `;
}

function renderEntryAnchorHtml(entry: ResolvedTickerEntry, lang: LangCode): string {
  const labels = BREAKING_TICKER_LABELS[lang];
  const isWeather = entry.kind === 'weather';
  const tagText = isWeather
    ? labels.weatherTag
    : entry.severity === 'info'
      ? labels.infoTag
      : labels.breakingTag;
  const normalizedAnchor = sanitizeTargetAnchor(entry.targetAnchor);
  const href = normalizedAnchor === 'service:weather' ? '#servicebox' : normalizedAnchor;
  const openServiceAttr =
    normalizedAnchor === 'service:weather' ? ' data-open-service-tab="weather"' : '';
  const titleHint = isWeather ? labels.jumpWeatherHint : labels.jumpArticleHint;

  return `<a class="breaking-ticker-item${isWeather ? ' is-weather' : ''}" href="${escapeHtml(
    href
  )}"${openServiceAttr} title="${escapeHtml(titleHint)}" data-ticker-item-id="${escapeHtml(
    entry.id
  )}"><span class="breaking-ticker-tag">${escapeHtml(
    tagText
  )}</span><span class="breaking-ticker-sep" aria-hidden="true">·</span><span class="breaking-ticker-time">${escapeHtml(
    entry.timestamp
  )}</span><span class="breaking-ticker-text">${escapeHtml(entry.text)}</span></a>`;
}

function renderTickerGroupHtml(
  entries: ResolvedTickerEntry[],
  lang: LangCode,
  isClone: boolean
): string {
  const itemsHtml = entries
    .map(
      (entry) =>
        `${renderEntryAnchorHtml(entry, lang)}<span class="breaking-ticker-sep" aria-hidden="true">///</span>`
    )
    .join('');
  return `<div class="breaking-ticker-group"${
    isClone ? ' data-ticker-clone="true" aria-hidden="true"' : ''
  }>${itemsHtml}</div>`;
}

export function buildBreakingTickerHtml(
  lang: LangCode,
  config: BreakingTickerConfig = getDefaultBreakingTickerConfig()
): string {
  const labels = BREAKING_TICKER_LABELS[lang];
  const entries = resolveBreakingTickerEntries(config, lang);
  const hiddenAttr = !config.enabled || entries.length === 0 ? ' hidden' : '';
  const duration = Math.max(20, Math.min(90, config.speedSeconds || 44));

  return `
    <section class="breaking-ticker-bar no-print" data-breaking-ticker="true" data-testid="breaking-news-ticker" role="region" aria-label="${escapeHtml(
      labels.regionAriaLabel
    )}" style="--ta-ticker-duration:${duration}s"${hiddenAttr}>
      <div class="breaking-ticker-badge">
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        <span>${escapeHtml(labels.tickerBadge)}</span>
      </div>
      <div class="breaking-ticker-viewport">
        <div class="breaking-ticker-track" data-breaking-ticker-track="true">
          ${renderTickerGroupHtml(entries, lang, false)}
          ${renderTickerGroupHtml(entries, lang, true)}
        </div>
      </div>
      <div class="breaking-ticker-controls">
        <button type="button" class="breaking-ticker-btn" data-breaking-ticker-pause="true" data-testid="ticker-pause-btn" aria-pressed="false" aria-label="${escapeHtml(
          labels.pauseAriaLabel
        )}" title="${escapeHtml(labels.pauseAriaLabel)}">
          <span data-ticker-pause-icon="true" aria-hidden="true">❚❚</span>
          <span class="breaking-ticker-btn-label" data-ticker-pause-label="true">${escapeHtml(
            labels.pauseLabel
          )}</span>
        </button>
      </div>
    </section>`;
}

export function buildBreakingTickerRuntimeScript(lang: LangCode): string {
  const labels = BREAKING_TICKER_LABELS[lang];
  return `
  <script data-breaking-ticker-runtime="true">
    (function () {
      var bar = document.querySelector('[data-breaking-ticker="true"]');
      if (!bar) return;
      var pauseBtn = bar.querySelector('[data-breaking-ticker-pause="true"]');
      var iconEl = bar.querySelector('[data-ticker-pause-icon="true"]');
      var labelEl = bar.querySelector('[data-ticker-pause-label="true"]');
      var LABELS = ${JSON.stringify({
        pauseLabel: labels.pauseLabel,
        resumeLabel: labels.resumeLabel,
        pauseAriaLabel: labels.pauseAriaLabel,
        resumeAriaLabel: labels.resumeAriaLabel,
      })};

      var paused = false;
      function syncPauseUi() {
        bar.classList.toggle('is-paused', paused);
        if (pauseBtn) {
          pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
          pauseBtn.setAttribute('aria-label', paused ? LABELS.resumeAriaLabel : LABELS.pauseAriaLabel);
          pauseBtn.setAttribute('title', paused ? LABELS.resumeAriaLabel : LABELS.pauseAriaLabel);
        }
        if (iconEl) iconEl.textContent = paused ? '▶' : '❚❚';
        if (labelEl) labelEl.textContent = paused ? LABELS.resumeLabel : LABELS.pauseLabel;
      }

      if (pauseBtn) {
        pauseBtn.addEventListener('click', function () {
          paused = !paused;
          syncPauseUi();
        });
      }

      // Smooth jump to article anchors when clicked inside the ticker
      bar.addEventListener('click', function (ev) {
        var link = ev.target && ev.target.closest ? ev.target.closest('a.breaking-ticker-item') : null;
        if (!link) return;
        if (link.hasAttribute('data-open-service-tab')) {
          // Handled by staticEditorialExtras [data-open-service-tab] listener
          return;
        }
        var href = link.getAttribute('href') || '';
        if (href.charAt(0) === '#' && href.length > 1) {
          var rawId = href.slice(1);
          var target =
            document.getElementById(rawId) ||
            document.getElementById('article-' + rawId) ||
            document.querySelector('article[data-article-id="' + rawId.replace(/^article-/, '') + '"]');
          if (target) {
            ev.preventDefault();
            if (target.hidden) {
              var clearBtn = document.getElementById('edition-search-clear');
              if (clearBtn && !clearBtn.hidden) clearBtn.click();
              var bmToggle = document.getElementById('bookmarks-only-toggle');
              if (bmToggle && bmToggle.getAttribute('aria-pressed') === 'true') bmToggle.click();
              var myThToggle = document.querySelector('[data-my-thailand-toggle][aria-pressed="true"]');
              if (myThToggle) myThToggle.click();
            }
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (window.history && window.history.replaceState && target.id) {
              try { window.history.replaceState(null, '', '#' + target.id); } catch (e) {}
            }
          }
        }
      });
    })();
  </script>`;
}
