import { ConfigResetEvent } from "../../../../configs/domain/events/config-reset.event.js";
import { ConfigUpdatedEvent } from "../../../../configs/domain/events/config-updated.event.js";
import { configResetEntry } from "./config-reset.handler.js";
import { configUpdatedEntry } from "./config-updated.handler.js";

const meta = {
  ip: "10.0.0.1",
  userAgent: "ua",
};

describe("audit event mapping: configs", () => {
  it("configs.updated stores the key, not the value", () => {
    const entry = configUpdatedEntry(
      new ConfigUpdatedEvent("mail.smtp", 1n, meta),
    );
    expect(entry).toMatchObject({
      action: "configs.updated",
      entity: {
        type: "config",
        id: "mail.smtp",
      },
      data: {
        key: "mail.smtp",
      },
    });
  });

  it.each([
    [
      configResetEntry(new ConfigResetEvent("mail.smtp", 1n)),
      "configs.reset",
      "config",
      "mail.smtp",
      {
        key: "mail.smtp",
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
