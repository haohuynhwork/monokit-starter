import { Command } from "@nestjs/cqrs";
import { type Actor, SYSTEM_ACTOR } from "../../../../common/domain/actor.js";
import type { UserStatus } from "../../domain/user.js";

export class ChangeUserStatusCommand extends Command<void> {
  constructor(
    readonly userId: bigint,
    readonly status: UserStatus,
    readonly actor: Actor = SYSTEM_ACTOR,
  ) {
    super();
  }
}
