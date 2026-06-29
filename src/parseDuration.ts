// parseDuration: parse a human-readable duration string into milliseconds.
// Implement this so every test in test/parseDuration.test.ts passes. Do NOT modify the tests.
// Units: ms, s, m, h, d (1s=1000ms,1m=60s,1h=60m,1d=24h). One or more <number><unit> parts
// (e.g. "1h30m"). Numbers may be decimal ("1.5h"). Trim leading/trailing whitespace.
// Throw on invalid input (empty, whitespace-only, missing unit, unknown unit, garbage).
const UNITS: Record<string, number> = {
  ms: 1,
  s: 1000,
  m: 60_000,
  h: 3_600_000,
  d: 86_400_000,
};

const TOKEN = /(\d+(?:\.\d+)?)(ms|s|m|h|d)/g;

export function parseDuration(input: string): number {
  const text = input.trim();
  if (text.length === 0) {
    throw new Error("invalid duration");
  }

  let total = 0;
  let last = 0;
  let match: RegExpExecArray | null;

  TOKEN.lastIndex = 0;
  while ((match = TOKEN.exec(text)) !== null) {
    if (match.index !== last) {
      throw new Error("invalid duration");
    }
    total += Number(match[1]) * UNITS[match[2]];
    last = match.index + match[0].length;
  }

  if (last !== text.length) {
    throw new Error("invalid duration");
  }

  return total;
}
