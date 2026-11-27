import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { ConfigResetEvent } from "../../../../configs/domain/events/config-reset.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function configResetEntry(event: ConfigResetEvent): AuditEntry {
  return {
    actor: {
      userId: event.actorId,
      ...event.meta,
    },
    action: "configs.reset",
    entity: {
      type: "config",
      id: event.key,
    },
    data: {
      key: event.key,
    },
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(ConfigResetEvent)
export class ConfigResetAuditor implements IEventHandler<ConfigResetEvent> {
  constructor(private readonly commands: CommandBus) {}

  handle(event: ConfigResetEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(configResetEntry(event)),
    );
  }
}
