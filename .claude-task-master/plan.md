## Task List

# Master Plan: parseDuration implementation

## Big Picture

Single-file, single-function implementation. `src/parseDuration.ts` already has the stub; tests in `test/parseDuration.test.ts` are the spec (16 cases). No deps, no build step. Output: one PR on branch `bench/claudetm-zai-glm52`.

**Architecture:** pure function, regex-driven tokenizer with strict gap & coverage checks.
- Token regex: `/(\d+(?:\.\d+)?)(ms|s|m|h|d)/g` — alternation order matters (`ms` before `m`).
- Track `lastIndex` after each match; throw if `match.index !== lastIndex` (gap = garbage) or if final `lastIndex !== trimmed.length` (trailing/missing unit).
- Unit→ms map: `{ms:1, s:1000, m:60000, h:3600000, d:86400000}`.
- Trim input, throw on empty/whitespace-only. Strict-mode safe: null-check captured groups.

**Dependencies:** none (project has only `@types/bun`).

**Testing:** `bun test` — all 16 tests must pass. No test file edits.

**Integration:** single commit → push branch → `gh pr create`.

---

### PR 1: Implement parseDuration

- [x] `[coding]` Implement `parseDuration` body
  - `src/parseDuration.ts:6` — replace `throw new Error("not implemented")` with regex tokenizer + unit map + strict gap/coverage checks
  - Style: double quotes, no semicolons, 2-space indent, trailing commas, `.ts` import ext (n/a here)
  - Strict-mode: assert captured groups non-undefined before use
- [ ] `[debugging-qa]` Verify all 16 tests pass
  - Run: `bun test test/parseDuration.test.ts`
  - Run: `bun test` (full suite)
  - Read: `test/parseDuration.test.ts` — confirm 16 cases covered (ms/s/m/h/d, combined, whitespace, decimals, zero, 5 throw cases)
  - If any fail: fix `src/parseDuration.ts` only — never the test file
- [ ] `[quick]` Ship branch + PR
  - `git checkout -b bench/claudetm-zai-glm52`
  - `git add src/parseDuration.ts && git commit -m "Implement parseDuration"`
  - `git push -u origin bench/claudetm-zai-glm52`
  - `gh pr create --title "Implement parseDuration" --body "..."`

---

## Success Criteria

1. `bun test` exits 0 — all 16 tests in `test/parseDuration.test.ts` pass.
2. `test/parseDuration.test.ts` is byte-identical to original (not modified).
3. `src/parseDuration.ts` exports working `parseDuration`, strict-mode clean (`tsc`/bun typecheck via `bun test`).
4. Single PR opened from branch `bench/claudetm-zai-glm52`.
5. No new dependencies added to `package.json`.

PLANNING COMPLETE