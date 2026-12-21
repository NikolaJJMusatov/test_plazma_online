import styles from "./OrderPage.module.scss";

export function OrderPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.kicker}>Заявка №853933</p>
        <h1 className={styles.title}>Каркас кабинета готов</h1>
        <p className={styles.lead}>
          На следующих этапах здесь появятся статус обработки, подобранные
          товары, предварительный итог и скачивание счёта.
        </p>
      </section>

      <section className={styles.slots} aria-label="Блоки страницы заявки">
        <article className={styles.slot}>
          <h2>Статус</h2>
          <p>Текущий этап обработки и следующее действие покупателя.</p>
        </article>
        <article className={styles.slot}>
          <h2>Позиции</h2>
          <p>Исходный запрос, подобранный товар, цена и срок отгрузки.</p>
        </article>
        <article className={styles.slot}>
          <h2>Итог и счёт</h2>
          <p>Предварительная сумма, реквизиты плательщика и PDF-счёт.</p>
        </article>
      </section>
    </div>
  );
}
