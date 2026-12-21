import { describe, expect, it } from "vitest";
import { createDemoOrder } from "@/api/create-demo-order";
import orderJson from "@/data/order.json";
import { mapOrderDto, type OrderDto } from "@/entities/order";
import {
  getBuyerActionHint,
  getBuyerNextAction,
  getPaymentHint,
  getPaymentStatusLabel,
  getProcessingNow,
  getProcessingStatusLabel,
  getTotalCaption,
  getTotalChangeHint,
  isBuyerActionRequired,
} from "./status";

const order = mapOrderDto(orderJson as OrderDto);

describe("buyer-facing status rules", () => {
  it("separates processing and payment labels", () => {
    expect(getProcessingStatusLabel(order.processingStatus)).toBe(
      "Подбираем товары",
    );
    expect(getPaymentStatusLabel(order.paymentStatus)).toBe("Не оплачено");
  });

  it("explains that the current total is preliminary", () => {
    expect(getTotalCaption(order)).toBe("Предварительно по 9 позициям");
    expect(getTotalChangeHint(order)).toBe(
      "Итог изменится после подбора 10-й позиции.",
    );
    expect(getBuyerNextAction(order)).toContain("9 из 10");
    expect(isBuyerActionRequired(order)).toBe(false);
  });

  it("tells the buyer that matching is in progress and payment is early", () => {
    expect(getProcessingNow(order)).toBe(
      "Сейчас подбираем товары: готово 9 из 10 позиций.",
    );
    expect(getBuyerActionHint(order)).toBe(
      "Сейчас от вас ничего не требуется. Оплачивать счёт пока рано.",
    );
    expect(getPaymentHint(order)).toContain("Оплата ещё не требуется");
  });

  it("shows that a received order has no total or invoice yet", () => {
    const receivedOrder = createDemoOrder(orderJson as OrderDto, "received");

    expect(getProcessingStatusLabel(receivedOrder.processingStatus)).toBe(
      "Заявка принята",
    );
    expect(getTotalCaption(receivedOrder)).toBe("Итог появится после подбора");
    expect(getTotalChangeHint(receivedOrder)).toBe(
      "Сумма появится, когда начнётся подбор товаров.",
    );
    expect(getBuyerActionHint(receivedOrder)).toContain(
      "Оплачивать счёт пока рано",
    );
    expect(receivedOrder.invoice).toBeNull();
  });

  it("asks the buyer to review and pay when the offer is ready", () => {
    const offerReadyOrder = createDemoOrder(
      orderJson as OrderDto,
      "offer_ready",
    );

    expect(getProcessingStatusLabel(offerReadyOrder.processingStatus)).toBe(
      "Предложение готово",
    );
    expect(getTotalCaption(offerReadyOrder)).toBe("Итого по заявке");
    expect(getTotalChangeHint(offerReadyOrder)).toBeNull();
    expect(isBuyerActionRequired(offerReadyOrder)).toBe(true);
    expect(getBuyerActionHint(offerReadyOrder)).toContain("оплатите счёт");
  });

  it("keeps payment separate after the order is paid and fulfilling", () => {
    const fulfillingOrder = createDemoOrder(
      orderJson as OrderDto,
      "fulfilling",
    );

    expect(getProcessingStatusLabel(fulfillingOrder.processingStatus)).toBe(
      "Готовим отгрузку",
    );
    expect(getPaymentStatusLabel(fulfillingOrder.paymentStatus)).toBe(
      "Оплачено",
    );
    expect(isBuyerActionRequired(fulfillingOrder)).toBe(false);
    expect(getBuyerActionHint(fulfillingOrder)).toContain("Ожидайте отгрузку");
    expect(getPaymentHint(fulfillingOrder)).toContain("Оплата получена");
  });
});
