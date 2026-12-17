# Architecture Decision Records

An Architecture Decision Record (ADR) explains why Dadaist made a significant
technical choice. Write one when future maintainers would need the reasoning
to revisit a decision, such as how the library and CLI share behavior.
Routine fixes and local refactoring rarely need a record.

## Naming

Use one Markdown file per decision. Start at `0001` and increment the highest
ADR number by one. Follow the four-digit number with a short, lowercase title
separated by hyphens, as in `0001-adopt-typescript.md`. The filename is an
example only. Keep numbers stable and never reuse them.

## Format

Keep each record brief. Use the title as the first heading, followed by
status, date, and three sections.

```markdown
# ADR-NNNN — Short imperative title

**Status:** Accepted

**Date:** YYYY-MM-DD

## Context

What problem prompted the decision? Which constraints and alternatives mattered?

## Decision

What did we choose, and why did we prefer it over the alternatives?

## Consequences

What becomes easier or harder? What costs or limitations do we accept?
```

## Lifecycle

1. **Proposed.** Discuss and draft the decision in ChatGPT. Drafts stay
   outside the repository.
2. **Accepted.** The project owner approves the text and hands it to Codex.
   Codex assigns the next number, records the approval date, and opens a
   pull request for review against the approved text.
3. **Superseded.** When a new decision replaces an accepted one, follow the
   same approval process. In the same pull request, link the new ADR to its
   predecessor and change the older record's status to **Superseded** with
   a link to its replacement. Preserve the original file, date, and reasoning.
