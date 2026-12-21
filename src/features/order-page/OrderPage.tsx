import {
  getBuyerNextAction,
  getPaymentStatusLabel,
  getProcessingStatusLabel,
  getTotalCaption,
  type Order,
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
import styles from "./OrderPage.module.scss";

type OrderPageProps = {
  order: Order;
};

const STEPPER_STATUSES: ProcessingStatus[] = [
  "received",
  "matching",
  "offer_ready",
  "fulfilling",
  "completed",
];

function getStepperItems(currentStatus: ProcessingStatus): StepperItem[] {
  const currentIndex = STEPPER_STATUSES.indexOf(currentStatus);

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

export function OrderPage({ order }: OrderPageProps) {
  const pendingItem = order.items.find((item) => item.status === "pending");

  return (
    <div className={styles.page}>
      <Card>
        <p className={styles.kicker}>Заявка №{order.number}</p>
        <div className={styles.heroHeader}>
          <h1 className={styles.title}>
            {getProcessingStatusLabel(order.processingStatus)}
          </h1>
          <div className={styles.badges}>
            <Badge tone="accent">
              {getProcessingStatusLabel(order.processingStatus)}
            </Badge>
            <Badge tone="warning">
              {getPaymentStatusLabel(order.paymentStatus)}
            </Badge>
          </div>
        </div>
        <p className={styles.lead}>{getBuyerNextAction(order)}</p>
        <div className={styles.stepper}>
          <Stepper items={getStepperItems(order.processingStatus)} />
        </div>
      </Card>

      <div className={styles.slots}>
        <Card>
          <Section title="Статус">
            <p className={styles.muted}>
              Обработка: {getProcessingStatusLabel(order.processingStatus)}.
              Оплата: {getPaymentStatusLabel(order.paymentStatus)}.
            </p>
          </Section>
        </Card>
        <Card>
          <Section title="Позиции">
            <p className={styles.muted}>
              Подобрано {order.processedCount} из {order.totalCount}.
              {pendingItem ? (
                <>
                  {" "}
                  Ожидает подбора: {pendingItem.clientName}. Цена:{" "}
                  <Money kopecks={pendingItem.unitPriceKopecks} />.
                </>
              ) : null}
            </p>
          </Section>
        </Card>
        <Card>
          <Section
            title="Итог и счёт"
            actions={
              order.invoice ? (
                <Button
                  href={order.invoice.url}
                  download={order.invoice.filename}
                  variant="secondary"
                >
                  Скачать счёт
                </Button>
              ) : null
            }
          >
            <p className={styles.muted}>
              {getTotalCaption(order)}: <Money kopecks={order.totalKopecks} />.
              Плательщик: {order.payer.name}.
              {order.invoice ? ` Счёт: ${order.invoice.number}.` : null}
            </p>
          </Section>
        </Card>
      </div>
    </div>
  );
}
