import type { Order, OrderStatus } from "@/types/api";
import { api } from "./api";

export const ORDERS_CHANGED = "app:orders-changed";

export async function updateOrderStatus(id: number, status: OrderStatus) {
  const order = await api<Order>(`/api/admin/orders/${id}/status`, "PATCH", { status });
  window.dispatchEvent(new Event(ORDERS_CHANGED));
  return order;
}
