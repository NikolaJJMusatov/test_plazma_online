import { describe, expect, it } from "vitest";
import orderJson from "@/data/order.json";
import { mapOrderDto, type OrderDto } from "@/entities/order";
import {
  calculateMatchedTotalKopecks,
  getExpectedLineTotalKopecks,
  isTotalFinal,
} from "./money";

const order = mapOrderDto(orderJson as OrderDto);

describe("order money rules", () => {
  it("calculates matched line totals from quantity and unit price", () => {
    const firstItem = order.items[0];

    expect(getExpectedLineTotalKopecks(firstItem)).toBe(1630400);
    expect(firstItem.lineTotalKopecks).toBe(1630400);
  });

  it("sums only matched items to the training total", () => {
    expect(calculateMatchedTotalKopecks(order.items)).toBe(13178600);
    expect(order.totalKopecks).toBe(13178600);
  });

  it("keeps the pending item out of the total", () => {
    const pendingItem = order.items.find((item) => item.status === "pending");

    expect(pendingItem?.unitPriceKopecks).toBeNull();
    expect(pendingItem?.lineTotalKopecks).toBeNull();
    expect(isTotalFinal(order)).toBe(false);
  });
});
