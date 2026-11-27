import { OrderCancelledEvent } from "../../../../shop/domain/events/order-cancelled.event.js";
import { OrderPaymentChangedEvent } from "../../../../shop/domain/events/order-payment-changed.event.js";
import { OrderPlacedEvent } from "../../../../shop/domain/events/order-placed.event.js";
import { OrderStatusChangedEvent } from "../../../../shop/domain/events/order-status-changed.event.js";
import { ProductDeletedEvent } from "../../../../shop/domain/events/product-deleted.event.js";
import { orderCancelledEntry } from "./order-cancelled.handler.js";
import { orderPaymentChangedEntry } from "./order-payment-changed.handler.js";
import { orderPlacedEntry } from "./order-placed.handler.js";
import { orderStatusChangedEntry } from "./order-status-changed.handler.js";
import { productDeletedEntry } from "./product-deleted.handler.js";

const meta = {
  ip: "10.0.0.1",
  userAgent: "ua",
};

describe("audit event mapping: shop", () => {
  it("orders.placed, with the total as text", () => {
    expect(
      orderPlacedEntry(
        new OrderPlacedEvent(3n, 2n, 1500n, "EUR", [
          9n,
        ]),
      ),
    ).toEqual({
      actor: {
        userId: 2n,
      },
      action: "orders.placed",
      entity: {
        type: "order",
        id: "3",
      },
      data: {
        total: "1500",
        currency: "EUR",
      },
    });
  });

  it("orders.status_changed", () => {
    expect(
      orderStatusChangedEntry(
        new OrderStatusChangedEvent(3n, "pending", "shipped", 1n, meta),
      ),
    ).toMatchObject({
      action: "orders.status_changed",
      entity: {
        type: "order",
        id: "3",
      },
      data: {
        from: "pending",
        to: "shipped",
      },
    });
  });

  it.each([
    [
      orderCancelledEntry(new OrderCancelledEvent(3n, 2n)),
      "orders.cancelled",
      "order",
      "3",
      {
        by: "customer",
      },
    ],
    [
      orderPaymentChangedEntry(
        new OrderPaymentChangedEvent(3n, "unpaid", "paid", 1n),
      ),
      "orders.payment_changed",
      "order",
      "3",
      {
        from: "unpaid",
        to: "paid",
      },
    ],
    [
      productDeletedEntry(new ProductDeletedEvent(8n, "Mug", 1n)),
      "products.deleted",
      "product",
      "8",
      {
        name: "Mug",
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
