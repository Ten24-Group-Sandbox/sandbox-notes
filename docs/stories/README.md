# Stories — product backlog as code

This directory is the project's product backlog. Each `.md` file is a single user story with structured frontmatter (machine state) and a human-readable body (the spec). The agent and the PM both work from these files.

## Why files, not Jira / Linear / GitHub Issues

The agent has no memory across sessions. Specs in an external tool need an API call to read; specs in `docs/stories/` are in the agent's context window for free. The same applies to `git blame`, PR review on spec changes, and grep-based traceability between tests and ACs. GitHub Projects can mirror these files (read-only, one-way) for stakeholder visibility — see `docs/PM_PLAYBOOK.md` once that ships.

## File layout

```
docs/stories/
  README.md            — this file
  _config.yaml         — optional per-project overrides (domain → ID prefix map)
  _template.md         — scaffold for new stories (do not edit when authoring)
  <domain>/<ID>-<slug>.md
```

Domain directory matches the codebase domain (`apps/api/src/domains/<name>/`).

## Story IDs and prefixes

Story IDs are `<PREFIX>-<NNN>` where the prefix is derived from the domain name. Two rules:

1. **Implicit derivation** (the default): the first 3 letters of the domain's first segment, uppercased. Examples:

   | Domain | Implicit prefix |
   |---|---|
   | `projects` | PRO |
   | `tenants` | TEN |
   | `notifications` | NOT |
   | `audit-log` | AUD (first segment is "audit") |
   | `project-buckets` | PRO ← collides with `projects`! must override |

2. **Optional override** via `_config.yaml` in this directory. Use it when:
   - Two domains derive the same prefix (the only hard requirement).
   - The default isn't memorable (`USE` for `users` works, but many teams prefer `USR`).
   - You want a non-3-letter prefix.

`story init` writes a starter `_config.yaml`. Replace its entries with your project's overrides, for example `users → USR`.

## Story lifecycle

```
draft ──► ready-for-dev ──► in-progress ──► in-review ──► accepted
  │                              │              │             │
  ▼                              ▼              │             ▼
archived                     blocked ◄──────────┘         archived
```

| Status | What it means | Who advances |
|---|---|---|
| `example` | Ships with the template as documentation; coverage gate ignores | (frozen) |
| `draft` | Agent-created or hand-drafted; not refined | PM, or the assignee of an issue labelled `spec:ready` (see below) |
| `ready-for-dev` | Refined and queueable; agents claim from this pool | Agent (via claim) |
| `in-progress` | An agent is implementing | Agent (on PR open) |
| `in-review` | Tagged tests pass; awaiting human acceptance | PM |
| `accepted` | PM signed off after seeing the running feature | (terminal) |
| `blocked` | Waiting on external decision/work | PM or agent |
| `archived` | Off the board | (terminal) |

**Each definition-of-done item is ticked by what proves it.** `pnpm story pass` ticks **All ACs have tagged passing tests** once every AC's tests pass, and `pnpm story accept` ticks it again. `pnpm story accept <ID> --by <pm>` ticks **Accepted by PM** and **Acceptance tests reviewed by a human**, because running it is the PM saying both. Whoever did the work ticks every other item with `pnpm story done <ID> --item "<the item>" --evidence "<what shows it is met>" --by <actor>`, which puts the evidence in History; an agent session can't tick an item that names a person. A refused `accept` lists each item left unticked.

**A story write keeps what people wrote.** Every command rewrites the frontmatter, the H1 and the AC checklist. Every other section comes back as it was written, including prose, tables, nested bullets and wrapped lines, unless the command changed the list that section is a view of. History is kept verbatim, with appended entries written after it. A section of your own (a "Background", "Notes") stays where you put it, straight after the section above it. A dated History entry that doesn't end in `(<actor>)` is kept as written and reported with the actor `unknown`.

**Transitions are CLI-only.** Editing `status:` in the YAML by hand is rejected at parse time (the audit trail in `## History` will be inconsistent). Use:

```bash
pnpm story transition <ID> <next-status> --by <actor>
pnpm story refine <ID> --by <pm>                       # full edit with auto-validation
pnpm story status <ID>                                 # show current + what's needed to advance
```

## CLI quick reference

```bash
pnpm story new <domain> "<title>"                      # scaffold a draft
pnpm story list [--status <s>] [--domain <d>]          # browse
pnpm story status <ID>                                 # what's the story state?
pnpm story transition <ID> <next> --by <actor>         # advance state machine
pnpm story accept <ID> --by <pm> [--ac <AC-ID>]        # PM acceptance (or use /accept-story)
pnpm story refine <ID> --by <pm>                       # open in $EDITOR
pnpm story validate                                    # parse-check every story
pnpm story coverage [--min-assertions <n>]             # CI gate: every active AC tagged
pnpm story drift                                       # CI gate: AC text in tests == story
pnpm story blockers [--landed <ID>]                    # blocked_reasons naming a blocker that landed
pnpm story blockers reword <ID> --reason "<text>"      # replace one reason; refused if still stale
pnpm story dashboard                                   # regenerate docs/coverage.md
pnpm story sync-projects [--repo owner/repo]           # mirror to GitHub Issues
```

## A `blocked_reason` is repaired where it stops being true

A `blocked_reason` names the story in the way, and the day that story lands the sentence becomes false in a branch neither of them is in. Work that is finished but recorded as blocked looks exactly like work that isn't finished, so CI checks for it. But that check reads every story: when it fails, it fails on every open pull request at once. So the same question is asked **at the moment the fact changes**, by the person changing it:

- `pnpm story transition <ID> in-review` refuses to land a story while another story's `blocked_reason` still names it, printing the file, the sentences that have stopped being true, and the commands that fix it.
- `pnpm story transition <ID> blocked --reason ...` refuses a reason that names a story which has already landed. This closes the race the landing gate can't see: two branches open at once, with the reason written on the one that hasn't merged the landing.
- `pnpm story blockers` reports the same thing at any time, read-only. CI runs it as the backstop for a hand-edited file, a `--force`, or two branches racing.

Both gates report and refuse; neither edits prose, because a `blocked_reason` is the only record of why the work stopped. The fixes are:

- The story is genuinely unblocked: `pnpm story transition <ID> in-progress`, which clears the reason for you.
- It is still blocked by something else: `pnpm story blockers reword <ID> --reason "..."`. You write the replacement, and the CLI refuses it if it would still fail. The superseded text is in git.

A sentence may still name a landed story if it says so ("X has since landed, so what remains is Y"). Every sentence naming it has to say so, not just the first, so there is no "append an acknowledgement" mode: an appended sentence gives a longer reason and the same failure. `--force` still lands a transition, printing what it leaves behind.

## GitHub Projects mirror

`pnpm story sync-projects` upserts a GitHub Issue per non-`example` story, one-way (files → Issues). PMs read the Issues from a Projects board; edits to the Issue body get overwritten on the next sync.

- Each Issue carries the `story-mirror` label + a `story:<status>` label.
- An anchor `<!-- story-sync: <ID> -->` in the body is the sync's idempotency key.
- Stories with status `accepted` or `archived` close the Issue, and a story that leaves either reopens it; `example` stories are skipped entirely.
- A sync rewrites only the Issues whose story changed. An Issue that differs only in the commit in its footer is left alone.
- Duplicate Issues for the same story are auto-closed (oldest wins).
- Issues whose anchor no longer matches any story (story deleted) are closed as orphans.

`.github/workflows/story-sync-projects.yml` runs the sync on every push to develop. The workflow's `GITHUB_TOKEN` carries `issues:write` scope. Local devs run `gh auth login` first.

## How tests link to ACs

Tests opt into traceability by tagging the `describe`/`it` block with `[<ID>-AC-N]`:

```ts
describe('User registration [USR-001]', () => {
  it('[USR-001-AC-1] POST /users creates a user with email + password', async () => {
    // ... AC text embedded as the test's leading comment for spec-drift detection
  });
});
```

`pnpm story coverage` walks every active story, by default `in-progress`, `in-review` and `accepted` (`ready-for-dev` is queued, not started, so it isn't gated), ensures each AC has at least one tagged test, and fails CI when a story has uncovered ACs. A repository changes the active statuses with `layout.coverage.active_statuses` in `_config.yaml`.

## A draft moved by `spec:ready`

`draft → ready-for-dev` normally happens by the PM running `pnpm story transition <ID>
ready-for-dev`. Nothing about that, or about claiming a `ready-for-dev` story, changes.

There's **one additional way:** when a draft story's GitHub issue is **assigned to you** and has
the **`spec:ready`** label, you may move it yourself:

1. Run `pnpm story transition <ID> ready-for-dev --by <whoever added the label>`.
2. Add a History line: "moved to ready-for-dev on <login>'s `spec:ready` label, <date>".
3. Claim it as usual.

The status change ships in the same PR as the work.

- **Adding the label is the spec approval.** Only people with permission to label issues on the
  repository can add it, so no further check is needed. The issue's events show who added it, and
  `--by` records them.
- **`--by` takes the name the backlog already uses for that person, not their GitHub login.**
  `pnpm story history` rejects a History entry whose name the backlog has never used.
- **An agent's `--by` starts with the person whose session it is:** `<person>-<agent>-<task>`,
  e.g. `jane-claude-stage1`. The agent kinds are listed under `agents:` in `_config.yaml`
  (`claude` by default). Every story command refuses an agent actor with no person, or with a
  person the backlog doesn't know, so `assigned_to` always leads to someone. A new task suffix for a
  known person needs no config change.
- **The label is a GitHub label, not under `story:`.** The issue sync (`pnpm story sync-projects`)
  only rewrites `story:*` labels, so it survives every sync. Create it once per repository:
  `gh label create "spec:ready" --description "Spec approved: the assignee may move this draft to ready-for-dev and start"`.
- **The transition's own checks still apply.** A story with open questions or no owner refuses to
  move, and then nothing starts: comment the refusal on the issue for whoever added the label.

## What the agent must read before writing code

[AGENTS.md](../../AGENTS.md) carries the full discipline; the short version:

1. Find the story (`docs/stories/<domain>/<ID>-...md`).
2. Verify `status: ready-for-dev` and `open_questions` empty. A draft whose issue is assigned to you and carries the `spec:ready` label can be moved first ([above](#a-draft-moved-by-specready)).
3. Claim it: `pnpm story claim <ID> --by <person>-claude-<task>` (sets `assigned_to` and starts it).
4. Read the AC list. Write acceptance tests **first**, one per AC, tagged `[<ID>-AC-N]`.
5. Implement code to pass the tests.
6. Same commit updates the story: `pnpm story pass <ID>` stamps `tests_pass`, then transition to `in-review`.
7. Never hand-edit `status` / `tests_pass` / `accepted_by` / `accepted_at`.
8. Rewording an accepted AC (one whose `accepted_by` is set) asks the person it names to accept it
   again: `pnpm story gate-authority` fails the pull request on `AC-N accepted_by, reworded` until
   their approving review at the head, or their signed acceptance record, backs the new text.

## Example stories

A story with `status: example` is ignored by the coverage gate, so a project can keep a worked example beside its real stories. `_template.md` in this directory is the shape every new story starts from.
