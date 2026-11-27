import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { PasswordChangedEvent } from "../../../../users/domain/events/password-changed.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function passwordChangedEntry(event: PasswordChangedEvent): AuditEntry {
  return {
    actor: {
      userId: event.userId,
      ...event.meta,
    },
    action: "auth.password_changed",
    entity: {
      type: "user",
      id: String(event.userId),
    },
    data: {},
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(PasswordChangedEvent)
export class PasswordChangedAuditor
  implements IEventHandler<PasswordChangedEvent>
{
  constructor(private readonly commands: CommandBus) {}

  handle(event: PasswordChangedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(passwordChangedEntry(event)),
    );
  }
}
