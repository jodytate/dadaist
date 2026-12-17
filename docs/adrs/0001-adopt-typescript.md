# ADR-0001 — Adopt TypeScript

**Status:** Accepted

**Date:** 2026-12-17

## Context

Dadaist is a JavaScript library for experimental writing. Its intended
audience includes poets and writers who are new to programming.

As the collection of literary techniques grows, individual transformations
may have different requirements for inputs, outputs, and configuration.
These requirements should be explicit and support the composition of
techniques.

Three approaches were considered.

- **JavaScript** retains the existing implementation and requires no
  compilation step. It provides limited static verification of the
  relationships between transformations.
- **JavaScript with [JSDoc][jsdoc] and [static type checking][check-js]**
  provides substantial type safety while retaining executable JavaScript
  source. More complex type definitions may increase the documentation
  and maintenance burden.
- **TypeScript** expresses type contracts directly in the implementation
  and supports [declaration generation][declaration], at the cost of an
  additional build step.

## Decision

Dadaist will remain a JavaScript library for writers, implemented in
TypeScript.

TypeScript is preferred because its native type syntax provides a concise
way to express and maintain the [contracts of individual transformations][generics]
as the library grows.

Dadaist will distribute compiled JavaScript and TypeScript declarations.
Tutorials and creative writing examples will use JavaScript. Users will
not be required to learn TypeScript.

The public API will remain simple and informed by the literary techniques
it implements.

## Consequences

TypeScript will provide static checks that help identify errors in both
human-written and AI-generated code. Explicit type contracts will support
editor assistance, refactoring, and the composition of literary
transformations.

Development will require additional build configuration and dependencies.
Contributors will need familiarity with TypeScript, and the existing
JavaScript implementation will require migration.

Type checking does not replace runtime validation or automated testing.

Migration strategy, compiler configuration, build tooling, package
distribution, and continuous integration will be addressed separately.

[jsdoc]: https://jsdoc.app/tags-type
[check-js]: https://www.typescriptlang.org/tsconfig/checkJs.html
[declaration]: https://www.typescriptlang.org/tsconfig/declaration.html
[generics]: https://www.typescriptlang.org/docs/handbook/2/functions.html#generic-functions
