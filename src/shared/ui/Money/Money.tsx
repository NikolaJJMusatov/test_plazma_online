import { formatMoney } from "@/shared/lib/format-money";
import styles from "./Money.module.scss";

type MoneyProps = {
  kopecks: number | null;
  fallback?: string;
};

export function Money({
  kopecks,
  fallback = "Появится после подбора",
}: MoneyProps) {
  const formatted = formatMoney(kopecks);

  if (formatted === null) {
    return <span className={styles.pending}>{fallback}</span>;
  }

  return <span className={styles.value}>{formatted}</span>;
}
