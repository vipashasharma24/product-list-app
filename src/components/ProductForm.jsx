import { useState, useEffect } from "react";

export default function ProductForm({ products, setProducts, editProduct, setEditProduct }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
  });

  useEffect(() => {
    if (editProduct) {
      setForm({
        name: editProduct.name,
        price: editProduct.price,
        category: editProduct.category,
        stock: editProduct.stock,
        description: editProduct.description,
      });
    }
  }, [editProduct]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.category) {
      alert("Name, Price, and Category are required!");
      return;
    }

    if (editProduct) {
      setProducts(products.map(p => p.id === editProduct.id ? { ...p, ...form, price: Number(form.price), stock: Number(form.stock || 0) } : p));
      setEditProduct(null);
    } else {
      const newProduct = {
        id: products.length + 1,
        ...form,
        price: Number(form.price),
        stock: Number(form.stock || 0),
      };
      setProducts([...products, newProduct]);
    }

    setForm({ name: "", price: "", category: "", stock: "", description: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="price" placeholder="Price" type="number" value={form.price} onChange={handleChange} required />
      <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
      <input name="stock" placeholder="Stock" type="number" value={form.stock} onChange={handleChange} />
      <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
      <button type="submit">{editProduct ? "Update Product" : "Add Product"}</button>
      {editProduct && <button type="button" onClick={() => { setEditProduct(null); setForm({ name: "", price: "", category: "", stock: "", description: "" }); }}>Cancel</button>}
    </form>
  );
}


