"use client";

import { useId, useState } from "react";
import type { OrderItem, OrderItemStatus } from "@/entities/order";
import { Badge } from "@/shared/ui";
import styles from "./OrderItems.module.scss";

type BadgeTone = "neutral" | "accent" | "warning" | "success" | "danger";

type OrderItemsProps = {
  items: OrderItem[];
  processedCount: number;
  totalCount: number;
};

const ITEM_STATUS_LABELS: Record<OrderItemStatus, string> = {
  matched: "Подобрано",
  pending: "Ожидает подбора",
  unavailable: "Нет предложения",
};

function getItemBadgeTone(status: OrderItemStatus): BadgeTone {
  if (status === "matched") {
    return "success";
  }

  if (status === "unavailable") {
    return "danger";
  }

  return "warning";
}

export function OrderItems({
  items,
  processedCount,
  totalCount,
}: OrderItemsProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const pendingItem = items.find((item) => item.status === "pending");

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((current) => !current)}
        >
          <span className={styles.toggleText}>
            <span className={styles.title}>Позиции</span>
            <span className={styles.description}>
              Подобрано {processedCount} из {totalCount}
            </span>
          </span>
          <span className={styles.toggleMeta}>
            <span className={styles.toggleLabel}>
              {open ? "Скрыть" : "Показать"}
            </span>
            <svg
              className={[styles.chevron, open ? styles.chevronOpen : ""]
                .filter(Boolean)
                .join(" ")}
              viewBox="0 0 12 12"
              aria-hidden="true"
            >
              <path
                d="M2.5 4.25 6 7.75 9.5 4.25"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </h2>

      {!open && pendingItem ? (
        <p className={styles.pendingHint}>
          Ожидает подбора: {pendingItem.clientName}
        </p>
      ) : null}

      <div
        id={panelId}
        className={[styles.panel, open ? styles.panelOpen : ""]
          .filter(Boolean)
          .join(" ")}
        aria-hidden={!open}
        inert={!open}
      >
        <div className={styles.panelInner}>
          <ol className={styles.itemList}>
            {items.map((item) => (
              <li key={item.id} className={styles.item}>
                <span className={styles.itemIndex}>{item.id}</span>
                <span className={styles.itemName}>{item.clientName}</span>
                <span className={styles.itemStatus}>
                  <Badge tone={getItemBadgeTone(item.status)}>
                    {ITEM_STATUS_LABELS[item.status]}
                  </Badge>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
