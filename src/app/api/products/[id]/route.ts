import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { validateSession } from "@/lib/auth";
import { getCollection } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

async function requireAuth() {
  const store = await cookies();
  if (!validateSession(store.get("session")?.value ?? null)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAuth();
  if (auth) return auth;

  const { id } = await params;
  try {
    await (await getCollection("products")).deleteOne({
      _id: new ObjectId(id),
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid product id" }, { status: 400 });
  }
}
