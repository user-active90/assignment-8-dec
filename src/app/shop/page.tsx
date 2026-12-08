"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Product = { id: string; name: string; tech: string; image: string; price: number; description: string };

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products").then((r) => r.json()).then(setProducts).catch(() => {});
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  function addToCart(p: Product) {
    const next = [...cart, p];
    setCart(next);
    localStorage.setItem("cart", JSON.stringify(next));
  }

  const total = cart.reduce((s, p) => s + p.price, 0);

  return (
    <main style={{ padding: 24, maxWidth: 1100, margin: "0 auto" }}>
      <h1>Shop</h1>
      <p>Products: {products.length} | Cart: {cart.length} items (${total})</p>
      <Link href="/checkout">Checkout</Link>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 16, marginTop: 16 }}>
        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
            <img src={p.image} alt={p.name} style={{ width: "100%", height: 160, objectFit: "cover" }} />
            <h3>{p.name}</h3>
            <p>{p.tech}</p>
            <p>${p.price}</p>
            <button onClick={() => addToCart(p)}>Add to cart</button>
          </div>
        ))}
      </div>
    </main>
  );
}
