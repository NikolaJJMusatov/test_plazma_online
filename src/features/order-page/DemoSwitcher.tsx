import Link from "next/link";
import {
  DEMO_STATE_LABELS,
  DEMO_STATES,
  getDemoHref,
  type DemoState,
} from "@/api/demo-state";
import styles from "./DemoSwitcher.module.scss";

type DemoSwitcherProps = {
  currentState: DemoState;
};

export function DemoSwitcher({ currentState }: DemoSwitcherProps) {
  return (
    <nav
      className={styles.switcher}
      aria-label="Учебный переключатель состояний"
    >
      <p className={styles.title}>Учебный переключатель состояний</p>
      <p className={styles.hint}>
        Ссылки меняют учебные данные, чтобы показать кабинет на разных этапах
        заявки.
      </p>
      <ul className={styles.list}>
        {DEMO_STATES.map((state) => {
          const isCurrent = state === currentState;

          return (
            <li key={state}>
              <Link
                href={getDemoHref(state)}
                className={[styles.link, isCurrent ? styles.linkCurrent : ""]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={isCurrent ? "page" : undefined}
              >
                {DEMO_STATE_LABELS[state]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
