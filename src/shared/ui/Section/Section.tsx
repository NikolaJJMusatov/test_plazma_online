import type { ReactNode } from "react";
import styles from "./Section.module.scss";

type SectionProps = {
  title: string;
  children: ReactNode;
  description?: string;
  actions?: ReactNode;
};

export function Section({
  title,
  children,
  description,
  actions,
}: SectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{title}</h2>
          {description ? (
            <p className={styles.description}>{description}</p>
          ) : null}
        </div>
        {actions ? <div className={styles.actions}>{actions}</div> : null}
      </div>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
