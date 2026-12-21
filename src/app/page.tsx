import type { Metadata } from "next";
import { OrderPage } from "@/features/order-page/OrderPage";

export const metadata: Metadata = {
  title: "Заявка №853933 · Кабинет покупателя",
};

export default function Home() {
  return <OrderPage />;
}
