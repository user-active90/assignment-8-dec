import { cookies } from "next/headers";
import { validateSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const store = await cookies();
  const session = await validateSession(store.get("session")?.value ?? null);
  if (!session) redirect("/signin");
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">GEN Z STYLE Admin Dashboard</h1>
      <p className="mt-4 text-gray-600">Welcome, Administrator.</p>
    </main>
  );
}