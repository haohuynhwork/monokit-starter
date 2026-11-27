import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { PageDeletedEvent } from "../../../../pages/domain/events/page-deleted.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function pageDeletedEntry(event: PageDeletedEvent): AuditEntry {
  return {
    actor: {
      userId: event.actorId,
      ...event.meta,
    },
    action: "pages.deleted",
    entity: {
      type: "page",
      id: String(event.pageId),
    },
    data: {
      title: event.title,
    },
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(PageDeletedEvent)
export class PageDeletedAuditor implements IEventHandler<PageDeletedEvent> {
  constructor(private readonly commands: CommandBus) {}

  handle(event: PageDeletedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(pageDeletedEntry(event)),
    );
  }
}
