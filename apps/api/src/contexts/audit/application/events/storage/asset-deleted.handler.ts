import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { AssetDeletedEvent } from "../../../../storage/domain/events/asset-deleted.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function assetDeletedEntry(event: AssetDeletedEvent): AuditEntry {
  return {
    actor: {
      userId: event.actorId,
      ...event.meta,
    },
    action: "storage.asset_deleted",
    entity: {
      type: "asset",
      id: String(event.assetId),
    },
    data: {
      filename: event.filename,
    },
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(AssetDeletedEvent)
export class AssetDeletedAuditor implements IEventHandler<AssetDeletedEvent> {
  constructor(private readonly commands: CommandBus) {}

  handle(event: AssetDeletedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(assetDeletedEntry(event)),
    );
  }
}
