# Coding Style

Bun + TypeScript project. Single function (`parseDuration`) in `src/`, tests in `test/`. No lint/format config present — follow the existing files.

## Workflow
- **Test-driven verification:** after any change to `src/`, run `bun test`. All tests in `test/` must pass before considering the work done.
- No test scripts defined in `package.json` — invoke `bun test` directly.
- **Do not modify test files** (`test/*.test.ts`); they are the spec. Fix the implementation, not the tests.

## Code Style
- **TypeScript strict mode** (`tsconfig.json`: `strict: true`, `noEmit: true`). No implicit `any`, no unchecked nulls.
- **ES Modules**: `"type": "module"`, `moduleResolution: "bundler"`. Imports use the explicit `.ts` extension (e.g. `import { parseDuration } from "../src/parseDuration.ts"`).
- **Formatting** (matching existing files): double quotes for strings, no semicolons, 2-space indentation, trailing commas in multi-line object/array literals.
- **Prefer pure, named exports** of small functions; keep one primary export per file.
- Throw on invalid input (don't return `NaN`/`undefined`) — the spec requires exceptions.

## Testing
- **Location:** `test/` directory (mirrors `src/` filenames, e.g. `src/parseDuration.ts` ↔ `test/parseDuration.test.ts`).
- **Naming:** `<name>.test.ts`.
- **Runner:** Bun's built-in test framework — import from `"bun:test"`: `import { describe, expect, test } from "bun:test";`.
- **Run command:**
  ```bash
  bun test                      # all tests
  bun test test/parseDuration.test.ts   # single file
  ```
- **Pattern:** group with `describe(name, () => { test("case", () => expect(...).toBe(...)) })`. One-liner tests are fine for simple assertions. Use `expect(() => fn(...)).toThrow()` for error cases.
- **Example file:** `test/parseDuration.test.ts` — copy its structure for any new test files.

## Project-Specific
- This is `orchestrator-bench`, a focused benchmark task. Keep the surface area minimal — don't add dependencies, build steps, or framework code beyond what's needed.
- Units convention for durations: `ms`, `s`, `m`, `h`, `d`; conversions `1s=1000ms`, `1m=60s`, `1h=60m`, `1d=24h`. Decimal values are allowed (e.g. `"1.5h"`). Trim leading/trailing whitespace before parsing.
- `node_modules/` is the only gitignored path; no other artifacts are tracked.
- `package.json` is `private: true` with only `@types/bun` as a devDependency — no production deps, no scripts to extend.