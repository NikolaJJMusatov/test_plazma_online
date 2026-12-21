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

export function getProcessingNow(order: Order): string {
  if (order.processingStatus === "cancelled") {
    return "Обработка заявки остановлена.";
  }

  if (order.processingStatus === "needs_clarification") {
    return "Подбор приостановлен: по заявке нужно уточнение.";
  }

  if (order.processingStatus === "received") {
    return "Заявка получена и ждёт начала подбора товаров.";
  }

  if (order.processingStatus === "matching") {
    return `Сейчас подбираем товары: готово ${order.processedCount} из ${order.totalCount} позиций.`;
  }

  if (order.processingStatus === "offer_ready") {
    return "Подбор завершён. Предложение и счёт готовы.";
  }

  if (order.processingStatus === "fulfilling") {
    return "Готовим отгрузку подобранных товаров.";
  }

  if (order.processingStatus === "completed") {
    return "Все этапы обработки заявки завершены.";
  }

  return "Следите за обновлением статуса заявки.";
}

export function getBuyerActionHint(order: Order): string {
  if (order.processingStatus === "needs_clarification") {
    return "Нужно ваше действие: ответьте на уточнение, чтобы продолжить подбор.";
  }

  if (
    order.processingStatus === "offer_ready" &&
    order.paymentStatus !== "paid"
  ) {
    return "Нужно ваше действие: проверьте предложение и оплатите счёт, когда будете готовы.";
  }

  if (
    order.processingStatus === "matching" ||
    order.processingStatus === "received"
  ) {
    return "Сейчас от вас ничего не требуется. Оплачивать счёт пока рано.";
  }

  if (order.processingStatus === "fulfilling") {
    return "Сейчас от вас ничего не требуется. Ожидайте отгрузку.";
  }

  return "Дополнительных действий от вас не требуется.";
}

export function getBuyerNextAction(order: Order): string {
  return `${getProcessingNow(order)} ${getBuyerActionHint(order)}`;
}

export function getPaymentHint(order: Order): string {
  if (order.paymentStatus === "paid") {
    return "Оплата получена. Этот статус не меняет этапы обработки заявки.";
  }

  if (order.paymentStatus === "refunded") {
    return "По заявке оформлен возврат.";
  }

  if (order.paymentStatus === "awaiting_payment") {
    return "Счёт выставлен. Оплату можно провести отдельно от этапов обработки.";
  }

  if (order.processingStatus === "offer_ready") {
    return "Заявка не оплачена. Оплатить можно после проверки предложения.";
  }

  return "Заявка не оплачена. Оплата ещё не требуется: сначала закончим подбор товаров.";
}

export function getTotalCaption(order: Order): string {
  if (order.processedCount === 0) {
    return "Итог появится после подбора";
  }

  if (!isTotalFinal(order)) {
    return `Предварительно по ${order.processedCount} позициям`;
  }

  return "Итого по заявке";
}

export function getTotalChangeHint(order: Order): string | null {
  if (isTotalFinal(order)) {
    return null;
  }

  if (order.processedCount === 0) {
    return "Сумма появится, когда начнётся подбор товаров.";
  }

  const pendingItem = order.items.find((item) => item.status === "pending");

  if (pendingItem) {
    return `Итог изменится после подбора ${pendingItem.id}-й позиции.`;
  }

  return "Итог ещё может измениться.";
}

export function isBuyerActionRequired(order: Order): boolean {
  return (
    order.processingStatus === "needs_clarification" ||
    (order.processingStatus === "offer_ready" && order.paymentStatus !== "paid")
  );
}
