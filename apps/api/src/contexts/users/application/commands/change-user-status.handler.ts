import { Inject } from "@nestjs/common";
import { CommandHandler, EventBus, type ICommandHandler } from "@nestjs/cqrs";
import { metaOf } from "../../../../common/domain/actor.js";
import { UserStatusChangedEvent } from "../../domain/events/user-status-changed.event.js";
import { UserNotFoundError } from "../../domain/user.errors.js";
import {
  USER_REPOSITORY,
  type UserRepository,
} from "../../domain/user.repository.js";
import { ChangeUserStatusCommand } from "./change-user-status.command.js";

@CommandHandler(ChangeUserStatusCommand)
export class ChangeUserStatusHandler
  implements ICommandHandler<ChangeUserStatusCommand>
{
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    private readonly events: EventBus,
  ) {}

  async execute({
    userId,
    status,
    actor,
  }: ChangeUserStatusCommand): Promise<void> {
    const user = await this.users.findById(userId);
    if (!user) {
      throw new UserNotFoundError();
    }
    const from = user.status;
    user.changeStatus(status, await this.users.countActiveAdmins());
    await this.users.save(user);
    // After the commit; setting the same status again is not an action
    if (from !== status) {
      this.events.publish(
        new UserStatusChangedEvent(
          userId,
          from,
          status,
          actor.userId,
          metaOf(actor),
        ),
      );
    }
  }
}
