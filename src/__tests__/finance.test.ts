import { describe, expect, it } from 'vitest';
import { BASE_CHUNK_LABEL, BASE_CHUNK_VALUE, STEP_SEQUENCE, formatMoney } from '../lib/structure';

describe('step metadata integrity', () => {
  it('keeps metadata aligned with content', () => {
    STEP_SEQUENCE.forEach((step) => {
      expect(step.content.startsWith(BASE_CHUNK_LABEL)).toBe(true);
      expect(step.totalValue).toBe(BASE_CHUNK_VALUE * step.chunkCount);
      expect(step.milestone).toBe(formatMoney(step.totalValue));
    });
  });

  it('tracks blank line separators as grouping grows', () => {
    const separators = STEP_SEQUENCE.map((step) => step.blankLineSeparators);
    expect(separators).toEqual([0, 0, 0, 9, 99]);
  });

  it('counts chunk occurrences inside each string', () => {
    STEP_SEQUENCE.forEach((step, index) => {
      const occurrences = step.content.match(/\$100,000/g)?.length ?? 0;
      expect(occurrences).toBe(Math.pow(10, index));
    });
  });
});
