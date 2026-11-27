import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { UserCreatedEvent } from "../../../../users/domain/events/user-created.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function userCreatedEntry(event: UserCreatedEvent): AuditEntry {
  return {
    actor: {
      userId: event.actorId,
      ...event.meta,
    },
    action: "users.created",
    entity: {
      type: "user",
      id: String(event.userId),
    },
    data: {
      role: event.role,
    },
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(UserCreatedEvent)
export class UserCreatedAuditor implements IEventHandler<UserCreatedEvent> {
  constructor(private readonly commands: CommandBus) {}

  handle(event: UserCreatedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(userCreatedEntry(event)),
    );
  }
}
