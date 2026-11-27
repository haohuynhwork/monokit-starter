import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { UserStatusChangedEvent } from "../../../../users/domain/events/user-status-changed.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

// users.disabled or users.enabled, by the new status
export function userStatusChangedEntry(
  event: UserStatusChangedEvent,
): AuditEntry {
  return {
    actor: {
      userId: event.actorId,
      ...event.meta,
    },
    action: `users.${event.to === "disabled" ? "disabled" : "enabled"}`,
    entity: {
      type: "user",
      id: String(event.userId),
    },
    data: {},
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(UserStatusChangedEvent)
export class UserStatusChangedAuditor
  implements IEventHandler<UserStatusChangedEvent>
{
  constructor(private readonly commands: CommandBus) {}

  handle(event: UserStatusChangedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(userStatusChangedEntry(event)),
    );
  }
}
