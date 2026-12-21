import { io } from "next/cache";
import orderJson from "@/data/order.json";
import type { Order, OrderDto } from "@/entities/order";
import { createDemoOrder } from "./create-demo-order";
import { DEFAULT_DEMO_STATE, type DemoState } from "./demo-state";
import type { OrderRepository } from "./order-repository";

const trainingOrderDto = orderJson as OrderDto;
const MOCK_LATENCY_MS = 1500;

function wait(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export class MockOrderRepository implements OrderRepository {
  async getByNumber(
    orderNumber: string,
    demoState: DemoState = DEFAULT_DEMO_STATE,
  ): Promise<Order | null> {
    await io();
    await wait(MOCK_LATENCY_MS);

    if (trainingOrderDto.number !== orderNumber) {
      return null;
    }

    return createDemoOrder(trainingOrderDto, demoState);
  }
}

export const orderRepository: OrderRepository = new MockOrderRepository();
