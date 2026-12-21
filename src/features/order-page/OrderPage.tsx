import {
  getBuyerActionHint,
  getPaymentHint,
  getPaymentStatusLabel,
  getProcessingNow,
  getProcessingStatusLabel,
  getTotalCaption,
  isBuyerActionRequired,
  type Order,
  type PaymentStatus,
  type ProcessingStatus,
} from "@/entities/order";
import {
  Badge,
  Button,
  Card,
  Money,
  Section,
  Stepper,
  type StepperItem,
} from "@/shared/ui";
import { OrderItems } from "./OrderItems";
import styles from "./OrderPage.module.scss";

type OrderPageProps = {
  order: Order;
};

type BadgeTone = "neutral" | "accent" | "warning" | "success" | "danger";

const STEPPER_STATUSES: ProcessingStatus[] = [
  "received",
  "matching",
  "offer_ready",
  "fulfilling",
  "completed",
];

function getStepperStatus(status: ProcessingStatus): ProcessingStatus {
  if (status === "needs_clarification") {
    return "matching";
  }

  return status;
}

function getStepperItems(currentStatus: ProcessingStatus): StepperItem[] {
  const currentIndex = STEPPER_STATUSES.indexOf(
    getStepperStatus(currentStatus),
  );

  return STEPPER_STATUSES.map((status, index) => {
    let state: StepperItem["state"] = "upcoming";

    if (currentIndex === -1) {
      state = "upcoming";
    } else if (index < currentIndex) {
      state = "done";
    } else if (index === currentIndex) {
      state = "current";
    }

    return {
      id: status,
      label: getProcessingStatusLabel(status),
      state,
    };
  });
}

function getPaymentBadgeTone(status: PaymentStatus): BadgeTone {
  if (status === "paid") {
    return "success";
  }

  if (status === "refunded") {
    return "danger";
  }

  return "warning";
}

export function OrderPage({ order }: OrderPageProps) {
  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <h1 className={styles.orderTitle}>Заявка №{order.number}</h1>
      </header>

      <Card>
        <h2 className={styles.statusTitle}>
          {getProcessingStatusLabel(order.processingStatus)}
        </h2>
        <p className={styles.lead}>{getProcessingNow(order)}</p>
        <p
          className={
            isBuyerActionRequired(order) ? styles.actionNeeded : styles.action
          }
        >
          {getBuyerActionHint(order)}
        </p>
        <div className={styles.stepper}>
          <Stepper items={getStepperItems(order.processingStatus)} />
        </div>
      </Card>

      <Card>
        <Section
          title="Оплата"
          actions={
            <Badge tone={getPaymentBadgeTone(order.paymentStatus)}>
              {getPaymentStatusLabel(order.paymentStatus)}
            </Badge>
          }
        >
          <p className={styles.muted}>{getPaymentHint(order)}</p>
        </Section>
      </Card>

      <Card>
        <OrderItems
          items={order.items}
          processedCount={order.processedCount}
          totalCount={order.totalCount}
        />
      </Card>

      <div className={styles.details}>
        <Card>
          <Section title="Итог">
            <p className={styles.amount}>
              <Money kopecks={order.totalKopecks} />
            </p>
            <p className={styles.muted}>{getTotalCaption(order)}</p>
          </Section>
        </Card>

        <Card>
          <Section title="Плательщик">
            <p className={styles.payerName}>{order.payer.name}</p>
            <p className={styles.muted}>{order.payer.email}</p>
          </Section>
        </Card>

        <Card>
          <Section
            title="Счёт"
            actions={
              order.invoice ? (
                <Button
                  href={order.invoice.url}
                  download={order.invoice.filename}
                >
                  Скачать счёт
                </Button>
              ) : null
            }
          >
            {order.invoice ? (
              <>
                <p className={styles.invoiceNumber}>{order.invoice.number}</p>
                <p className={styles.muted}>{order.invoice.note}</p>
              </>
            ) : (
              <p className={styles.muted}>
                Счёт появится, когда предложение будет готово.
              </p>
            )}
          </Section>
        </Card>
      </div>
    </div>
  );
}
