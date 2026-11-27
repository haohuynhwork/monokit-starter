import { Inject } from "@nestjs/common";
import {
  CommandBus,
  CommandHandler,
  EventBus,
  type ICommandHandler,
} from "@nestjs/cqrs";
import { metaOf } from "../../../../common/domain/actor.js";
import { DetachAssetsCommand } from "../../../storage/application/commands/detach-assets.command.js";
import { PageDeletedEvent } from "../../domain/events/page-deleted.event.js";
import { PageNotFoundError } from "../../domain/page.errors.js";
import {
  PAGE_REPOSITORY,
  type PageRepository,
} from "../../domain/page.repository.js";
import { DeletePageCommand } from "./delete-page.command.js";

@CommandHandler(DeletePageCommand)
export class DeletePageHandler implements ICommandHandler<DeletePageCommand> {
  constructor(
    @Inject(PAGE_REPOSITORY) private readonly pages: PageRepository,
    private readonly commands: CommandBus,
    private readonly events: EventBus,
  ) {}

  async execute({ pageId, actor }: DeletePageCommand): Promise<void> {
    const page = await this.pages.findById(pageId);
    if (!page) {
      throw new PageNotFoundError();
    }
    page.delete(new Date(), await this.pages.hasLiveChildren(pageId));
    await this.pages.save(page);
    // After the commit
    this.events.publish(
      new PageDeletedEvent(pageId, page.title, actor.userId, metaOf(actor)),
    );
    // The files stay in the library
    await this.commands.execute(new DetachAssetsCommand("page", pageId));
  }
}
