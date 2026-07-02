import apiClient from "./client.js";
import { USE_MOCK, MOCK_DELAY_MS } from "../config.js";
import { mockCustomers } from "../data/mockData.js";

const delay = (v) => new Promise((res) => setTimeout(() => res(v), MOCK_DELAY_MS));

// GET /customers
export async function getCustomers() {
  if (USE_MOCK) return delay(mockCustomers);
  const { data } = await apiClient.get("/customers");
  return data;
}

// GET /customers/:id
export async function getCustomer(id) {
  if (USE_MOCK) return delay(mockCustomers.find((c) => c.id === id) || null);
  const { data } = await apiClient.get(`/customers/${id}`);
  return data;
}
