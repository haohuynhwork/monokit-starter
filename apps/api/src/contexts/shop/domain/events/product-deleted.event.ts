import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised after a product is soft deleted
export class ProductDeletedEvent {
  constructor(
    readonly productId: bigint,
    readonly name: string,
    readonly actorId: bigint,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
