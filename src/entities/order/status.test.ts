import { describe, expect, it } from "vitest";
import orderJson from "@/data/order.json";
import { mapOrderDto, type OrderDto } from "@/entities/order";
import {
  getBuyerNextAction,
  getPaymentStatusLabel,
  getProcessingStatusLabel,
  getTotalCaption,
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
    expect(getTotalCaption(order)).toBe("Предварительно по 9 из 10 позиций");
    expect(getBuyerNextAction(order)).toContain("Итог ещё может измениться");
    expect(isBuyerActionRequired(order)).toBe(false);
  });
});
