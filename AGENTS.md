# AGENTS.md

How to work in `sandbox-notes`: a small TypeScript notes module (an in-memory `Notebook` of `Note`s)
that is the test project for Jig's Sandbox workspace.

## Layout

- `src/notes.ts`: the module itself, `Note` and `Notebook`. It has no runtime dependencies.
- `test/*.test.ts`: the tests, written with `node:test` and `node:assert`, importing `../src/*.ts`
  directly.
- `docs/stories/`: the backlog, managed by story-kit (see below). `docs/standards/` holds the
  standards a review checks against, starting with [code-review.md](docs/standards/code-review.md).
- `.github/workflows/ci.yml` runs typecheck and tests on every pull request and on `main`;
  `.github/workflows/jig-checks.yml` runs the story gates.
- `.jig/run.yaml`: the steps a Jig worker runs to install, build and test this repository.

## Running it

- Node 22 or later (`engines` in package.json); pnpm, with `pnpm-lock.yaml` committed.
- `pnpm install` installs the packages.
- `pnpm typecheck` checks the types (`tsc --noEmit`, `strict` on).
- `pnpm test` runs the tests: `node --test --experimental-strip-types test/*.test.ts`. Node strips
  the types itself, so there is no build step before the tests and no test framework to install.
- `pnpm build` runs `tsc`; with `noEmit` in tsconfig.json it is a type check too, and writes nothing.

There are no services, databases or secrets: the tests run in memory.

## Conventions

- TypeScript, ES modules (`"type": "module"`, `NodeNext`), with `.ts` extensions in relative imports.
- Keep `src/` free of runtime dependencies; a new one needs a reason in the pull request.
- Errors are thrown as `Error` with a sentence a person can read (`'A note needs a title.'`).
- Every behaviour change comes with a test in `test/`, tagged with the AC it verifies (below).
- Commits: a short imperative or conventional subject (`chore(onboard): …`, `feat(notes): …`), a body
  saying why. Story bookkeeping (claim, pass, transitions) goes in commits of its own, never mixed
  with code.

## Review

Pull requests are reviewed against [docs/standards/code-review.md](docs/standards/code-review.md).
CODEOWNERS and `docs/stories/_policy.yaml` mark the risky paths (CI, Jig and story config, package
and lockfile, TypeScript config), which a person reviews.

<!-- story-kit:start -->
## Stories + TDD discipline

This repository keeps its backlog as story files under `docs/stories/<domain>/*.md`, managed by
story-kit (`pnpm story`). Every acceptance criterion (AC) is testable, every test tags the AC it
verifies, and CI checks the mapping. Format and workflow: [docs/stories/README.md](docs/stories/README.md).

**Before writing any feature code:**

1. Find the story in `docs/stories/`. If none exists, stop and ask: features are not written without
   a story.
2. Run `pnpm story status <ID>`: it must be `ready-for-dev` with no open questions.
3. Claim it, naming the person whose session it is: `pnpm story claim <ID> --by <person>-claude-<task>`.
4. Write the acceptance tests first, one per AC, tagged `[<ID>-AC-N]` with the AC's text:

   ```ts
   // [USR-001-AC-1] AC: "POST /users creates a user given { emailAddress, password, displayName }"
   it('creates a user', async () => { /* ... */ });
   ```

5. Implement until they pass.
6. Stamp and move to review in the same pull request:
   `pnpm story pass <ID> --by <actor>` then `pnpm story transition <ID> in-review --by <actor>`.
   `pass` ticks the definition of done's "All ACs have tagged passing tests"; tick each other item you
   can show is met with `pnpm story done <ID> --item "<item>" --evidence "<what shows it>" --by <actor>`.

If an AC turns out ambiguous: `pnpm story question add <ID> "<question>" --by <actor>`, then
`pnpm story return-to-draft <ID> --reason "<why>" --by <actor>`, and stop.

**Never** hand-edit `status`, `tests_pass`, `accepted_by` or `accepted_at`: `transition`, `pass` and
`accept` write them. Approving a spec (`draft → ready-for-dev`) and accepting work are a PM's
decisions, never an agent's.

**Quick reference:**

```bash
pnpm story list          # the backlog
pnpm story status <ID>   # where a story stands, and what it needs to move
pnpm story coverage      # active stories with uncovered ACs
pnpm story drift         # AC text that differs between tests and stories
pnpm story validate      # parse-check every story file
```
<!-- story-kit:end -->
