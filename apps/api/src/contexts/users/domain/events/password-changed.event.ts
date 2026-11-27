import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised when a user changes their own password (current one checked). A
// reset through a mailed link raises auth's PasswordResetEvent instead.
export class PasswordChangedEvent {
  constructor(
    readonly userId: bigint,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
