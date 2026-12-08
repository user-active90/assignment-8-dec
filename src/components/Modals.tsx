"use client";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import type { Product } from "@/lib/data";

export function Modal({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="box" role="dialog" aria-modal="true">{children}</div>
    </div>
  );
}

export type ProductValues = { name: string; category: string; price: number; stock: number };

export function ProductForm({ product, cats, onSave, onClose }: { product?: Product; cats: string[]; onSave: (v: ProductValues) => void; onClose: () => void }) {
  const [name, setName] = useState(product?.name ?? "");
  const [category, setCategory] = useState(product?.category ?? cats[0] ?? "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [stock, setStock] = useState(product ? String(product.stock) : "0");
  const [error, setError] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    const p = Number(price), s = Number(stock);
    if (!name.trim()) return setError("Enter a product name.");
    if (!category) return setError("Add a category first.");
    if (!(p > 0)) return setError("Enter a price above 0.");
    if (!Number.isInteger(s) || s < 0) return setError("Enter stock as a whole number.");
    onSave({ name: name.trim(), category, price: p, stock: s });
  }

  return (
    <Modal onClose={onClose}>
      <form onSubmit={submit} style={{ display: "contents" }}>
        <h2>{product ? "Edit product" : "Add product"}</h2>
        <label>Name<input autoFocus value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {cats.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <div className="two">
          <label>Price (Rs)<input type="number" min={1} value={price} onChange={(e) => setPrice(e.target.value)} /></label>
          <label>Stock<input type="number" min={0} value={stock} onChange={(e) => setStock(e.target.value)} /></label>
        </div>
        <p className="err">{error}</p>
        <div className="row">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn pri">Save product</button>
        </div>
      </form>
    </Modal>
  );
}

export function CategoryForm({ current, existing, onSave, onClose }: { current?: string; existing: string[]; onSave: (name: string) => void; onClose: () => void }) {
  const [name, setName] = useState(current ?? "");
  const [error, setError] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (!n) return setError("Enter a category name.");
    if (existing.some((c) => c !== current && c.toLowerCase() === n.toLowerCase())) return setError("That category already exists.");
    onSave(n);
  }

  return (
    <Modal onClose={onClose}>
      <form onSubmit={submit} style={{ display: "contents" }}>
        <h2>{current ? "Rename category" : "Add category"}</h2>
        <label>Name<input autoFocus value={name} onChange={(e) => setName(e.target.value)} /></label>
        <p className="err">{error}</p>
        <div className="row">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn pri">Save category</button>
        </div>
      </form>
    </Modal>
  );
}

export function ConfirmDelete({ kind, name, onConfirm, onClose }: { kind: "product" | "category"; name: string; onConfirm: () => void; onClose: () => void }) {
  return (
    <Modal onClose={onClose}>
      <h2>Delete {kind}?</h2>
      <p style={{ margin: 0 }}>“{name}” will be removed. This can’t be undone.</p>
      <div className="row">
        <button className="btn" onClick={onClose}>Cancel</button>
        <button className="btn dng" onClick={onConfirm}>Delete</button>
      </div>
    </Modal>
  );
}