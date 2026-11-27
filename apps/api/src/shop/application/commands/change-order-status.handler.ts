import { Inject } from "@nestjs/common";
import { CommandHandler, EventBus, type ICommandHandler } from "@nestjs/cqrs";
import { OrderStatusChangedEvent } from "../../domain/events/order-status-changed.event.js";
import { OrderNotFoundError } from "../../domain/shop.errors.js";
import { checkStaff } from "../../domain/shop.js";
import {
  ORDER_REPOSITORY,
  type OrderRepository,
} from "../../domain/shop.repository.js";
import { ChangeOrderStatusCommand } from "./change-order-status.command.js";

@CommandHandler(ChangeOrderStatusCommand)
export class ChangeOrderStatusHandler
  implements ICommandHandler<ChangeOrderStatusCommand>
{
  constructor(
    @Inject(ORDER_REPOSITORY) private readonly orders: OrderRepository,
    private readonly events: EventBus,
  ) {}

  async execute({
    orderId,
    status,
    trackingNumber,
    actor,
    meta,
  }: ChangeOrderStatusCommand): Promise<void> {
    checkStaff(actor);
    const order = await this.orders.findById(orderId);
    if (!order) {
      throw new OrderNotFoundError();
    }
    const from = order.status;
    order.changeStatus(status, actor.id, trackingNumber);
    await this.orders.save(order);
    // After the commit; a tracking-number edit keeps the status
    if (order.status !== from) {
      this.events.publish(
        new OrderStatusChangedEvent(
          orderId,
          from,
          order.status,
          actor.id,
          meta,
        ),
      );
    }
  }
}
