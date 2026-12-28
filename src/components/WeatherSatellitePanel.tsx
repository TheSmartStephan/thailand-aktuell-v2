import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Cloud,
  CloudRain,
  Pause,
  Play,
  RefreshCw,
  Satellite,
  ShieldAlert,
  Waves,
  Wind,
} from 'lucide-react';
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
  buildRainViewerThailandTiles,
  classifyWeatherSeverity,
  computeCloudCellsForFrame,
  extractCurrentHourRainPct,
  getDefaultSelectedHubId,
  summarizeAlertCounts,
  type LiveHubObservation,
  type SatelliteLayerId,
  type WeatherAlertSeverity,
  type WeatherRadarHubId,
} from '../utils/weatherSatellite';
import {
  extractHourlySlotsFromOpenMeteo,
  type HourlyForecastSlot,
  type HourlyPreviewCityId,
} from '../utils/hourlyWeatherPreview';
import { HourlyRainWindPreview } from './HourlyRainWindPreview';

interface RainViewerState {
  host: string;
  satFrames: string[];
  radarFrames: string[];
}

function severityBadgeClasses(severity: WeatherAlertSeverity): string {
  switch (severity) {
    case 'severe':
      return 'bg-[#6F1117] text-[#F8F5EE] border-[#6F1117]';
    case 'warning':
      return 'bg-[#8B1E24] text-[#F8F5EE] border-[#8B1E24]';
    case 'advisory':
      return 'bg-[#9A5A12] text-[#F8F5EE] border-[#9A5A12]';
    case 'normal':
      return 'bg-[#1F5A3B] text-[#F8F5EE] border-[#1F5A3B]';
  }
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

function severityBorderAccent(severity: WeatherAlertSeverity): string {
  switch (severity) {
    case 'severe':
      return 'border-l-4 border-l-[#6F1117]';
    case 'warning':
      return 'border-l-4 border-l-[#8B1E24]';
    case 'advisory':
      return 'border-l-4 border-l-[#9A5A12]';
    case 'normal':
      return 'border-l-4 border-l-[#1F5A3B]';
  }
}

export function WeatherSatellitePanel({
  lang,
  onJumpToRubric,
}: {
  lang: LangCode;
  onJumpToRubric?: (rubricId: string) => void;
}) {
  const labels = WEATHER_SATELLITE_LABELS[lang];
  const [selectedHubId, setSelectedHubId] = useState<WeatherRadarHubId>(() =>
    getDefaultSelectedHubId()
  );
  const [activeLayer, setActiveLayer] = useState<SatelliteLayerId>('clouds');
  const [frameIndex, setFrameIndex] = useState<number>(3); // "Now"
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [liveMode, setLiveMode] = useState<'editorial' | 'loading' | 'live' | 'error'>('editorial');
  const [liveObservations, setLiveObservations] = useState<
    Partial<Record<WeatherRadarHubId, LiveHubObservation>>
  >({});
  const [hourlyCity, setHourlyCity] = useState<HourlyPreviewCityId>('bangkok');
  const [liveHourly, setLiveHourly] = useState<
    Partial<Record<HourlyPreviewCityId, HourlyForecastSlot[]>>
  >({});
  const [rainViewer, setRainViewer] = useState<RainViewerState | null>(null);
  const [lastLiveTime, setLastLiveTime] = useState<string>('');
  const intervalRef = useRef<number | null>(null);

  const handleSelectHub = (hubId: WeatherRadarHubId) => {
    setSelectedHubId(hubId);
    if (hubId === 'bangkok' || hubId === 'pattaya') {
      setHourlyCity(hubId);
    }
  };

  useEffect(() => {
    if (!isPlaying) {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }
    intervalRef.current = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % SATELLITE_TIME_FRAMES.length);
    }, 950);
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPlaying]);

  const resolvedHubs = useMemo(() => {
    return WEATHER_RADAR_HUBS.map((hub) => {
      const live = liveObservations[hub.id];
      if (live) {
        const localized = buildLocalizedLiveAlertCopy(
          live.severity,
          {
            rainMm: live.rainMm,
            windKmh: live.windKmh,
            gustKmh: live.gustKmh,
            waveM: live.waveM,
            weatherCode: live.weatherCode,
          },
          lang
        );
        return {
          hub,
          severity: live.severity,
          tempC: live.tempC,
          cloudPct: live.cloudPct,
          rainPct: live.rainPct,
          rainMm: live.rainMm,
          windKmh: live.windKmh,
          gustKmh: live.gustKmh,
          waveM: live.waveM,
          alertTitle: localized.title,
          alertDetail: localized.detail,
          safetyTip: localized.safetyTip,
          isLive: true,
        };
      }
      return {
        hub,
        severity: hub.defaultSeverity,
        tempC: hub.defaultTempC,
        cloudPct: hub.defaultCloudPct,
        rainPct: hub.defaultRainPct,
        rainMm: hub.defaultRainMm,
        windKmh: hub.defaultWindKmh,
        gustKmh: hub.defaultGustKmh,
        waveM: hub.defaultWaveM,
        alertTitle: hub.defaultAlertTitle[lang],
        alertDetail: hub.defaultAlertDetail[lang],
        safetyTip: hub.defaultSafetyTip[lang],
        isLive: false,
      };
    });
  }, [lang, liveObservations]);

  const activeHubEntry =
    resolvedHubs.find((item) => item.hub.id === selectedHubId) ?? resolvedHubs[0];
  const alertSummary = useMemo(
    () => summarizeAlertCounts(resolvedHubs.map((item) => item.severity)),
    [resolvedHubs]
  );
  const cloudCells = useMemo(
    () => computeCloudCellsForFrame(frameIndex, activeLayer),
    [frameIndex, activeLayer]
  );

  const liveOverlayTiles = useMemo(() => {
    if (!rainViewer || activeLayer === 'wind') return [];
    const frames = activeLayer === 'precip' ? rainViewer.radarFrames : rainViewer.satFrames;
    if (frames.length === 0) return [];
    const mappedIdx = Math.min(
      frames.length - 1,
      Math.max(0, Math.round((frameIndex / (SATELLITE_TIME_FRAMES.length - 1)) * (frames.length - 1)))
    );
    return buildRainViewerThailandTiles(
      rainViewer.host,
      frames[mappedIdx],
      activeLayer === 'precip' ? 'radar' : 'satellite'
    );
  }, [rainViewer, activeLayer, frameIndex]);

  const handleFetchLiveWeather = async () => {
    if (liveMode === 'loading') return;
    setLiveMode('loading');
    const urls = buildOpenMeteoLiveUrls(WEATHER_RADAR_HUBS);
    try {
      const [forecastRes, marineRes, rvRes] = await Promise.allSettled([
        fetch(urls.forecastUrl),
        fetch(urls.marineUrl),
        fetch(urls.rainViewerApiUrl),
      ]);

      if (forecastRes.status !== 'fulfilled' || !forecastRes.value.ok) {
        throw new Error('Forecast unavailable');
      }
      const forecastJson = await forecastRes.value.json();
      const forecastArr = Array.isArray(forecastJson) ? forecastJson : [forecastJson];

      let marineArr: Array<{ current?: { wave_height?: number | null } }> = [];
      if (marineRes.status === 'fulfilled' && marineRes.value.ok) {
        const marineJson = await marineRes.value.json();
        marineArr = Array.isArray(marineJson) ? marineJson : [marineJson];
      }

      const nextObs: Partial<Record<WeatherRadarHubId, LiveHubObservation>> = {};
      const nowIso = new Date().toISOString();
      WEATHER_RADAR_HUBS.forEach((hub, idx) => {
        const entry = forecastArr[idx]?.current;
        if (!entry) return;
        const rainMm = Number(entry.precipitation ?? 0);
        const windKmh = Number(entry.wind_speed_10m ?? hub.defaultWindKmh);
        const gustKmh = Number(entry.wind_gusts_10m ?? Math.max(windKmh + 8, hub.defaultGustKmh));
        const weatherCode = Number(entry.weather_code ?? 0);
        const rawWave = marineArr[idx]?.current?.wave_height;
        const waveM =
          hub.defaultWaveM === null
            ? null
            : typeof rawWave === 'number' && Number.isFinite(rawWave)
              ? Math.round(rawWave * 10) / 10
              : hub.defaultWaveM;
        const rainPct = extractCurrentHourRainPct(
          typeof entry.time === 'string' ? entry.time : undefined,
          forecastArr[idx]?.hourly?.time,
          forecastArr[idx]?.hourly?.precipitation_probability,
          rainMm,
          hub.defaultRainPct
        );

        const metricInput = { rainMm, windKmh, gustKmh, waveM, weatherCode };
        const severity = classifyWeatherSeverity(metricInput);
        const copy = buildLocalizedLiveAlertCopy(severity, metricInput, lang);

        nextObs[hub.id] = {
          hubId: hub.id,
          tempC: Math.round(Number(entry.temperature_2m ?? hub.defaultTempC)),
          cloudPct: Math.round(Number(entry.cloud_cover ?? hub.defaultCloudPct)),
          rainMm: Math.round(rainMm * 10) / 10,
          rainPct,
          windKmh: Math.round(windKmh),
          gustKmh: Math.round(gustKmh),
          waveM,
          weatherCode,
          severity,
          alertTitle: copy.title,
          alertDetail: copy.detail,
          safetyTip: copy.safetyTip,
          observedAtIso: nowIso,
        };
      });

      if (Object.keys(nextObs).length === 0) {
        throw new Error('No live hub readings');
      }

      if (rvRes.status === 'fulfilled' && rvRes.value.ok) {
        const rvJson = await rvRes.value.json();
        const host = typeof rvJson?.host === 'string' ? rvJson.host : 'https://tilecache.rainviewer.com';
        const satFrames: string[] = Array.isArray(rvJson?.satellite?.infrared)
          ? rvJson.satellite.infrared
              .map((f: { path?: string }) => f?.path)
              .filter((p: unknown): p is string => typeof p === 'string')
              .slice(-6)
          : [];
        const radarFrames: string[] = Array.isArray(rvJson?.radar?.past)
          ? rvJson.radar.past
              .map((f: { path?: string }) => f?.path)
              .filter((p: unknown): p is string => typeof p === 'string')
              .slice(-6)
          : [];
        if (satFrames.length > 0 || radarFrames.length > 0) {
          setRainViewer({ host, satFrames, radarFrames });
        }
      }

      const nextHourly: Partial<Record<HourlyPreviewCityId, HourlyForecastSlot[]>> = {};
      const bkkIdx = WEATHER_RADAR_HUBS.findIndex((h) => h.id === 'bangkok');
      const ptyIdx = WEATHER_RADAR_HUBS.findIndex((h) => h.id === 'pattaya');
      if (bkkIdx >= 0 && forecastArr[bkkIdx]) {
        const bkkSlots = extractHourlySlotsFromOpenMeteo(forecastArr[bkkIdx], 12);
        if (bkkSlots.length > 0) nextHourly.bangkok = bkkSlots;
      }
      if (ptyIdx >= 0 && forecastArr[ptyIdx]) {
        const ptySlots = extractHourlySlotsFromOpenMeteo(forecastArr[ptyIdx], 12);
        if (ptySlots.length > 0) nextHourly.pattaya = ptySlots;
      }
      if (Object.keys(nextHourly).length > 0) {
        setLiveHourly(nextHourly);
      }

      setLiveObservations(nextObs);
      setLastLiveTime(
        new Date().toLocaleTimeString(lang === 'th' ? 'th-TH' : 'de-DE', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
      setLiveMode('live');
    } catch {
      setLiveMode('error');
    }
  };

  const activeFrame = SATELLITE_TIME_FRAMES[frameIndex] ?? SATELLITE_TIME_FRAMES[3];

  return (
    <div
      data-testid="weather-satellite-panel"
      className="mt-3 pt-3 border-t border-[#CBC4B6]"
    >
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#8B1E24]">
            <Satellite className="w-3.5 h-3.5" aria-hidden="true" />
            {labels.sectionKicker}
          </span>
          <span aria-hidden="true" className="text-[#9A9184]">
            ·
          </span>
          <span className="font-serif text-xs font-semibold text-[#2E2A24]">
            {labels.sectionTitle}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            data-testid="weather-satellite-source"
            className="font-mono text-[10.5px] text-[#5C554B]"
          >
            {liveMode === 'live'
              ? `${labels.sourceLiveLabel}${lastLiveTime ? ` · ${lastLiveTime}` : ''}`
              : labels.sourceEditorialLabel}
          </span>
          <button
            type="button"
            onClick={handleFetchLiveWeather}
            disabled={liveMode === 'loading'}
            data-testid="weather-live-refresh-btn"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#161412] bg-[#F8F5EE] hover:bg-[#161412] hover:text-[#F8F5EE] text-[#161412] font-sans text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-60"
          >
            <RefreshCw
              className={`w-3 h-3 ${liveMode === 'loading' ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            {liveMode === 'loading' ? labels.liveLoadingLabel : labels.liveRefreshLabel}
          </button>
        </div>
      </div>

      {/* 5-Hub Quick Selector Bar */}
      <div
        role="tablist"
        aria-label={labels.alertsHeading}
        className="flex flex-wrap items-center gap-1.5 mb-3"
      >
        {resolvedHubs.map((entry) => {
          const isSelected = entry.hub.id === activeHubEntry.hub.id;
          return (
            <button
              key={entry.hub.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={`weather-hub-tab-${entry.hub.id}`}
              onClick={() => handleSelectHub(entry.hub.id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 border font-sans text-xs font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#161412] text-[#F8F5EE] border-[#161412]'
                  : 'bg-[#F8F5EE] text-[#161412] border-[#CBC4B6] hover:border-[#161412]'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: severityDotColor(entry.severity) }}
                aria-hidden="true"
              />
              <span>{entry.hub.names[lang]}</span>
              <span
                className={`font-mono text-[10px] tabular-nums ${
                  isSelected ? 'text-[#DCD6CA]' : 'text-[#6E665B]'
                }`}
              >
                {entry.tempC}°C
              </span>
            </button>
          );
        })}
      </div>

      {liveMode === 'error' && (
        <p
          role="status"
          className="mb-2.5 px-2.5 py-1.5 border border-[#C9A060] bg-[#FAF3E3] font-serif text-xs text-[#5E3A08]"
        >
          {labels.liveErrorLabel}
        </p>
      )}

      {/* Main 2-column Broadsheet Satellite + Alerts Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        {/* Left: Interactive Satellite Cloud Map */}
        <div className="lg:col-span-6 flex flex-col border border-[#CBC4B6] bg-[#0E1A26] text-[#E9EEF2]">
          {/* Layer toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-[#2A3F52] bg-[#0F1B26]">
            <div className="flex flex-wrap items-center gap-1" role="group" aria-label={labels.sectionKicker}>
              {SATELLITE_LAYERS.map((layer) => {
                const isActive = activeLayer === layer;
                const layerLabel =
                  layer === 'clouds'
                    ? labels.layerCloudsLabel
                    : layer === 'precip'
                      ? labels.layerPrecipLabel
                      : labels.layerWindLabel;
                return (
                  <button
                    key={layer}
                    type="button"
                    aria-pressed={isActive}
                    data-testid={`satellite-layer-${layer}`}
                    onClick={() => setActiveLayer(layer)}
                    className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-sans font-semibold border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#8B1E24] text-[#F8F5EE] border-[#A83239]'
                        : 'bg-[#172838] text-[#C8D4DF] border-[#2C4459] hover:border-[#6A8BA6]'
                    }`}
                  >
                    {layer === 'clouds' && <Cloud className="w-3 h-3" aria-hidden="true" />}
                    {layer === 'precip' && <CloudRain className="w-3 h-3" aria-hidden="true" />}
                    {layer === 'wind' && <Wind className="w-3 h-3" aria-hidden="true" />}
                    {layerLabel}
                  </button>
                );
              })}
            </div>
            <span
              data-testid="satellite-frame-badge"
              className="font-mono text-[11px] font-semibold text-[#F4D58D] tabular-nums"
            >
              {activeFrame.labels[lang]}
            </span>
          </div>

          {/* Interactive SVG Satellite Viewport */}
          <div className="relative flex-1 min-h-[300px] sm:min-h-[340px] flex items-center justify-center overflow-hidden p-2">
            {liveOverlayTiles.length > 0 && (
              <span className="absolute top-2 left-2 z-10 px-1.5 py-0.5 bg-[#0F1B26]/85 border border-[#4E7B9C] font-mono text-[10px] text-[#B8DDF8]">
                {labels.liveTileBadge}
              </span>
            )}

            <svg
              viewBox={SATELLITE_MAP_VIEWBOX}
              role="img"
              aria-label={labels.mapAriaLabel}
              data-testid="weather-satellite-svg"
              data-layer={activeLayer}
              data-frame={frameIndex}
              className="w-full max-w-[330px] h-auto max-h-[355px] select-none"
            >
              <defs>
                <filter id="sat-cloud-blur" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="7" />
                </filter>
                <filter id="sat-storm-blur" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="4" />
                </filter>
                <radialGradient id="sat-ocean-bg" cx="50%" cy="55%" r="70%">
                  <stop offset="0%" stopColor="#1B3246" />
                  <stop offset="100%" stopColor="#0E1A26" />
                </radialGradient>
              </defs>

              {/* Ocean & Lat/Lon Graticule */}
              <rect x="0" y="0" width="380" height="560" fill="url(#sat-ocean-bg)" />
              {[100, 200, 300, 400, 500].map((y) => (
                <line
                  key={`lat-${y}`}
                  x1="0"
                  y1={y}
                  x2="380"
                  y2={y}
                  stroke="#2B465E"
                  strokeWidth="0.6"
                  strokeDasharray="3 4"
                />
              ))}
              {[90, 180, 270].map((x) => (
                <line
                  key={`lon-${x}`}
                  x1={x}
                  y1="0"
                  x2={x}
                  y2="560"
                  stroke="#2B465E"
                  strokeWidth="0.6"
                  strokeDasharray="3 4"
                />
              ))}

              {/* Optional Live RainViewer IR/Radar tiles (rendered ONLY after user clicks live refresh) */}
              {liveOverlayTiles.length > 0 && (
                <g opacity={activeLayer === 'precip' ? 0.65 : 0.45}>
                  {liveOverlayTiles.map((tile) => (
                    <image
                      key={tile.key}
                      href={tile.url}
                      x={tile.col * 190}
                      y={tile.row * 280}
                      width="190"
                      height="280"
                      preserveAspectRatio="none"
                    />
                  ))}
                </g>
              )}

              {/* Thailand Mainland & Islands */}
              <path
                d={SATELLITE_MAINLAND_PATH}
                fill="#243742"
                stroke="#6C8AA0"
                strokeWidth="1.2"
              />
              <path
                d={SATELLITE_ISLAND_PATHS.phuket}
                fill="#2C424F"
                stroke="#7EA0B7"
                strokeWidth="1"
              />
              <path
                d={SATELLITE_ISLAND_PATHS['koh-samui']}
                fill="#2C424F"
                stroke="#7EA0B7"
                strokeWidth="1"
              />
              <path
                d={SATELLITE_ISLAND_PATHS['koh-chang']}
                fill="#2C424F"
                stroke="#7EA0B7"
                strokeWidth="1"
              />

              {/* Animated Satellite Cloud & Precipitation Layer */}
              <g data-testid="satellite-cloud-layer">
                {cloudCells.map((cell) => {
                  const isPrecip = activeLayer === 'precip';
                  let fill = '#E6EEF5';
                  if (isPrecip) {
                    fill =
                      cell.rainIntensity === 'heavy'
                        ? '#E53E3E'
                        : cell.rainIntensity === 'moderate'
                          ? '#F6AD55'
                          : '#4FD1C5';
                  } else if (cell.kind === 'storm') {
                    fill = '#FBD38D';
                  } else if (cell.kind === 'dense') {
                    fill = '#DCE8F2';
                  } else {
                    fill = '#A9C3D8';
                  }

                  return (
                    <ellipse
                      key={cell.id}
                      cx={cell.cx}
                      cy={cell.cy}
                      rx={cell.rx}
                      ry={cell.ry}
                      transform={`rotate(${cell.rotation} ${cell.cx} ${cell.cy})`}
                      fill={fill}
                      fillOpacity={cell.opacity}
                      filter={cell.kind === 'storm' ? 'url(#sat-storm-blur)' : 'url(#sat-cloud-blur)'}
                    />
                  );
                })}
              </g>

              {/* Wind & Wave Streamlines (prominent in Wind layer, subtle hint otherwise) */}
              {activeLayer === 'wind' && (
                <g data-testid="satellite-wind-layer" stroke="#7AD7F0" fill="none" strokeLinecap="round">
                  {[
                    { d: 'M 294 114 Q 214 128 140 100', label: 'NE Cold' },
                    { d: 'M 300 185 Q 245 215 182 248', label: 'NE 25 km/h' },
                    { d: 'M 310 268 Q 258 292 206 318', label: '1.9 m' },
                    { d: 'M 282 355 Q 222 380 158 402', label: '2–4 m!' },
                    { d: 'M 264 432 Q 195 450 118 458', label: '1.4 m' },
                  ].map((stream, i) => (
                    <g key={`stream-${i}`}>
                      <path
                        d={stream.d}
                        strokeWidth={i === 3 ? '2.4' : '1.6'}
                        stroke={i === 3 ? '#F6AD55' : '#7AD7F0'}
                        strokeDasharray="6 4"
                      />
                    </g>
                  ))}
                  <text x="232" y="420" fill="#FBD38D" fontSize="10" fontFamily="monospace" fontWeight="700">
                    2–4 m ↑
                  </text>
                  <text x="195" y="302" fill="#90CDF4" fontSize="9.5" fontFamily="monospace">
                    0.6–0.8 m
                  </text>
                  <text x="52" y="476" fill="#90CDF4" fontSize="9.5" fontFamily="monospace">
                    0.8 m
                  </text>
                </g>
              )}

              {/* Sea Water Labels */}
              <text
                x="198"
                y="354"
                fill="#7D9BB3"
                fontSize="9"
                fontFamily="serif"
                fontStyle="italic"
                letterSpacing="1"
              >
                GULF OF THAILAND
              </text>
              <text
                x="24"
                y="418"
                fill="#7D9BB3"
                fontSize="8.5"
                fontFamily="serif"
                fontStyle="italic"
                letterSpacing="0.8"
              >
                ANDAMAN
              </text>

              {/* Clickable 5-Hub Pins */}
              {resolvedHubs.map((entry) => {
                const { hub, severity } = entry;
                const isSelected = hub.id === activeHubEntry.hub.id;
                const dotColor = severityDotColor(severity);
                return (
                  <g
                    key={hub.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${hub.names[lang]}: ${labels.severityLabels[severity]}`}
                    data-testid={`satellite-pin-${hub.id}`}
                    onClick={() => handleSelectHub(hub.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectHub(hub.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    {(severity === 'warning' || severity === 'severe') && (
                      <circle
                        cx={hub.mapX}
                        cy={hub.mapY}
                        r={isSelected ? 16 : 13}
                        fill={dotColor}
                        fillOpacity="0.28"
                        stroke={dotColor}
                        strokeWidth="1.2"
                      />
                    )}
                    {isSelected && (
                      <circle
                        cx={hub.mapX}
                        cy={hub.mapY}
                        r="11"
                        fill="none"
                        stroke="#F8F5EE"
                        strokeWidth="1.6"
                        strokeDasharray="3 2"
                      />
                    )}
                    <circle
                      cx={hub.mapX}
                      cy={hub.mapY}
                      r={isSelected ? 6 : 5}
                      fill={dotColor}
                      stroke="#F8F5EE"
                      strokeWidth="1.8"
                    />
                    <text
                      x={hub.mapX + hub.labelDx}
                      y={hub.mapY + hub.labelDy}
                      textAnchor={hub.labelAnchor}
                      fill="#F8F5EE"
                      fontSize={isSelected ? '11.5' : '10.5'}
                      fontWeight={isSelected ? '700' : '600'}
                      fontFamily="sans-serif"
                      style={{ paintOrder: 'stroke', stroke: '#0E1A26', strokeWidth: '3px' }}
                    >
                      {hub.names[lang]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Time-Lapse Controls & Legend */}
          <div className="px-3 py-2 border-t border-[#2A3F52] bg-[#0F1B26] space-y-2">
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                data-testid="satellite-play-btn"
                aria-label={isPlaying ? labels.pauseLabel : labels.playLabel}
                className="inline-flex items-center gap-1 px-2 py-1 border border-[#4E6B84] bg-[#182B3B] hover:bg-[#233E54] text-[#F8F5EE] font-sans text-[11px] font-semibold cursor-pointer shrink-0"
              >
                {isPlaying ? (
                  <Pause className="w-3 h-3" aria-hidden="true" />
                ) : (
                  <Play className="w-3 h-3" aria-hidden="true" />
                )}
                <span>{isPlaying ? labels.pauseLabel : labels.playLabel}</span>
              </button>

              <div className="flex-1 grid grid-cols-6 gap-1 min-w-[240px]" role="group" aria-label={labels.timelineLabel}>
                {SATELLITE_TIME_FRAMES.map((frame) => {
                  const isCurrent = frame.index === frameIndex;
                  return (
                    <button
                      key={frame.index}
                      type="button"
                      data-testid={`satellite-frame-${frame.index}`}
                      onClick={() => {
                        setIsPlaying(false);
                        setFrameIndex(frame.index);
                      }}
                      className={`py-1 px-0.5 text-center font-mono text-[10px] whitespace-nowrap border transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#F4D58D] text-[#161412] border-[#F4D58D] font-bold'
                          : 'bg-[#162736] text-[#B8C7D4] border-[#294054] hover:border-[#6A8BA6]'
                      }`}
                    >
                      {frame.labels[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-sans text-[#B4C5D4]">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2 rounded-sm bg-[#A9C3D8]/70 inline-block" aria-hidden="true" />
                {labels.legendThinCloud}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2 rounded-sm bg-[#DCE8F2] inline-block" aria-hidden="true" />
                {labels.legendDenseCloud}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2 rounded-sm bg-[#E53E3E] inline-block" aria-hidden="true" />
                {labels.legendStormCore}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Live Severe Weather Warnings Desk for the 5 Hubs */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-2.5">
          {/* Active Warning Summary Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border border-[#CBC4B6] bg-[#EFECE3]">
            <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-[#161412]">
              <ShieldAlert className="w-3.5 h-3.5 text-[#8B1E24]" aria-hidden="true" />
              {labels.alertsHeading}
            </span>
            <span
              data-testid="weather-alert-summary"
              className="font-mono text-[11px] font-semibold text-[#524B42]"
            >
              {labels.allHubsSummaryLabel(
                alertSummary.warnings,
                alertSummary.advisories,
                alertSummary.calm
              )}
            </span>
          </div>

          {/* Selected Hub Detailed Alert Card */}
          <div
            data-testid="weather-hub-detail-card"
            data-hub-id={activeHubEntry.hub.id}
            className={`border border-[#CBC4B6] bg-[#F8F5EE] p-3 ${severityBorderAccent(activeHubEntry.severity)}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#DDD7C9]">
              <div className="flex items-center gap-2">
                <h3 className="font-display text-base font-bold text-[#161412] m-0">
                  {activeHubEntry.hub.names[lang]}
                </h3>
                <span
                  data-testid="weather-hub-severity-badge"
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 border font-sans text-[10px] font-bold uppercase tracking-[0.08em] ${severityBadgeClasses(
                    activeHubEntry.severity
                  )}`}
                >
                  {(activeHubEntry.severity === 'warning' ||
                    activeHubEntry.severity === 'severe') && (
                    <AlertTriangle className="w-2.5 h-2.5" aria-hidden="true" />
                  )}
                  {labels.severityLabels[activeHubEntry.severity]}
                </span>
              </div>
              <span className="font-mono text-sm font-bold text-[#161412] tabular-nums">
                {activeHubEntry.tempC}°C
              </span>
            </div>

            <p className="font-serif text-xs font-bold text-[#161412] leading-snug">
              {activeHubEntry.alertTitle}
            </p>
            <p className="font-serif text-xs text-[#464038] leading-relaxed mt-1">
              {activeHubEntry.alertDetail}
            </p>

            {/* 4-Metric Telemetry Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#D6D0C4] border border-[#D6D0C4] mt-2.5">
              <div className="bg-[#F2EFE7] px-2 py-1.5">
                <div className="font-sans text-[10px] uppercase tracking-[0.06em] text-[#6E665B]">
                  {labels.metricCloud}
                </div>
                <div className="font-mono text-xs font-bold text-[#161412] tabular-nums mt-0.5">
                  {activeHubEntry.cloudPct}%
                </div>
              </div>
              <div className="bg-[#F2EFE7] px-2 py-1.5">
                <div className="font-sans text-[10px] uppercase tracking-[0.06em] text-[#6E665B]">
                  {labels.metricWind}
                </div>
                <div className="font-mono text-xs font-bold text-[#161412] tabular-nums mt-0.5">
                  {activeHubEntry.windKmh}/{activeHubEntry.gustKmh} km/h
                </div>
              </div>
              <div className="bg-[#F2EFE7] px-2 py-1.5">
                <div className="font-sans text-[10px] uppercase tracking-[0.06em] text-[#6E665B]">
                  {labels.metricRain}
                </div>
                <div className="font-mono text-xs font-bold text-[#161412] tabular-nums mt-0.5">
                  {activeHubEntry.rainPct}% · {activeHubEntry.rainMm} mm
                </div>
              </div>
              <div className="bg-[#F2EFE7] px-2 py-1.5">
                <div className="font-sans text-[10px] uppercase tracking-[0.06em] text-[#6E665B] inline-flex items-center gap-1">
                  <Waves className="w-2.5 h-2.5" aria-hidden="true" />
                  {labels.metricWaves}
                </div>
                <div className="font-mono text-xs font-bold text-[#161412] tabular-nums mt-0.5">
                  {activeHubEntry.waveM !== null
                    ? `${activeHubEntry.waveM.toFixed(1)} m`
                    : labels.metricNoWaves}
                </div>
              </div>
            </div>

            {/* Actionable Safety Guidance */}
            <div className="mt-2.5 pt-2 border-t border-[#DDD7C9] flex flex-col gap-1.5">
              <p className="font-serif text-[11.5px] text-[#3A352E] leading-snug">
                <strong className="font-sans uppercase tracking-[0.06em] text-[10px] text-[#8B1E24] mr-1.5">
                  {labels.safetyHeading}:
                </strong>
                {activeHubEntry.safetyTip}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <a
                  href={`#${activeHubEntry.hub.rubricId}`}
                  onClick={(e) => {
                    if (onJumpToRubric) {
                      e.preventDefault();
                      onJumpToRubric(activeHubEntry.hub.rubricId);
                    }
                  }}
                  className="font-sans text-[11px] font-bold text-[#8B1E24] hover:underline underline-offset-2"
                >
                  {labels.jumpToRubricLabel(activeHubEntry.hub.names[lang])}
                </a>
                <span className="font-mono text-[10.5px] text-[#5C554B]">
                  {labels.tmdHotlineLabel}
                </span>
              </div>
            </div>
          </div>

          {/* All 5 Hubs Compact Comparison List */}
          <div className="border border-[#CBC4B6] bg-[#F8F5EE] divide-y divide-[#DDD7C9]">
            {resolvedHubs.map((entry) => {
              const isSelected = entry.hub.id === activeHubEntry.hub.id;
              return (
                <button
                  key={entry.hub.id}
                  type="button"
                  onClick={() => handleSelectHub(entry.hub.id)}
                  data-testid={`weather-hub-row-${entry.hub.id}`}
                  className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#EFECE3]' : 'hover:bg-[#F2EFE7]'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: severityDotColor(entry.severity) }}
                      aria-hidden="true"
                    />
                    <span className="font-serif font-bold text-xs text-[#161412] shrink-0">
                      {entry.hub.names[lang]}
                    </span>
                    <span className="font-serif text-[11px] text-[#5C554B] truncate">
                      {entry.alertTitle}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {entry.waveM !== null && (
                      <span className="font-mono text-[10px] text-[#5C554B] tabular-nums hidden sm:inline">
                        ≈ {entry.waveM.toFixed(1)} m
                      </span>
                    )}
                    <span
                      className={`px-1.5 py-0.5 font-sans text-[9.5px] font-bold uppercase tracking-[0.06em] border ${severityBadgeClasses(
                        entry.severity
                      )}`}
                    >
                      {labels.severityLabels[entry.severity]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <p className="font-sans text-[10px] text-[#6E665B] leading-tight">
            {labels.liveConsentHint}
          </p>
        </div>
      </div>

      <HourlyRainWindPreview
        lang={lang}
        selectedCity={hourlyCity}
        onSelectCity={setHourlyCity}
        liveSeries={liveHourly}
        isLive={liveMode === 'live'}
      />
    </div>
  );
}
