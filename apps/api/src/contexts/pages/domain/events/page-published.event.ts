import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised when a page is published now or scheduled (`at`)
export class PagePublishedEvent {
  constructor(
    readonly pageId: bigint,
    readonly title: string,
    readonly at: Date | null,
    readonly actorId: bigint | null,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
