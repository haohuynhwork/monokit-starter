import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { OrderStatusChangedEvent } from "../../../../shop/domain/events/order-status-changed.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function orderStatusChangedEntry(
  event: OrderStatusChangedEvent,
): AuditEntry {
  return {
    actor: {
      userId: event.actorId,
      ...event.meta,
    },
    action: "orders.status_changed",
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
@EventsHandler(OrderStatusChangedEvent)
export class OrderStatusChangedAuditor
  implements IEventHandler<OrderStatusChangedEvent>
{
  constructor(private readonly commands: CommandBus) {}

  handle(event: OrderStatusChangedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(orderStatusChangedEntry(event)),
    );
  }
}
