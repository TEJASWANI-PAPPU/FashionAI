import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { api } from "../api/client";

export default function Checkout() {
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem("fashionai_cart") || "[]"));
  const [done, setDone] = useState(false);
  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0), [cart]);

  const placeOrder = async () => {
    await api.post("/orders/checkout", {
      items: cart.map((item) => ({ product: item._id, quantity: item.quantity || 1 })),
      shippingAddress: { line1: "Demo address", city: "Mumbai", state: "MH", country: "India" }
    });
    localStorage.removeItem("fashionai_cart");
    setCart([]);
    setDone(true);
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 rounded-lg bg-ink p-6 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-limepop">FashionAI bag</p>
        <h1 className="editorial-text mt-2 text-4xl font-black">Checkout</h1>
      </div>

      {!cart.length && !done && (
        <div className="rounded-lg border border-black/10 bg-white p-8 text-center shadow dark:border-white/10 dark:bg-white/5">
          <ShoppingBag className="mx-auto mb-3 text-accent" size={42} />
          <h2 className="text-xl font-black">Your cart is empty.</h2>
          <Link className="mt-4 inline-block rounded bg-accent px-5 py-3 font-bold text-white" to="/shop">Shop Catalog</Link>
        </div>
      )}

      {cart.map((item) => (
        <div key={item._id} className="mb-3 flex items-center justify-between rounded-lg border border-black/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
          <div>
            <b>{item.name}</b>
            <p className="text-sm text-black/60 dark:text-white/60">Qty {item.quantity || 1}</p>
          </div>
          <b>Rs. {item.price}</b>
        </div>
      ))}

      {!!cart.length && (
        <div className="mt-5 rounded-lg border border-black/10 bg-white p-5 shadow dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center justify-between text-xl font-black"><span>Total</span><span>Rs. {total}</span></div>
          <button disabled={!cart.length} onClick={placeOrder} className="mt-5 w-full rounded bg-accent px-5 py-3 font-bold text-white disabled:opacity-40">Place Order</button>
        </div>
      )}

      {done && <p className="mt-4 rounded-lg bg-limepop p-4 font-bold text-ink">Order placed successfully.</p>}
    </main>
  );
}
