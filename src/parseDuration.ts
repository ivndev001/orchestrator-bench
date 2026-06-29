// parseDuration: parse a human-readable duration string into milliseconds.
// Implement this so every test in test/parseDuration.test.ts passes. Do NOT modify the tests.
// Units: ms, s, m, h, d (1s=1000ms,1m=60s,1h=60m,1d=24h). One or more <number><unit> parts
// (e.g. "1h30m"). Numbers may be decimal ("1.5h"). Trim leading/trailing whitespace.
// Throw on invalid input (empty, whitespace-only, missing unit, unknown unit, garbage).
const UNITS: Record<string, number> = {
  ms: 1,
  s: 1000,
  m: 60000,
  h: 3600000,
  d: 86400000,
};

export function parseDuration(input: string): number {
  const s = input.trim();
  if (!s) throw new Error("empty");
  if (!/^(\d+(?:\.\d+)?(?:ms|s|m|h|d))+$/.test(s)) {
    throw new Error(`invalid duration: ${input}`);
  }
  let total = 0;
  for (const [, num, unit] of s.matchAll(/(\d+(?:\.\d+)?)(ms|s|m|h|d)/g)) {
    total += parseFloat(num) * UNITS[unit];
  }
  return total;
}
