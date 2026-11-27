
export interface ExplanationInput {
  roomLabel: string;
  start: number;
  end: number;
  available: boolean;
  reason: string;
}

export const fallback =
  'Explanation is unavailable. Please refer to the original availability result.';

const reasons: Record<string, string> = {
  'invalid-input': 'The entered time values are invalid.',
  'out-of-range': 'The selected time is outside the allowed range.',
  'invalid-order': 'The start time must be earlier than the end time.',
  'past-time': 'The selected start time has already passed or is the current time.',
  'too-long': 'The requested interval exceeds 120 minutes.',
  'room-blocked': 'The room is currently blocked.',
  'overlap': 'The selected time overlaps an existing booking.'
};

export async function explainAvailability(
  input: ExplanationInput,
  mode: 'normal' | 'empty' | 'timeout' | 'error' = 'normal'
): Promise<string> {
  if (
    typeof input.roomLabel !== 'string' ||
    !input.roomLabel.trim() ||
    input.roomLabel.length > 100 ||
    !Number.isFinite(input.start) ||
    !Number.isFinite(input.end) ||
    typeof input.available !== 'boolean' ||
    (input.available
      ? input.reason !== 'available' ||
        input.start < 0 ||
        input.end > 1440 ||
        input.start >= input.end
      : !Object.hasOwnProperty.call(reasons, input.reason))
  ) {
    return fallback;
  }

  try {
    if (mode === 'timeout' || mode === 'error') {
      throw new Error('Simulated failure');
    }

    const response = mode === 'empty'
      ? ''
      : input.available
        ? `${input.roomLabel} is available for the selected time (${input.start}–${input.end} minutes after midnight). No booking conflict was detected.`
        : reasons[input.reason];

    if (
      !response.trim() ||
      response.length > 300 ||
      response.split(/[.!?]+/).filter(s => s.trim()).length > 2
    ) {
      return fallback;
    }

    return response;
  } catch {
    return fallback;
  }
}
