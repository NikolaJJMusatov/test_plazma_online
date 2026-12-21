import type { OrderDto, OrderItemDto } from "./dto";
import { assertOrderMoney } from "./money";
import type {
  Currency,
  Invoice,
  Order,
  OrderItem,
  OrderItemStatus,
  PaymentStatus,
  ProcessingStatus,
} from "./types";

const PAYMENT_STATUSES: PaymentStatus[] = [
  "unpaid",
  "awaiting_payment",
  "paid",
  "refunded",
];

const ITEM_STATUSES: OrderItemStatus[] = ["pending", "matched", "unavailable"];

const PUBLIC_INVOICE_URL = "/invoice-demo.pdf";

function assertCondition(
  condition: unknown,
  message: string,
): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

function isPaymentStatus(value: string): value is PaymentStatus {
  return PAYMENT_STATUSES.includes(value as PaymentStatus);
}

function isItemStatus(value: string): value is OrderItemStatus {
  return ITEM_STATUSES.includes(value as OrderItemStatus);
}

function isCurrency(value: string): value is Currency {
  return value === "RUB";
}

function assertInteger(value: number, field: string) {
  assertCondition(
    Number.isInteger(value),
    `${field} must be an integer amount in kopecks or a count`,
  );
}

function assertNullableInteger(value: number | null, field: string) {
  if (value === null) {
    return;
  }

  assertInteger(value, field);
}

function resolveProcessingStatus(items: OrderItem[]): ProcessingStatus {
  const hasPendingItems = items.some((item) => item.status === "pending");
  const hasMatchedItems = items.some((item) => item.status === "matched");

  if (hasPendingItems && hasMatchedItems) {
    return "matching";
  }

  if (hasPendingItems) {
    return "received";
  }

  return "offer_ready";
}

function mapInvoice(invoice: OrderDto["invoice"]): Invoice | null {
  if (!invoice) {
    return null;
  }

  return {
    number: invoice.number,
    filename: invoice.filename,
    url: PUBLIC_INVOICE_URL,
    isTraining: invoice.isTraining,
    note: invoice.note,
  };
}

function mapOrderItem(item: OrderItemDto): OrderItem {
  assertCondition(
    isItemStatus(item.status),
    `Unknown item status: ${item.status}`,
  );
  assertInteger(item.id, "item.id");
  assertInteger(item.quantity, "item.quantity");
  assertNullableInteger(item.unitPriceKopecks, "item.unitPriceKopecks");
  assertNullableInteger(item.lineTotalKopecks, "item.lineTotalKopecks");

  if (item.status === "pending") {
    assertCondition(
      item.unitPriceKopecks === null && item.lineTotalKopecks === null,
      "Pending item must keep price fields as null",
    );
  }

  if (item.status === "matched") {
    assertCondition(
      item.supplierName !== null &&
        item.unitPriceKopecks !== null &&
        item.lineTotalKopecks !== null,
      "Matched item must include supplier name and prices",
    );
  }

  return {
    id: item.id,
    clientName: item.clientName,
    supplierName: item.supplierName,
    supplierSku: item.supplierSku,
    quantity: item.quantity,
    unit: item.unit,
    unitPriceKopecks: item.unitPriceKopecks,
    lineTotalKopecks: item.lineTotalKopecks,
    shippingEta: item.shippingEta,
    status: item.status,
  };
}

export function mapOrderDto(dto: OrderDto): Order {
  assertCondition(
    isPaymentStatus(dto.paymentStatus),
    `Unknown payment status: ${dto.paymentStatus}`,
  );
  assertCondition(
    isCurrency(dto.currency),
    `Unknown currency: ${dto.currency}`,
  );
  assertInteger(dto.processedCount, "processedCount");
  assertInteger(dto.totalCount, "totalCount");
  assertInteger(dto.totalKopecks, "totalKopecks");
  assertCondition(dto.items.length > 0, "Order must contain items");

  const items = dto.items.map(mapOrderItem);
  const processedCount = items.filter(
    (item) => item.status === "matched",
  ).length;

  assertCondition(
    processedCount === dto.processedCount,
    "processedCount does not match matched items",
  );
  assertCondition(
    items.length === dto.totalCount,
    "totalCount does not match items length",
  );

  const order: Order = {
    number: dto.number,
    processingStatus: resolveProcessingStatus(items),
    paymentStatus: dto.paymentStatus,
    processedCount,
    totalCount: dto.totalCount,
    currency: dto.currency,
    totalKopecks: dto.totalKopecks,
    payer: dto.payer,
    invoice: mapInvoice(dto.invoice),
    items,
  };

  assertOrderMoney(order);

  return order;
}
