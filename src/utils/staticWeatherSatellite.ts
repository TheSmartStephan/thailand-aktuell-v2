import type { LangCode } from '../data/types';
import {
  SATELLITE_ISLAND_PATHS,
  SATELLITE_LAYERS,
  SATELLITE_MAINLAND_PATH,
  SATELLITE_MAP_VIEWBOX,
  SATELLITE_TIME_FRAMES,
  WEATHER_RADAR_HUBS,
  WEATHER_SATELLITE_LABELS,
  buildLocalizedLiveAlertCopy,
  buildOpenMeteoLiveUrls,
  computeCloudCellsForFrame,
  getDefaultSelectedHubId,
  summarizeAlertCounts,
  type WeatherAlertSeverity,
} from './weatherSatellite';
import {
  DEFAULT_HOURLY_FORECASTS,
  HOURLY_METRIC_VIEWS,
  HOURLY_PREVIEW_CITIES,
  HOURLY_PREVIEW_LABELS,
  buildHourlyChartGeometry,
  classifyRainRadarTier,
  classifyWindTier,
  formatWindCompass,
  summarizeHourlySeries,
} from './hourlyWeatherPreview';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function safeJsonForScript(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function severityDotColor(severity: WeatherAlertSeverity): string {
  switch (severity) {
    case 'severe':
      return '#E11D48';
    case 'warning':
      return '#C82832';
    case 'advisory':
      return '#D9822B';
    case 'normal':
      return '#2E8B57';
  }
}

export function buildWeatherSatelliteStyles(): string {
  return `
    .wsat-panel { margin-top:12px; padding-top:12px; border-top:1px solid var(--rule); }
    .wsat-head { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px; }
    .wsat-head-left { display:flex; flex-wrap:wrap; align-items:baseline; gap:6px; }
    .wsat-kicker { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.12em; color:var(--accent); }
    .wsat-subtitle { font-size:12px; font-weight:600; color:var(--ink); }
    .wsat-head-right { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .wsat-source { font-family:'IBM Plex Mono',monospace; font-size:10.5px; color:var(--muted); }
    .wsat-live-btn { display:inline-flex; align-items:center; gap:6px; padding:4px 10px; border:1px solid var(--ink); background:var(--paper); color:var(--ink); font-family:system-ui,sans-serif; font-size:11px; font-weight:600; cursor:pointer; }
    .wsat-live-btn:hover { background:var(--ink); color:var(--paper); }
    .wsat-live-btn:disabled { opacity:.6; cursor:wait; }
    .wsat-hub-tabs { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px; }
    .wsat-hub-tab { display:inline-flex; align-items:center; gap:6px; padding:5px 10px; border:1px solid var(--rule); background:var(--paper); color:var(--ink); font-family:system-ui,sans-serif; font-size:12px; font-weight:600; cursor:pointer; }
    .wsat-hub-tab:hover { border-color:var(--ink); }
    .wsat-hub-tab.is-active { background:var(--ink); color:var(--paper); border-color:var(--ink); }
    .wsat-hub-tab .wsat-tab-temp { font-family:'IBM Plex Mono',monospace; font-size:10px; opacity:.8; }
    .wsat-dot { width:8px; height:8px; border-radius:999px; display:inline-block; flex-shrink:0; }
    .wsat-error { margin:0 0 10px; padding:6px 10px; border:1px solid #C9A060; background:#FAF3E3; color:#5E3A08; font-size:12px; }
    .wsat-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; align-items:stretch; }
    .wsat-map-card { display:flex; flex-direction:column; border:1px solid var(--rule); background:#0E1A26; color:#E9EEF2; }
    .wsat-map-bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:6px; padding:7px 10px; background:#0F1B26; border-bottom:1px solid #2A3F52; }
    .wsat-layers { display:flex; flex-wrap:wrap; gap:4px; }
    .wsat-layer-btn { padding:3px 8px; border:1px solid #2C4459; background:#172838; color:#C8D4DF; font-family:system-ui,sans-serif; font-size:11px; font-weight:600; cursor:pointer; }
    .wsat-layer-btn.is-active { background:#8B1E24; color:#F8F5EE; border-color:#A83239; }
    .wsat-frame-badge { font-family:'IBM Plex Mono',monospace; font-size:11px; font-weight:700; color:#F4D58D; }
    .wsat-svg-wrap { position:relative; flex:1; min-height:290px; display:flex; align-items:center; justify-content:center; padding:8px; overflow:hidden; }
    .wsat-live-tile-badge { position:absolute; top:8px; left:8px; z-index:2; padding:2px 6px; background:rgba(15,27,38,.86); border:1px solid #4E7B9C; font-family:'IBM Plex Mono',monospace; font-size:10px; color:#B8DDF8; }
    .wsat-svg { width:100%; max-width:320px; height:auto; max-height:345px; display:block; user-select:none; }
    .wsat-pin { cursor:pointer; }
    .wsat-map-foot { padding:8px 10px; background:#0F1B26; border-top:1px solid #2A3F52; display:flex; flex-direction:column; gap:7px; }
    .wsat-time-row { display:flex; flex-wrap:wrap; align-items:center; gap:6px; }
    .wsat-play-btn { padding:4px 8px; border:1px solid #4E6B84; background:#182B3B; color:#F8F5EE; font-family:system-ui,sans-serif; font-size:11px; font-weight:600; cursor:pointer; white-space:nowrap; }
    .wsat-frames { display:grid; grid-template-columns:repeat(6,1fr); flex:1; min-width:240px; gap:3px; }
    .wsat-frame-btn { padding:4px 2px; border:1px solid #294054; background:#162736; color:#B8C7D4; font-family:'IBM Plex Mono',monospace; font-size:10px; white-space:nowrap; cursor:pointer; text-align:center; }
    .wsat-frame-btn.is-active { background:#F4D58D; color:#161412; border-color:#F4D58D; font-weight:700; }
    .wsat-legend { display:flex; flex-wrap:wrap; gap:10px; font-family:system-ui,sans-serif; font-size:10px; color:#B4C5D4; }
    .wsat-legend span { display:inline-flex; align-items:center; gap:4px; }
    .wsat-swatch { width:10px; height:7px; border-radius:2px; display:inline-block; }
    .wsat-alerts-col { display:flex; flex-direction:column; justify-content:space-between; gap:10px; }
    .wsat-summary-bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:6px; padding:7px 10px; border:1px solid var(--rule); background:var(--tint); }
    .wsat-summary-title { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.09em; color:var(--ink); }
    .wsat-summary-count { font-family:'IBM Plex Mono',monospace; font-size:11px; font-weight:600; color:var(--muted); }
    .wsat-detail { border:1px solid var(--rule); border-left-width:4px; background:var(--paper); padding:10px 12px; }
    .wsat-detail.sev-severe { border-left-color:#6F1117; }
    .wsat-detail.sev-warning { border-left-color:#8B1E24; }
    .wsat-detail.sev-advisory { border-left-color:#9A5A12; }
    .wsat-detail.sev-normal { border-left-color:#1F5A3B; }
    .wsat-detail-head { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding-bottom:7px; margin-bottom:7px; border-bottom:1px solid var(--rule); }
    .wsat-detail-title-wrap { display:flex; align-items:center; gap:8px; }
    .wsat-detail-name { margin:0; font-family:'Playfair Display',Georgia,serif; font-size:16px; font-weight:700; color:var(--ink); }
    .wsat-sev-badge { display:inline-block; padding:2px 6px; font-family:system-ui,sans-serif; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.06em; color:#F8F5EE; }
    .wsat-sev-badge.sev-severe { background:#6F1117; }
    .wsat-sev-badge.sev-warning { background:#8B1E24; }
    .wsat-sev-badge.sev-advisory { background:#9A5A12; }
    .wsat-sev-badge.sev-normal { background:#1F5A3B; }
    .wsat-detail-temp { font-family:'IBM Plex Mono',monospace; font-size:14px; font-weight:700; color:var(--ink); }
    .wsat-alert-title { margin:0; font-size:12.5px; font-weight:700; color:var(--ink); line-height:1.35; }
    .wsat-alert-body { margin:4px 0 0; font-size:12px; color:var(--muted); line-height:1.45; }
    .wsat-metrics { display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:var(--rule); border:1px solid var(--rule); margin-top:9px; }
    .wsat-metric { background:var(--tint); padding:5px 7px; }
    .wsat-metric-lbl { font-family:system-ui,sans-serif; font-size:9.5px; text-transform:uppercase; letter-spacing:.06em; color:var(--muted); }
    .wsat-metric-val { font-family:'IBM Plex Mono',monospace; font-size:11.5px; font-weight:700; color:var(--ink); margin-top:2px; }
    .wsat-safety { margin-top:9px; padding-top:8px; border-top:1px solid var(--rule); font-size:11.5px; color:var(--ink); line-height:1.4; }
    .wsat-safety strong { font-family:system-ui,sans-serif; font-size:10px; text-transform:uppercase; letter-spacing:.06em; color:var(--accent); margin-right:5px; }
    .wsat-detail-foot { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-top:7px; }
    .wsat-jump { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; color:var(--accent); text-decoration:none; }
    .wsat-jump:hover { text-decoration:underline; }
    .wsat-hotline { font-family:'IBM Plex Mono',monospace; font-size:10.5px; color:var(--muted); }
    .wsat-list { border:1px solid var(--rule); background:var(--paper); }
    .wsat-list-row { width:100%; display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 9px; border:0; border-top:1px solid var(--rule); background:transparent; color:var(--ink); text-align:left; cursor:pointer; }
    .wsat-list-row:first-child { border-top:0; }
    .wsat-list-row:hover { background:var(--tint); }
    .wsat-list-row.is-active { background:var(--tint); }
    .wsat-list-left { display:flex; align-items:center; gap:7px; min-width:0; flex:1; }
    .wsat-list-city { font-weight:700; font-size:12px; flex-shrink:0; }
    .wsat-list-text { font-size:11px; color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .wsat-list-right { display:flex; align-items:center; gap:7px; flex-shrink:0; }
    .wsat-list-wave { font-family:'IBM Plex Mono',monospace; font-size:10px; color:var(--muted); }
    .wsat-hint { margin:0; font-family:system-ui,sans-serif; font-size:10px; color:var(--muted); line-height:1.35; }
    .whr-box { margin-top:14px; border:1px solid var(--rule); background:var(--paper); }
    .whr-head { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding:7px 11px; border-bottom:1px solid var(--rule); background:var(--tint); }
    .whr-head-left { display:flex; flex-wrap:wrap; align-items:baseline; gap:6px; }
    .whr-kicker { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.1em; color:var(--accent); }
    .whr-title { font-size:12px; font-weight:600; color:var(--ink); }
    .whr-controls { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .whr-badge { font-family:'IBM Plex Mono',monospace; font-size:10px; color:var(--muted); }
    .whr-seg { display:inline-flex; border:1px solid var(--ink); }
    .whr-seg-view { display:inline-flex; border:1px solid var(--rule); }
    .whr-city-btn { padding:4px 10px; border:0; background:var(--paper); color:var(--ink); font-family:system-ui,sans-serif; font-size:11px; font-weight:700; cursor:pointer; }
    .whr-city-btn.is-active { background:var(--ink); color:var(--paper); }
    .whr-view-btn { padding:4px 8px; border:0; background:var(--paper); color:var(--muted); font-family:system-ui,sans-serif; font-size:10.5px; font-weight:600; cursor:pointer; }
    .whr-view-btn.is-active { background:#8B1E24; color:#F8F5EE; }
    .whr-body { padding:10px 11px; display:flex; flex-direction:column; gap:10px; }
    .whr-kpis { display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:var(--rule); border:1px solid var(--rule); }
    .whr-kpi { background:var(--tint); padding:6px 9px; }
    .whr-kpi-lbl { font-family:system-ui,sans-serif; font-size:9.5px; text-transform:uppercase; letter-spacing:.07em; color:var(--muted); }
    .whr-kpi-val { font-family:'IBM Plex Mono',monospace; font-size:12px; font-weight:700; color:var(--ink); margin-top:2px; }
    .whr-kpi-val.is-rain { color:#1F4B6E; }
    .whr-kpi-val.is-wind { color:#8B1E24; }
    .whr-kpi-sub { font-weight:400; font-size:10.5px; color:var(--muted); }
    .whr-chart-wrap { border:1px solid var(--rule); background:#FCFBF8; padding:8px 8px 6px; }
    .whr-svg { width:100%; height:146px; display:block; user-select:none; }
    .whr-legend { display:flex; flex-wrap:wrap; gap:14px; padding-top:6px; margin-top:4px; border-top:1px solid var(--rule); font-family:system-ui,sans-serif; font-size:10px; color:var(--muted); }
    .whr-legend span { display:inline-flex; align-items:center; gap:5px; }
    .whr-slots { display:grid; grid-template-columns:repeat(12,1fr); gap:4px; }
    .whr-slot { display:flex; flex-direction:column; align-items:center; padding:5px 3px; border:1px solid var(--rule); background:var(--tint); color:var(--ink); text-align:center; cursor:pointer; }
    .whr-slot:hover { border-color:var(--ink); }
    .whr-slot.is-active { background:var(--ink); color:var(--paper); border-color:var(--ink); }
    .whr-slot-hr { font-family:'IBM Plex Mono',monospace; font-size:10px; font-weight:700; }
    .whr-slot-t { font-family:'IBM Plex Mono',monospace; font-size:10.5px; font-weight:600; margin-top:2px; }
    .whr-slot.is-active .whr-slot-t { color:#F4D58D; }
    .whr-slot-r { font-family:'IBM Plex Mono',monospace; font-size:9.5px; color:#295B82; margin-top:2px; }
    .whr-slot.is-active .whr-slot-r { color:#A8D5F7; }
    .whr-slot-w { font-family:'IBM Plex Mono',monospace; font-size:9.5px; color:#8B1E24; }
    .whr-slot.is-active .whr-slot-w { color:#F5B7B1; }
    .whr-slot-dir { font-size:10px; line-height:1; margin-top:2px; color:var(--muted); display:inline-block; }
    .whr-slot.is-active .whr-slot-dir { color:#DCD6CA; }
    .whr-detail { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding:6px 10px; border:1px solid var(--rule); background:var(--tint); font-size:12px; color:var(--ink); }
    .whr-detail-grp { display:flex; flex-wrap:wrap; align-items:center; gap:10px; }
    .whr-detail-city { font-family:'IBM Plex Mono',monospace; font-weight:700; color:var(--accent); }
    @media (max-width: 960px) {
      .wsat-grid { grid-template-columns:1fr; }
      .whr-slots { grid-template-columns:repeat(6,1fr); }
    }
    @media (max-width: 560px) {
      .wsat-metrics { grid-template-columns:repeat(2,1fr); }
      .wsat-list-wave { display:none; }
      .whr-kpis { grid-template-columns:repeat(2,1fr); }
      .whr-slots { grid-template-columns:repeat(4,1fr); }
    }
  `;
}

export function buildWeatherSatelliteHtml(lang: LangCode): string {
  const labels = WEATHER_SATELLITE_LABELS[lang];
  const defaultHubId = getDefaultSelectedHubId();
  const activeHub =
    WEATHER_RADAR_HUBS.find((h) => h.id === defaultHubId) ?? WEATHER_RADAR_HUBS[0];
  const summary = summarizeAlertCounts(WEATHER_RADAR_HUBS.map((h) => h.defaultSeverity));
  const initialClouds = computeCloudCellsForFrame(3, 'clouds');
  const nowFrame = SATELLITE_TIME_FRAMES[3];

  const tabsHtml = WEATHER_RADAR_HUBS.map((hub) => {
    const isActive = hub.id === activeHub.id;
    return `<button type="button" role="tab" aria-selected="${isActive ? 'true' : 'false'}" class="wsat-hub-tab${isActive ? ' is-active' : ''}" data-wsat-hub="${hub.id}">
      <span class="wsat-dot" data-wsat-dot="${hub.id}" style="background:${severityDotColor(hub.defaultSeverity)}" aria-hidden="true"></span>
      <span>${escapeHtml(hub.names[lang])}</span>
      <span class="wsat-tab-temp" data-wsat-tab-temp="${hub.id}">${hub.defaultTempC}°C</span>
    </button>`;
  }).join('');

  const layersHtml = SATELLITE_LAYERS.map((layer) => {
    const isActive = layer === 'clouds';
    const text =
      layer === 'clouds'
        ? labels.layerCloudsLabel
        : layer === 'precip'
          ? labels.layerPrecipLabel
          : labels.layerWindLabel;
    return `<button type="button" aria-pressed="${isActive ? 'true' : 'false'}" class="wsat-layer-btn${isActive ? ' is-active' : ''}" data-wsat-layer="${layer}">${escapeHtml(text)}</button>`;
  }).join('');

  const framesHtml = SATELLITE_TIME_FRAMES.map((frame) => {
    const isCurrent = frame.index === 3;
    return `<button type="button" class="wsat-frame-btn${isCurrent ? ' is-active' : ''}" data-wsat-frame="${frame.index}">${escapeHtml(frame.labels[lang])}</button>`;
  }).join('');

  const cloudsSvgHtml = initialClouds
    .map((cell) => {
      const fill =
        cell.kind === 'storm' ? '#FBD38D' : cell.kind === 'dense' ? '#DCE8F2' : '#A9C3D8';
      const filterId = cell.kind === 'storm' ? 'url(#wsat-storm-blur)' : 'url(#wsat-cloud-blur)';
      return `<ellipse cx="${cell.cx}" cy="${cell.cy}" rx="${cell.rx}" ry="${cell.ry}" transform="rotate(${cell.rotation} ${cell.cx} ${cell.cy})" fill="${fill}" fill-opacity="${cell.opacity}" filter="${filterId}" />`;
    })
    .join('');

  const pinsSvgHtml = WEATHER_RADAR_HUBS.map((hub) => {
    const isSelected = hub.id === activeHub.id;
    const dot = severityDotColor(hub.defaultSeverity);
    const hasWarn = hub.defaultSeverity === 'warning' || hub.defaultSeverity === 'severe';
    return `<g class="wsat-pin" role="button" tabindex="0" data-wsat-pin="${hub.id}" aria-label="${escapeHtml(hub.names[lang])}">
      ${hasWarn ? `<circle data-wsat-warn-ring="${hub.id}" cx="${hub.mapX}" cy="${hub.mapY}" r="${isSelected ? 16 : 13}" fill="${dot}" fill-opacity="0.28" stroke="${dot}" stroke-width="1.2" />` : `<circle data-wsat-warn-ring="${hub.id}" cx="${hub.mapX}" cy="${hub.mapY}" r="13" fill="${dot}" fill-opacity="0" stroke="none" />`}
      <circle data-wsat-sel-ring="${hub.id}" cx="${hub.mapX}" cy="${hub.mapY}" r="11" fill="none" stroke="#F8F5EE" stroke-width="1.6" stroke-dasharray="3 2" opacity="${isSelected ? '1' : '0'}" />
      <circle data-wsat-pin-dot="${hub.id}" cx="${hub.mapX}" cy="${hub.mapY}" r="${isSelected ? 6 : 5}" fill="${dot}" stroke="#F8F5EE" stroke-width="1.8" />
      <text x="${hub.mapX + hub.labelDx}" y="${hub.mapY + hub.labelDy}" text-anchor="${hub.labelAnchor}" fill="#F8F5EE" font-size="${isSelected ? '11.5' : '10.5'}" font-weight="${isSelected ? '700' : '600'}" font-family="system-ui,sans-serif" style="paint-order:stroke;stroke:#0E1A26;stroke-width:3px">${escapeHtml(hub.names[lang])}</text>
    </g>`;
  }).join('');

  const listRowsHtml = WEATHER_RADAR_HUBS.map((hub) => {
    const isSelected = hub.id === activeHub.id;
    return `<button type="button" class="wsat-list-row${isSelected ? ' is-active' : ''}" data-wsat-row="${hub.id}">
      <span class="wsat-list-left">
        <span class="wsat-dot" data-wsat-row-dot="${hub.id}" style="background:${severityDotColor(hub.defaultSeverity)}" aria-hidden="true"></span>
        <span class="wsat-list-city">${escapeHtml(hub.names[lang])}</span>
        <span class="wsat-list-text" data-wsat-row-title="${hub.id}">${escapeHtml(hub.defaultAlertTitle[lang])}</span>
      </span>
      <span class="wsat-list-right">
        ${hub.defaultWaveM !== null ? `<span class="wsat-list-wave" data-wsat-row-wave="${hub.id}">≈ ${hub.defaultWaveM.toFixed(1)} m</span>` : ''}
        <span class="wsat-sev-badge sev-${hub.defaultSeverity}" data-wsat-row-sev="${hub.id}">${escapeHtml(labels.severityLabels[hub.defaultSeverity])}</span>
      </span>
    </button>`;
  }).join('');

  // Initial server-rendered 12-hour Bangkok & Pattaya hourly rain-radar & wind preview
  const hrLabels = HOURLY_PREVIEW_LABELS[lang];
  const initSlots = DEFAULT_HOURLY_FORECASTS.bangkok;
  const initSummary = summarizeHourlySeries(initSlots);
  const initChart = buildHourlyChartGeometry(initSlots);
  const initSlot0 = initSlots[0];
  const initRainTier = classifyRainRadarTier(initSlot0.rainPct, initSlot0.rainMm);
  const initWindTier = classifyWindTier(initSlot0.windKmh, initSlot0.gustKmh);
  const initCompass = formatWindCompass(initSlot0.windDirDeg, lang);

  const hrCityBtnsHtml = HOURLY_PREVIEW_CITIES.map((cid) => {
    const isAct = cid === 'bangkok';
    return `<button type="button" role="tab" aria-selected="${isAct ? 'true' : 'false'}" class="whr-city-btn${isAct ? ' is-active' : ''}" data-whr-city="${cid}">${escapeHtml(hrLabels.cityNames[cid])}</button>`;
  }).join('');

  const hrViewBtnsHtml = HOURLY_METRIC_VIEWS.map((v) => {
    const isAct = v === 'combined';
    const lbl = v === 'combined' ? hrLabels.viewCombined : v === 'rain' ? hrLabels.viewRain : hrLabels.viewWind;
    return `<button type="button" aria-pressed="${isAct ? 'true' : 'false'}" class="whr-view-btn${isAct ? ' is-active' : ''}" data-whr-view="${v}">${escapeHtml(lbl)}</button>`;
  }).join('');

  const hrGridSvg = [0, 0.5, 1]
    .map((ratio) => {
      const y = Math.round((16 + (1 - ratio) * 100) * 10) / 10;
      const windTick = Math.round(initChart.maxWindScale * ratio);
      return `<line x1="36" y1="${y}" x2="920" y2="${y}" stroke="#DDD7C9" stroke-width="0.9"${ratio === 0 ? '' : ' stroke-dasharray="3 3"'} />
        <text x="30" y="${y + 3.5}" text-anchor="end" fill="#7A7165" font-size="10" font-family="monospace">${windTick}</text>
        <text x="926" y="${y + 3.5}" text-anchor="start" fill="#295B82" font-size="10" font-family="monospace">${Math.round(ratio * 100)}%</text>`;
    })
    .join('');

  const hrBarsSvg = initChart.points
    .map((pt, i) => {
      const s = initSlots[i];
      const isSel = i === 0;
      return `<rect x="${pt.x - 18}" y="${pt.rainBarY}" width="36" height="${pt.rainBarH}" fill="${s.rainPct > 0 || s.rainMm > 0 ? '#2E6FA3' : '#B7C7D4'}" fill-opacity="${isSel ? 0.85 : s.rainPct > 0 ? 0.55 : 0.42}"${isSel ? ' stroke="#161412" stroke-width="1.1"' : ''} />`;
    })
    .join('');

  const hrPtsSvg = initChart.points
    .map((pt, i) => {
      const isSel = i === 0;
      return `<circle cx="${pt.x}" cy="${pt.gustY}" r="${isSel ? 4.4 : 2.8}" fill="#B86B14" stroke="#FCFBF8" stroke-width="1.1" />
        <circle cx="${pt.x}" cy="${pt.windY}" r="${isSel ? 5.2 : 3.4}" fill="#8B1E24" stroke="#FCFBF8" stroke-width="1.3" />`;
    })
    .join('');

  const hrXLabelsSvg = initChart.points
    .map((pt, i) => `<text x="${pt.x}" y="132" text-anchor="middle" fill="${i === 0 ? '#161412' : '#6E665B'}" font-size="10" font-weight="${i === 0 ? '700' : '400'}" font-family="monospace">${escapeHtml(initSlots[i].hourLabel)}</text>`)
    .join('');

  const hrSlotsHtml = initSlots
    .map((s, i) => {
      const isSel = i === 0;
      return `<button type="button" aria-pressed="${isSel ? 'true' : 'false'}" class="whr-slot${isSel ? ' is-active' : ''}" data-whr-slot="${i}">
        <span class="whr-slot-hr">${escapeHtml(s.hourLabel)}</span>
        <span class="whr-slot-t">${s.tempC}°</span>
        <span class="whr-slot-r">☂ ${s.rainPct}%</span>
        <span class="whr-slot-w">${s.windKmh} km/h</span>
        <span class="whr-slot-dir" aria-hidden="true" style="transform:rotate(${(s.windDirDeg + 180) % 360}deg)">↑</span>
      </button>`;
    })
    .join('');

  const hourlyHtml = `
      <div class="whr-box" data-hourly-preview="true" data-hourly-city="bangkok" data-hourly-view="combined">
        <div class="whr-head">
          <div class="whr-head-left">
            <span class="whr-kicker">⏱ ${escapeHtml(hrLabels.kicker)}</span>
            <span class="nav-sep" aria-hidden="true">·</span>
            <span class="whr-title">${escapeHtml(hrLabels.title)}</span>
          </div>
          <div class="whr-controls no-print">
            <span class="whr-badge" data-whr-badge="true">${escapeHtml(hrLabels.windowEditorialBadge)}</span>
            <div class="whr-seg" role="tablist" aria-label="${escapeHtml(hrLabels.title)}">${hrCityBtnsHtml}</div>
            <div class="whr-seg-view" role="group" aria-label="${escapeHtml(hrLabels.kicker)}">${hrViewBtnsHtml}</div>
          </div>
        </div>
        <div class="whr-body">
          <div class="whr-kpis">
            <div class="whr-kpi"><div class="whr-kpi-lbl">${escapeHtml(hrLabels.kpiMaxRain)}</div><div class="whr-kpi-val is-rain" data-whr-kpi-rain="true">${initSummary.maxRainPct}% <span class="whr-kpi-sub">(${escapeHtml(initSummary.peakRainHour)})</span></div></div>
            <div class="whr-kpi"><div class="whr-kpi-lbl">${escapeHtml(hrLabels.kpiRainSum)}</div><div class="whr-kpi-val" data-whr-kpi-sum="true">${initSummary.totalRainMm.toFixed(1)} mm</div></div>
            <div class="whr-kpi"><div class="whr-kpi-lbl">${escapeHtml(hrLabels.kpiPeakWind)}</div><div class="whr-kpi-val is-wind" data-whr-kpi-wind="true">${initSummary.maxWindKmh}/${initSummary.maxGustKmh} km/h <span class="whr-kpi-sub">(${escapeHtml(initSummary.peakWindHour)})</span></div></div>
            <div class="whr-kpi"><div class="whr-kpi-lbl">${escapeHtml(hrLabels.kpiTempRange)}</div><div class="whr-kpi-val" data-whr-kpi-temp="true">${initSummary.minTempC}° – ${initSummary.maxTempC}°C</div></div>
          </div>
          <div class="whr-chart-wrap">
            <svg viewBox="0 0 ${initChart.width} ${initChart.height}" role="img" aria-label="${escapeHtml(hrLabels.chartAriaLabel(hrLabels.cityNames.bangkok))}" class="whr-svg" data-whr-svg="true">
              ${hrGridSvg}
              <line x1="${initChart.points[0].x}" y1="12" x2="${initChart.points[0].x}" y2="116" stroke="#161412" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.45" />
              ${hrBarsSvg}
              <path d="${initChart.gustPath}" fill="none" stroke="#B86B14" stroke-width="1.9" stroke-dasharray="5 3.5" stroke-linejoin="round" />
              <path d="${initChart.windPath}" fill="none" stroke="#8B1E24" stroke-width="2.5" stroke-linejoin="round" />
              ${hrPtsSvg}
              ${hrXLabelsSvg}
            </svg>
            <div class="whr-legend">
              <span><i class="wsat-swatch" style="background:#2E6FA3"></i>${escapeHtml(hrLabels.legendRainBar)}</span>
              <span><i style="width:12px;height:2px;background:#8B1E24;display:inline-block"></i>${escapeHtml(hrLabels.legendWindLine)}</span>
              <span><i style="width:12px;border-top:2px dashed #B86B14;display:inline-block"></i>${escapeHtml(hrLabels.legendGustLine)}</span>
            </div>
          </div>
          <div class="whr-slots" data-whr-slots="true">${hrSlotsHtml}</div>
          <div class="whr-detail" data-whr-detail="true">
            <div class="whr-detail-grp">
              <span class="whr-detail-city">${escapeHtml(hrLabels.cityNames.bangkok)} · ${escapeHtml(initSlot0.hourLabel)}</span>
              <span class="meta-mono">${initSlot0.tempC}°C</span>
              <span><strong>${escapeHtml(hrLabels.labelRainRadar)}:</strong> ${initSlot0.rainPct}% · ${initSlot0.rainMm.toFixed(1)} mm/h (${escapeHtml(hrLabels.rainTiers[initRainTier])})</span>
            </div>
            <div class="whr-detail-grp">
              <span><strong>${escapeHtml(hrLabels.labelWindGust)}:</strong> ${initSlot0.windKmh}/${initSlot0.gustKmh} km/h (${escapeHtml(hrLabels.windTiers[initWindTier])})</span>
              <span class="meta-mono">${escapeHtml(initCompass)} (${initSlot0.windDirDeg}°)</span>
            </div>
          </div>
        </div>
      </div>`;

  return `
    <div class="wsat-panel" data-weather-satellite="true">
      <div class="wsat-head">
        <div class="wsat-head-left">
          <span class="wsat-kicker">🛰 ${escapeHtml(labels.sectionKicker)}</span>
          <span class="nav-sep" aria-hidden="true">·</span>
          <span class="wsat-subtitle">${escapeHtml(labels.sectionTitle)}</span>
        </div>
        <div class="wsat-head-right">
          <span class="wsat-source" data-wsat-source="true">${escapeHtml(labels.sourceEditorialLabel)}</span>
          <button type="button" class="wsat-live-btn no-print" data-wsat-live-btn="true">${escapeHtml(labels.liveRefreshLabel)}</button>
        </div>
      </div>

      <div class="wsat-hub-tabs no-print" role="tablist" aria-label="${escapeHtml(labels.alertsHeading)}">${tabsHtml}</div>
      <p class="wsat-error" data-wsat-error="true" hidden>${escapeHtml(labels.liveErrorLabel)}</p>

      <div class="wsat-grid">
        <div class="wsat-map-card">
          <div class="wsat-map-bar">
            <div class="wsat-layers no-print" role="group" aria-label="${escapeHtml(labels.sectionKicker)}">${layersHtml}</div>
            <span class="wsat-frame-badge" data-wsat-frame-badge="true">${escapeHtml(nowFrame.labels[lang])}</span>
          </div>

          <div class="wsat-svg-wrap">
            <span class="wsat-live-tile-badge" data-wsat-tile-badge="true" hidden>${escapeHtml(labels.liveTileBadge)}</span>
            <svg viewBox="${SATELLITE_MAP_VIEWBOX}" role="img" aria-label="${escapeHtml(labels.mapAriaLabel)}" class="wsat-svg" data-wsat-svg="true">
              <defs>
                <filter id="wsat-cloud-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
                <filter id="wsat-storm-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
                <radialGradient id="wsat-ocean" cx="50%" cy="55%" r="70%"><stop offset="0%" stop-color="#1B3246" /><stop offset="100%" stop-color="#0E1A26" /></radialGradient>
              </defs>
              <rect x="0" y="0" width="380" height="560" fill="url(#wsat-ocean)" />
              <line x1="0" y1="100" x2="380" y2="100" stroke="#2B465E" stroke-width="0.6" stroke-dasharray="3 4" />
              <line x1="0" y1="200" x2="380" y2="200" stroke="#2B465E" stroke-width="0.6" stroke-dasharray="3 4" />
              <line x1="0" y1="300" x2="380" y2="300" stroke="#2B465E" stroke-width="0.6" stroke-dasharray="3 4" />
              <line x1="0" y1="400" x2="380" y2="400" stroke="#2B465E" stroke-width="0.6" stroke-dasharray="3 4" />
              <line x1="0" y1="500" x2="380" y2="500" stroke="#2B465E" stroke-width="0.6" stroke-dasharray="3 4" />
              <line x1="90" y1="0" x2="90" y2="560" stroke="#2B465E" stroke-width="0.6" stroke-dasharray="3 4" />
              <line x1="180" y1="0" x2="180" y2="560" stroke="#2B465E" stroke-width="0.6" stroke-dasharray="3 4" />
              <line x1="270" y1="0" x2="270" y2="560" stroke="#2B465E" stroke-width="0.6" stroke-dasharray="3 4" />
              <g data-wsat-tiles="true"></g>
              <path d="${SATELLITE_MAINLAND_PATH}" fill="#243742" stroke="#6C8AA0" stroke-width="1.2" />
              <path d="${SATELLITE_ISLAND_PATHS.phuket}" fill="#2C424F" stroke="#7EA0B7" stroke-width="1" />
              <path d="${SATELLITE_ISLAND_PATHS['koh-samui']}" fill="#2C424F" stroke="#7EA0B7" stroke-width="1" />
              <path d="${SATELLITE_ISLAND_PATHS['koh-chang']}" fill="#2C424F" stroke="#7EA0B7" stroke-width="1" />
              <g data-wsat-clouds="true">${cloudsSvgHtml}</g>
              <g data-wsat-wind="true" stroke="#7AD7F0" fill="none" stroke-linecap="round" style="display:none">
                <path d="M 294 114 Q 214 128 140 100" stroke-width="1.6" stroke-dasharray="6 4" />
                <path d="M 300 185 Q 245 215 182 248" stroke-width="1.6" stroke-dasharray="6 4" />
                <path d="M 310 268 Q 258 292 206 318" stroke-width="1.6" stroke-dasharray="6 4" />
                <path d="M 282 355 Q 222 380 158 402" stroke="#F6AD55" stroke-width="2.4" stroke-dasharray="6 4" />
                <path d="M 264 432 Q 195 450 118 458" stroke-width="1.6" stroke-dasharray="6 4" />
                <text x="232" y="420" fill="#FBD38D" font-size="10" font-family="monospace" font-weight="700" stroke="none">2–4 m ↑</text>
                <text x="195" y="302" fill="#90CDF4" font-size="9.5" font-family="monospace" stroke="none">0.6–0.8 m</text>
                <text x="52" y="476" fill="#90CDF4" font-size="9.5" font-family="monospace" stroke="none">0.8 m</text>
              </g>
              <text x="198" y="354" fill="#7D9BB3" font-size="9" font-family="serif" font-style="italic" letter-spacing="1">GULF OF THAILAND</text>
              <text x="24" y="418" fill="#7D9BB3" font-size="8.5" font-family="serif" font-style="italic" letter-spacing="0.8">ANDAMAN</text>
              ${pinsSvgHtml}
            </svg>
          </div>

          <div class="wsat-map-foot">
            <div class="wsat-time-row no-print">
              <button type="button" class="wsat-play-btn" data-wsat-play="true">▶ ${escapeHtml(labels.playLabel)}</button>
              <div class="wsat-frames" role="group" aria-label="${escapeHtml(labels.timelineLabel)}">${framesHtml}</div>
            </div>
            <div class="wsat-legend">
              <span><i class="wsat-swatch" style="background:rgba(169,195,216,.75)"></i>${escapeHtml(labels.legendThinCloud)}</span>
              <span><i class="wsat-swatch" style="background:#DCE8F2"></i>${escapeHtml(labels.legendDenseCloud)}</span>
              <span><i class="wsat-swatch" style="background:#E53E3E"></i>${escapeHtml(labels.legendStormCore)}</span>
            </div>
          </div>
        </div>

        <div class="wsat-alerts-col">
          <div class="wsat-summary-bar">
            <span class="wsat-summary-title">${escapeHtml(labels.alertsHeading)}</span>
            <span class="wsat-summary-count" data-wsat-summary="true">${escapeHtml(labels.allHubsSummaryLabel(summary.warnings, summary.advisories, summary.calm))}</span>
          </div>

          <div class="wsat-detail sev-${activeHub.defaultSeverity}" data-wsat-detail="true">
            <div class="wsat-detail-head">
              <div class="wsat-detail-title-wrap">
                <h3 class="wsat-detail-name" data-wsat-detail-name="true">${escapeHtml(activeHub.names[lang])}</h3>
                <span class="wsat-sev-badge sev-${activeHub.defaultSeverity}" data-wsat-detail-sev="true">${escapeHtml(labels.severityLabels[activeHub.defaultSeverity])}</span>
              </div>
              <span class="wsat-detail-temp" data-wsat-detail-temp="true">${activeHub.defaultTempC}°C</span>
            </div>
            <p class="wsat-alert-title" data-wsat-detail-title="true">${escapeHtml(activeHub.defaultAlertTitle[lang])}</p>
            <p class="wsat-alert-body" data-wsat-detail-body="true">${escapeHtml(activeHub.defaultAlertDetail[lang])}</p>

            <div class="wsat-metrics">
              <div class="wsat-metric"><div class="wsat-metric-lbl">${escapeHtml(labels.metricCloud)}</div><div class="wsat-metric-val" data-wsat-m-cloud="true">${activeHub.defaultCloudPct}%</div></div>
              <div class="wsat-metric"><div class="wsat-metric-lbl">${escapeHtml(labels.metricWind)}</div><div class="wsat-metric-val" data-wsat-m-wind="true">${activeHub.defaultWindKmh}/${activeHub.defaultGustKmh} km/h</div></div>
              <div class="wsat-metric"><div class="wsat-metric-lbl">${escapeHtml(labels.metricRain)}</div><div class="wsat-metric-val" data-wsat-m-rain="true">${activeHub.defaultRainPct}% · ${activeHub.defaultRainMm} mm</div></div>
              <div class="wsat-metric"><div class="wsat-metric-lbl">${escapeHtml(labels.metricWaves)}</div><div class="wsat-metric-val" data-wsat-m-wave="true">${activeHub.defaultWaveM !== null ? `${activeHub.defaultWaveM.toFixed(1)} m` : escapeHtml(labels.metricNoWaves)}</div></div>
            </div>

            <div class="wsat-safety">
              <strong>${escapeHtml(labels.safetyHeading)}:</strong>
              <span data-wsat-detail-tip="true">${escapeHtml(activeHub.defaultSafetyTip[lang])}</span>
            </div>
            <div class="wsat-detail-foot">
              <a class="wsat-jump" data-wsat-jump="true" href="#${activeHub.rubricId}">${escapeHtml(labels.jumpToRubricLabel(activeHub.names[lang]))}</a>
              <span class="wsat-hotline">${escapeHtml(labels.tmdHotlineLabel)}</span>
            </div>
          </div>

          <div class="wsat-list">${listRowsHtml}</div>
          <p class="wsat-hint">${escapeHtml(labels.liveConsentHint)}</p>
        </div>
      </div>
      ${hourlyHtml}
    </div>`;
}

export function buildWeatherSatelliteRuntimeScript(lang: LangCode): string {
  const labels = WEATHER_SATELLITE_LABELS[lang];
  const liveUrls = buildOpenMeteoLiveUrls(WEATHER_RADAR_HUBS);
  const precomputedClouds = {
    clouds: SATELLITE_TIME_FRAMES.map((f) => computeCloudCellsForFrame(f.index, 'clouds')),
    precip: SATELLITE_TIME_FRAMES.map((f) => computeCloudCellsForFrame(f.index, 'precip')),
    wind: SATELLITE_TIME_FRAMES.map((f) => computeCloudCellsForFrame(f.index, 'wind')),
  };
  const liveCopyTemplates = {
    severe: buildLocalizedLiveAlertCopy(
      'severe',
      { rainMm: 0, windKmh: 0, gustKmh: 0, waveM: null, weatherCode: 96 },
      lang
    ),
    warning: buildLocalizedLiveAlertCopy(
      'warning',
      { rainMm: 0, windKmh: 0, gustKmh: 0, waveM: null, weatherCode: 95 },
      lang
    ),
    advisory: buildLocalizedLiveAlertCopy(
      'advisory',
      { rainMm: 0, windKmh: 0, gustKmh: 0, waveM: null, weatherCode: 61 },
      lang
    ),
    normal: buildLocalizedLiveAlertCopy(
      'normal',
      { rainMm: 0, windKmh: 0, gustKmh: 0, waveM: null, weatherCode: 0 },
      lang
    ),
  };

  const payload = {
    lang,
    defaultHubId: getDefaultSelectedHubId(),
    hubs: WEATHER_RADAR_HUBS.map((h) => ({
      id: h.id,
      rubricId: h.rubricId,
      name: h.names[lang],
      severity: h.defaultSeverity,
      tempC: h.defaultTempC,
      cloudPct: h.defaultCloudPct,
      rainPct: h.defaultRainPct,
      rainMm: h.defaultRainMm,
      windKmh: h.defaultWindKmh,
      gustKmh: h.defaultGustKmh,
      waveM: h.defaultWaveM,
      inland: h.defaultWaveM === null,
      alertTitle: h.defaultAlertTitle[lang],
      alertDetail: h.defaultAlertDetail[lang],
      safetyTip: h.defaultSafetyTip[lang],
      jumpLabel: labels.jumpToRubricLabel(h.names[lang]),
    })),
    frames: SATELLITE_TIME_FRAMES.map((f) => f.labels[lang]),
    cloudsByLayer: precomputedClouds,
    urls: liveUrls,
    copy: {
      play: labels.playLabel,
      pause: labels.pauseLabel,
      liveBtn: labels.liveRefreshLabel,
      liveLoading: labels.liveLoadingLabel,
      sourceLive: labels.sourceLiveLabel,
      noWaves: labels.metricNoWaves,
      severityLabels: labels.severityLabels,
      liveTemplates: liveCopyTemplates,
    },
    hourly: {
      cities: {
        bangkok: DEFAULT_HOURLY_FORECASTS.bangkok.map((s) => ({ ...s })),
        pattaya: DEFAULT_HOURLY_FORECASTS.pattaya.map((s) => ({ ...s })),
      },
      cityNames: HOURLY_PREVIEW_LABELS[lang].cityNames,
      windowLive: HOURLY_PREVIEW_LABELS[lang].windowLiveBadge,
      labelRainRadar: HOURLY_PREVIEW_LABELS[lang].labelRainRadar,
      labelWindGust: HOURLY_PREVIEW_LABELS[lang].labelWindGust,
      rainTiers: HOURLY_PREVIEW_LABELS[lang].rainTiers,
      windTiers: HOURLY_PREVIEW_LABELS[lang].windTiers,
      compass: [0, 45, 90, 135, 180, 225, 270, 315].map((d) => formatWindCompass(d, lang)),
    },
  };

  return `<script>(function(){
    var root = document.querySelector('[data-weather-satellite="true"]');
    if (!root) return;
    var DATA = ${safeJsonForScript(payload)};
    var activeHubId = DATA.defaultHubId;
    var activeLayer = 'clouds';
    var frameIdx = 3;
    var playTimer = null;
    var rvState = null;

    var dots = { severe: '#E11D48', warning: '#C82832', advisory: '#D9822B', normal: '#2E8B57' };
    var cloudsGroup = root.querySelector('[data-wsat-clouds="true"]');
    var windGroup = root.querySelector('[data-wsat-wind="true"]');
    var tilesGroup = root.querySelector('[data-wsat-tiles="true"]');
    var tileBadge = root.querySelector('[data-wsat-tile-badge="true"]');
    var frameBadge = root.querySelector('[data-wsat-frame-badge="true"]');
    var playBtn = root.querySelector('[data-wsat-play="true"]');
    var liveBtn = root.querySelector('[data-wsat-live-btn="true"]');
    var sourceEl = root.querySelector('[data-wsat-source="true"]');
    var errEl = root.querySelector('[data-wsat-error="true"]');
    var summaryEl = root.querySelector('[data-wsat-summary="true"]');
    var hrRoot = root.querySelector('[data-hourly-preview="true"]');
    var hrCity = 'bangkok';
    var hrView = 'combined';
    var hrIdx = 0;

    function findHub(id) {
      for (var i = 0; i < DATA.hubs.length; i++) {
        if (DATA.hubs[i].id === id) return DATA.hubs[i];
      }
      return DATA.hubs[0];
    }

    function renderClouds() {
      if (!cloudsGroup) return;
      var cells = (DATA.cloudsByLayer[activeLayer] && DATA.cloudsByLayer[activeLayer][frameIdx]) || [];
      var svgNS = 'http://www.w3.org/2000/svg';
      while (cloudsGroup.firstChild) cloudsGroup.removeChild(cloudsGroup.firstChild);
      for (var i = 0; i < cells.length; i++) {
        var c = cells[i];
        var el = document.createElementNS(svgNS, 'ellipse');
        el.setAttribute('cx', String(c.cx));
        el.setAttribute('cy', String(c.cy));
        el.setAttribute('rx', String(c.rx));
        el.setAttribute('ry', String(c.ry));
        el.setAttribute('transform', 'rotate(' + c.rotation + ' ' + c.cx + ' ' + c.cy + ')');
        var fill = '#DCE8F2';
        if (activeLayer === 'precip') {
          fill = c.rainIntensity === 'heavy' ? '#E53E3E' : (c.rainIntensity === 'moderate' ? '#F6AD55' : '#4FD1C5');
        } else if (c.kind === 'storm') {
          fill = '#FBD38D';
        } else if (c.kind === 'thin') {
          fill = '#A9C3D8';
        }
        el.setAttribute('fill', fill);
        el.setAttribute('fill-opacity', String(c.opacity));
        el.setAttribute('filter', c.kind === 'storm' ? 'url(#wsat-storm-blur)' : 'url(#wsat-cloud-blur)');
        cloudsGroup.appendChild(el);
      }
      if (windGroup) windGroup.style.display = activeLayer === 'wind' ? '' : 'none';
      if (frameBadge) frameBadge.textContent = DATA.frames[frameIdx] || '';
      var fBtns = root.querySelectorAll('[data-wsat-frame]');
      for (var j = 0; j < fBtns.length; j++) {
        fBtns[j].classList.toggle('is-active', Number(fBtns[j].getAttribute('data-wsat-frame')) === frameIdx);
      }
      var lBtns = root.querySelectorAll('[data-wsat-layer]');
      for (var k = 0; k < lBtns.length; k++) {
        var isL = lBtns[k].getAttribute('data-wsat-layer') === activeLayer;
        lBtns[k].classList.toggle('is-active', isL);
        lBtns[k].setAttribute('aria-pressed', isL ? 'true' : 'false');
      }
      renderLiveTiles();
    }

    function renderLiveTiles() {
      if (!tilesGroup) return;
      while (tilesGroup.firstChild) tilesGroup.removeChild(tilesGroup.firstChild);
      if (!rvState || activeLayer === 'wind') {
        if (tileBadge) tileBadge.hidden = true;
        return;
      }
      var arr = activeLayer === 'precip' ? rvState.radarFrames : rvState.satFrames;
      if (!arr || !arr.length) {
        if (tileBadge) tileBadge.hidden = true;
        return;
      }
      var idx = Math.min(arr.length - 1, Math.max(0, Math.round((frameIdx / 5) * (arr.length - 1))));
      var scheme = activeLayer === 'precip' ? '2/1_1' : '0/0_0';
      var svgNS = 'http://www.w3.org/2000/svg';
      tilesGroup.setAttribute('opacity', activeLayer === 'precip' ? '0.65' : '0.45');
      for (var r = 0; r < 2; r++) {
        for (var col = 0; col < 2; col++) {
          var img = document.createElementNS(svgNS, 'image');
          img.setAttribute('href', rvState.host + arr[idx] + '/256/5/' + (24 + col) + '/' + (14 + r) + '/' + scheme + '.png');
          img.setAttribute('x', String(col * 190));
          img.setAttribute('y', String(r * 280));
          img.setAttribute('width', '190');
          img.setAttribute('height', '280');
          img.setAttribute('preserveAspectRatio', 'none');
          tilesGroup.appendChild(img);
        }
      }
      if (tileBadge) tileBadge.hidden = false;
    }

    function renderHubs() {
      var h = findHub(activeHubId);
      var detail = root.querySelector('[data-wsat-detail="true"]');
      if (detail) {
        detail.className = 'wsat-detail sev-' + h.severity;
      }
      var setTxt = function (sel, val) {
        var el = root.querySelector(sel);
        if (el) el.textContent = val;
      };
      setTxt('[data-wsat-detail-name="true"]', h.name);
      var sevEl = root.querySelector('[data-wsat-detail-sev="true"]');
      if (sevEl) {
        sevEl.className = 'wsat-sev-badge sev-' + h.severity;
        sevEl.textContent = DATA.copy.severityLabels[h.severity] || h.severity;
      }
      setTxt('[data-wsat-detail-temp="true"]', h.tempC + '°C');
      setTxt('[data-wsat-detail-title="true"]', h.alertTitle);
      setTxt('[data-wsat-detail-body="true"]', h.alertDetail);
      setTxt('[data-wsat-m-cloud="true"]', h.cloudPct + '%');
      setTxt('[data-wsat-m-wind="true"]', h.windKmh + '/' + h.gustKmh + ' km/h');
      setTxt('[data-wsat-m-rain="true"]', h.rainPct + '% · ' + h.rainMm + ' mm');
      setTxt('[data-wsat-m-wave="true"]', h.waveM !== null ? h.waveM.toFixed(1) + ' m' : DATA.copy.noWaves);
      setTxt('[data-wsat-detail-tip="true"]', h.safetyTip);
      var jumpEl = root.querySelector('[data-wsat-jump="true"]');
      if (jumpEl) {
        jumpEl.setAttribute('href', '#' + h.rubricId);
        jumpEl.textContent = h.jumpLabel;
      }

      var w = 0, a = 0, c = 0;
      for (var i = 0; i < DATA.hubs.length; i++) {
        var item = DATA.hubs[i];
        var isSel = item.id === activeHubId;
        var col = dots[item.severity] || dots.normal;
        if (item.severity === 'severe' || item.severity === 'warning') w++;
        else if (item.severity === 'advisory') a++;
        else c++;

        var tab = root.querySelector('[data-wsat-hub="' + item.id + '"]');
        if (tab) {
          tab.classList.toggle('is-active', isSel);
          tab.setAttribute('aria-selected', isSel ? 'true' : 'false');
        }
        var tabTemp = root.querySelector('[data-wsat-tab-temp="' + item.id + '"]');
        if (tabTemp) tabTemp.textContent = item.tempC + '°C';
        var dot = root.querySelector('[data-wsat-dot="' + item.id + '"]');
        if (dot) dot.style.background = col;

        var row = root.querySelector('[data-wsat-row="' + item.id + '"]');
        if (row) row.classList.toggle('is-active', isSel);
        var rowDot = root.querySelector('[data-wsat-row-dot="' + item.id + '"]');
        if (rowDot) rowDot.style.background = col;
        var rowTitle = root.querySelector('[data-wsat-row-title="' + item.id + '"]');
        if (rowTitle) rowTitle.textContent = item.alertTitle;
        var rowSev = root.querySelector('[data-wsat-row-sev="' + item.id + '"]');
        if (rowSev) {
          rowSev.className = 'wsat-sev-badge sev-' + item.severity;
          rowSev.textContent = DATA.copy.severityLabels[item.severity] || item.severity;
        }
        var rowWave = root.querySelector('[data-wsat-row-wave="' + item.id + '"]');
        if (rowWave && item.waveM !== null) rowWave.textContent = '≈ ' + item.waveM.toFixed(1) + ' m';

        var selRing = root.querySelector('[data-wsat-sel-ring="' + item.id + '"]');
        if (selRing) selRing.setAttribute('opacity', isSel ? '1' : '0');
        var pinDot = root.querySelector('[data-wsat-pin-dot="' + item.id + '"]');
        if (pinDot) {
          pinDot.setAttribute('fill', col);
          pinDot.setAttribute('r', isSel ? '6' : '5');
        }
        var warnRing = root.querySelector('[data-wsat-warn-ring="' + item.id + '"]');
        if (warnRing) {
          var isW = item.severity === 'warning' || item.severity === 'severe';
          warnRing.setAttribute('fill', col);
          warnRing.setAttribute('fill-opacity', isW ? '0.28' : '0');
          warnRing.setAttribute('stroke', isW ? col : 'none');
        }
      }
      if (summaryEl) {
        summaryEl.textContent = w + ' ' + DATA.copy.severityLabels.warning + ' · ' + a + ' ' + DATA.copy.severityLabels.advisory + ' · ' + c + ' ' + DATA.copy.severityLabels.normal;
      }
    }

    function classify(rainMm, windKmh, gustKmh, waveM, code) {
      if (code >= 96 || rainMm >= 25 || gustKmh >= 75 || (waveM !== null && waveM >= 3.5)) return 'severe';
      if (code >= 95 || code === 65 || code === 82 || rainMm >= 10 || gustKmh >= 55 || windKmh >= 40 || (waveM !== null && waveM >= 2.2)) return 'warning';
      if (code === 63 || code === 81 || code === 61 || code === 80 || rainMm >= 2.5 || gustKmh >= 38 || windKmh >= 28 || (waveM !== null && waveM >= 1.6)) return 'advisory';
      return 'normal';
    }

    function classifyRainTier(pct, mm) {
      if (mm >= 8 || pct >= 75) return 'heavy';
      if (mm >= 2 || pct >= 45) return 'moderate';
      if (mm >= 0.2 || pct >= 15) return 'light';
      return 'dry';
    }

    function classifyWindTier(w, g) {
      if (w >= 35 || g >= 50) return 'strong';
      if (w >= 20 || g >= 32) return 'gusty';
      if (w >= 10 || g >= 18) return 'breezy';
      return 'calm';
    }

    function renderHourly() {
      if (!hrRoot || !DATA.hourly) return;
      var slots = DATA.hourly.cities[hrCity] || [];
      if (!slots.length) return;
      if (hrIdx >= slots.length) hrIdx = 0;
      hrRoot.setAttribute('data-hourly-city', hrCity);
      hrRoot.setAttribute('data-hourly-view', hrView);

      var cBtns = hrRoot.querySelectorAll('[data-whr-city]');
      for (var i = 0; i < cBtns.length; i++) {
        var isC = cBtns[i].getAttribute('data-whr-city') === hrCity;
        cBtns[i].classList.toggle('is-active', isC);
        cBtns[i].setAttribute('aria-selected', isC ? 'true' : 'false');
      }
      var vBtns = hrRoot.querySelectorAll('[data-whr-view]');
      for (var j = 0; j < vBtns.length; j++) {
        var isV = vBtns[j].getAttribute('data-whr-view') === hrView;
        vBtns[j].classList.toggle('is-active', isV);
        vBtns[j].setAttribute('aria-pressed', isV ? 'true' : 'false');
      }

      var maxR = 0, sumR = 0, maxW = 0, maxG = 0, minT = slots[0].tempC, maxT = slots[0].tempC;
      var peakWH = slots[0].hourLabel, peakRH = slots[0].hourLabel;
      for (var k = 0; k < slots.length; k++) {
        var s = slots[k];
        sumR += s.rainMm;
        if (s.rainPct > maxR || (s.rainPct === maxR && s.rainMm > 0)) { maxR = s.rainPct; peakRH = s.hourLabel; }
        if (s.windKmh > maxW) maxW = s.windKmh;
        if (s.gustKmh > maxG) { maxG = s.gustKmh; peakWH = s.hourLabel; }
        if (s.tempC < minT) minT = s.tempC;
        if (s.tempC > maxT) maxT = s.tempC;
      }
      var kRain = hrRoot.querySelector('[data-whr-kpi-rain="true"]');
      if (kRain) kRain.innerHTML = maxR + '% <span class="whr-kpi-sub">(' + peakRH + ')</span>';
      var kSum = hrRoot.querySelector('[data-whr-kpi-sum="true"]');
      if (kSum) kSum.textContent = (Math.round(sumR * 10) / 10).toFixed(1) + ' mm';
      var kWind = hrRoot.querySelector('[data-whr-kpi-wind="true"]');
      if (kWind) kWind.innerHTML = maxW + '/' + maxG + ' km/h <span class="whr-kpi-sub">(' + peakWH + ')</span>';
      var kTemp = hrRoot.querySelector('[data-whr-kpi-temp="true"]');
      if (kTemp) kTemp.textContent = minT + '° – ' + maxT + '°C';

      var showRain = hrView === 'combined' || hrView === 'rain';
      var showWind = hrView === 'combined' || hrView === 'wind';
      var maxScale = Math.max(30, Math.ceil((Math.max(maxG, maxW) + 5) / 10) * 10);
      var plotW = 884, plotH = 100, padL = 36, padT = 16;
      var svgEl = hrRoot.querySelector('[data-whr-svg="true"]');
      if (svgEl) {
        var out = [];
        var ratios = [0, 0.5, 1];
        for (var r = 0; r < ratios.length; r++) {
          var y = Math.round((padT + (1 - ratios[r]) * plotH) * 10) / 10;
          out.push('<line x1="36" y1="' + y + '" x2="920" y2="' + y + '" stroke="#DDD7C9" stroke-width="0.9"' + (ratios[r] === 0 ? '' : ' stroke-dasharray="3 3"') + ' />');
          if (showWind) out.push('<text x="30" y="' + (y + 3.5) + '" text-anchor="end" fill="#7A7165" font-size="10" font-family="monospace">' + Math.round(maxScale * ratios[r]) + '</text>');
          if (showRain) out.push('<text x="926" y="' + (y + 3.5) + '" text-anchor="start" fill="#295B82" font-size="10" font-family="monospace">' + Math.round(ratios[r] * 100) + '%</text>');
        }
        var pts = [];
        var wPath = [], gPath = [];
        for (var p = 0; p < slots.length; p++) {
          var sl = slots[p];
          var px = slots.length === 1 ? padL + plotW / 2 : Math.round((padL + (p / (slots.length - 1)) * plotW) * 10) / 10;
          var wy = Math.round((padT + plotH - (sl.windKmh / maxScale) * plotH) * 10) / 10;
          var gy = Math.round((padT + plotH - (sl.gustKmh / maxScale) * plotH) * 10) / 10;
          var rr = Math.max(sl.rainPct / 100, Math.min(1, sl.rainMm / 12));
          var bh = Math.round((rr > 0 ? Math.max(4, rr * plotH) : 2) * 10) / 10;
          var by = Math.round((padT + plotH - bh) * 10) / 10;
          pts.push({ x: px, wy: wy, gy: gy, by: by, bh: bh, s: sl });
          wPath.push((p === 0 ? 'M ' : 'L ') + px + ' ' + wy);
          gPath.push((p === 0 ? 'M ' : 'L ') + px + ' ' + gy);
        }
        if (pts[hrIdx]) {
          out.push('<line x1="' + pts[hrIdx].x + '" y1="12" x2="' + pts[hrIdx].x + '" y2="116" stroke="#161412" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.45" />');
        }
        if (showRain) {
          for (var b = 0; b < pts.length; b++) {
            var bp = pts[b], isS = b === hrIdx;
            out.push('<rect x="' + (bp.x - 18) + '" y="' + bp.by + '" width="36" height="' + bp.bh + '" fill="' + (bp.s.rainPct > 0 || bp.s.rainMm > 0 ? '#2E6FA3' : '#B7C7D4') + '" fill-opacity="' + (isS ? 0.85 : bp.s.rainPct > 0 ? 0.55 : 0.42) + '"' + (isS ? ' stroke="#161412" stroke-width="1.1"' : '') + ' />');
          }
        }
        if (showWind) {
          out.push('<path d="' + gPath.join(' ') + '" fill="none" stroke="#B86B14" stroke-width="1.9" stroke-dasharray="5 3.5" stroke-linejoin="round" />');
          out.push('<path d="' + wPath.join(' ') + '" fill="none" stroke="#8B1E24" stroke-width="2.5" stroke-linejoin="round" />');
          for (var c = 0; c < pts.length; c++) {
            var cp = pts[c], isSC = c === hrIdx;
            out.push('<circle cx="' + cp.x + '" cy="' + cp.gy + '" r="' + (isSC ? 4.4 : 2.8) + '" fill="#B86B14" stroke="#FCFBF8" stroke-width="1.1" />');
            out.push('<circle cx="' + cp.x + '" cy="' + cp.wy + '" r="' + (isSC ? 5.2 : 3.4) + '" fill="#8B1E24" stroke="#FCFBF8" stroke-width="1.3" />');
          }
        }
        for (var x = 0; x < pts.length; x++) {
          out.push('<text x="' + pts[x].x + '" y="132" text-anchor="middle" fill="' + (x === hrIdx ? '#161412' : '#6E665B') + '" font-size="10" font-weight="' + (x === hrIdx ? '700' : '400') + '" font-family="monospace">' + pts[x].s.hourLabel + '</text>');
        }
        svgEl.innerHTML = out.join('');
      }

      var slotsWrap = hrRoot.querySelector('[data-whr-slots="true"]');
      if (slotsWrap) {
        var sHtml = [];
        for (var m = 0; m < slots.length; m++) {
          var ms = slots[m], isAct = m === hrIdx;
          sHtml.push('<button type="button" aria-pressed="' + (isAct ? 'true' : 'false') + '" class="whr-slot' + (isAct ? ' is-active' : '') + '" data-whr-slot="' + m + '"><span class="whr-slot-hr">' + ms.hourLabel + '</span><span class="whr-slot-t">' + ms.tempC + '°</span><span class="whr-slot-r">☂ ' + ms.rainPct + '%</span><span class="whr-slot-w">' + ms.windKmh + ' km/h</span><span class="whr-slot-dir" aria-hidden="true" style="transform:rotate(' + ((ms.windDirDeg + 180) % 360) + 'deg)">↑</span></button>');
        }
        slotsWrap.innerHTML = sHtml.join('');
      }

      var act = slots[hrIdx] || slots[0];
      var det = hrRoot.querySelector('[data-whr-detail="true"]');
      if (det && act) {
        var rTier = DATA.hourly.rainTiers[classifyRainTier(act.rainPct, act.rainMm)] || '';
        var wTier = DATA.hourly.windTiers[classifyWindTier(act.windKmh, act.gustKmh)] || '';
        var compIdx = Math.round((((act.windDirDeg % 360) + 360) % 360) / 45) % 8;
        var compLbl = DATA.hourly.compass[compIdx] || '';
        det.innerHTML = '<div class="whr-detail-grp"><span class="whr-detail-city">' + (DATA.hourly.cityNames[hrCity] || hrCity) + ' · ' + act.hourLabel + '</span><span class="meta-mono">' + act.tempC + '°C</span><span><strong>' + DATA.hourly.labelRainRadar + ':</strong> ' + act.rainPct + '% · ' + act.rainMm.toFixed(1) + ' mm/h (' + rTier + ')</span></div><div class="whr-detail-grp"><span><strong>' + DATA.hourly.labelWindGust + ':</strong> ' + act.windKmh + '/' + act.gustKmh + ' km/h (' + wTier + ')</span><span class="meta-mono">' + compLbl + ' (' + act.windDirDeg + '°)</span></div>';
      }
    }

    root.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var hrCityBtn = t.closest('[data-whr-city]');
      if (hrCityBtn) {
        hrCity = hrCityBtn.getAttribute('data-whr-city') || 'bangkok';
        renderHourly();
        return;
      }
      var hrViewBtn = t.closest('[data-whr-view]');
      if (hrViewBtn) {
        hrView = hrViewBtn.getAttribute('data-whr-view') || 'combined';
        renderHourly();
        return;
      }
      var hrSlotBtn = t.closest('[data-whr-slot]');
      if (hrSlotBtn) {
        hrIdx = Number(hrSlotBtn.getAttribute('data-whr-slot')) || 0;
        renderHourly();
        return;
      }
      var hubBtn = t.closest('[data-wsat-hub], [data-wsat-row], [data-wsat-pin]');
      if (hubBtn) {
        activeHubId = hubBtn.getAttribute('data-wsat-hub') || hubBtn.getAttribute('data-wsat-row') || hubBtn.getAttribute('data-wsat-pin') || activeHubId;
        renderHubs();
        if (activeHubId === 'bangkok' || activeHubId === 'pattaya') {
          hrCity = activeHubId;
          renderHourly();
        }
        return;
      }
      var layerBtn = t.closest('[data-wsat-layer]');
      if (layerBtn) {
        activeLayer = layerBtn.getAttribute('data-wsat-layer') || 'clouds';
        renderClouds();
        return;
      }
      var frameBtn = t.closest('[data-wsat-frame]');
      if (frameBtn) {
        if (playTimer) { clearInterval(playTimer); playTimer = null; if (playBtn) playBtn.textContent = '▶ ' + DATA.copy.play; }
        frameIdx = Number(frameBtn.getAttribute('data-wsat-frame')) || 0;
        renderClouds();
        return;
      }
    });

    if (playBtn) {
      playBtn.addEventListener('click', function () {
        if (playTimer) {
          clearInterval(playTimer);
          playTimer = null;
          playBtn.textContent = '▶ ' + DATA.copy.play;
        } else {
          playBtn.textContent = '❚❚ ' + DATA.copy.pause;
          playTimer = setInterval(function () {
            frameIdx = (frameIdx + 1) % DATA.frames.length;
            renderClouds();
          }, 950);
        }
      });
    }

    if (liveBtn) {
      liveBtn.addEventListener('click', function () {
        liveBtn.disabled = true;
        liveBtn.textContent = DATA.copy.liveLoading;
        if (errEl) errEl.hidden = true;
        Promise.all([
          fetch(DATA.urls.forecastUrl).then(function (r) { if (!r.ok) throw new Error('err'); return r.json(); }),
          fetch(DATA.urls.marineUrl).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }),
          fetch(DATA.urls.rainViewerApiUrl).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
        ]).then(function (res) {
          var fArr = Array.isArray(res[0]) ? res[0] : [res[0]];
          var mArr = Array.isArray(res[1]) ? res[1] : [res[1]];
          var rv = res[2];
          for (var i = 0; i < DATA.hubs.length; i++) {
            var cur = fArr[i] && fArr[i].current;
            if (!cur) continue;
            var h = DATA.hubs[i];
            h.tempC = Math.round(Number(cur.temperature_2m || h.tempC));
            h.cloudPct = Math.round(Number(cur.cloud_cover || 0));
            h.rainMm = Math.round(Number(cur.precipitation || 0) * 10) / 10;
            h.windKmh = Math.round(Number(cur.wind_speed_10m || 0));
            h.gustKmh = Math.round(Number(cur.wind_gusts_10m || h.windKmh));
            var probs = fArr[i].hourly && fArr[i].hourly.precipitation_probability;
            var hTimes = fArr[i].hourly && fArr[i].hourly.time;
            if (Array.isArray(probs) && probs.length) {
              var hIdx = 0;
              if (typeof cur.time === 'string' && cur.time.length >= 13 && Array.isArray(hTimes)) {
                var pfx = cur.time.slice(0, 13);
                for (var hi = 0; hi < hTimes.length; hi++) {
                  if (typeof hTimes[hi] === 'string' && hTimes[hi].indexOf(pfx) === 0) { hIdx = hi; break; }
                }
              }
              h.rainPct = Math.round(Number(probs[hIdx]));
            }
            var rawW = mArr[i] && mArr[i].current && mArr[i].current.wave_height;
            if (!h.inland && typeof rawW === 'number' && isFinite(rawW)) {
              h.waveM = Math.round(rawW * 10) / 10;
            }
            var sev = classify(h.rainMm, h.windKmh, h.gustKmh, h.waveM, Number(cur.weather_code || 0));
            h.severity = sev;
            var tpl = DATA.copy.liveTemplates[sev];
            if (tpl) {
              h.alertTitle = tpl.title;
              h.alertDetail = h.rainMm.toFixed(1) + ' mm/h · ' + h.gustKmh + ' km/h' + (h.waveM !== null ? ' · ' + h.waveM.toFixed(1) + ' m' : '');
              h.safetyTip = tpl.safetyTip;
            }
          }
          if (rv && typeof rv.host === 'string') {
            var satF = rv.satellite && Array.isArray(rv.satellite.infrared) ? rv.satellite.infrared.map(function (x) { return x.path; }).filter(Boolean).slice(-6) : [];
            var radF = rv.radar && Array.isArray(rv.radar.past) ? rv.radar.past.map(function (x) { return x.path; }).filter(Boolean).slice(-6) : [];
            if (satF.length || radF.length) rvState = { host: rv.host.replace(/\\/$/, ''), satFrames: satF, radarFrames: radF };
          }
          if (DATA.hourly) {
            var extractHr = function (entry) {
              var ho = entry && entry.hourly;
              if (!ho || !Array.isArray(ho.time) || !ho.time.length) return null;
              var ct = entry.current && typeof entry.current.time === 'string' ? entry.current.time : '';
              var st = 0;
              if (ct.length >= 13) {
                var pfx = ct.slice(0, 13);
                for (var hi = 0; hi < ho.time.length; hi++) {
                  if (typeof ho.time[hi] === 'string' && ho.time[hi].indexOf(pfx) === 0) { st = hi; break; }
                }
              }
              var arr = [];
              var lim = Math.min(ho.time.length, st + 12);
              for (var k = st; k < lim; k++) {
                var rt = String(ho.time[k] || '');
                var wk = Math.max(0, Math.round(Number((ho.wind_speed_10m && ho.wind_speed_10m[k]) || 0)));
                var gk = Math.max(wk, Math.round(Number((ho.wind_gusts_10m && ho.wind_gusts_10m[k]) || wk)));
                var rawHr = rt.length >= 16 ? rt.slice(11, 16).replace(/[^0-9:]/g, '') : '';
                arr.push({
                  timeIso: rt,
                  hourLabel: /^\\d{2}:\\d{2}$/.test(rawHr) ? rawHr : (k < 10 ? '0' : '') + (k % 24) + ':00',
                  tempC: Math.round(Number((ho.temperature_2m && ho.temperature_2m[k]) || 25)),
                  rainPct: Math.max(0, Math.min(100, Math.round(Number((ho.precipitation_probability && ho.precipitation_probability[k]) || 0)))),
                  rainMm: Math.max(0, Math.round(Number((ho.precipitation && ho.precipitation[k]) || 0) * 10) / 10),
                  windKmh: wk,
                  gustKmh: gk,
                  windDirDeg: ((Math.round(Number((ho.wind_direction_10m && ho.wind_direction_10m[k]) || 0)) % 360) + 360) % 360
                });
              }
              return arr.length ? arr : null;
            };
            var bkkHr = extractHr(fArr[0]);
            var ptyHr = extractHr(fArr[1]);
            if (bkkHr) DATA.hourly.cities.bangkok = bkkHr;
            if (ptyHr) DATA.hourly.cities.pattaya = ptyHr;
            var badgeEl = hrRoot && hrRoot.querySelector('[data-whr-badge="true"]');
            if (badgeEl) badgeEl.textContent = DATA.hourly.windowLive;
          }
          if (sourceEl) sourceEl.textContent = DATA.copy.sourceLive;
          renderHubs();
          renderClouds();
          renderHourly();
        }).catch(function () {
          if (errEl) errEl.hidden = false;
        }).finally(function () {
          liveBtn.disabled = false;
          liveBtn.textContent = DATA.copy.liveBtn;
        });
      });
    }
  })();</script>`;
}
