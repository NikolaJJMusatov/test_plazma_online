import { describe, expect, it } from "vitest";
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
});
