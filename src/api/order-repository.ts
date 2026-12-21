import type { Order } from "@/entities/order";
import type { DemoState } from "./demo-state";

export interface OrderRepository {
  getByNumber(
    orderNumber: string,
    demoState?: DemoState,
  ): Promise<Order | null>;
}
