import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised after a post is soft deleted
export class PostDeletedEvent {
  constructor(
    readonly postId: bigint,
    readonly title: string,
    readonly actorId: bigint,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
