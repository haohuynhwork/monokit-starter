import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised when a post moves under another one (null: the root); its path
// and everything below it change
export class PostMovedEvent {
  constructor(
    readonly postId: bigint,
    readonly fromParentId: bigint | null,
    readonly toParentId: bigint | null,
    readonly actorId: bigint,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
