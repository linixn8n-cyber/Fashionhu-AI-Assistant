import apiClient from "./client.js";
import { USE_MOCK, MOCK_DELAY_MS } from "../config.js";
import { mockDashboardStats, mockSalesTrend, mockIntentBreakdown, mockOrderStatus } from "../data/mockData.js";

const delay = (v) => new Promise((res) => setTimeout(() => res(v), MOCK_DELAY_MS));

// GET /analytics/dashboard -> { totalOrders, totalRevenue, activeConversations, conversionRate }
export async function getDashboardStats() {
  if (USE_MOCK) return delay(mockDashboardStats);
  const { data } = await apiClient.get("/analytics/dashboard");
  return data;
}

// GET /analytics/sales-trend -> [{ day, revenue, orders }]
export async function getSalesTrend() {
  if (USE_MOCK) return delay(mockSalesTrend);
  const { data } = await apiClient.get("/analytics/sales-trend");
  return data;
}

// GET /analytics/intents -> [{ intent, value }]
export async function getIntentBreakdown() {
  if (USE_MOCK) return delay(mockIntentBreakdown);
  const { data } = await apiClient.get("/analytics/intents");
  return data;
}

// GET /analytics/order-status -> [{ status, value }]
export async function getOrderStatusBreakdown() {
  if (USE_MOCK) return delay(mockOrderStatus);
  const { data } = await apiClient.get("/analytics/order-status");
  return data;
}
