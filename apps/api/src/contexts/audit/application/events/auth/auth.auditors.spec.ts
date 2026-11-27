import type { CommandBus } from "@nestjs/cqrs";
import { LoginFailedEvent } from "../../../../auth/domain/events/login-failed.event.js";
import { LoginSucceededEvent } from "../../../../auth/domain/events/login-succeeded.event.js";
import { PasswordResetEvent } from "../../../../auth/domain/events/password-reset.event.js";
import { SessionRevokedEvent } from "../../../../auth/domain/events/session-revoked.event.js";
import { SessionsRevokedEvent } from "../../../../auth/domain/events/sessions-revoked.event.js";
import { RecordAuditEventCommand } from "../../commands/record-audit-event.command.js";
import { loginFailedEntry } from "./login-failed.handler.js";
import {
  LoginSucceededAuditor,
  loginSucceededEntry,
} from "./login-succeeded.handler.js";
import { passwordResetEntry } from "./password-reset.handler.js";
import { sessionRevokedEntry } from "./session-revoked.handler.js";
import { sessionsRevokedEntry } from "./sessions-revoked.handler.js";

const meta = {
  ip: "10.0.0.1",
  userAgent: "ua",
};

describe("audit event mapping: auth", () => {
  it("auth.login", () => {
    expect(
      loginSucceededEntry(new LoginSucceededEvent(4n, "password", meta)),
    ).toMatchObject({
      actor: {
        userId: 4n,
        ip: "10.0.0.1",
      },
      action: "auth.login",
      entity: {
        type: "user",
        id: "4",
      },
      data: {
        provider: "password",
      },
    });
  });

  it("auth.login_failed is anonymous, with no target", () => {
    expect(
      loginFailedEntry(new LoginFailedEvent("invalid_credentials", meta)),
    ).toEqual({
      actor: {
        userId: null,
        ...meta,
      },
      action: "auth.login_failed",
      entity: null,
      data: {
        reason: "invalid_credentials",
      },
    });
  });

  it("auth.password_reset: the user acts on itself", () => {
    expect(passwordResetEntry(new PasswordResetEvent(5n, meta))).toEqual({
      actor: {
        userId: 5n,
        ...meta,
      },
      action: "auth.password_reset",
      entity: {
        type: "user",
        id: "5",
      },
      data: {},
    });
  });

  it("an auditor sends the entry as a RecordAuditEventCommand", async () => {
    const commands = {
      execute: vi.fn().mockResolvedValue(undefined),
    };
    const event = new LoginSucceededEvent(4n, "password");
    await new LoginSucceededAuditor(commands as unknown as CommandBus).handle(
      event,
    );
    expect(commands.execute).toHaveBeenCalledWith(
      new RecordAuditEventCommand(loginSucceededEntry(event)),
    );
  });

  it.each([
    [
      sessionRevokedEntry(new SessionRevokedEvent(4n, 9n, meta)),
      "auth.session_revoked",
      "user",
      "4",
      {
        sessionId: "9",
      },
    ],
    [
      sessionsRevokedEntry(new SessionsRevokedEvent(4n, "password_reset")),
      "auth.sessions_revoked",
      "user",
      "4",
      {
        reason: "password_reset",
      },
    ],
  ])("mapping %#", (entry, action, type, id, data) => {
    expect(entry).toMatchObject({
      action,
      entity: {
        type,
        id,
      },
    });
    expect(entry.data).toEqual(data);
  });
});
