import { describe, expect, it } from 'vitest';
import { BASE_CHUNK_LABEL, BASE_CHUNK_VALUE, STEP_SEQUENCE, formatMoney } from '../lib/structure';

describe('structure sequence', () => {
  it('provides five milestone steps', () => {
    expect(STEP_SEQUENCE).toHaveLength(5);
    expect(STEP_SEQUENCE.map((step) => step.id)).toEqual(['100k', '1m', '10m', '100m', '1b']);
  });

  it('scales chunk counts and totals by powers of ten', () => {
    STEP_SEQUENCE.forEach((step, index) => {
      const expectedChunks = Math.pow(10, index);
      expect(step.chunkCount).toBe(expectedChunks);
      expect(step.totalValue).toBe(BASE_CHUNK_VALUE * expectedChunks);
      expect(step.milestone).toBe(formatMoney(step.totalValue));
    });
  });

  it('renders the original $100,000 entry correctly', () => {
    const first = STEP_SEQUENCE[0];
    expect(first.content).toBe(BASE_CHUNK_LABEL);
    expect((first.content.match(/\$100,000/g) ?? []).length).toBe(1);
    expect(first.blankLineSeparators).toBe(0);
  });

  it('expands to one billion dollars by repetition', () => {
    const finalStep = STEP_SEQUENCE.at(-1);
    expect(finalStep).toBeDefined();
    if (!finalStep) return;

    const occurrences = finalStep.content.match(/\$100,000/g)?.length ?? 0;
    expect(occurrences).toBe(10_000);
    expect(finalStep.totalValue).toBe(1_000_000_000);
    expect(finalStep.blankLineSeparators).toBeGreaterThan(0);
  });
});
