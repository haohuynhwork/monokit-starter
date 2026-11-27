import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised when a page goes back to draft
export class PageUnpublishedEvent {
  constructor(
    readonly pageId: bigint,
    readonly title: string,
    readonly actorId: bigint | null,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
