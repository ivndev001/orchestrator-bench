// parseDuration: parse a human-readable duration string into milliseconds.
// Units: ms, s, m, h, d (1s=1000ms,1m=60s,1h=60m,1d=24h). One or more <number><unit> parts
// (e.g. "1h30m"). Numbers may be decimal ("1.5h"). Trim leading/trailing whitespace.
// Throw on invalid input (empty, whitespace-only, missing unit, unknown unit, garbage).

const UNIT_MS: Record<string, number> = {
  ms: 1,
  s: 1000,
  m: 60_000,
  h: 3_600_000,
  d: 86_400_000,
};

const PART_RE = /(\d+(?:\.\d+)?)(ms|s|m|h|d)/g;

export function parseDuration(input: string): number {
  const trimmed = input.trim();
  if (trimmed.length === 0) {
    throw new Error("parseDuration: empty or whitespace-only input");
  }

  let total = 0;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  PART_RE.lastIndex = 0;
  while ((match = PART_RE.exec(trimmed)) !== null) {
    if (match.index !== lastIndex) {
      throw new Error(
        `parseDuration: unexpected token "${trimmed.slice(lastIndex, match.index)}" at position ${lastIndex}`,
      );
    }
    const unitMs = UNIT_MS[match[2]];
    total += Number(match[1]) * unitMs;
    lastIndex = PART_RE.lastIndex;
  }

  if (lastIndex !== trimmed.length) {
    throw new Error(
      `parseDuration: unrecognized token "${trimmed.slice(lastIndex)}" at position ${lastIndex}`,
    );
  }

  return total;
}
