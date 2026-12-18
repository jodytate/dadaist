# Aslibery

Aslibery is a collection of experimental writing tools that draw on techniques
from Dadaism and other literary movements. Its primary audience is poets and
experimental writers.

## Principles

- Make it easy to understand what Aslibery does and try it for the first time.
- Add dependencies, abstractions, or documentation only when they serve
  a demonstrated need.
- Credit historical sources and distinguish original techniques from
  contemporary variations.

## Development

- Agree on an approach before changing implementation code or documentation.
  Explain significant trade-offs and challenge assumptions when appropriate.
- Distinguish documented facts from assumptions and engineering judgments.
- Keep changes focused. Avoid unrelated refactoring.
- Keep literary transformations independent of file handling and user interfaces.
- When a transformation takes an array and returns an array, return a new
  array and leave the input unchanged, even when the contents are identical.
- Design each transformation to work independently and make it easy to pass
  its output to another compatible transformation.
- Document what each transformation preserves, what it can change, and
  which aspects depend on chance.
- Write and run tests appropriate to the change. Explain what you verified
  and flag anything you couldn't check.

## Dependencies

- Before implementing a feature, compare existing npm packages with a
  straightforward custom implementation. Choose a package only if it offers
  a meaningful advantage that justifies the added complexity.
- Consider security, active maintenance, community adoption, documentation,
  licensing, and compatibility with Aslibery.
- Review transitive dependencies and known vulnerabilities before adding
  a package.
- Avoid abandoned packages and those that duplicate existing functionality.
- Document the reasons for significant dependency choices.

## Documentation

- Write public documentation, including ADRs, for people who want to use
  Aslibery, understand how it works, contribute to it, or learn how it was built.
- Use clear, conversational language. Follow the tone of the
  [ADR README](docs/adrs/README.md). Keep the focus on Aslibery and use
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

## References and citations

- Prefer primary, authoritative sources such as official documentation,
  technical specifications, research papers, and established implementations.
- Verify that each source supports the claim. Never invent citations or
  missing details. Link directly to online sources when available and
  explain their relevance when it’s unclear.
- Use MLA ninth edition (MLA 9) consistently for literary, historical,
  scholarly, and technical sources. Keep citations brief and visible
  alongside the material they support.
- Include a Works Cited section in documents with substantive research.
- For reference works, include the contributing author, entry title, and
  published page numbers when available.

## Architecture decisions

- Keep proposed ADRs in ChatGPT until the project owner approves the text
  and hands it to Codex. Submit the accepted record in a documentation-only
  PR using the [ADR format](docs/adrs/README.md) and approval date.
- Use the next four-digit number and a lowercase, hyphenated title in
  `docs/adrs/`. Never reuse a number.
- Explain why each option was chosen or ruled out. Cite evidence for the
  decision and link to comparable implementations when relevant.
- When replacing a decision, mark the previous ADR as superseded and link
  both records in the same PR. Preserve the original file, date, and reasoning.

## Approval

Get explicit approval before adding dependencies, changing the public API,
deleting files, committing, pushing, merging pull requests, deleting branches,
or publishing to npm.

## GitHub Flow

- Before branching, find or create an issue and agree with the owner on
  the acceptance criteria and approach. This applies to documentation too.
- If a step was skipped or needs an exception, flag it to the owner and
  explain why before proceeding.
- Create a short-lived branch from the latest `main`. Include the issue
  number in a descriptive name such as `docs/24-github-flow`.
- Make atomic commits. Review the diff and run relevant checks before
  opening a pull request.
- In commit message bodies, use brief references and direct links to issues,
  ADRs, documentation, or implementations that informed the change. Full MLA
  citations are optional. Routine changes need citations only when they
  rely on external material.
- Use a pull request for every merge into `main`. Keep each PR focused on
  one logical change. Link the issue in the PR description and use a closing
  keyword such as `Closes #<issue-number>` when the PR resolves it.
- Summarize the change, verification, significant decisions, and AI
  contributions. Ask the owner to review the PR manually.
- Address review feedback and resolve failing checks before merging.
  Wait for explicit approval to merge.
- Use GitHub’s **Rebase and merge** to preserve atomic commits and their
  attribution in a linear history. If that option is unavailable, stop
  and consult the owner before using another method.
- Delete merged branches only with explicit approval.

## AI attribution

Include trailers on AI-assisted commits:

```text
Assisted-by: OpenAI Codex
AI-Contribution: Design, Implementation, Testing
```

Use a separate pair for each assistant. List only the contributions that
apply, using Planning, Research, Design, Implementation, Testing, Review,
or Documentation.
