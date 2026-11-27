import { Command } from "@nestjs/cqrs";
import { type Actor, SYSTEM_ACTOR } from "../../../../common/domain/actor.js";

export class ResetConfigCommand extends Command<void> {
  constructor(
    readonly key: string,
    readonly actor: Actor = SYSTEM_ACTOR,
  ) {
    super();
  }
}
