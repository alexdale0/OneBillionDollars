import { useEffect, useMemo, useState } from 'react';
import {
  BASE_CHUNK_LABEL,
  BASE_CHUNK_VALUE,
  STEP_SEQUENCE,
  formatMoney
} from './lib/structure';

const STEPS = STEP_SEQUENCE;
const PREVIEW_HEIGHT = 520;
const BASE_LINE_HEIGHT = 20;
const EDITING_THRESHOLD = 0.999;
const BILLION = 1_000_000_000;

const App = () => {
  const [stepIndex, setStepIndex] = useState(0);
  const [note, setNote] = useState(STEPS[0].content);
  const [zoomScale, setZoomScale] = useState(1);

  const currentStep = STEPS[stepIndex];

  useEffect(() => {
    setNote(STEPS[stepIndex].content);
    setZoomScale(1);
  }, [stepIndex]);

  const lineCount = useMemo(() => (note.length === 0 ? 0 : note.split('\n').length), [note]);
  const estimatedHeight = lineCount * BASE_LINE_HEIGHT;

  const fitScale = useMemo(() => {
    if (estimatedHeight <= 0) {
      return 1;
    }
    const fit = PREVIEW_HEIGHT / estimatedHeight;
    if (fit >= 1) {
      return 1;
    }
    return Math.max(fit, 0.02);
  }, [estimatedHeight]);

  const clampedZoom = useMemo(() => {
    if (fitScale >= 1) {
      return 1;
    }
    return Math.min(1, Math.max(fitScale, zoomScale));
  }, [fitScale, zoomScale]);

  const isScaled = clampedZoom < EDITING_THRESHOLD;
  const zoomPercent = Math.round(clampedZoom * 1000) / 10;

  const chunkOccurrences = useMemo(() => {
    if (note.length === 0) {
      return 0;
    }
    let count = 0;
    let offset = 0;
    const needleLength = BASE_CHUNK_LABEL.length;
    while (true) {
      const nextIndex = note.indexOf(BASE_CHUNK_LABEL, offset);
      if (nextIndex === -1) {
        break;
      }
      count += 1;
      offset = nextIndex + needleLength;
    }
    return count;
  }, [note]);

  const totalValue = chunkOccurrences * BASE_CHUNK_VALUE;
  const targetTotal = currentStep.totalValue || BILLION;
  const percentOfTarget = targetTotal > 0 ? totalValue / targetTotal : 0;
  const totalPercentLabel = `${(percentOfTarget * 100).toFixed(2)}%`;

  const handleZoomChange = (value: number) => {
    if (!Number.isFinite(value)) {
      return;
    }
    const snappedValue = value >= 0.995 ? 1 : value;
    if (fitScale >= 1) {
      setZoomScale(1);
      return;
    }
    const next = Math.min(1, Math.max(fitScale, snappedValue));
    setZoomScale(next);
  };

  return (
    <div className="min-h-screen bg-[#f8f5e8] text-[#1f2933]">
      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-4 px-4 py-8">
        <header className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-[#1f2933]">What $1 Billion Looks Like</h1>
        </header>

        <div className="flex flex-wrap gap-2" role="toolbar" aria-label="Milestone selector">
          {STEPS.map((step, index) => {
            const isActive = index === stepIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setStepIndex(index)}
                className={`rounded border px-3 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f2933] ${
                  isActive
                    ? 'border-[#1f2933] bg-white shadow-sm'
                    : 'border-[#dcd7c9] bg-[#fdfbf5] hover:border-[#cfc8b8]'
                }`}
                aria-pressed={isActive}
                data-testid={`step-button-${step.id}`}
              >
                Show {step.milestone}
              </button>
            );
          })}
          <label className="flex items-center gap-2 text-xs text-[#52606d]">
            <span>Zoom</span>
            <input
              type="range"
              min={fitScale}
              max={1}
              step="any"
              value={fitScale >= 1 ? 1 : clampedZoom}
              onChange={(event) => handleZoomChange(Number(event.target.value))}
              disabled={fitScale >= 1}
              className="h-2 w-32 appearance-none rounded bg-[#dcd7c9] accent-[#1f2933] disabled:opacity-40"
              data-testid="zoom-slider"
              aria-label="Zoom level"
            />
            <span className="min-w-[56px] text-right font-semibold text-[#1f2933]">{zoomPercent}%</span>
          </label>
        </div>

        <div
          className="flex flex-wrap items-center gap-3 text-sm"
          data-testid="step-summary"
          data-line-count={lineCount}
          data-zoom-scale={clampedZoom}
          data-total-value={totalValue.toString()}
          data-total-percent={percentOfTarget.toString()}
        >
          <span>{currentStep.chunkCount.toLocaleString()} copies of $100,000</span>
          <span className="ml-auto flex items-center gap-2 rounded bg-[#1f2933] px-3 py-1 text-xs font-semibold text-[#fdfbf5] shadow-sm">
            <span>Total</span>
            <span>{formatMoney(totalValue)}</span>
            <span className="text-[#e4d9c5]">({totalPercentLabel})</span>
          </span>
        </div>

        <div
          className="relative overflow-hidden rounded border border-[#dcd7c9] bg-white shadow-inner"
          style={{ height: PREVIEW_HEIGHT }}
          data-testid="zoom-preview"
          aria-label={`Notepad showing ${currentStep.milestone} (zoom ${zoomPercent}%)`}
        >
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            spellCheck={false}
            className="h-full w-full resize-none rounded border border-transparent bg-transparent p-4 font-mono text-sm leading-5 focus:outline-none focus:ring-2 focus:ring-[#1f2933]"
            style={{
              minHeight: PREVIEW_HEIGHT,
              height: isScaled ? PREVIEW_HEIGHT / clampedZoom : PREVIEW_HEIGHT,
              width: '100%',
              transform: isScaled ? `scale(${clampedZoom})` : undefined,
              transformOrigin: 'top left',
              lineHeight: `${BASE_LINE_HEIGHT}px`
            }}
            data-testid="notepad"
            data-step-id={currentStep.id}
            data-chunk-count={currentStep.chunkCount}
            data-zoom-scale={clampedZoom}
            data-total-value={totalValue.toString()}
            data-total-percent={percentOfTarget.toString()}
            aria-label={`Notepad showing ${currentStep.milestone}`}
          />
        </div>

        <footer className="mt-auto text-center text-xs text-[#52606d] opacity-40">Inspired by Reckful</footer>
      </div>
    </div>
  );
};

export default App;
