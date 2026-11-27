import { Command } from "@nestjs/cqrs";
import { type Actor, SYSTEM_ACTOR } from "../../../../common/domain/actor.js";

// Back to draft
export class UnpublishPageCommand extends Command<void> {
  constructor(
    readonly pageId: bigint,
    readonly actor: Actor = SYSTEM_ACTOR,
  ) {
    super();
  }
}
