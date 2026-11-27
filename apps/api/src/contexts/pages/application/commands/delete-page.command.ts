import { Command } from "@nestjs/cqrs";
import { type Actor, SYSTEM_ACTOR } from "../../../../common/domain/actor.js";

// Soft delete; refused while it has pages under it
export class DeletePageCommand extends Command<void> {
  constructor(
    readonly pageId: bigint,
    readonly actor: Actor = SYSTEM_ACTOR,
  ) {
    super();
  }
}
