import { io } from "next/cache";
import orderJson from "@/data/order.json";
import { mapOrderDto, type Order, type OrderDto } from "@/entities/order";
import type { OrderRepository } from "./order-repository";

const trainingOrder = mapOrderDto(orderJson as OrderDto);
const MOCK_LATENCY_MS = 1500;

function wait(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export class MockOrderRepository implements OrderRepository {
  async getByNumber(orderNumber: string): Promise<Order | null> {
    await io();
    await wait(MOCK_LATENCY_MS);

    if (trainingOrder.number !== orderNumber) {
      return null;
    }

    return trainingOrder;
  }
}

export const orderRepository: OrderRepository = new MockOrderRepository();
