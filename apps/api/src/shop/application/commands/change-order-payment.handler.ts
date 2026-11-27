import { Inject } from "@nestjs/common";
import { CommandHandler, EventBus, type ICommandHandler } from "@nestjs/cqrs";
import { OrderPaymentChangedEvent } from "../../domain/events/order-payment-changed.event.js";
import { OrderNotFoundError } from "../../domain/shop.errors.js";
import { checkStaff } from "../../domain/shop.js";
import {
  ORDER_REPOSITORY,
  type OrderRepository,
} from "../../domain/shop.repository.js";
import { ChangeOrderPaymentCommand } from "./change-order-payment.command.js";

@CommandHandler(ChangeOrderPaymentCommand)
export class ChangeOrderPaymentHandler
  implements ICommandHandler<ChangeOrderPaymentCommand>
{
  constructor(
    @Inject(ORDER_REPOSITORY) private readonly orders: OrderRepository,
    private readonly events: EventBus,
  ) {}

  async execute({
    orderId,
    paymentStatus,
    actor,
    meta,
  }: ChangeOrderPaymentCommand): Promise<void> {
    checkStaff(actor);
    const order = await this.orders.findById(orderId);
    if (!order) {
      throw new OrderNotFoundError();
    }
    const from = order.paymentStatus;
    order.changePayment(paymentStatus, actor.id, new Date());
    await this.orders.save(order);
    // After the commit; recording the same status again is not an action
    if (from !== paymentStatus) {
      this.events.publish(
        new OrderPaymentChangedEvent(
          orderId,
          from,
          paymentStatus,
          actor.id,
          meta,
        ),
      );
    }
  }
}
