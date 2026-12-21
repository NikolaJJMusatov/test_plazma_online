import styles from "./Stepper.module.scss";

export type StepperItemState = "done" | "current" | "upcoming";

export type StepperItem = {
  id: string;
  label: string;
  state: StepperItemState;
};

type StepperProps = {
  items: StepperItem[];
  label?: string;
};

export function Stepper({
  items,
  label = "Этапы обработки заявки",
}: StepperProps) {
  return (
    <ol className={styles.list} aria-label={label}>
      {items.map((item, index) => (
        <li
          key={item.id}
          className={`${styles.item} ${styles[item.state]}`}
          aria-current={item.state === "current" ? "step" : undefined}
        >
          <span className={styles.marker} aria-hidden="true">
            {index + 1}
          </span>
          <span className={styles.label}>{item.label}</span>
        </li>
      ))}
    </ol>
  );
}
