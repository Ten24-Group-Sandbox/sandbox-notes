---
id: NOT-001
title: Find notes by a word
domain: notes
status: draft
priority: P3
epic: null
sprint: null
depends_on: []
blocks: []
nfrs: []
owner: sumitverma
assigned_to: null
claim_expires: null
blocked_reason: null
created: 2026-12-17
last_reviewed: 2026-12-17
acceptance_criteria:
  - id: AC-1
    text: "`Notebook.find(word)` returns the notes whose title or text contains the word anywhere, as a substring and ignoring case (`cat` finds a note that says 'Concatenate'), in the order `list()` gives them."
    tests_pass: false
    accepted_by: null
    accepted_at: null
  - id: AC-2
    text: "`find` returns an empty list when no note's title or text contains the word."
    tests_pass: false
    accepted_by: null
    accepted_at: null
  - id: AC-3
    text: "`find` throws an `Error` with the message 'Say which word to find.' when the word is empty or only spaces."
    tests_pass: false
    accepted_by: null
    accepted_at: null
  - id: AC-4
    text: "`find` trims the spaces around the word before matching: `find(' cat ')` returns what `find('cat')` returns."
    tests_pass: false
    accepted_by: null
    accepted_at: null
---

# NOT-001: Find notes by a word

## Context

The first story of Jig's Sandbox workspace (Jig's PLT-182): it goes from draft to merged on this repository, built only by Sandbox's own worker.

## User story

As a person keeping notes
I want to find the notes that mention a word
So that I don't scroll the whole notebook for one note

## Acceptance criteria

- [ ] AC-1: `Notebook.find(word)` returns the notes whose title or text contains the word anywhere, as a substring and ignoring case (`cat` finds a note that says 'Concatenate'), in the order `list()` gives them.
- [ ] AC-2: `find` returns an empty list when no note's title or text contains the word.
- [ ] AC-3: `find` throws an `Error` with the message 'Say which word to find.' when the word is empty or only spaces.
- [ ] AC-4: `find` trims the spaces around the word before matching: `find(' cat ')` returns what `find('cat')` returns.

## Out of scope

- Matching several words at once, whole words only, or wildcards: the trimmed word is matched as a substring.
- Ranking results by how well they match.

## Open questions

_(none)_

## Definition of done

- [ ] All ACs have tagged passing tests
- [ ] Accepted by PM

## Test coverage

_(no tests linked yet)_

## History

- 2026-12-17: created (sumitverma-claude-sandbox)
- 2026-12-17: refined from Jig's precheck on PR #2: substring matching with an example, the order `list()` gives, the error named, and a fourth AC for trimming (sumitverma-claude-sandbox)
