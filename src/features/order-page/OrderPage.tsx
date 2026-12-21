import type { DemoState } from "@/api/demo-state";
import {
  getBuyerActionHint,
  getPaymentHint,
  getPaymentStatusLabel,
  getProcessingNow,
  getProcessingStatusLabel,
  getTotalCaption,
  getTotalChangeHint,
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
import { DemoSwitcher } from "./DemoSwitcher";
import { OrderItems } from "./OrderItems";
import styles from "./OrderPage.module.scss";

type OrderPageProps = {
  order: Order;
  demoState: DemoState;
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

export function OrderPage({ order, demoState }: OrderPageProps) {
  const totalChangeHint = getTotalChangeHint(order);
  const hasPricedItems = order.processedCount > 0;

  return (
    <div className={styles.page}>
      <DemoSwitcher currentState={demoState} />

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
          processingStatus={order.processingStatus}
        />
      </Card>

      <div className={styles.details}>
        <Card>
          <Section title="Итог">
            <p className={styles.muted}>{getTotalCaption(order)}</p>
            <p className={styles.amount}>
              <Money kopecks={hasPricedItems ? order.totalKopecks : null} />
            </p>
            {totalChangeHint ? (
              <p className={styles.muted}>{totalChangeHint}</p>
            ) : null}
          </Section>
        </Card>

        <Card>
          <Section title="Плательщик">
            <p className={styles.payerName}>{order.payer.name}</p>
            <dl className={styles.payerDetails}>
              <div>
                <dt>ИНН</dt>
                <dd>{order.payer.inn}</dd>
              </div>
              <div>
                <dt>КПП</dt>
                <dd>{order.payer.kpp}</dd>
              </div>
              <div>
                <dt>Адрес</dt>
                <dd>{order.payer.address}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{order.payer.email}</dd>
              </div>
            </dl>
            {order.payer.isFictional ? (
              <p className={styles.muted}>{order.payer.note}</p>
            ) : null}
          </Section>
        </Card>

        <Card>
          <Section
            title="Счёт"
            actions={
              order.invoice ? (
                <Button
                  className={styles.invoiceDownload}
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
                <p className={styles.muted}>
                  {order.invoice.isTraining
                    ? "Учебный счёт. Не для реальных платежей"
                    : order.invoice.note}
                </p>
              </>
            ) : (
              <p className={styles.muted}>
                Счёт появится, когда предложение будет готово.
              </p>
            )}
          </Section>
        </Card>
      </div>

      <div className={styles.mobileBar} data-mobile-actions="">
        <div className={styles.mobileBarCopy}>
          <p className={styles.mobileBarCaption}>Итог</p>
          <p className={styles.mobileBarAmount}>
            <Money
              kopecks={hasPricedItems ? order.totalKopecks : null}
              fallback="После подбора"
            />
          </p>
        </div>
        {order.invoice ? (
          <Button
            className={styles.mobileBarAction}
            href={order.invoice.url}
            download={order.invoice.filename}
          >
            Скачать счёт
          </Button>
        ) : (
          <p className={styles.mobileBarNote}>Счёт ещё не готов</p>
        )}
      </div>
    </div>
  );
}
