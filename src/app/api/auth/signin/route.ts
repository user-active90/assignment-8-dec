import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createSession } from "@/lib/auth";

export async function POST(req: Request) {
  const body = await req.json();
  const identifier = String(body.email ?? body.username ?? body.name ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");

  const isAdmin =
    (identifier === "admin" || identifier === "thealex8769@gmail.com") &&
    password === "123456123456";

  if (isAdmin) {
    const token = await createSession("admin");
    const store = await cookies();
    store.set("session", token, {
      httpOnly: true,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
    });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}