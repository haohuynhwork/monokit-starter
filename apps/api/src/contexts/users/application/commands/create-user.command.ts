import { Command } from "@nestjs/cqrs";
import { type Actor, SYSTEM_ACTOR } from "../../../../common/domain/actor.js";
import type { UserProfile, UserRole } from "../../domain/user.js";

// Returns the new user's id
export class CreateUserCommand extends Command<bigint> {
  constructor(
    readonly email: string,
    readonly password: string,
    // `phone.number` as typed; the handler parses it
    readonly profile: UserProfile,
    readonly role?: UserRole,
    // The admin creating it; the system for sign-ups and seeders
    readonly actor: Actor = SYSTEM_ACTOR,
  ) {
    super();
  }
}
