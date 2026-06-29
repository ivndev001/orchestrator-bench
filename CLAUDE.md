# orchestrator-bench

Bun + TypeScript benchmark fixtures. Each task: implement the named module so its test suite passes.

## Conventions
- Runtime: Bun. Run the suite with `bun test`.
- One concern per file; prefer pure functions.
- Never modify tests to make them pass — fix the implementation.
- Commits: Conventional Commits (`feat:`, `fix:`, `docs:`), subject <= 72 chars.
- Keep PRs scoped: commit only the source needed for the task. Do not commit tool or run state.
- Open a PR describing what changed and how it was verified.
