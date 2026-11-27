import { PageDeletedEvent } from "../../../../pages/domain/events/page-deleted.event.js";
import { PagePublishedEvent } from "../../../../pages/domain/events/page-published.event.js";
import { PageUnpublishedEvent } from "../../../../pages/domain/events/page-unpublished.event.js";
import { pageDeletedEntry } from "./page-deleted.handler.js";
import { pagePublishedEntry } from "./page-published.handler.js";
import { pageUnpublishedEntry } from "./page-unpublished.handler.js";

describe("audit event mapping: pages", () => {
  it.each([
    [
      pagePublishedEntry(
        new PagePublishedEvent(
          5n,
          "About",
          new Date("2027-01-01T00:00:00Z"),
          1n,
        ),
      ),
      "pages.published",
      "page",
      "5",
      {
        title: "About",
        at: "2027-01-01T00:00:00.000Z",
      },
    ],
    [
      pagePublishedEntry(new PagePublishedEvent(5n, "About", null, 1n)),
      "pages.published",
      "page",
      "5",
      {
        title: "About",
      },
    ],
    [
      pageUnpublishedEntry(new PageUnpublishedEvent(5n, "About", null)),
      "pages.unpublished",
      "page",
      "5",
      {
        title: "About",
      },
    ],
    [
      pageDeletedEntry(new PageDeletedEvent(5n, "About", 1n)),
      "pages.deleted",
      "page",
      "5",
      {
        title: "About",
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
