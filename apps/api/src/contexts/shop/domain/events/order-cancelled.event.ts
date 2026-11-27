import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised when a customer cancels their own pending order (staff use a
// status change, OrderStatusChangedEvent)
export class OrderCancelledEvent {
  constructor(
    readonly orderId: bigint,
    readonly userId: bigint,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
