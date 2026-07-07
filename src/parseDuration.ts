// parseDuration: parse a human-readable duration string into milliseconds.
// Units: ms, s, m, h, d (1s=1000ms,1m=60s,1h=60m,1d=24h). One or more <number><unit> parts
// (e.g. "1h30m"). Numbers may be decimal ("1.5h"). Trim leading/trailing whitespace.
// Throw on invalid input (empty, whitespace-only, missing unit, unknown unit, garbage).
const UNIT_TO_MS: Record<string, number> = {
  ms: 1,
  s: 1000,
  m: 60_000,
  h: 3_600_000,
  d: 86_400_000,
}

const TOKEN = /(\d+(?:\.\d+)?)(ms|s|m|h|d)/g

export function parseDuration(input: string): number {
  const trimmed = input.trim()
  if (trimmed.length === 0) {
    throw new Error("parseDuration: empty input")
  }

  let total = 0
  let lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = TOKEN.exec(trimmed)) !== null) {
    if (match.index !== lastIndex) {
      throw new Error(`parseDuration: unexpected characters at position ${lastIndex}`)
    }
    const valueStr = match[1]
    const unit = match[2]
    if (valueStr === undefined || unit === undefined) {
      throw new Error("parseDuration: malformed token")
    }
    total += Number(valueStr) * UNIT_TO_MS[unit]
    lastIndex = TOKEN.lastIndex
  }

  if (lastIndex !== trimmed.length) {
    throw new Error(`parseDuration: invalid input "${trimmed}"`)
  }

  return total
}
