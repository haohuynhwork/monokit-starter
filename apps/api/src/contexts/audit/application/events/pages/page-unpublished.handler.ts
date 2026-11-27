import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { PageUnpublishedEvent } from "../../../../pages/domain/events/page-unpublished.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function pageUnpublishedEntry(event: PageUnpublishedEvent): AuditEntry {
  return {
    actor: {
      userId: event.actorId,
      ...event.meta,
    },
    action: "pages.unpublished",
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
@EventsHandler(PageUnpublishedEvent)
export class PageUnpublishedAuditor
  implements IEventHandler<PageUnpublishedEvent>
{
  constructor(private readonly commands: CommandBus) {}

  handle(event: PageUnpublishedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(pageUnpublishedEntry(event)),
    );
  }
}
