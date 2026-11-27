import { PasswordChangedEvent } from "../../../../users/domain/events/password-changed.event.js";
import { UserCreatedEvent } from "../../../../users/domain/events/user-created.event.js";
import { UserStatusChangedEvent } from "../../../../users/domain/events/user-status-changed.event.js";
import { passwordChangedEntry } from "./password-changed.handler.js";
import { userCreatedEntry } from "./user-created.handler.js";
import { userStatusChangedEntry } from "./user-status-changed.handler.js";

const meta = {
  ip: "10.0.0.1",
  userAgent: "ua",
};

describe("audit event mapping: users", () => {
  it("users.created, by an admin or by signing up", () => {
    expect(
      userCreatedEntry(new UserCreatedEvent(5n, "editor", 1n, meta)),
    ).toEqual({
      actor: {
        userId: 1n,
        ...meta,
      },
      action: "users.created",
      entity: {
        type: "user",
        id: "5",
      },
      data: {
        role: "editor",
      },
    });
    expect(
      userCreatedEntry(new UserCreatedEvent(5n, "customer", null)).actor,
    ).toEqual({
      userId: null,
    });
  });

  it("users.disabled / users.enabled follow the new status", () => {
    expect(
      userStatusChangedEntry(
        new UserStatusChangedEvent(5n, "active", "disabled", 1n),
      ).action,
    ).toBe("users.disabled");
    expect(
      userStatusChangedEntry(
        new UserStatusChangedEvent(5n, "disabled", "active", 1n),
      ).action,
    ).toBe("users.enabled");
  });

  it("auth.password_changed: the user acts on itself", () => {
    expect(passwordChangedEntry(new PasswordChangedEvent(5n, meta))).toEqual({
      actor: {
        userId: 5n,
        ...meta,
      },
      action: "auth.password_changed",
      entity: {
        type: "user",
        id: "5",
      },
      data: {},
    });
  });
});
