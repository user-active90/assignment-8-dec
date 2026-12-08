import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function middleware() {
  const session = await auth();
  // allow through; protection handled in pages
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard/:path*"] };