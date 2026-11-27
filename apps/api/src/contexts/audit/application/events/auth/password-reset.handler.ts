import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { PasswordResetEvent } from "../../../../auth/domain/events/password-reset.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function passwordResetEntry(event: PasswordResetEvent): AuditEntry {
  return {
    actor: {
      userId: event.userId,
      ...event.meta,
    },
    action: "auth.password_reset",
    entity: {
      type: "user",
      id: String(event.userId),
    },
    data: {},
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(PasswordResetEvent)
export class PasswordResetAuditor implements IEventHandler<PasswordResetEvent> {
  constructor(private readonly commands: CommandBus) {}

  handle(event: PasswordResetEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(passwordResetEntry(event)),
    );
  }
}
