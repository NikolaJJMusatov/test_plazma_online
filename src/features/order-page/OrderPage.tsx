import {
  getBuyerNextAction,
  getPaymentStatusLabel,
  getProcessingStatusLabel,
  getTotalCaption,
  type Order,
} from "@/entities/order";
import { formatMoney } from "@/shared/lib/format-money";
import styles from "./OrderPage.module.scss";

type OrderPageProps = {
  order: Order;
};

export function OrderPage({ order }: OrderPageProps) {
  const pendingItem = order.items.find((item) => item.status === "pending");
  const formattedTotal = formatMoney(order.totalKopecks);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.kicker}>Заявка №{order.number}</p>
        <h1 className={styles.title}>
          {getProcessingStatusLabel(order.processingStatus)}
        </h1>
        <p className={styles.lead}>{getBuyerNextAction(order)}</p>
      </section>

      <section className={styles.slots} aria-label="Блоки страницы заявки">
        <article className={styles.slot}>
          <h2>Статус</h2>
          <p>
            Обработка: {getProcessingStatusLabel(order.processingStatus)}.
            Оплата: {getPaymentStatusLabel(order.paymentStatus)}.
          </p>
        </article>
        <article className={styles.slot}>
          <h2>Позиции</h2>
          <p>
            Подобрано {order.processedCount} из {order.totalCount}.
            {pendingItem
              ? ` Ожидает подбора: ${pendingItem.clientName}. Цена: ${
                  formatMoney(pendingItem.unitPriceKopecks) ??
                  "появится после подбора"
                }.`
              : null}
          </p>
        </article>
        <article className={styles.slot}>
          <h2>Итог и счёт</h2>
          <p>
            {getTotalCaption(order)}: {formattedTotal}. Плательщик:{" "}
            {order.payer.name}.
            {order.invoice ? ` Счёт: ${order.invoice.number}.` : null}
          </p>
        </article>
      </section>
    </div>
  );
}
