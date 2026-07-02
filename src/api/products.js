import apiClient from "./client.js";
import { USE_MOCK, MOCK_DELAY_MS } from "../config.js";
import { mockProducts } from "../data/mockData.js";

let products = [...mockProducts];
const delay = (v) => new Promise((res) => setTimeout(() => res(v), MOCK_DELAY_MS));

// GET /products
export async function getProducts() {
  if (USE_MOCK) return delay([...products]);
  const { data } = await apiClient.get("/products");
  return data;
}

// POST /products  body: { name, category, price, description, sizes, colors, stock, image, discount }
export async function createProduct(payload) {
  if (USE_MOCK) {
    const newProduct = { id: `P-${Math.floor(1000 + Math.random() * 9000)}`, rating: 0, ...payload };
    products = [newProduct, ...products];
    return delay(newProduct);
  }
  const { data } = await apiClient.post("/products", payload);
  return data;
}

// PUT /products/:id
export async function updateProduct(id, payload) {
  if (USE_MOCK) {
    products = products.map((p) => (p.id === id ? { ...p, ...payload } : p));
    return delay(products.find((p) => p.id === id));
  }
  const { data } = await apiClient.put(`/products/${id}`, payload);
  return data;
}

// DELETE /products/:id
export async function deleteProduct(id) {
  if (USE_MOCK) {
    products = products.filter((p) => p.id !== id);
    return delay({ id });
  }
  const { data } = await apiClient.delete(`/products/${id}`);
  return data;
}
