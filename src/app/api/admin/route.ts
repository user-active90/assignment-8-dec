import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { adminName, password }: { adminName: string; password: string } = await req.json();

  // Check against MongoDB here
  if (adminName === 'admin' && password === '12345678') {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
}