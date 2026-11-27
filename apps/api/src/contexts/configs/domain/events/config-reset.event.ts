import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised when a setting goes back to its default
export class ConfigResetEvent {
  constructor(
    readonly key: string,
    readonly actorId: bigint | null,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
