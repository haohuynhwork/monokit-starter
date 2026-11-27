import { Command } from "@nestjs/cqrs";
import type { RequestMeta } from "../../../../common/domain/actor.js";

// Signs the user out everywhere (logout-all, password reset): every refresh
// token fails. Access tokens still work until they expire (up to 15 minutes).
export class RevokeAllSessionsCommand extends Command<void> {
  constructor(
    readonly userId: bigint,
    // Why, for audit
    readonly reason: "logout_all" | "password_reset" = "logout_all",
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {
    super();
  }
}
