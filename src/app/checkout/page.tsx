"use client";

import { useEffect, useState } from "react";

export default function CheckoutPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [method, setMethod] = useState("card");
  const [address, setAddress] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  const total = cart.reduce((s, p) => s + p.price, 0);

  function placeOrder() {
    alert(`Order placed! Payment: ${method}. Total: $${total}. Delivery to: ${address}`);
    localStorage.removeItem("cart");
    setCart([]);
  }

  return (
    <main style={{ padding: 24, maxWidth: 600, margin: "0 auto" }}>
      <h1>Checkout</h1>
      <p>Items: {cart.length} | Total: ${total}</p>
      <div>
        <label>Delivery address</label>
        <textarea value={address} onChange={(e) => setAddress(e.target.value)} style={{ width: "100%" }} />
      </div>
      <div>
        <label>Payment method</label>
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="card">Credit/Debit Card</option>
          <option value="easypaisa">EasyPaisa</option>
          <option value="jazzcash">JazzCash</option>
        </select>
      </div>
      <button onClick={placeOrder} style={{ marginTop: 12 }}>Place Order</button>
    </main>
  );
}
