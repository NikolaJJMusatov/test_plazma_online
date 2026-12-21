import { Card, Skeleton, VisuallyHidden } from "@/shared/ui";
import pageStyles from "./OrderPage.module.scss";
import styles from "./OrderPageSkeleton.module.scss";

const STEPPER_PLACEHOLDERS = [1, 2, 3, 4, 5];
const SLOT_PLACEHOLDERS = ["status", "items", "total"] as const;

export function OrderPageSkeleton() {
  return (
    <div
      className={pageStyles.page}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <VisuallyHidden>Загружаем заявку</VisuallyHidden>

      <Card>
        <Skeleton className={styles.kicker} />
        <div className={pageStyles.heroHeader}>
          <Skeleton className={styles.title} />
          <div className={pageStyles.badges}>
            <Skeleton className={styles.badge} />
            <Skeleton className={styles.badge} />
          </div>
        </div>
        <Skeleton className={styles.lead} />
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

      <div className={pageStyles.slots}>
        {SLOT_PLACEHOLDERS.map((slot) => (
          <Card key={slot}>
            <div className={styles.slotHeader}>
              <Skeleton className={styles.slotTitle} />
              {slot === "total" ? <Skeleton className={styles.button} /> : null}
            </div>
            <Skeleton className={styles.line} />
            <Skeleton className={styles.lineShort} />
          </Card>
        ))}
      </div>
    </div>
  );
}
