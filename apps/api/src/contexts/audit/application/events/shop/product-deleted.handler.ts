import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { ProductDeletedEvent } from "../../../../shop/domain/events/product-deleted.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function productDeletedEntry(event: ProductDeletedEvent): AuditEntry {
  return {
    actor: {
      userId: event.actorId,
      ...event.meta,
    },
    action: "products.deleted",
    entity: {
      type: "product",
      id: String(event.productId),
    },
    data: {
      name: event.name,
    },
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(ProductDeletedEvent)
export class ProductDeletedAuditor
  implements IEventHandler<ProductDeletedEvent>
{
  constructor(private readonly commands: CommandBus) {}

  handle(event: ProductDeletedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(productDeletedEntry(event)),
    );
  }
}
