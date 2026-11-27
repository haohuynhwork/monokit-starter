import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { OrderPaymentChangedEvent } from "../../../../shop/domain/events/order-payment-changed.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function orderPaymentChangedEntry(
  event: OrderPaymentChangedEvent,
): AuditEntry {
  return {
    actor: {
      userId: event.actorId,
      ...event.meta,
    },
    action: "orders.payment_changed",
    entity: {
      type: "order",
      id: String(event.orderId),
    },
    data: {
      from: event.from,
      to: event.to,
    },
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(OrderPaymentChangedEvent)
export class OrderPaymentChangedAuditor
  implements IEventHandler<OrderPaymentChangedEvent>
{
  constructor(private readonly commands: CommandBus) {}

  handle(event: OrderPaymentChangedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(orderPaymentChangedEntry(event)),
    );
  }
}
