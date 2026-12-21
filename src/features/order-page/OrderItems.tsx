"use client";

import { useId, useState } from "react";
import type {
  OrderItem,
  OrderItemStatus,
  ProcessingStatus,
} from "@/entities/order";
import { Badge, Money } from "@/shared/ui";
import styles from "./OrderItems.module.scss";

type BadgeTone = "neutral" | "accent" | "warning" | "success" | "danger";

type OrderItemsProps = {
  items: OrderItem[];
  processedCount: number;
  totalCount: number;
  processingStatus: ProcessingStatus;
};

const ITEM_STATUS_LABELS: Record<OrderItemStatus, string> = {
  matched: "Подобрано",
  pending: "Подбираем товар",
  unavailable: "Нет предложения",
};

function getPendingItemLabel(processingStatus: ProcessingStatus): string {
  if (processingStatus === "received") {
    return "Ожидает подбора";
  }

  return ITEM_STATUS_LABELS.pending;
}

function getItemBadgeTone(status: OrderItemStatus): BadgeTone {
  if (status === "matched") {
    return "success";
  }

  if (status === "unavailable") {
    return "danger";
  }

  return "warning";
}

function getSupplierText(
  item: OrderItem,
  processingStatus: ProcessingStatus,
): string {
  if (item.status === "pending") {
    return processingStatus === "received"
      ? "Подбор ещё не начат"
      : "Товар ещё подбираем";
  }

  if (item.status === "unavailable" || !item.supplierName) {
    return "Предложение пока не подготовлено";
  }

  return item.supplierName;
}

function OrderItemCard({
  item,
  processingStatus,
}: {
  item: OrderItem;
  processingStatus: ProcessingStatus;
}) {
  const isPending = item.status === "pending";

  return (
    <li className={styles.item}>
      <div className={styles.itemHeader}>
        <span className={styles.itemIndex}>Позиция {item.id}</span>
        <Badge tone={getItemBadgeTone(item.status)}>
          {item.status === "pending"
            ? getPendingItemLabel(processingStatus)
            : ITEM_STATUS_LABELS[item.status]}
        </Badge>
      </div>

      <div className={styles.names}>
        <div className={styles.nameBlock}>
          <p className={styles.nameLabel}>Вы запросили</p>
          <p className={styles.nameValue}>{item.clientName}</p>
        </div>
        <div className={styles.nameBlock}>
          <p className={styles.nameLabel}>Подобрали</p>
          <p
            className={
              item.supplierName ? styles.nameValue : styles.namePending
            }
          >
            {getSupplierText(item, processingStatus)}
          </p>
          {item.supplierSku ? (
            <p className={styles.sku}>Артикул {item.supplierSku}</p>
          ) : null}
        </div>
      </div>

      <dl className={styles.meta}>
        <div className={styles.metaItem}>
          <dt>Количество</dt>
          <dd>
            {item.quantity} {item.unit}
          </dd>
        </div>
        <div className={styles.metaItem}>
          <dt>Цена</dt>
          <dd>
            <Money kopecks={item.unitPriceKopecks} />
          </dd>
        </div>
        <div className={styles.metaItem}>
          <dt>Сумма</dt>
          <dd>
            <Money kopecks={item.lineTotalKopecks} />
          </dd>
        </div>
        <div className={styles.metaItem}>
          <dt>Срок отгрузки</dt>
          <dd>{item.shippingEta ?? "Появится после подбора"}</dd>
        </div>
      </dl>

      {isPending ? (
        <p className={styles.pendingNote}>
          {processingStatus === "received"
            ? "Эта позиция ещё не подобрана и не входит в итог."
            : "Эта позиция пока не входит в текущий итог. Цена появится после подбора."}
        </p>
      ) : null}
    </li>
  );
}

export function OrderItems({
  items,
  processedCount,
  totalCount,
  processingStatus,
}: OrderItemsProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const pendingItem = items.find((item) => item.status === "pending");
  const pendingHint =
    processingStatus === "received"
      ? "Все позиции ждут начала подбора"
      : pendingItem
        ? `Подбираем товар: ${pendingItem.clientName}`
        : null;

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

      {!open && pendingHint ? (
        <p className={styles.pendingHint}>{pendingHint}</p>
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
              <OrderItemCard
                key={item.id}
                item={item}
                processingStatus={processingStatus}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
