import { describe, it, expect } from 'vitest';
import { explainAvailability, fallback } from './mockLlm';

const input = {
  roomLabel: 'Room A101',
  start: 900,
  end: 960,
  available: true,
  reason: 'available'
};

describe('LLM Adapter', () => {
  it('generates a valid explanation', async () => {
    const result = await explainAvailability(input);
    expect(result).toContain('Room A101 is available');
  });

  it('rejects an empty room label', async () => {
    expect(await explainAvailability({
      ...input,
      roomLabel: ''
    })).toBe(fallback);
  });

  it('rejects a long room label', async () => {
    expect(await explainAvailability({
      ...input,
      roomLabel: 'A'.repeat(101)
    })).toBe(fallback);
  });

  it('rejects invalid time input', async () => {
    expect(await explainAvailability({
      ...input,
      start: NaN
    })).toBe(fallback);
  });

  it('handles an empty response', async () => {
    expect(await explainAvailability(input, 'empty'))
      .toBe(fallback);
  });

  it('handles a simulated timeout', async () => {
    expect(await explainAvailability(input, 'timeout'))
      .toBe(fallback);
  });

  it('handles a simulated API failure', async () => {
    expect(await explainAvailability(input, 'error'))
      .toBe(fallback);
  });
});