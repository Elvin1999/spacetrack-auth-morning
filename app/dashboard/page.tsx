import { redirect } from "next/navigation";
import Link from "next/link";

import { getCurrentUser } from "@/lib/session";

import LogoutButton from "@/components/LogoutButton";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-slate-950
                     p-10 text-white">

      <h1 className="mb-6 text-4xl font-bold">
        Mission Control
      </h1>

      <div className="max-w-xl space-y-4 rounded-2xl
                      border border-slate-700 bg-slate-900 p-6">

        <h2 className="text-2xl">
          Welcome, {user.name}
        </h2>

        <p>Email: {user.email}</p>

        <p>Role: {user.role}</p>

        {user.role === "admin" && (
          <Link
            href="/admin"
            className="block text-cyan-400"
          >
            Open Admin Panel
          </Link>
        )}

        <LogoutButton />
      </div>

    </main>
  );
}