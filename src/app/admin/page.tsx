"use client";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    fetch("/api/products").then((r) => r.json()).then(setProducts).catch(() => {});
  }, []);

  async function addProduct() {
    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price: Number(price), tech: "GEN Z", image: "", description: "" }),
    });
    const res = await fetch("/api/products");
    setProducts(await res.json());
    setName(""); setPrice("");
  }

  async function remove(id: string) {
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    setProducts(products.filter((p) => p.id !== id));
  }

  return (
    <main style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ fontFamily: "var(--font-display)", textTransform: "uppercase" }}>Admin Panel</h1>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} style={{ padding: 8, flex: 1 }} />
        <input placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} style={{ padding: 8, width: 120 }} />
        <button onClick={addProduct} style={{ padding: "8px 16px", background: "#111", color: "#fff", border: "none" }}>Add</button>
      </div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {products.map((p) => (
          <li key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: 8, borderBottom: "1px solid #ddd" }}>
            <span>{p.name} - Rs. {p.price}</span>
            <button onClick={() => remove(p.id)} style={{ background: "#b51919", color: "#fff", border: "none", padding: "4px 8px" }}>Remove</button>
          </li>
        ))}
      </ul>
    </main>
  );
}