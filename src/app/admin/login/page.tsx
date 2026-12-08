"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: name, password }),
    });
    if (!res.ok) { setError("Invalid credentials"); return; }
    router.push("/admin");
  }

  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#d8d3ce", padding: 24 }}>
      <div style={{ width: 400, background: "#f7f5f2", padding: 40, border: "1px solid rgba(17,17,17,.14)", boxShadow: "0 24px 60px rgba(0,0,0,.12)" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 24, textTransform: "uppercase", marginBottom: 6 }}>Admin Login</h1>
        <p style={{ color: "#5f5b56", fontSize: 12, marginBottom: 24 }}>Client access only</p>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Admin name" style={{ padding: 12, border: "1px solid rgba(17,17,17,.2)", fontSize: 13 }} />
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" style={{ padding: 12, border: "1px solid rgba(17,17,17,.2)", fontSize: 13 }} />
          {error && <div style={{ color: "#b51919", fontSize: 12 }}>{error}</div>}
          <button type="submit" style={{ padding: 14, background: "#111", color: "#fff", border: "none", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", cursor: "pointer" }}>Sign In</button>
        </form>
      </div>
    </main>
  );
}