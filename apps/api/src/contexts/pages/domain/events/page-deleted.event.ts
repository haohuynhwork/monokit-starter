import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised after a page is soft deleted
export class PageDeletedEvent {
  constructor(
    readonly pageId: bigint,
    readonly title: string,
    readonly actorId: bigint | null,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
