import { useEffect, useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout.jsx";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Table, { Tr, Td } from "../../components/ui/Table.jsx";
import { getCustomers } from "../../api/customers.js";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCustomers()
      .then(setCustomers)
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout title="Customers" subtitle="Everyone who has messaged the AI assistant">
      <Card className="p-2">
        {loading ? (
          <p className="text-ink-soft text-sm p-6">Loading customers…</p>
        ) : (
          <Table columns={["Customer", "Contact", "Address", "Preferences", "Orders"]}>
            {customers.map((c) => (
              <Tr key={c.id}>
                <Td>
                  <p className="font-medium">{c.name}</p>
                  <p className="text-xs text-ink-soft font-mono">{c.id}</p>
                </Td>
                <Td>
                  <p className="text-sm">{c.phone}</p>
                  <p className="text-xs text-berry">{c.instagramId}</p>
                </Td>
                <Td className="max-w-[220px]">{c.address}</Td>
                <Td>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge tone="gold">{c.preferences.favoriteColor}</Badge>
                    <Badge tone="neutral">{c.preferences.category}</Badge>
                  </div>
                </Td>
                <Td>{c.orderHistory.length}</Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>
    </AdminLayout>
  );
}
