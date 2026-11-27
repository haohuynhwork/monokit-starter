import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised when an admin disables or re-enables a user
export class UserStatusChangedEvent {
  constructor(
    readonly userId: bigint,
    readonly from: "active" | "disabled",
    readonly to: "active" | "disabled",
    readonly actorId: bigint | null,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
