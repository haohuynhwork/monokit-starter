import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { PostMovedEvent } from "../../../../posts/domain/events/post-moved.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function postMovedEntry(event: PostMovedEvent): AuditEntry {
  return {
    actor: {
      userId: event.actorId,
      ...event.meta,
    },
    action: "posts.moved",
    entity: {
      type: "post",
      id: String(event.postId),
    },
    data: {
      // Parent post ids; null is the root
      from: event.fromParentId === null ? null : String(event.fromParentId),
      to: event.toParentId === null ? null : String(event.toParentId),
    },
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(PostMovedEvent)
export class PostMovedAuditor implements IEventHandler<PostMovedEvent> {
  constructor(private readonly commands: CommandBus) {}

  handle(event: PostMovedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(postMovedEntry(event)),
    );
  }
}
