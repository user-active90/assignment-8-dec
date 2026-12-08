const SECRET = process.env.SESSION_SECRET || "dev-secret-do-not-use-in-production";

const encoder = new TextEncoder();

async function hmacHex(message: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function createSession(user: string): Promise<string> {
  const payload = JSON.stringify({
    user,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  });
  const sig = await hmacHex(payload, SECRET);
  return `${payload}.${sig}`;
}

export async function validateSession(
  token: string | null,
): Promise<{ user: string } | null> {
  if (!token) return null;
  const idx = token.lastIndexOf(".");
  if (idx <= 0 || idx === token.length - 1) return null;
  const payload = token.slice(0, idx);
  const sig = token.slice(idx + 1);
  const expected = await hmacHex(payload, SECRET);
  try {
    if (sig.length !== expected.length) return null;
    let mismatch = 0;
    for (let i = 0; i < sig.length; i++) {
      mismatch |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
    }
    if (mismatch !== 0) return null;
    const data = JSON.parse(payload) as { user: string; exp: number };
    if (Date.now() > data.exp) return null;
    return { user: data.user };
  } catch {
    return null;
  }
}