import { Inject } from "@nestjs/common";
import { CommandHandler, EventBus, type ICommandHandler } from "@nestjs/cqrs";
import { SessionNotFoundError } from "../../domain/auth.errors.js";
import { SessionRevokedEvent } from "../../domain/events/session-revoked.event.js";
import {
  SESSION_REPOSITORY,
  type SessionRepository,
} from "../../domain/session.repository.js";
import { RevokeSessionCommand } from "./revoke-session.command.js";

@CommandHandler(RevokeSessionCommand)
export class RevokeSessionHandler
  implements ICommandHandler<RevokeSessionCommand>
{
  constructor(
    @Inject(SESSION_REPOSITORY) private readonly sessions: SessionRepository,
    private readonly events: EventBus,
  ) {}

  async execute({
    userId,
    sessionId,
    meta,
  }: RevokeSessionCommand): Promise<void> {
    const session = await this.sessions.findById(sessionId);
    // Someone else's session looks the same as a missing one
    if (!session?.isOwnedBy(userId)) {
      throw new SessionNotFoundError();
    }
    session.revoke(new Date());
    await this.sessions.save(session);
    // After the commit
    this.events.publish(new SessionRevokedEvent(userId, sessionId, meta));
  }
}
