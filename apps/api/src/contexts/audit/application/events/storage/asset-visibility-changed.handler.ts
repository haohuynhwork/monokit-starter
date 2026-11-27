import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { AssetVisibilityChangedEvent } from "../../../../storage/domain/events/asset-visibility-changed.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function assetVisibilityChangedEntry(
  event: AssetVisibilityChangedEvent,
): AuditEntry {
  return {
    actor: {
      userId: event.actorId,
      ...event.meta,
    },
    action: "storage.visibility_changed",
    entity: {
      type: "asset",
      id: String(event.assetId),
    },
    data: {
      filename: event.filename,
      from: event.from,
      to: event.to,
    },
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(AssetVisibilityChangedEvent)
export class AssetVisibilityChangedAuditor
  implements IEventHandler<AssetVisibilityChangedEvent>
{
  constructor(private readonly commands: CommandBus) {}

  handle(event: AssetVisibilityChangedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(assetVisibilityChangedEntry(event)),
    );
  }
}
