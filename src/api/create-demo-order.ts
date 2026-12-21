import {
  mapOrderDto,
  type Order,
  type OrderDto,
  type OrderItemDto,
} from "@/entities/order";
import type { DemoState } from "./demo-state";

const DEMO_ITEM_10_UNIT_PRICE_KOPECKS = 186400;

function cloneOrderDto(source: OrderDto): OrderDto {
  return structuredClone(source);
}

function toPendingItem(item: OrderItemDto): OrderItemDto {
  return {
    ...item,
    supplierName: null,
    supplierSku: null,
    unitPriceKopecks: null,
    lineTotalKopecks: null,
    shippingEta: null,
    status: "pending",
  };
}

function matchPendingItem(item: OrderItemDto): OrderItemDto {
  if (item.status !== "pending") {
    return item;
  }

  return {
    ...item,
    supplierName:
      "Тройник ПВХ переходной для наружной канализации DN160/110, 45°",
    supplierSku: "DEMO-010",
    unitPriceKopecks: DEMO_ITEM_10_UNIT_PRICE_KOPECKS,
    lineTotalKopecks: item.quantity * DEMO_ITEM_10_UNIT_PRICE_KOPECKS,
    shippingEta: "5-7 рабочих дней после оплаты",
    status: "matched",
  };
}

function sumLineTotals(items: OrderItemDto[]): number {
  return items.reduce((total, item) => total + (item.lineTotalKopecks ?? 0), 0);
}

function withMatchedTotals(dto: OrderDto): OrderDto {
  const items = dto.items.map(matchPendingItem);

  return {
    ...dto,
    items,
    processedCount: items.filter((item) => item.status === "matched").length,
    totalKopecks: sumLineTotals(items),
  };
}

export function createDemoOrderDto(
  source: OrderDto,
  demoState: DemoState,
): OrderDto {
  const dto = cloneOrderDto(source);

  if (demoState === "matching") {
    return dto;
  }

  if (demoState === "received") {
    const items = dto.items.map(toPendingItem);

    return {
      ...dto,
      paymentStatus: "unpaid",
      processedCount: 0,
      totalKopecks: 0,
      invoice: null,
      items,
    };
  }

  const matchedDto = withMatchedTotals(dto);

  if (demoState === "fulfilling") {
    return {
      ...matchedDto,
      paymentStatus: "paid",
    };
  }

  return {
    ...matchedDto,
    paymentStatus: "unpaid",
  };
}

export function createDemoOrder(source: OrderDto, demoState: DemoState): Order {
  const order = mapOrderDto(createDemoOrderDto(source, demoState));

  if (demoState === "fulfilling") {
    return {
      ...order,
      processingStatus: "fulfilling",
    };
  }

  return order;
}
