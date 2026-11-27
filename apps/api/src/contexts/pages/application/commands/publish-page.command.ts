import { Command } from "@nestjs/cqrs";
import { type Actor, SYSTEM_ACTOR } from "../../../../common/domain/actor.js";

// Now, or at a future `at` (scheduled)
export class PublishPageCommand extends Command<void> {
  constructor(
    readonly pageId: bigint,
    readonly at?: Date,
    readonly actor: Actor = SYSTEM_ACTOR,
  ) {
    super();
  }
}
