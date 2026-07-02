// ---------------------------------------------------------------------------
// Central switch for backend integration.
// While the Node/Express + MongoDB backend is being built, USE_MOCK stays
// true and every function in src/api/ returns data from src/data/mockData.js.
// Once real endpoints are live, flip this to false (or drive it from an
// env var) and nothing in the UI needs to change.
// ---------------------------------------------------------------------------
export const USE_MOCK = true;

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// Simulated network latency for mock mode, so loading states are visible
// during development instead of resolving instantly.
export const MOCK_DELAY_MS = 350;
