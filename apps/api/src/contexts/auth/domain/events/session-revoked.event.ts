import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised when a user signs one device out (their current one or another)
export class SessionRevokedEvent {
  constructor(
    readonly userId: bigint,
    readonly sessionId: bigint,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
