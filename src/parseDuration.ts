// parseDuration: parse a human-readable duration string into milliseconds.
// Implement this so every test in test/parseDuration.test.ts passes. Do NOT modify the tests.
// Units: ms, s, m, h, d (1s=1000ms,1m=60s,1h=60m,1d=24h). One or more <number><unit> parts
// (e.g. "1h30m"). Numbers may be decimal ("1.5h"). Trim leading/trailing whitespace.
// Throw on invalid input (empty, whitespace-only, missing unit, unknown unit, garbage).
export function parseDuration(input: string): number {
  const trimmed = input.trim();
  if (trimmed.length === 0) {
    throw new Error("parseDuration: input is empty");
  }
  const unitToMs: Record<string, number> = {
    ms: 1,
    s: 1000,
    m: 60_000,
    h: 3_600_000,
    d: 86_400_000,
  };
  const regex = /(\d+(?:\.\d+)?)(ms|s|m|h|d)/g;
  let total = 0;
  let matchCount = 0;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(trimmed)) !== null) {
    if (match.index !== lastIndex) {
      throw new Error(`parseDuration: invalid input "${input}"`);
    }
    total += parseFloat(match[1]) * unitToMs[match[2]];
    matchCount++;
    lastIndex = regex.lastIndex;
  }
  if (matchCount === 0 || lastIndex !== trimmed.length) {
    throw new Error(`parseDuration: invalid input "${input}"`);
  }
  return total;
}
