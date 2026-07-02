import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, ImageOff } from "lucide-react";
import AdminLayout from "../../components/layout/AdminLayout.jsx";
import Card from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Table, { Tr, Td } from "../../components/ui/Table.jsx";
import ProductFormModal from "./ProductFormModal.jsx";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../../api/products.js";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const load = () => {
    setLoading(true);
    getProducts()
      .then(setProducts)
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const handleEdit = (product) => {
    setEditing(product);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Remove this product from the catalog?")) return;
    await deleteProduct(id);
    load();
  };

  const handleSubmit = async (payload) => {
    if (editing) {
      await updateProduct(editing.id, payload);
    } else {
      await createProduct(payload);
    }
    setModalOpen(false);
    load();
  };

  return (
    <AdminLayout title="Products" subtitle="Manage the catalog the AI recommends from">
      <div className="flex justify-end mb-4">
        <Button variant="primary" icon={Plus} onClick={handleAdd}>
          Add product
        </Button>
      </div>

      <Card className="p-2">
        {loading ? (
          <p className="text-ink-soft text-sm p-6">Loading products…</p>
        ) : products.length === 0 ? (
          <p className="text-ink-soft text-sm p-6">
            No products yet. Add your first one to get started.
          </p>
        ) : (
          <Table columns={["Product", "Category", "Price", "Stock", "Rating", ""]}>
            {products.map((p) => (
              <Tr key={p.id}>
                <Td>
                  <div className="flex items-center gap-3">
                    {p.image ? (
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-10 h-10 rounded-lg object-cover bg-blush"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-blush flex items-center justify-center text-ink-soft">
                        <ImageOff size={16} />
                      </div>
                    )}
                    <div>
                      <p className="font-medium">{p.name}</p>
                      <p className="text-xs text-ink-soft font-mono">{p.id}</p>
                    </div>
                  </div>
                </Td>
                <Td>{p.category}</Td>
                <Td className="font-mono">
                  Rs {p.price.toLocaleString()}
                  {p.discount > 0 && (
                    <span className="ml-2 text-warning text-xs font-body">-{p.discount}%</span>
                  )}
                </Td>
                <Td>
                  <Badge tone={p.stock <= 8 ? "warning" : "success"}>
                    {p.stock <= 8 ? `Low · ${p.stock}` : `${p.stock} in stock`}
                  </Badge>
                </Td>
                <Td>{p.rating ? `★ ${p.rating}` : "—"}</Td>
                <Td>
                  <div className="flex items-center gap-1 justify-end">
                    <button
                      onClick={() => handleEdit(p)}
                      className="p-2 rounded-full hover:bg-blush text-ink-soft"
                      aria-label="Edit product"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="p-2 rounded-full hover:bg-blush text-error"
                      aria-label="Delete product"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>

      <ProductFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editing}
      />
    </AdminLayout>
  );
}
