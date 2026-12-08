"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Product = {
  id: string;
  name: string;
  tech: string;
  image: string;
  price: number;
  description: string;
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/products")
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load products");
        return r.json();
      })
      .then((data: Product[]) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load products.");
        setLoading(false);
      });
  }, []);

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this product?")) return;
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts(products.filter((p) => p.id !== id));
    } else {
      alert("Failed to delete product.");
    }
  }

  return (
    <section className="dashboard-page">
      <div className="page-header">
        <div>
          <h1>Products</h1>
          <p>All technology products in your catalog.</p>
        </div>
        <Link href="/dashboard/products/add" className="btn btn-primary">
          ➕ Add Product
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Technology</th>
              <th>Price</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="loading-cell">Loading products…</td>
              </tr>
            ) : products.length === 0 ? (
              <tr>
                <td colSpan={5} className="empty-cell">
                  No products yet. <Link href="/dashboard/products/add">Add your first product</Link>.
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id}>
                  <td>
                    <img
                      src={p.image}
                      alt={p.name}
                      className="product-thumb"
                    />
                  </td>
                  <td>{p.name}</td>
                  <td>
                    <span className="badge">{p.tech}</span>
                  </td>
                  <td>${p.price.toLocaleString()}</td>
                  <td className="col-actions">
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(p.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
