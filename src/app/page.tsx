import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { orderRepository } from "@/api";
import { OrderPage } from "@/features/order-page/OrderPage";

const TRAINING_ORDER_NUMBER = "853933";

export const metadata: Metadata = {
  title: "Заявка №853933 · Кабинет покупателя",
};

export default async function Home() {
  const order = await orderRepository.getByNumber(TRAINING_ORDER_NUMBER);

  if (!order) {
    notFound();
  }

  return <OrderPage order={order} />;
}
