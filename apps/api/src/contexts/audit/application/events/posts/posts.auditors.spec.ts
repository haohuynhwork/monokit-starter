import { PostDeletedEvent } from "../../../../posts/domain/events/post-deleted.event.js";
import { PostMovedEvent } from "../../../../posts/domain/events/post-moved.event.js";
import { PostPublishedEvent } from "../../../../posts/domain/events/post-published.event.js";
import { PostUnpublishedEvent } from "../../../../posts/domain/events/post-unpublished.event.js";
import { postDeletedEntry } from "./post-deleted.handler.js";
import { postMovedEntry } from "./post-moved.handler.js";
import { postPublishedEntry } from "./post-published.handler.js";
import { postUnpublishedEntry } from "./post-unpublished.handler.js";

const meta = {
  ip: "10.0.0.1",
  userAgent: "ua",
};

describe("audit event mapping: posts", () => {
  it("posts.published", () => {
    expect(
      postPublishedEntry(
        new PostPublishedEvent(7n, "Paris", "travel/paris", 1n, meta),
      ),
    ).toEqual({
      actor: {
        userId: 1n,
        ...meta,
      },
      action: "posts.published",
      entity: {
        type: "post",
        id: "7",
      },
      data: {
        title: "Paris",
        path: "travel/paris",
      },
    });
  });

  it("posts.unpublished and posts.deleted", () => {
    expect(
      postUnpublishedEntry(new PostUnpublishedEvent(7n, 1n, meta)),
    ).toEqual({
      actor: {
        userId: 1n,
        ...meta,
      },
      action: "posts.unpublished",
      entity: {
        type: "post",
        id: "7",
      },
      data: {},
    });
    expect(
      postDeletedEntry(new PostDeletedEvent(7n, "Paris", 1n)),
    ).toMatchObject({
      action: "posts.deleted",
      data: {
        title: "Paris",
      },
    });
  });

  it.each([
    [
      postMovedEntry(new PostMovedEvent(7n, null, 2n, 1n)),
      "posts.moved",
      "post",
      "7",
      {
        from: null,
        to: "2",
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
