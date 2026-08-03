import React, { useState } from "react";
import { Bot, Send } from "lucide-react";
import { api } from "../api/client";
import ProductCard from "../components/ProductCard";
import ImageSearch from "../components/ImageSearch";

export default function FashionBot() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [products, setProducts] = useState([]);
  const [detected, setDetected] = useState(null);

  const ask = async (event) => {
    event.preventDefault();
    const { data } = await api.post("/chat", { message });
    setReply(data.reply);
    setProducts(data.products || []);
  };

  const imageAsk = async (file) => {
    const form = new FormData();
    form.append("image", file);
    const { data } = await api.post("/products/ai/visual-search", form, { headers: { "Content-Type": "multipart/form-data" } });
    setDetected(data.detected);
    setProducts(data.items || []);
    setReply(`FashionBot found ${data.detected?.dominantColor || "matching"} ${data.detected?.category || "fashion"} items. Ask me what earrings, shoes, or accessories to pair with it.`);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <section className="studio-hero mb-6">
        <h1 className="mb-2 flex items-center gap-2 text-3xl font-black"><Bot /> FashionBot</h1>
        <p className="text-sm text-black/65 dark:text-white/70">Ask by text, camera photo, or gallery image.</p>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <section>
          <form onSubmit={ask} className="flex gap-2 rounded-lg border border-black/10 bg-white p-2 shadow dark:border-white/10 dark:bg-white/5">
            <input className="min-w-0 flex-1 rounded p-3 text-ink outline-none" placeholder="Which earrings suit this dress?" value={message} onChange={(e) => setMessage(e.target.value)} />
            <button title="Send" className="rounded bg-accent px-4 text-white"><Send size={18} /></button>
          </form>

          {reply && <div className="my-6 rounded-lg border border-black/10 bg-white p-5 font-semibold dark:border-white/10 dark:bg-white/5">{reply}</div>}
          {detected && <div className="mb-5 rounded-lg bg-limepop p-4 text-sm font-black text-ink">Detected: {detected.category} | {detected.dominantColor} | {detected.pattern}</div>}
          <div className="fashion-grid">{products.map((product) => <ProductCard key={product._id} product={product} />)}</div>
        </section>

        <aside>
          <ImageSearch title="Ask with image" onSearch={imageAsk} />
        </aside>
      </div>
    </main>
  );
}
