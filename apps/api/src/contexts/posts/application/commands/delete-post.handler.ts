import { Inject } from "@nestjs/common";
import {
  CommandBus,
  CommandHandler,
  EventBus,
  type ICommandHandler,
} from "@nestjs/cqrs";
import { DetachAssetsCommand } from "../../../storage/application/commands/detach-assets.command.js";
import { PostDeletedEvent } from "../../domain/events/post-deleted.event.js";
import { PostNotFoundError } from "../../domain/post.errors.js";
import { checkCanEdit } from "../../domain/post.js";
import {
  POST_REPOSITORY,
  type PostRepository,
} from "../../domain/post.repository.js";
import { DeletePostCommand } from "./delete-post.command.js";

@CommandHandler(DeletePostCommand)
export class DeletePostHandler implements ICommandHandler<DeletePostCommand> {
  constructor(
    @Inject(POST_REPOSITORY) private readonly posts: PostRepository,
    private readonly commands: CommandBus,
    private readonly events: EventBus,
  ) {}

  async execute({ postId, actor, meta }: DeletePostCommand): Promise<void> {
    const post = await this.posts.findById(postId);
    if (!post) {
      throw new PostNotFoundError();
    }
    checkCanEdit(actor, post);
    post.delete(new Date(), await this.posts.hasLiveChildren(postId));
    await this.posts.save(post);
    // After the commit
    this.events.publish(
      new PostDeletedEvent(postId, post.title, actor.id, meta),
    );
    // Asset usages have no FK to the post: release its files (they stay in
    // the library)
    await this.commands.execute(new DetachAssetsCommand("post", postId));
  }
}
