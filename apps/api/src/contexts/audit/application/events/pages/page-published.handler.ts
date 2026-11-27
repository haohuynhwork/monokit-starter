import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { PagePublishedEvent } from "../../../../pages/domain/events/page-published.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function pagePublishedEntry(event: PagePublishedEvent): AuditEntry {
  return {
    actor: {
      userId: event.actorId,
      ...event.meta,
    },
    action: "pages.published",
    entity: {
      type: "page",
      id: String(event.pageId),
    },
    data: {
      title: event.title,
      // Set when scheduled for later
      ...(event.at
        ? {
            at: event.at.toISOString(),
          }
        : {}),
    },
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(PagePublishedEvent)
export class PagePublishedAuditor implements IEventHandler<PagePublishedEvent> {
  constructor(private readonly commands: CommandBus) {}

  handle(event: PagePublishedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(pagePublishedEntry(event)),
    );
  }
}
