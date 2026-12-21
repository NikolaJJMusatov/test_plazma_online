import { Card, Skeleton, VisuallyHidden } from "@/shared/ui";
import pageStyles from "./OrderPage.module.scss";
import styles from "./OrderPageSkeleton.module.scss";

const STEPPER_PLACEHOLDERS = [1, 2, 3, 4, 5];
const DETAIL_PLACEHOLDERS = ["total", "payer", "invoice"] as const;

export function OrderPageSkeleton() {
  return (
    <div
      className={pageStyles.page}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <VisuallyHidden>Загружаем заявку</VisuallyHidden>

      <div className={pageStyles.pageHeader}>
        <Skeleton className={styles.orderTitle} />
      </div>

      <Card>
        <Skeleton className={styles.statusTitle} />
        <Skeleton className={styles.lead} />
        <Skeleton className={styles.leadShort} />
        <Skeleton className={styles.leadShort} />
        <ol className={styles.stepper} aria-hidden="true">
          {STEPPER_PLACEHOLDERS.map((step) => (
            <li key={step} className={styles.step}>
              <Skeleton className={styles.marker} />
              <Skeleton className={styles.stepLabel} />
            </li>
          ))}
        </ol>
      </Card>

      <Card>
        <div className={styles.sectionHeader}>
          <Skeleton className={styles.sectionTitle} />
          <Skeleton className={styles.badge} />
        </div>
        <Skeleton className={styles.line} />
      </Card>

      <Card>
        <div className={styles.sectionHeader}>
          <div>
            <Skeleton className={styles.sectionTitle} />
            <Skeleton className={styles.sectionDescription} />
          </div>
          <Skeleton className={styles.toggle} />
        </div>
        <Skeleton className={styles.line} />
      </Card>

      <div className={pageStyles.details}>
        {DETAIL_PLACEHOLDERS.map((detail) => (
          <Card key={detail}>
            <div className={styles.sectionHeader}>
              <Skeleton className={styles.sectionTitle} />
              {detail === "invoice" ? (
                <Skeleton className={styles.button} />
              ) : null}
            </div>
            <Skeleton className={styles.line} />
            <Skeleton className={styles.lineShort} />
          </Card>
        ))}
      </div>
    </div>
  );
}
