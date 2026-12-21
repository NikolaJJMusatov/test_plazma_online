import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <p className={styles.kicker}>Кабинет покупателя</p>
        <h1 className={styles.title}>Каркас приложения готов</h1>
        <p className={styles.lead}>
          Дальше на этой странице появится заявка: статус обработки, подобранные
          товары и скачивание счёта.
        </p>
      </main>
    </div>
  );
}
