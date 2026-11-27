import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { SessionRevokedEvent } from "../../../../auth/domain/events/session-revoked.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function sessionRevokedEntry(event: SessionRevokedEvent): AuditEntry {
  return {
    actor: {
      userId: event.userId,
      ...event.meta,
    },
    action: "auth.session_revoked",
    entity: {
      type: "user",
      id: String(event.userId),
    },
    data: {
      sessionId: String(event.sessionId),
    },
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(SessionRevokedEvent)
export class SessionRevokedAuditor
  implements IEventHandler<SessionRevokedEvent>
{
  constructor(private readonly commands: CommandBus) {}

  handle(event: SessionRevokedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(sessionRevokedEntry(event)),
    );
  }
}
