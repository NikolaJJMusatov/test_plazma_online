import type { ReactNode } from "react";
import { ThemeToggle } from "@/shared/ui/ThemeToggle/ThemeToggle";
import styles from "./AppShell.module.scss";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div>
            <p className={styles.brand}>Кабинет покупателя</p>
            <p className={styles.caption}>Торговая компания</p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          Учебный прототип. Реквизиты и счёт не предназначены для реальных
          платежей.
        </div>
      </footer>
    </div>
  );
}
