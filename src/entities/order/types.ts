export type ProcessingStatus =
  | "received"
  | "matching"
  | "needs_clarification"
  | "offer_ready"
  | "fulfilling"
  | "completed"
  | "cancelled";

export type PaymentStatus = "unpaid" | "awaiting_payment" | "paid" | "refunded";

export type OrderItemStatus = "pending" | "matched" | "unavailable";

export type Currency = "RUB";

export type Payer = {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
};

export type Invoice = {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
};

export type OrderItem = {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: OrderItemStatus;
};

export type Order = {
  number: string;
  processingStatus: ProcessingStatus;
  paymentStatus: PaymentStatus;
  processedCount: number;
  totalCount: number;
  currency: Currency;
  totalKopecks: number;
  payer: Payer;
  invoice: Invoice | null;
  items: OrderItem[];
};
