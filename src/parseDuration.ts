// parseDuration: parse a human-readable duration string into milliseconds.
// Implement this so every test in test/parseDuration.test.ts passes. Do NOT modify the tests.
// Units: ms, s, m, h, d (1s=1000ms,1m=60s,1h=60m,1d=24h). One or more <number><unit> parts
// (e.g. "1h30m"). Numbers may be decimal ("1.5h"). Trim leading/trailing whitespace.
// Throw on invalid input (empty, whitespace-only, missing unit, unknown unit, garbage).
const UNIT_MS: Record<string, number> = {
  ms: 1,
  s: 1000,
  m: 60000,
  h: 3600000,
  d: 86400000,
};

const SEGMENT_RE = /(\d+(?:\.\d+)?)(ms|s|m|h|d)/g;
const STRICT_RE = /^(?:(?:\d+(?:\.\d+)?)(?:ms|s|m|h|d))+$/;

export function parseDuration(input: string): number {
  const trimmed = input.trim();
  if (!STRICT_RE.test(trimmed)) {
    throw new Error(`Invalid duration: "${input}"`);
  }

  let total = 0;
  for (const match of trimmed.matchAll(SEGMENT_RE)) {
    const value = Number(match[1]);
    const unit = match[2];
    total += value * UNIT_MS[unit];
  }
  return total;
}
