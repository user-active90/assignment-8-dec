import { NextResponse } from "next/server";
import { getCollection } from "@/lib/mongodb";

const SEED_PRODUCTS = [
  {
    name: "MacBook Pro M4",
    tech: "Computers",
    image: "https://picsum.photos/seed/prod1/600/400",
    price: 2499,
    description: "Apple M4 Pro chip, 18-core GPU, 24GB unified memory.",
  },
  {
    name: "Dell XPS 15",
    tech: "Computers",
    image: "https://picsum.photos/seed/prod2/600/400",
    price: 1899,
    description: "Intel Core i7, 32GB RAM, 1TB SSD, 15.6 inch 3.5K OLED.",
  },
  {
    name: "iPhone 16 Pro",
    tech: "Mobile",
    image: "https://picsum.photos/seed/prod3/600/400",
    price: 1199,
    description: "A18 Pro chip, titanium design, 6.3 inch Super Retina XDR.",
  },
  {
    name: "Samsung Galaxy S25",
    tech: "Mobile",
    image: "https://picsum.photos/seed/prod4/600/400",
    price: 999,
    description: "Snapdragon 8 Elite, 50MP camera, 6.2 inch Dynamic AMOLED.",
  },
  {
    name: "Sony WH-1000XM5",
    tech: "Audio",
    image: "https://picsum.photos/seed/prod5/600/400",
    price: 399,
    description: "Industry-leading noise canceling wireless headphones.",
  },
  {
    name: "JBL Charge 5",
    tech: "Audio",
    image: "https://picsum.photos/seed/prod6/600/400",
    price: 179,
    description: "Portable Bluetooth speaker with 20 hours playtime.",
  },
  {
    name: "Apple Watch Series 10",
    tech: "Wearables",
    image: "https://picsum.photos/seed/prod7/600/400",
    price: 399,
    description: "Advanced health sensors, always-on Retina display.",
  },
  {
    name: "Sony PlayStation 5",
    tech: "Gaming",
    image: "https://picsum.photos/seed/prod8/600/400",
    price: 549,
    description: "Ultra-high speed SSD, ray tracing, 4K gaming.",
  },
  {
    name: "Philips Hue Starter Kit",
    tech: "Smart Home",
    image: "https://picsum.photos/seed/prod9/600/400",
    price: 199,
    description: "Smart white and color ambiance bulbs with bridge.",
  },
];

export async function POST() {
  const coll = await getCollection("products");
  const existing = await coll.countDocuments();
  if (existing > 0) {
    return NextResponse.json({ seeded: false, count: existing });
  }
  await coll.insertMany(
    SEED_PRODUCTS.map((p) => ({ ...p, createdAt: new Date() })),
  );
  return NextResponse.json({ seeded: true, count: SEED_PRODUCTS.length });
}
