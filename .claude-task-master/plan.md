## Task List

I'll explore the codebase first to understand the structure, tests, and conventions.No CLAUDE.md at root. Let me read the key files.Let me check git state and remaining config.Exploration complete. All facts gathered: Bun 1.3.14, TS strict/ESM, stub at `src/parseDuration.ts:7`, 16 tests in `test/parseDuration.test.ts`, no CI workflow, target `main`, branch `bench/claudetm-t1-opus` not yet created.

---

# MASTER PLAN — parseDuration

## Big Picture

**Architecture:** Single pure function `parseDuration(input: string): number`. One source file, one export matching filename. No new modules, no deps. Strategy: trim → validate full string is `(<number><unit>)+` → sum each part × unit-multiplier (ms). Unit order critical: match `ms` before `m`.

**Dependencies:** None added. Bun 1.3.14 + `bun:test` (installed). TS strict/ESM/bundler/noEmit already configured. No package.json change.

**Testing:** Tests already exist (`test/parseDuration.test.ts`, 16 cases) — DO NOT modify. Verify via `bun test`. Covers: each unit, combined, decimals, zero, trim, 5 throw-cases.

**Integration:** Branch `bench/claudetm-t1-opus` off `main` → implement → `bun test` green → push → open PR to `main`. No CI workflow exists; PR check = local `bun test`.

## Contract (derived from tests)

| input | → | rule |
|---|---|---|
| `1000ms`→1000, `5s`→5000, `2m`→120000, `1h`→3600000, `1d`→86400000 | | ms=1, s=1e3, m=6e4, h=3.6e6, d=8.64e7 |
| `1h30m`→5400000, `1d2h3m4s`→93784000 | | sum multi-part |
| `1.5h`→5400000, `0.5s`→500, `0s`→0 | | decimals allowed |
| `  1h30m  `→5400000 | | trim outer ws |
| `""`,`"   "`,`100`,`5x`,`abc` | | throw |

## Tasks (PR 1 of 1)

### PR 1: Implement parseDuration — branch `bench/claudetm-t1-opus`

- [ ] `[coding]` Implement parseDuration; ms/s/m/h/d, multi-part, decimals, trim, throw on invalid
  - `src/parseDuration.ts:6-8` — replace `throw new Error("not implemented")` stub body
  - `src/parseDuration.ts` — `const UNITS = { ms:1, s:1000, m:60000, h:3600000, d:86400000 }`
  - `src/parseDuration.ts` — `const s = input.trim(); if (!s) throw new Error("empty")` (covers `""`/`"   "`)
  - `src/parseDuration.ts` — full-string guard: `/^(\d+(?:\.\d+)?(?:ms|s|m|h|d))+$/` test → else throw (covers `100`/`5x`/`abc`); `ms` listed before `m` in alternation
  - `src/parseDuration.ts` — iterate `s.matchAll(/(\d+(?:\.\d+)?)(ms|s|m|h|d)/g)`, sum `parseFloat(num)*UNITS[unit]`, return total
  - constraints: 2-space indent, double quotes, semicolons, strict TS, keep signature `(input: string): number`, do NOT touch test file

- [ ] `[general]` Verify all 16 tests green, then push branch + open PR to main
  - run `bun test test/parseDuration.test.ts` → expect 16 pass / 0 fail
  - `git checkout -b bench/claudetm-t1-opus` (off `main`), commit `src/parseDuration.ts` only
  - `git push -u origin bench/claudetm-t1-opus`; `gh pr create --base main --head bench/claudetm-t1-opus`
  - exclude `.claude-task-master/` from commit (untracked artifacts)

## Success Criteria

1. `bun test` → 16 pass, 0 fail.
2. `test/parseDuration.test.ts` unmodified (git diff shows only `src/parseDuration.ts`).
3. TS strict compiles clean (no type errors); style matches (2-space, double quotes, semicolons).
4. PR open from `bench/claudetm-t1-opus` → `main`, single-file diff.
5. No new dependencies in `package.json`.

PLANNING COMPLETE