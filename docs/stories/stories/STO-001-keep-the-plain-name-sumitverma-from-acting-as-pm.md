---
id: STO-001
title: Keep the plain name sumitverma from approving specs or accepting work
domain: stories
status: ready-for-dev
priority: P3
epic: null
sprint: null
depends_on: []
blocks: []
nfrs: []
owner: sumit
assigned_to: null
claim_expires: null
blocked_reason: null
created: 2026-12-24
last_reviewed: 2026-12-24
acceptance_criteria:
  - id: AC-1
    text: "In `docs/stories/_config.yaml`, the plain name `sumitverma`, which has no GitHub login, is no longer `role: pm`, so story-kit refuses `--by sumitverma` when approving a spec (`draft → ready-for-dev`) or accepting work, and only an actor with a GitHub login (`sumit`, login `sumitverma`) can record those decisions."
    tests_pass: false
    accepted_by: null
    accepted_at: null
---

# STO-001: Keep the plain name sumitverma from approving specs or accepting work

## Context

Follow-up to the findings of Jig's review of pull request #4 (story actors in step with Team & roles), which was merged before Jig's fix round for them finished.

## User story

As a product owner relying on the story gates
I want spec approvals and acceptances recorded only under a name that has a GitHub login
So that every such decision can be backed by an approving review or a `spec:ready` label

## Acceptance criteria

- [ ] AC-1: In `docs/stories/_config.yaml`, the plain name `sumitverma`, which has no GitHub login, is no longer `role: pm`, so story-kit refuses `--by sumitverma` when approving a spec (`draft → ready-for-dev`) or accepting work, and only an actor with a GitHub login (`sumit`, login `sumitverma`) can record those decisions.

## Out of scope

- Rewriting History entries already recorded under `sumitverma`.
- Other changes to the actor list or to the gate configuration.

## Open questions

_(none)_

## Definition of done

- [ ] All ACs have tagged passing tests
- [ ] Acceptance tests reviewed by a human
- [ ] Accepted by PM

## Test coverage

_(no tests linked yet)_

## Unreached findings from #4

[#4](https://github.com/Ten24-Group-Sandbox/sandbox-notes/pull/4) was merged by @sumitverma before Jig's fix round for its review's in-PR findings finished (job job_0e100510-b624-474b-ba86-dbd5d944c5f3), so the round reached none of these. Each is as the review gave it:

- (should-fix) de1b3cc turns the plain name sumitverma from agent back into pm, and it has no GitHub login. The local guard that 3882e7f added, which stopped --by sumitverma from approving a spec or accepting work, is gone. A decision recorded under that name can never be backed by a review or a label.

## History

- 2026-12-24: created from the merge of #4, holding its review's unfixed in-PR findings (sumitverma-claude-findings-draft)
- 2026-12-24: written ready-for-dev by Jig's findings-draft job job_bdf0f17a-28c6-4630-b40e-a3c926231861, resting on Jig's review (job job_0e100510-b624-474b-ba86-dbd5d944c5f3) of pull request #4, which carries no story, found the findings the merge of #4 left unfixed (findings-draft job job_bdf0f17a-28c6-4630-b40e-a3c926231861); owned by sumit, the first workspace admin Team & roles lists; router-signed record dec_my1z1x4q_b565f2127bab (sumitverma-claude-findings-draft)
