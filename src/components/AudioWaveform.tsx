import { useMemo, type CSSProperties } from 'react';
import {
  MINI_WAVEFORM_BAR_COUNT,
  WAVEFORM_BAR_COUNT,
  buildWaveformBars,
  computeEffectiveWaveDurationMs,
} from '../utils/audioBriefing';

export type WaveformVisualState = 'idle' | 'playing' | 'paused';

interface AudioWaveformProps {
  trackId: string;
  state: WaveformVisualState;
  rate: number;
  progressRatio?: number;
  variant?: 'full' | 'mini' | 'card';
  ariaLabel?: string;
  testId?: string;
}

export function AudioWaveform({
  trackId,
  state,
  rate,
  progressRatio = 0,
  variant = 'full',
  ariaLabel,
  testId,
}: AudioWaveformProps) {
  const barCount =
    variant === 'mini' ? MINI_WAVEFORM_BAR_COUNT : variant === 'card' ? 4 : WAVEFORM_BAR_COUNT;

  const bars = useMemo(() => buildWaveformBars(trackId, barCount), [trackId, barCount]);

  const elapsedBars =
    state === 'idle'
      ? 0
      : Math.max(1, Math.min(barCount, Math.round(Math.max(0, Math.min(1, progressRatio)) * barCount)));

  const containerClass =
    variant === 'mini'
      ? 'ta-waveform-mini'
      : variant === 'card'
        ? 'ta-waveform-card-eq'
        : 'ta-waveform flex-1 min-w-[140px]';

  const barClass =
    variant === 'mini'
      ? 'ta-waveform-mini-bar'
      : variant === 'card'
        ? 'ta-waveform-card-eq-bar'
        : 'ta-waveform-bar';

  return (
    <div
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : 'true'}
      data-testid={testId}
      data-wave-state={state}
      data-wave-rate={String(rate)}
      data-wave-bars={String(barCount)}
      className={containerClass}
    >
      {bars.map((bar, idx) => {
        const effectiveDuration = computeEffectiveWaveDurationMs(bar.durationMs, rate);
        const midScale = Math.round(((bar.minScale + bar.maxScale) / 2) * 100) / 100;
        const barStyle = {
          ['--ta-wave-base' as string]: String(bar.baseScale),
          ['--ta-wave-min' as string]: String(bar.minScale),
          ['--ta-wave-mid' as string]: String(midScale),
          ['--ta-wave-max' as string]: String(bar.maxScale),
          ['--ta-wave-dur' as string]: `${effectiveDuration}ms`,
          ['--ta-wave-delay' as string]: `${bar.delayMs}ms`,
        } as CSSProperties;

        const isElapsed = variant === 'full' && idx < elapsedBars;

        return (
          <span
            key={bar.index}
            className={`${barClass}${isElapsed ? ' is-elapsed' : ''}`}
            style={barStyle}
          />
        );
      })}
    </div>
  );
}
