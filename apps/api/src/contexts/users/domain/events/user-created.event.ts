import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised after a user is created, by an admin (actorId) or by signing up
// (actorId null)
export class UserCreatedEvent {
  constructor(
    readonly userId: bigint,
    readonly role: string,
    readonly actorId: bigint | null,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
