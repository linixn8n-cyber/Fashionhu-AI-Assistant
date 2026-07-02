import apiClient from "./client.js";
import { USE_MOCK, MOCK_DELAY_MS } from "../config.js";
import { mockOrders } from "../data/mockData.js";

let orders = [...mockOrders];
const delay = (v) => new Promise((res) => setTimeout(() => res(v), MOCK_DELAY_MS));

// GET /orders
export async function getOrders() {
  if (USE_MOCK) return delay([...orders]);
  const { data } = await apiClient.get("/orders");
  return data;
}

// PATCH /orders/:id/status  body: { status }
export async function updateOrderStatus(id, status) {
  if (USE_MOCK) {
    orders = orders.map((o) => (o.id === id ? { ...o, status } : o));
    return delay(orders.find((o) => o.id === id));
  }
  const { data } = await apiClient.patch(`/orders/${id}/status`, { status });
  return data;
}
