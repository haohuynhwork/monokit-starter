import { Command } from "@nestjs/cqrs";
import type { RequestMeta } from "../../../../common/domain/actor.js";

// The customer cancels their own pending order; stock goes back
export class CancelMyOrderCommand extends Command<void> {
  constructor(
    readonly userId: bigint,
    readonly orderId: bigint,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {
    super();
  }
}
