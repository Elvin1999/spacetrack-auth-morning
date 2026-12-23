import Link from "next/link";

import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/session";

import { listUsers } from "@/lib/db";

export default async function AdminPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "admin") {
    return (
      <main className="p-10">
        <h1 className="text-3xl font-bold">
          Access Forbidden
        </h1>

        <p>You do not have admin permissions.</p>

        <Link href="/dashboard">
          Back to Dashboard
        </Link>
      </main>
    );
  }

  const users = listUsers();

  return (
    <main className="min-h-screen bg-slate-950
                     p-10 text-white">

      <h1 className="mb-8 text-4xl font-bold">
        Admin Panel
      </h1>

      <table className="w-full text-left">
        <thead className="bg-slate-800">
          <tr>
            <th className="p-4">Name</th>
            <th className="p-4">Email</th>
            <th className="p-4">Role</th>
          </tr>
        </thead>

        <tbody>
          {users.map((item) => (
            <tr
              key={item.id}
              className="border-b border-slate-800"
            >
              <td className="p-4">{item.name}</td>
              <td className="p-4">{item.email}</td>
              <td className="p-4">{item.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}