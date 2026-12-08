"use client";

import { useState } from "react";
import Link from "next/link";

type TechOption = { label: string; value: string };

const TECHS: TechOption[] = [
  { label: "Computers", value: "Computers" },
  { label: "Mobile", value: "Mobile" },
  { label: "Audio", value: "Audio" },
  { label: "Wearables", value: "Wearables" },
  { label: "Gaming", value: "Gaming" },
  { label: "Smart Home", value: "Smart Home" },
  { label: "Other", value: "Other" },
];

export default function AddProductPage() {
  const [form, setForm] = useState({
    name: "",
    tech: TECHS[0].value,
    image: "",
    price: "",
    description: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function update<K extends keyof typeof form>(key: K, value: typeof form[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        tech: form.tech,
        image: form.image,
        price: form.price,
        description: form.description,
      }),
    });

    const data = await res.json().catch(() => ({}));
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Failed to create product.");
      return;
    }

    setSuccess("Product added successfully!");
    setForm({
      name: "",
      tech: TECHS[0].value,
      image: "",
      price: "",
      description: "",
    });
  }

  return (
    <section className="dashboard-page">
      <div className="page-header">
        <Link href="/dashboard/products" className="btn">
          ← Back to Products
        </Link>
        <h1>Add Product</h1>
        <p>Add a new technology product to the catalog.</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit} className="form-card">
        <div className="field">
          <label>Product name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="e.g. MacBook Pro M4"
            required
            autoFocus
          />
        </div>

        <div className="field">
          <label>Technology</label>
          <select
            value={form.tech}
            onChange={(e) => update("tech", e.target.value)}
            required
          >
            {TECHS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Image URL</label>
          <input
            type="url"
            value={form.image}
            onChange={(e) => update("image", e.target.value)}
            placeholder="https://example.com/image.jpg"
            required
          />
          <p className="field-hint">
            Use a direct image URL (JPG/PNG/WebP).
          </p>
        </div>

        <div className="field">
          <label>Price ($)</label>
          <input
            type="number"
            value={form.price}
            onChange={(e) => update("price", e.target.value)}
            placeholder="0"
            required
          />
        </div>

        <div className="field">
          <label>Description</label>
          <textarea
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            rows={4}
            placeholder="Describe the product…"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Adding…" : "Add Product"}
          </button>
        </div>
      </form>
    </section>
  );
}
