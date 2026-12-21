import orderJson from "@/data/order.json";
import { mapOrderDto, type Order, type OrderDto } from "@/entities/order";
import type { OrderRepository } from "./order-repository";

const trainingOrder = mapOrderDto(orderJson as OrderDto);

export class MockOrderRepository implements OrderRepository {
  async getByNumber(orderNumber: string): Promise<Order | null> {
    if (trainingOrder.number !== orderNumber) {
      return null;
    }

    return trainingOrder;
  }
}

export const orderRepository: OrderRepository = new MockOrderRepository();
