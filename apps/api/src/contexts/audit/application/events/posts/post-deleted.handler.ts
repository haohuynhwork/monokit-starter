import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { PostDeletedEvent } from "../../../../posts/domain/events/post-deleted.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function postDeletedEntry(event: PostDeletedEvent): AuditEntry {
  return {
    actor: {
      userId: event.actorId,
      ...event.meta,
    },
    action: "posts.deleted",
    entity: {
      type: "post",
      id: String(event.postId),
    },
    data: {
      title: event.title,
    },
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(PostDeletedEvent)
export class PostDeletedAuditor implements IEventHandler<PostDeletedEvent> {
  constructor(private readonly commands: CommandBus) {}

  handle(event: PostDeletedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(postDeletedEntry(event)),
    );
  }
}
