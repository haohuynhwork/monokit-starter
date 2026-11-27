import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised after a password is set from a reset link; the user is anonymous
// until then, so the account is both the actor and the target
export class PasswordResetEvent {
  constructor(
    readonly userId: bigint,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
