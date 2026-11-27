import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { SessionsRevokedEvent } from "../../../../auth/domain/events/sessions-revoked.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function sessionsRevokedEntry(event: SessionsRevokedEvent): AuditEntry {
  return {
    actor: {
      userId: event.userId,
      ...event.meta,
    },
    action: "auth.sessions_revoked",
    entity: {
      type: "user",
      id: String(event.userId),
    },
    data: {
      reason: event.reason,
    },
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(SessionsRevokedEvent)
export class SessionsRevokedAuditor
  implements IEventHandler<SessionsRevokedEvent>
{
  constructor(private readonly commands: CommandBus) {}

  handle(event: SessionsRevokedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(sessionsRevokedEntry(event)),
    );
  }
}
