import React from "react";
import { useEffect, useState } from "react";
import { api } from "../api/client";

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/admin/stats").then((res) => setStats(res.data));
    api.get("/admin/users").then((res) => setUsers(res.data));
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-black">Admin Panel</h1>
      <div className="grid gap-4 md:grid-cols-4">
        {Object.entries(stats || {}).map(([key, value]) => (
          <div key={key} className="rounded-lg border border-black/10 bg-white p-4 capitalize dark:border-white/10 dark:bg-white/5">
            <p className="text-sm text-black/60 dark:text-white/60">{key}</p>
            <b>{value}</b>
          </div>
        ))}
      </div>
      <section className="mt-8 overflow-x-auto rounded-lg border border-black/10 dark:border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-black/5 dark:bg-white/10"><tr><th className="p-3">Name</th><th>Email</th><th>Role</th></tr></thead>
          <tbody>{users.map((user) => <tr key={user._id} className="border-t border-black/10 dark:border-white/10"><td className="p-3">{user.name}</td><td>{user.email}</td><td>{user.role}</td></tr>)}</tbody>
        </table>
      </section>
    </main>
  );
}
