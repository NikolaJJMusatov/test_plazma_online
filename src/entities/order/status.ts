import type { Order, PaymentStatus, ProcessingStatus } from "./types";
import { isTotalFinal } from "./money";

const PROCESSING_STATUS_LABELS: Record<ProcessingStatus, string> = {
  received: "Заявка принята",
  matching: "Подбираем товары",
  needs_clarification: "Нужно уточнение",
  offer_ready: "Предложение готово",
  fulfilling: "Готовим отгрузку",
  completed: "Заявка выполнена",
  cancelled: "Заявка отменена",
};

const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  unpaid: "Не оплачено",
  awaiting_payment: "Ожидаем оплату",
  paid: "Оплачено",
  refunded: "Возврат оформлен",
};

export function getProcessingStatusLabel(status: ProcessingStatus): string {
  return PROCESSING_STATUS_LABELS[status];
}

export function getPaymentStatusLabel(status: PaymentStatus): string {
  return PAYMENT_STATUS_LABELS[status];
}

export function getBuyerNextAction(order: Order): string {
  if (order.processingStatus === "cancelled") {
    return "Обработка заявки остановлена. Дополнительных действий не требуется.";
  }

  if (order.processingStatus === "needs_clarification") {
    return "Нужен ваш ответ, чтобы продолжить подбор товаров.";
  }

  if (order.processingStatus === "received") {
    return "Заявка принята. Мы сообщим, когда начнётся подбор товаров.";
  }

  if (order.processingStatus === "matching") {
    return "Пока можно смотреть уже подобранные позиции. Итог ещё может измениться.";
  }

  if (
    order.processingStatus === "offer_ready" &&
    order.paymentStatus !== "paid"
  ) {
    return "Проверьте предложение и оплатите счёт, когда будете готовы.";
  }

  if (order.processingStatus === "fulfilling") {
    return "Оплата учтена. Ожидайте отгрузку по срокам в позициях.";
  }

  if (order.processingStatus === "completed") {
    return "Заявка выполнена. Дополнительных действий не требуется.";
  }

  return "Следите за обновлением статуса заявки.";
}

export function getTotalCaption(order: Order): string {
  if (!isTotalFinal(order)) {
    return `Предварительно по ${order.processedCount} из ${order.totalCount} позиций`;
  }

  return "Итого по заявке";
}

export function isBuyerActionRequired(order: Order): boolean {
  return (
    order.processingStatus === "needs_clarification" ||
    (order.processingStatus === "offer_ready" && order.paymentStatus !== "paid")
  );
}
