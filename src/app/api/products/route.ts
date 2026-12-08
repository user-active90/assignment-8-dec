import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { validateSession } from "@/lib/auth";
import { getCollection } from "@/lib/mongodb";

async function requireAuth() {
  const store = await cookies();
  if (!validateSession(store.get("session")?.value ?? null)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

export async function GET() {
  const coll = await getCollection("products");
  const products = await coll.find({}).sort({ createdAt: -1 }).toArray();
  return NextResponse.json(
    products.map((p) => ({
      id: p._id.toString(),
      name: p.name,
      tech: p.tech,
      image: p.image,
      price: p.price,
      description: p.description,
      createdAt: p.createdAt,
    })),
  );
}

export async function POST(req: Request) {
  const auth = await requireAuth();
  if (auth) return auth;

  const body = await req.json();
  const product = {
    name: String(body.name || "").trim(),
    tech: String(body.tech || "").trim(),
    image: String(body.image || "").trim(),
    price: Number(body.price) || 0,
    description: String(body.description || "").trim(),
    createdAt: new Date(),
  };

  if (!product.name || !product.tech || !product.image) {
    return NextResponse.json(
      { error: "Name, tech and image are required" },
      { status: 400 },
    );
  }

  const result = await (await getCollection("products")).insertOne(product);
  return NextResponse.json(
    { id: result.insertedId.toString(), ...product },
    { status: 201 },
  );
}
