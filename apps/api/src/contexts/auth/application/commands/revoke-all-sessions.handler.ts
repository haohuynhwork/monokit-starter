import { Inject } from "@nestjs/common";
import { CommandHandler, EventBus, type ICommandHandler } from "@nestjs/cqrs";
import { SessionsRevokedEvent } from "../../domain/events/sessions-revoked.event.js";
import {
  SESSION_REPOSITORY,
  type SessionRepository,
} from "../../domain/session.repository.js";
import { RevokeAllSessionsCommand } from "./revoke-all-sessions.command.js";

@CommandHandler(RevokeAllSessionsCommand)
export class RevokeAllSessionsHandler
  implements ICommandHandler<RevokeAllSessionsCommand>
{
  constructor(
    @Inject(SESSION_REPOSITORY) private readonly sessions: SessionRepository,
    private readonly events: EventBus,
  ) {}

  async execute({
    userId,
    reason,
    meta,
  }: RevokeAllSessionsCommand): Promise<void> {
    await this.sessions.revokeAllForUser(userId, new Date());
    // After the commit
    this.events.publish(new SessionsRevokedEvent(userId, reason, meta));
  }
}
