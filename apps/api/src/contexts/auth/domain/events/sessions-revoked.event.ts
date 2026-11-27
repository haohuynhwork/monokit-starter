import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised when every session of a user ends: sign out everywhere, or a
// password reset (whoever had the old password may hold one)
export class SessionsRevokedEvent {
  constructor(
    readonly userId: bigint,
    readonly reason: "logout_all" | "password_reset",
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
