import React from "react";
import { useEffect, useState } from "react";
import { Heart, Palette, ShoppingBag, UserRound } from "lucide-react";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const latest = user?.colorAnalyses?.at(-1);

  useEffect(() => {
    api.get("/orders/mine").then((res) => setOrders(res.data)).catch(() => setOrders([]));
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-black">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-4">
        <Metric icon={UserRound} label="Profile" value={user?.name} />
        <Metric icon={Palette} label="Analyses" value={user?.colorAnalyses?.length || 0} />
        <Metric icon={Heart} label="Wishlist" value={user?.wishlist?.length || 0} />
        <Metric icon={ShoppingBag} label="Orders" value={orders.length} />
      </div>
      {latest && (
        <section className="mt-8 rounded-lg border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-white/5">
          <h2 className="mb-4 text-xl font-bold">Latest Color Analysis</h2>
          <p className="mb-4 text-sm text-black/65 dark:text-white/70">{latest.skinTone} skin tone · {latest.undertone} undertone · {latest.seasonalPalette}</p>
          <div className="grid gap-2 sm:grid-cols-5">
            {latest.recommendedColors?.slice(0, 10).map((color) => (
              <div key={color.name} className="rounded border border-black/10 p-2 text-sm dark:border-white/10">
                <span className="mb-2 block h-8 rounded" style={{ background: color.hex }} />
                {color.name}
              </div>
            ))}
          </div>
        </section>
      )}
      <section className="mt-8">
        <h2 className="mb-3 text-xl font-bold">Recent Orders</h2>
        <div className="space-y-3">
          {orders.map((order) => <div key={order._id} className="rounded border border-black/10 p-4 dark:border-white/10">₹{order.total} · {order.status}</div>)}
        </div>
      </section>
    </main>
  );
}

function Metric({ icon: Icon, label, value }) {
  return (
    <div className="rounded-lg border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-white/5">
      <Icon className="mb-3 text-accent" />
      <p className="text-sm text-black/60 dark:text-white/60">{label}</p>
      <b>{value}</b>
    </div>
  );
}
