import type { Order } from "@/entities/order";
import styles from "./OrderPage.module.scss";

type OrderPageProps = {
  order: Order;
};

export function OrderPage({ order }: OrderPageProps) {
  const pendingItem = order.items.find((item) => item.status === "pending");

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.kicker}>Заявка №{order.number}</p>
        <h1 className={styles.title}>Данные заявки подключены</h1>
        <p className={styles.lead}>
          Доменная модель собрана из учебного JSON. На следующих этапах здесь
          появятся статусы, позиции, итог и скачивание счёта.
        </p>
      </section>

      <section className={styles.slots} aria-label="Блоки страницы заявки">
        <article className={styles.slot}>
          <h2>Статус</h2>
          <p>
            Обработка: {order.processingStatus}. Оплата: {order.paymentStatus}.
          </p>
        </article>
        <article className={styles.slot}>
          <h2>Позиции</h2>
          <p>
            Подобрано {order.processedCount} из {order.totalCount}.
            {pendingItem
              ? ` Ожидает подбора: ${pendingItem.clientName}. Цена: ${
                  pendingItem.unitPriceKopecks === null ? "нет" : "ошибка"
                }.`
              : null}
          </p>
        </article>
        <article className={styles.slot}>
          <h2>Итог и счёт</h2>
          <p>
            Итог в копейках: {order.totalKopecks}. Плательщик:{" "}
            {order.payer.name}.
            {order.invoice ? ` Счёт: ${order.invoice.number}.` : null}
          </p>
        </article>
      </section>
    </div>
  );
}
