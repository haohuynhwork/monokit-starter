import { AssetDeletedEvent } from "../../../../storage/domain/events/asset-deleted.event.js";
import { AssetVisibilityChangedEvent } from "../../../../storage/domain/events/asset-visibility-changed.event.js";
import { assetDeletedEntry } from "./asset-deleted.handler.js";
import { assetVisibilityChangedEntry } from "./asset-visibility-changed.handler.js";

describe("audit event mapping: storage", () => {
  it("storage.asset_deleted, by the system too", () => {
    expect(assetDeletedEntry(new AssetDeletedEvent(9n, "a.png", null))).toEqual(
      {
        actor: {
          userId: null,
        },
        action: "storage.asset_deleted",
        entity: {
          type: "asset",
          id: "9",
        },
        data: {
          filename: "a.png",
        },
      },
    );
  });

  it.each([
    [
      assetVisibilityChangedEntry(
        new AssetVisibilityChangedEvent(9n, "a.pdf", "private", "public", 1n),
      ),
      "storage.visibility_changed",
      "asset",
      "9",
      {
        filename: "a.pdf",
        from: "private",
        to: "public",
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
