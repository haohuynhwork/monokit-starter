import { Inject } from "@nestjs/common";
import { CommandHandler, EventBus, type ICommandHandler } from "@nestjs/cqrs";
import { metaOf } from "../../../../common/domain/actor.js";
import { parseKey } from "../../domain/config.js";
import {
  CONFIG_REPOSITORY,
  type ConfigRepository,
} from "../../domain/config.repository.js";
import { ConfigResetEvent } from "../../domain/events/config-reset.event.js";
import { ResetConfigCommand } from "./reset-config.command.js";

@CommandHandler(ResetConfigCommand)
export class ResetConfigHandler implements ICommandHandler<ResetConfigCommand> {
  constructor(
    @Inject(CONFIG_REPOSITORY) private readonly configs: ConfigRepository,
    private readonly events: EventBus,
  ) {}

  async execute({ key, actor }: ResetConfigCommand): Promise<void> {
    const configKey = parseKey(key);
    await this.configs.reset(configKey);
    // After the commit
    this.events.publish(
      new ConfigResetEvent(configKey, actor.userId, metaOf(actor)),
    );
  }
}
