# Code review standard

What a reviewer, person or agent, checks on a pull request to `sandbox-notes`. A finding names the
file and line, what goes wrong, and when.

## Must hold (blocking)

1. **It does what the story says.** Each AC of the story the pull request names has a test tagged
   `[<ID>-AC-N]` whose text matches the AC, and the test checks the behaviour, not just that code
   runs. `pnpm story coverage` and `pnpm story drift` pass.
2. **The checks pass.** `pnpm typecheck` and `pnpm test` are green, as CI runs them. No test is
   skipped, `.only`'d or weakened to pass.
3. **Correctness.** Inputs at the module's edge are checked (an empty or whitespace title is refused);
   `Notebook` keeps its order (newest first) and its ids unique and increasing; callers can't mutate
   its state through what it returns (`list()` returns a copy, `Note` fields are `readonly`).
4. **Types stay strict.** No `any`, no `@ts-ignore`/`@ts-expect-error` without a reason on the line, no
   non-null `!` where a check belongs. `tsconfig.json` is not loosened.
5. **No new runtime dependency** without a reason in the description; dev tools go in
   `devDependencies`, and `pnpm-lock.yaml` changes with `package.json`.
6. **Story bookkeeping is honest.** `status`, `tests_pass`, `accepted_by` and `accepted_at` are written
   only by `pnpm story` commands, in commits of their own.

## Should hold (fix or explain)

- Names say what a thing is; a comment says why, not what.
- Errors are `Error`s with a sentence a person can read.
- A test names the behaviour it checks, and fails for one reason.
- Dates are stored as ISO strings and taken as a parameter where a test needs to fix them.

## Risky paths

Changes to these need a person's review (see `CODEOWNERS` and `docs/stories/_policy.yaml`): CI and
workflows (`.github/`), Jig and story config (`.jig/`, `docs/stories/_config.yaml`,
`docs/stories/_policy.yaml`, `docs/stories/_decision-key.pub.pem`), `package.json` and
`pnpm-lock.yaml`, and `tsconfig.json`. Check that a workflow gains no secret or permission it
doesn't need.
