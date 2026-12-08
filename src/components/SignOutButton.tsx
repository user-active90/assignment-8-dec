"use client";

import { useRouter } from "next/navigation";

export default function SignOutButton() {
  const router = useRouter();
  async function handleSignOut() {
    await fetch("/api/auth/signout", { method: "POST" });
    router.push("/signin");
    router.refresh();
  }
  return (
    <button
      className="nav-link nav-signout"
      onClick={handleSignOut}
      type="button"
    >
      Sign Out
    </button>
  );
}
