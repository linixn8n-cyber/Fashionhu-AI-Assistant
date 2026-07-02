import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/admin/Dashboard.jsx";
import Products from "./pages/admin/Products.jsx";
import Customers from "./pages/admin/Customers.jsx";
import Orders from "./pages/admin/Orders.jsx";
import Conversations from "./pages/admin/Conversations.jsx";
import ChatDemo from "./pages/customer/ChatDemo.jsx";
import Catalog from "./pages/customer/Catalog.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin" replace />} />

      {/* Admin dashboard */}
      <Route path="/admin" element={<Dashboard />} />
      <Route path="/admin/products" element={<Products />} />
      <Route path="/admin/customers" element={<Customers />} />
      <Route path="/admin/orders" element={<Orders />} />
      <Route path="/admin/conversations" element={<Conversations />} />

      {/* Customer-facing views */}
      <Route path="/chat" element={<ChatDemo />} />
      <Route path="/catalog" element={<Catalog />} />

      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}
