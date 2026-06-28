# orchestrator-bench
Task: implement `parseDuration` in `src/parseDuration.ts` so all tests in `test/parseDuration.test.ts` pass.
Units ms/s/m/h/d; one or more `<number><unit>` parts (`1h30m`, `1d2h3m4s`); decimals (`1.5h`); trim
outer whitespace; throw on invalid input. Verify with `bun test`.
