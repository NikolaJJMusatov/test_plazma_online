import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { orderRepository, resolveDemoState } from "@/api";
import { OrderPage } from "@/features/order-page/OrderPage";
import { OrderPageSkeleton } from "@/features/order-page/OrderPageSkeleton";

const TRAINING_ORDER_NUMBER = "853933";

export const metadata: Metadata = {
  title: "Заявка №853933 · Кабинет покупателя",
};

async function OrderPageContent({
  searchParams,
}: {
  searchParams: PageProps<"/">["searchParams"];
}) {
  const demoState = resolveDemoState((await searchParams).demo);
  const order = await orderRepository.getByNumber(
    TRAINING_ORDER_NUMBER,
    demoState,
  );

  if (!order) {
    notFound();
  }

  return <OrderPage order={order} demoState={demoState} />;
}

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <Suspense fallback={<OrderPageSkeleton />}>
      <OrderPageContent searchParams={searchParams} />
    </Suspense>
  );
}
