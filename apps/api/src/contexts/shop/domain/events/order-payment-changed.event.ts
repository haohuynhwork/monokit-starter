import type { RequestMeta } from "../../../../common/domain/actor.js";
import type { PaymentStatus } from "../order.js";

// Raised when staff record a payment: paid, refunded, or back to unpaid
export class OrderPaymentChangedEvent {
  constructor(
    readonly orderId: bigint,
    readonly from: PaymentStatus,
    readonly to: PaymentStatus,
    readonly actorId: bigint,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
