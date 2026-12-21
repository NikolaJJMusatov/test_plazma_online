import { describe, expect, it } from "vitest";
import orderJson from "@/data/order.json";
import { isTotalFinal, type OrderDto } from "@/entities/order";
import { createDemoOrder } from "./create-demo-order";
import { resolveDemoState } from "./demo-state";

const source = orderJson as OrderDto;

describe("demo order states", () => {
  it("keeps the original training JSON unchanged", () => {
    const snapshot = structuredClone(source);

    createDemoOrder(source, "received");
    createDemoOrder(source, "offer_ready");
    createDemoOrder(source, "fulfilling");

    expect(source).toEqual(snapshot);
  });

  it("builds a received order without prices or an invoice", () => {
    const order = createDemoOrder(source, "received");

    expect(order.processingStatus).toBe("received");
    expect(order.paymentStatus).toBe("unpaid");
    expect(order.processedCount).toBe(0);
    expect(order.totalKopecks).toBe(0);
    expect(order.invoice).toBeNull();
    expect(order.items.every((item) => item.status === "pending")).toBe(true);
    expect(order.items.every((item) => item.unitPriceKopecks === null)).toBe(
      true,
    );
  });

  it("keeps matching as the real 9 of 10 training order", () => {
    const order = createDemoOrder(source, "matching");

    expect(order.processingStatus).toBe("matching");
    expect(order.processedCount).toBe(9);
    expect(order.totalKopecks).toBe(13178600);
    expect(order.invoice?.number).toBe("DEMO-853933");
    expect(isTotalFinal(order)).toBe(false);
  });

  it("completes matching for the offer-ready state", () => {
    const order = createDemoOrder(source, "offer_ready");
    const lastItem = order.items[9];

    expect(order.processingStatus).toBe("offer_ready");
    expect(order.paymentStatus).toBe("unpaid");
    expect(order.processedCount).toBe(10);
    expect(order.totalKopecks).toBe(13924200);
    expect(order.invoice).not.toBeNull();
    expect(isTotalFinal(order)).toBe(true);
    expect(lastItem?.status).toBe("matched");
    expect(lastItem?.supplierSku).toBe("DEMO-010");
    expect(lastItem?.lineTotalKopecks).toBe(745600);
  });

  it("marks the fulfilling state as paid", () => {
    const order = createDemoOrder(source, "fulfilling");

    expect(order.processingStatus).toBe("fulfilling");
    expect(order.paymentStatus).toBe("paid");
    expect(order.processedCount).toBe(10);
    expect(order.totalKopecks).toBe(13924200);
    expect(order.invoice).not.toBeNull();
  });

  it("falls back to matching for an unknown demo query", () => {
    expect(resolveDemoState(undefined)).toBe("matching");
    expect(resolveDemoState("unknown")).toBe("matching");
    expect(resolveDemoState("offer_ready")).toBe("offer_ready");
  });
});
