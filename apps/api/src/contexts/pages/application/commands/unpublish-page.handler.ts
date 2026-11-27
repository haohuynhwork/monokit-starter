import { Inject } from "@nestjs/common";
import { CommandHandler, EventBus, type ICommandHandler } from "@nestjs/cqrs";
import { metaOf } from "../../../../common/domain/actor.js";
import { PageUnpublishedEvent } from "../../domain/events/page-unpublished.event.js";
import { PageNotFoundError } from "../../domain/page.errors.js";
import {
  PAGE_REPOSITORY,
  type PageRepository,
} from "../../domain/page.repository.js";
import { UnpublishPageCommand } from "./unpublish-page.command.js";

@CommandHandler(UnpublishPageCommand)
export class UnpublishPageHandler
  implements ICommandHandler<UnpublishPageCommand>
{
  constructor(
    @Inject(PAGE_REPOSITORY) private readonly pages: PageRepository,
    private readonly events: EventBus,
  ) {}

  async execute({ pageId, actor }: UnpublishPageCommand): Promise<void> {
    const page = await this.pages.findById(pageId);
    if (!page) {
      throw new PageNotFoundError();
    }
    page.unpublish();
    await this.pages.save(page);
    // After the commit
    this.events.publish(
      new PageUnpublishedEvent(pageId, page.title, actor.userId, metaOf(actor)),
    );
  }
}
