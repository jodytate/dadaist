# ADR-0002 — Adopt a Fluent Interface

**Status:** Accepted

**Date:** 2026-12-17

## Context

Dadaist is a JavaScript library intended to make experimental writing
techniques accessible to writers, including beginning programmers. Its public
API should prioritize readability, expressiveness, and the composition of
literary operations.

Alternatives considered included nested function calls, function composition
utilities, and pipelines. These approaches can require familiarity with
programming conventions that may be less intuitive to beginning programmers
on first reading. A fluent interface allows literary operations to be
expressed in the order in which they are performed.

## Decision

Adopt a fluent interface as the preferred design pattern for Dadaist's
public API.

Where appropriate, operations should support method chaining, allowing users
to express sequences of literary transformations in a readable, intuitive
manner.

API design should prioritize literary concepts and user intent rather than
expose unnecessary implementation details. Fluency should take precedence
over method chaining for its own sake.

## Consequences

- Users can compose literary operations with minimal programming overhead.
- API naming, return types, and method composition require deliberate design.
- Documentation and examples should demonstrate sequences of operations.
- Testing should cover both individual operations and composed sequences.
- Not every public method must be chainable.

## Works Cited

Fowler, Martin. “Fluent Interface.” *martinfowler.com*, 20 Dec. 2005,
[martinfowler.com/bliki/FluentInterface.html](https://martinfowler.com/bliki/FluentInterface.html).
