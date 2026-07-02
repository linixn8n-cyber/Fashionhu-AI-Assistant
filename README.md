# FashionHub — AI Sales Assistant Frontend

Frontend for the CodeCelix AI Fashion Sales Assistant project. Built with
**React + Vite + Tailwind CSS + Recharts**.

Everything that will eventually talk to the backend (Node/Express + MongoDB +
OpenAI/LangChain) is isolated in `src/api/`. Right now those files return
**mock data** so the whole UI works standalone. To connect the real backend,
your backend teammate only has to edit files inside `src/api/` — no component
ever needs to change.

## Quick start

```bash
npm install
npm run dev
```

## Project structure

```
src/
  config.js                # API_BASE_URL + feature flags (mock vs live)
  api/                      # <-- BACKEND INTEGRATION LAYER
    client.js                # axios instance (baseURL, auth header, interceptors)
    products.js               # getProducts, createProduct, updateProduct, deleteProduct
    customers.js               # getCustomers, getCustomer
    orders.js                   # getOrders, updateOrderStatus
    conversations.js             # getConversations, getMessages, sendMessage
    analytics.js                  # getDashboardStats, getIntentBreakdown, getSalesTrend
  data/
    mockData.js               # fake Products / Customers / Orders / Conversations
                               # shaped EXACTLY like the MongoDB schema in the brief
  components/
    ui/                      # Button, Card, Badge, Modal, StatCard, Table
    layout/                  # AdminLayout, Sidebar, Topbar
    charts/                  # SalesTrendChart, IntentBreakdownChart, OrderStatusChart
    chat/                    # ChatBubble, ChatWindow (used by the customer-facing demo)
  pages/
    admin/                   # Dashboard, Products, Customers, Orders, Conversations
    customer/                # ChatDemo (IG/WhatsApp style widget), Catalog
  App.jsx                    # Router
  main.jsx
```

## How the backend plugs in

1. Every function in `src/api/*.js` currently does:
   ```js
   export async function getProducts() {
     if (USE_MOCK) return mockProducts;
     const { data } = await apiClient.get("/products");
     return data;
   }
   ```
2. Set `USE_MOCK = false` in `src/config.js` once real endpoints exist.
3. `src/api/client.js` already has the axios instance, base URL, and an
   auth-header interceptor stubbed in — just fill in the token logic.
4. Data shapes in `mockData.js` mirror the Mongo collections from the spec
   (`Products`, `Customers`, `Orders`) 1:1, field for field, so the backend
   team can implement the real endpoints against the same contract the UI
   already expects. No remapping needed on either side.
5. Endpoint map the backend should implement (see each file in `src/api/`
   for the exact expected request/response shape):

   | Area          | Method & Path                     |
   |---------------|-------------------------------------|
   | Products      | `GET/POST /products`, `PUT/DELETE /products/:id` |
   | Customers     | `GET /customers`, `GET /customers/:id` |
   | Orders        | `GET /orders`, `PATCH /orders/:id/status` |
   | Conversations | `GET /conversations`, `GET /conversations/:id/messages`, `POST /conversations/:id/messages` |
   | Analytics     | `GET /analytics/dashboard`, `GET /analytics/intents`, `GET /analytics/sales-trend` |

## Design system

- **Display type:** Fraunces (editorial serif, used for headings)
- **Body/UI type:** Inter
- **Data/utility type:** IBM Plex Mono (order IDs, tracking numbers, prices)
- **Palette:** Ink Plum `#2B0E22`, Berry `#7A1F4B`, Blush `#F4E3E0`,
  Cream `#FBF7F2`, Gold `#C9A15A` — tokens live in `tailwind.config.js`
  and `src/index.css`.
