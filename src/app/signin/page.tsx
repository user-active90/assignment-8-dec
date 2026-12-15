"use client";
import { useState } from "react";
import Link from "next/link";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleCredentials(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (res.ok) window.location.href = "/dashboard";
    else setError("Invalid credentials");
  }

  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#d8d3ce,#ece9e5)", padding: 24, fontFamily: "var(--font-sans)", color: "#111" }}>
      <div style={{ width: 440, background: "#f7f5f2", padding: 40, border: "1px solid rgba(17,17,17,.14)", boxShadow: "0 24px 60px rgba(0,0,0,.12)", color: "#111" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 6, color: "#111" }}>Sign In</h1>
        <p style={{ color: "#5f5b56", fontSize: 12, marginBottom: 24 }}>Welcome back to GEN Z STYLE</p>
        <form onSubmit={handleCredentials} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email or admin name" type="text" style={{ padding: 12, border: "1px solid rgba(17,17,17,.2)", fontSize: 13, color: "#111" }} />
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" style={{ padding: 12, border: "1px solid rgba(17,17,17,.2)", fontSize: 13, color: "#111" }} />
          {error && <div style={{ color: "#b51919", fontSize: 12 }}>{error}</div>}
          <button type="submit" style={{ padding: 14, background: "#111", color: "#fff", border: "none", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", cursor: "pointer" }}>Sign In</button>
        </form>
        <p style={{ marginTop: 20, fontSize: 12, textAlign: "center" }}>No account? <Link href="/signup" style={{ fontWeight: 700, color: "#111" }}>Sign up</Link></p>
      </div>
    </main>
  );
}