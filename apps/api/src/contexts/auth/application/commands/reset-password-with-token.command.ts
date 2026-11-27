import { Command } from "@nestjs/cqrs";
import type { RequestMeta } from "../../../../common/domain/actor.js";

// Sets a new password from a reset link's token
export class ResetPasswordWithTokenCommand extends Command<void> {
  constructor(
    readonly token: string,
    readonly newPassword: string,
    // Mail "your password was changed"
    readonly notify: boolean,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {
    super();
  }
}
