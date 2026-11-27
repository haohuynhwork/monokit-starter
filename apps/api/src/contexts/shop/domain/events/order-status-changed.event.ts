import type { RequestMeta } from "../../../../common/domain/actor.js";
import type { OrderStatus } from "../order.js";

// Raised when staff move an order along (ideas/orders status diagram)
export class OrderStatusChangedEvent {
  constructor(
    readonly orderId: bigint,
    readonly from: OrderStatus,
    readonly to: OrderStatus,
    readonly actorId: bigint,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
