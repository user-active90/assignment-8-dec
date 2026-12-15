"use client";
import Link from "next/link";
import { useState } from "react";

const providers = [
  { name: "Google", icon: "G" },
  { name: "Apple", icon: "" },
  { name: "Facebook", icon: "f" },
  { name: "TikTok", icon: "♪" },
];

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#d8d3ce,#ece9e5)", padding: 24, fontFamily: "var(--font-sans)", color: "#111" }}>
      <div style={{ width: 440, background: "#f7f5f2", padding: 40, border: "1px solid rgba(17,17,17,.14)", boxShadow: "0 24px 60px rgba(0,0,0,.12)", animation: "fadeIn .6s ease", color: "#111" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 6, color: "#111" }}>Sign Up</h1>
        <p style={{ color: "#5f5b56", fontSize: 12, marginBottom: 24 }}>Create your GEN Z STYLE account</p>
        <form style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" style={{ padding: 12, border: "1px solid rgba(17,17,17,.2)", fontSize: 13, color: "#111", background: "#fff" }} />
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" style={{ padding: 12, border: "1px solid rgba(17,17,17,.2)", fontSize: 13, color: "#111", background: "#fff" }} />
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" style={{ padding: 12, border: "1px solid rgba(17,17,17,.2)", fontSize: 13, color: "#111", background: "#fff" }} />
          <button type="submit" style={{ padding: 14, background: "#111", color: "#fff", border: "none", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", cursor: "pointer" }}>Create Account</button>
        </form>
        <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "20px 0", color: "#5f5b56", fontSize: 11, textTransform: "uppercase", letterSpacing: ".14em" }}>
          <span style={{ flex: 1, height: 1, background: "rgba(17,17,17,.14)" }} />
          or sign up with
          <span style={{ flex: 1, height: 1, background: "rgba(17,17,17,.14)" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {providers.map((p) => (
            <button key={p.name} style={{ padding: 12, border: "1px solid rgba(17,17,17,.2)", background: "#fff", color: "#111", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, cursor: "pointer", fontWeight: 600, fontSize: 12 }}>
              <span style={{ width: 20, height: 20, display: "grid", placeItems: "center", background: "#111", color: "#fff", borderRadius: 4, fontSize: 11, fontWeight: 700 }}>{p.icon}</span>
              {p.name}
            </button>
          ))}
        </div>
        <p style={{ marginTop: 20, fontSize: 12, textAlign: "center", color: "#111" }}>Already have an account? <Link href="/signin" style={{ fontWeight: 700, color: "#111" }}>Sign in</Link></p>
      </div>
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}`}</style>
    </main>
  );
}