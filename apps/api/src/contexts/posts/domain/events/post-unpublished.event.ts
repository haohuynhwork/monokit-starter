import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised when a live or scheduled post goes back to draft
export class PostUnpublishedEvent {
  constructor(
    readonly postId: bigint,
    readonly actorId: bigint,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
