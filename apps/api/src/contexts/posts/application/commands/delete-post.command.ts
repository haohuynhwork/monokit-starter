import { Command } from "@nestjs/cqrs";
import type { RequestMeta } from "../../../../common/domain/actor.js";
import type { Actor } from "../../domain/post.js";

// Soft delete; refused while it has children
export class DeletePostCommand extends Command<void> {
  constructor(
    readonly postId: bigint,
    readonly actor: Actor,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {
    super();
  }
}
