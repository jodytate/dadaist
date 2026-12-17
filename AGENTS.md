# Dadaist

Dadaist is a collection of experimental writing tools that draw on techniques
from Dadaism and other literary movements. Its primary audience is poets and
experimental writers.

## Principles

- Make it easy to understand what Dadaist does and try it for the first time.
- Add dependencies, abstractions, or documentation only when they serve
  a demonstrated need.
- Credit historical sources and distinguish original techniques from
  contemporary variations.

## Development

- Agree on an approach before changing implementation code or documentation.
  Explain significant trade-offs and challenge assumptions when appropriate.
- Keep changes focused. Avoid unrelated refactoring.
- Keep literary transformations independent of file handling and user interfaces.
- Write and run tests appropriate to the change. Explain what you verified
  and flag anything you couldn't check.

## Documentation

- Write public documentation, including ADRs, for people who want to use
  Dadaist, understand how it works, contribute to it, or learn how it was built.
- Use clear, conversational language. Follow the tone of the
  [ADR README](docs/adrs/README.md). Keep the focus on Dadaist and use
  personal pronouns sparingly.
- Keep agent instructions in `AGENTS.md`.
- Review each document for clarity and relevance to its readers. Cut jargon,
  repetition, and unnecessary explanations or implementation instructions.
- Describe what the software makes possible without presuming how writers
  will use it or what constitutes a finished work.
- Verify examples against actual behavior.
- Use author-provided or appropriately sourced literary material in examples,
  demonstrations, and documentation. Obtain approval before introducing
  AI-generated creative writing.

## Architecture decisions

- Keep proposed ADRs in ChatGPT until the project owner approves the text
  and hands it to Codex. Submit the accepted record in a documentation-only
  PR using the [ADR format](docs/adrs/README.md) and approval date.
- Use the next four-digit number and a lowercase, hyphenated title in
  `docs/adrs/`. Never reuse a number.
- When replacing a decision, mark the previous ADR as superseded and link
  both records in the same PR. Preserve the original file, date, and reasoning.

## Approval

Get explicit approval before adding dependencies, changing the public API,
deleting files, committing, pushing, merging pull requests, deleting branches,
or publishing to npm.

## GitHub Flow

- Start each change on a short-lived, descriptive branch from the latest
  `main`. This includes documentation edits.
- Make atomic commits. Review the diff and run relevant checks before
  opening a pull request.
- Use a pull request for every merge into `main`. Summarize the change,
  verification, significant decisions, and AI contributions.
- Address review feedback and resolve failing checks before merging.
  Delete merged branches with approval.

## AI attribution

Include trailers on AI-assisted commits:

```text
Assisted-by: OpenAI Codex
AI-Contribution: Design, Implementation, Testing
```

Use a separate pair for each assistant. List only the contributions that
apply, using Planning, Research, Design, Implementation, Testing, Review,
or Documentation.
