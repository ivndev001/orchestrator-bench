# Coding Style

## Workflow
- **Runtime is Bun** (not Node). Verify every change with `bun test` before committing — all tests must pass.
- Implement against the existing tests; **never modify test files** — make them pass by writing source.
- Work on a feature branch (target branch is `main`). Branch name is specified per-task in `.claude-task-master/goal.txt`.

## Code Style
- TypeScript **strict mode**, ESM (`"type": "module"`, ESNext, bundler resolution, `noEmit`).
- **2-space indent, double quotes, semicolons.** No ESLint/Prettier config exists — match existing file style exactly.
- Relative imports use an **explicit `.ts` extension**: `import { parseDuration } from "../src/parseDuration.ts";`
- Prefer small, pure functions. `throw new Error(...)` on invalid input rather than returning sentinels.

## Testing
- **Location:** `test/`, named `<name>.test.ts`, mirroring `src/<name>.ts`.
- **Framework:** `bun:test` — `import { describe, expect, test } from "bun:test";`
- **Run all:** `bun test` · **Single file:** `bun test test/parseDuration.test.ts`
- **Example file:** `test/parseDuration.test.ts`. Pattern:
  ```ts
  describe("parseDuration", () => {
    test("seconds", () => expect(parseDuration("5s")).toBe(5000));
    test("throws on garbage", () => expect(() => parseDuration("abc")).toThrow());
  });
  ```
  Use one-line arrow `test` cases; assert with `.toBe(...)`; assert errors with `expect(() => fn()).toThrow()`.

## Project-Specific
- **Source in `src/`, one exported function per file**, named to match the filename (`src/parseDuration.ts` → `export function parseDuration`).
- Each source file is scaffolded with a doc-comment spec and a `throw new Error("not implemented")` stub — read the comment for the exact contract, then replace the stub.
- Keep public function signatures unchanged (tests import them by name).