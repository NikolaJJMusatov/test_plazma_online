import type { Order, OrderItem } from "./types";

function assertInteger(value: number, field: string) {
  if (!Number.isInteger(value)) {
    throw new Error(`${field} must be an integer`);
  }
}

export function getExpectedLineTotalKopecks(item: OrderItem): number | null {
  if (item.unitPriceKopecks === null) {
    return null;
  }

  assertInteger(item.quantity, "item.quantity");
  assertInteger(item.unitPriceKopecks, "item.unitPriceKopecks");

  return item.quantity * item.unitPriceKopecks;
}

export function calculateMatchedTotalKopecks(items: OrderItem[]): number {
  return items.reduce((total, item) => {
    if (item.status !== "matched" || item.lineTotalKopecks === null) {
      return total;
    }

    assertInteger(item.lineTotalKopecks, "item.lineTotalKopecks");
    return total + item.lineTotalKopecks;
  }, 0);
}

export function getMatchedCount(items: OrderItem[]): number {
  return items.filter((item) => item.status === "matched").length;
}

export function isTotalFinal(order: Order): boolean {
  return order.items.every((item) => item.status !== "pending");
}

export function assertOrderMoney(order: Order) {
  for (const item of order.items) {
    const expectedLineTotal = getExpectedLineTotalKopecks(item);

    if (item.status === "pending") {
      if (item.unitPriceKopecks !== null || item.lineTotalKopecks !== null) {
        throw new Error(`Pending item ${item.id} must not have a price`);
      }
      continue;
    }

    if (item.status === "matched") {
      if (expectedLineTotal === null || item.lineTotalKopecks === null) {
        throw new Error(`Matched item ${item.id} must have a price`);
      }

      if (expectedLineTotal !== item.lineTotalKopecks) {
        throw new Error(`Line total mismatch for item ${item.id}`);
      }
    }
  }

  const matchedTotal = calculateMatchedTotalKopecks(order.items);

  if (matchedTotal !== order.totalKopecks) {
    throw new Error("Order total does not match matched items");
  }
}
