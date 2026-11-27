# Architecture

The api is a **modular monolith**: one deployable NestJS app, split into
bounded contexts that could become services later. Inside each context it
uses **hexagonal architecture** (ports and adapters, the same idea as clean
architecture), **DDD building blocks** and **light CQRS**. The rules
contributors follow are in `AGENTS.md` ("Api architecture"); this note says
why, and how the pieces map to the code. The web app is in `web.md`.

## Modular monolith

One process, one database, one deploy, but contexts (`users`, `auth`,
`storage`, `pages`, `posts`, `shop`, `audit`, ...) are kept apart as if they
were services:

- Each context is a Nest module under `apps/api/src/contexts/<context>/`, matching a
  folder here in `ideas/`.
- A context reaches another only through its public surface: commands and
  queries in `application/`, and events in `domain/events/`. Never its
  repositories, entities or tables.
- `common/` is the shared kernel: `Actor`, `AuditEntry`, `AuthUser`, the
  HTTP envelope, guards. Keep it small.

Why: a monolith is simpler to run and change than services, while the
boundaries stop it from turning into one tangle. Splitting a context out
later means swapping in-process buses for a network call, not untangling
imports.

## Hexagonal inside each context

```
            driving adapters                 driven adapters
     http/  graphql/  seed/  event handlers   infrastructure/
            │                                   ▲
            ▼                                   │ implements
     application/  commands, queries ──uses──► ports (interfaces + tokens)
            │
            ▼
     domain/       entities, value objects, rules, events
```

| Hexagonal term | Here                                                                 |
| -------------- | -------------------------------------------------------------------- |
| Driving port   | commands and queries (`application/commands`, `application/queries`) |
| Driving adapter| controllers, resolvers, seeders, event handlers that call the buses  |
| Driven port    | interface + `Symbol` token: repositories in `domain/`, technical services in `application/ports/` |
| Driven adapter | `infrastructure/` (`Prisma*Repository`, `JwtTokenService`, ...)       |
| Wiring         | `<context>.module.ts`: `{ provide: TOKEN, useClass: Adapter }`        |

A port lives in the innermost layer that uses it. Repositories are a domain
concept ("all the carts"), so their interfaces sit in `domain/`. Services
only handlers use (`TokenService`, `ConfigReader`, `WebUrls`) sit in
`application/ports/`, so the domain doesn't look like it knows about JWTs or
URLs.

Dependencies point inwards: `domain/` imports no Nest, Prisma or
`@packages/*`; `application/` imports no `infrastructure/`, `http/` or
`graphql/`. `apps/api/src/architecture.spec.ts` checks this, and the
cross-context rule above, on every test run.

## DDD building blocks

- **Aggregates** (`User`, `Post`, `Order`, ...) hold the business rules;
  handlers call their methods instead of setting fields.
- **Value objects** (`Email`, `Password`, phone) parse and validate.
- **Repositories**, one per aggregate root, load and save it whole, in one
  transaction.
- **Domain errors** extend a shared `DomainError`; `ApiExceptionFilter` maps
  them to `fail` responses.
- **Domain events** (`domain/events/`) are plain classes with ids, small
  facts, the actor and optional request meta. No HTTP or Prisma types.

## Light CQRS

- **Commands** change state through the domain: load, call methods, save,
  return at most the new id.
- **Queries** never change state and may skip the domain, reading with
  `db.orm` / `db.sql` straight into response shapes.
- Same database for both. No separate read models or event sourcing; add
  them only when one read gets too expensive.

## Events between contexts

A handler publishes events on the `EventBus` after its commit. Other
contexts react without the publisher knowing them: `audit` writes a row
(`audit/application/events/<source context>/`), `notifications` tells staff,
`shop` clears the cart. Delivery is best effort; for the few actions where a
lost row is worse than a failed action, the repository writes the audit row
in the same transaction (see "Delivery" in `ideas/audit`). An outbox is the
next step if that list grows.

## Not used, on purpose

- Microservices, a message broker, event sourcing: not needed at this size.
- Generic base repositories or a unit-of-work layer: each repository is
  small and explicit.
- Mappers between every layer: queries return response shapes directly.
