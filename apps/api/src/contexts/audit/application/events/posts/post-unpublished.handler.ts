import { CommandBus, EventsHandler, type IEventHandler } from "@nestjs/cqrs";
import type { AuditEntry } from "../../../../../common/domain/audit-entry.js";
import { PostUnpublishedEvent } from "../../../../posts/domain/events/post-unpublished.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";

export function postUnpublishedEntry(event: PostUnpublishedEvent): AuditEntry {
  return {
    actor: {
      userId: event.actorId,
      ...event.meta,
    },
    action: "posts.unpublished",
    entity: {
      type: "post",
      id: String(event.postId),
    },
    data: {},
  };
}

// After the commit; best effort (RecordAuditEventCommand swallows failures)
@EventsHandler(PostUnpublishedEvent)
export class PostUnpublishedAuditor
  implements IEventHandler<PostUnpublishedEvent>
{
  constructor(private readonly commands: CommandBus) {}

  handle(event: PostUnpublishedEvent): Promise<void> {
    return this.commands.execute(
      new RecordAuditEventCommand(postUnpublishedEntry(event)),
    );
  }
}
