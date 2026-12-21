import type { Order } from "@/entities/order";

export interface OrderRepository {
  getByNumber(orderNumber: string): Promise<Order | null>;
}
