import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { orderRepository } from "@/api";
import { OrderPage } from "@/features/order-page/OrderPage";
import { OrderPageSkeleton } from "@/features/order-page/OrderPageSkeleton";

const TRAINING_ORDER_NUMBER = "853933";

export const metadata: Metadata = {
  title: "Заявка №853933 · Кабинет покупателя",
};

async function OrderPageContent() {
  const order = await orderRepository.getByNumber(TRAINING_ORDER_NUMBER);

  if (!order) {
    notFound();
  }

  return <OrderPage order={order} />;
}

export default function Home() {
  return (
    <Suspense fallback={<OrderPageSkeleton />}>
      <OrderPageContent />
    </Suspense>
  );
}
