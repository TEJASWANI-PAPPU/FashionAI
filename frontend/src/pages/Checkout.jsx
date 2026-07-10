import { useMemo, useState } from "react";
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
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-black">Checkout</h1>
      {cart.map((item) => <div key={item._id} className="mb-3 flex justify-between rounded border border-black/10 p-4 dark:border-white/10"><span>{item.name}</span><b>₹{item.price}</b></div>)}
      <div className="mt-5 flex items-center justify-between text-xl font-bold"><span>Total</span><span>₹{total}</span></div>
      <button disabled={!cart.length} onClick={placeOrder} className="mt-5 rounded bg-accent px-5 py-3 font-bold text-white disabled:opacity-40">Place Order</button>
      {done && <p className="mt-4 font-semibold text-jade">Order placed successfully.</p>}
    </main>
  );
}
