// parseDuration: parse a human-readable duration string into milliseconds.
// Implement this so every test in test/parseDuration.test.ts passes. Do NOT modify the tests.
// Units: ms, s, m, h, d (1s=1000ms,1m=60s,1h=60m,1d=24h). One or more <number><unit> parts
// (e.g. "1h30m"). Numbers may be decimal ("1.5h"). Trim leading/trailing whitespace.
// Throw on invalid input (empty, whitespace-only, missing unit, unknown unit, garbage).
export function parseDuration(input: string): number {
  const trimmed = (input ?? "").trim();
  if (!trimmed) {
    throw new Error("Invalid duration: input is empty or whitespace-only");
  }

  // Multi-char 'ms' must appear before 's' so it is matched first.
  const unitMultipliers: Record<string, number> = {
    ms: 1,
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };

  const parts = trimmed.match(/(\d+(?:\.\d+)?)(ms|s|m|h|d)/g);
  if (!parts || parts.length === 0) {
    throw new Error(`Invalid duration: "${input}"`);
  }

  // Ensure the matched parts cover the entire trimmed string (no gaps/garbage).
  const joined = parts.join("");
  if (joined !== trimmed) {
    throw new Error(`Invalid duration: "${input}"`);
  }

  let total = 0;
  for (const part of parts) {
    const match = part.match(/^(\d+(?:\.\d+)?)(ms|s|m|h|d)$/);
    if (!match) {
      throw new Error(`Invalid duration part: "${part}"`);
    }
    const value = parseFloat(match[1]);
    const unit = match[2];
    total += value * unitMultipliers[unit];
  }

  return total;
}
