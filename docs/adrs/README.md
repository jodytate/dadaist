# Architecture Decision Records

An Architecture Decision Record (ADR) explains a significant technical choice
and the reasoning behind it. Dadaist keeps these records so readers can trace
how its design evolves.

For example, [ADR-0001](0001-adopt-typescript.md) explains why Dadaist will
use TypeScript internally while keeping its tutorials and examples in JavaScript.

## How to read an ADR

- **Title** — A short description of the decision.
- **Status** — Whether the decision is accepted or superseded.
- **Date** — When the project owner approved the decision.
- **Context** — The problem, constraints, and alternatives considered.
- **Decision** — The chosen approach and why it was preferred.
- **Consequences** — The benefits, costs, and limitations of that choice.

Records are numbered sequentially, starting at `0001`. When one decision
replaces another, both records remain available and link to each other.

## Further reading

Michael Nygard, [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions), 2011.
