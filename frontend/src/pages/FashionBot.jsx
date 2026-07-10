import React from "react";
import { useState } from "react";
import { Bot, Send } from "lucide-react";
import { api } from "../api/client";
import ProductCard from "../components/ProductCard";

export default function FashionBot() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [products, setProducts] = useState([]);

  const ask = async (event) => {
    event.preventDefault();
    const { data } = await api.post("/chat", { message });
    setReply(data.reply);
    setProducts(data.products || []);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-5 flex items-center gap-2 text-3xl font-black"><Bot /> FashionBot</h1>
      <form onSubmit={ask} className="flex gap-2">
        <input className="min-w-0 flex-1 rounded border p-3 text-ink" placeholder="What shoes match this saree?" value={message} onChange={(e) => setMessage(e.target.value)} />
        <button title="Send" className="rounded bg-accent px-4 text-white"><Send size={18} /></button>
      </form>
      {reply && <div className="my-6 rounded-lg border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-white/5">{reply}</div>}
      <div className="fashion-grid">{products.map((product) => <ProductCard key={product._id} product={product} />)}</div>
    </main>
  );
}
