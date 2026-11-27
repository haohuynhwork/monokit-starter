import { Command } from "@nestjs/cqrs";
import type { RequestMeta } from "../../../../common/domain/actor.js";
import type { Actor } from "../../domain/post.js";

// Back to draft
export class UnpublishPostCommand extends Command<void> {
  constructor(
    readonly postId: bigint,
    readonly actor: Actor,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {
    super();
  }
}
