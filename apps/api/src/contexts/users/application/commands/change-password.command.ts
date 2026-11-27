import { Command } from "@nestjs/cqrs";
import type { RequestMeta } from "../../../../common/domain/actor.js";

export class ChangePasswordCommand extends Command<void> {
  constructor(
    readonly userId: bigint,
    readonly currentPassword: string,
    readonly newPassword: string,
    // Mail "your password was changed"
    readonly notify: boolean,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {
    super();
  }
}
