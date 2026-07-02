import { useEffect, useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout.jsx";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Table, { Tr, Td } from "../../components/ui/Table.jsx";
import { getOrders, updateOrderStatus } from "../../api/orders.js";

const STATUS_OPTIONS = ["Pending", "Processing", "Shipped", "Delivered"];

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    getOrders()
      .then(setOrders)
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleStatusChange = async (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    await updateOrderStatus(id, status);
  };

  return (
    <AdminLayout title="Orders" subtitle="Orders collected automatically by the AI assistant">
      <Card className="p-2">
        {loading ? (
          <p className="text-ink-soft text-sm p-6">Loading orders…</p>
        ) : (
          <Table columns={["Order", "Customer", "Items", "Total", "Payment", "Status", "Tracking"]}>
            {orders.map((o) => (
              <Tr key={o.id}>
                <Td>
                  <p className="font-mono text-xs">{o.id}</p>
                  <p className="text-xs text-ink-soft">{o.date}</p>
                </Td>
                <Td>{o.customerName}</Td>
                <Td className="max-w-[220px] text-xs text-ink-soft">
                  {o.products.map((p) => `${p.name} ×${p.quantity}`).join(", ")}
                </Td>
                <Td className="font-mono">Rs {o.total.toLocaleString()}</Td>
                <Td>
                  <Badge>{o.paymentStatus}</Badge>
                </Td>
                <Td>
                  <select
                    value={o.status}
                    onChange={(e) => handleStatusChange(o.id, e.target.value)}
                    className="text-xs font-medium bg-white border border-blush rounded-full px-2.5 py-1.5 outline-none"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </Td>
                <Td className="font-mono text-xs">{o.trackingNumber}</Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>
    </AdminLayout>
  );
}
