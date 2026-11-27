import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { OrderCancelledEvent } from "../../../../shop/domain/events/order-cancelled.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function orderCancelledEntry(event: OrderCancelledEvent): AuditEntry {
  return {
    actor: {
      userId: event.userId,
      ...event.meta,
    },
    action: "orders.cancelled",
    entity: {
      type: "order",
      id: String(event.orderId),
    },
    data: {
      by: "customer",
    },
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(OrderCancelledEvent)
export class OrderCancelledAuditor
  implements IEventHandler<OrderCancelledEvent>
{
  constructor(private readonly commands: CommandBus) {}

  handle(event: OrderCancelledEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(orderCancelledEntry(event)),
    );
  }
}
