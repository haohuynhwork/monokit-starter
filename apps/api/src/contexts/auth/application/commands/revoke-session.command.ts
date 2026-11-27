import { Command } from "@nestjs/cqrs";
import type { RequestMeta } from "../../../../common/domain/actor.js";

// Signs one device out: its refresh token stops working. Its access token
// still works until it expires (up to 15 minutes).
export class RevokeSessionCommand extends Command<void> {
  constructor(
    readonly userId: bigint,
    readonly sessionId: bigint,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {
    super();
  }
}
