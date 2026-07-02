import { useEffect, useState } from "react";
import Modal from "../../components/ui/Modal.jsx";
import Button from "../../components/ui/Button.jsx";

const EMPTY_FORM = {
  name: "",
  category: "Women's Collection",
  price: "",
  description: "",
  sizes: "",
  colors: "",
  stock: "",
  image: "",
  discount: "",
};

const CATEGORIES = [
  "Women's Collection",
  "Men's Collection",
  "Accessories",
  "Shoes",
  "New Arrivals",
];

export default function ProductFormModal({ open, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || "",
        category: initialData.category || CATEGORIES[0],
        price: initialData.price ?? "",
        description: initialData.description || "",
        sizes: (initialData.sizes || []).join(", "),
        colors: (initialData.colors || []).join(", "),
        stock: initialData.stock ?? "",
        image: initialData.image || "",
        discount: initialData.discount ?? "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [initialData, open]);

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      name: form.name,
      category: form.category,
      price: Number(form.price) || 0,
      description: form.description,
      sizes: form.sizes.split(",").map((s) => s.trim()).filter(Boolean),
      colors: form.colors.split(",").map((c) => c.trim()).filter(Boolean),
      stock: Number(form.stock) || 0,
      image: form.image || "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=400",
      discount: Number(form.discount) || 0,
    });
  };

  return (
    <Modal open={open} onClose={onClose} title={initialData ? "Edit product" : "Add product"}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Product name">
          <input required value={form.name} onChange={handleChange("name")} className="input" />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Category">
            <select value={form.category} onChange={handleChange("category")} className="input">
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Price (Rs)">
            <input required type="number" min="0" value={form.price} onChange={handleChange("price")} className="input" />
          </Field>
        </div>

        <Field label="Description">
          <textarea
            rows={2}
            value={form.description}
            onChange={handleChange("description")}
            className="input resize-none"
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Sizes (comma separated)">
            <input value={form.sizes} onChange={handleChange("sizes")} placeholder="S, M, L, XL" className="input" />
          </Field>
          <Field label="Colors (comma separated)">
            <input value={form.colors} onChange={handleChange("colors")} placeholder="Black, Beige" className="input" />
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Stock">
            <input required type="number" min="0" value={form.stock} onChange={handleChange("stock")} className="input" />
          </Field>
          <Field label="Discount (%)">
            <input type="number" min="0" max="100" value={form.discount} onChange={handleChange("discount")} className="input" />
          </Field>
        </div>

        <Field label="Image URL">
          <input value={form.image} onChange={handleChange("image")} placeholder="https://…" className="input" />
        </Field>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {initialData ? "Save changes" : "Add product"}
          </Button>
        </div>
      </form>

      <style>{`
        .input {
          width: 100%;
          background: white;
          border: 1px solid #F4E3E0;
          border-radius: 0.75rem;
          padding: 0.55rem 0.85rem;
          font-size: 0.875rem;
          color: #2B0E22;
          outline: none;
        }
        .input:focus {
          border-color: #C9A15A;
        }
      `}</style>
    </Modal>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-ink-soft mb-1.5">{label}</span>
      {children}
    </label>
  );
}
