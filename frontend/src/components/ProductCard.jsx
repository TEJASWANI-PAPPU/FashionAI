import React from "react";
import { Heart, ShoppingBag, Zap } from "lucide-react";

export default function ProductCard({ product, onCart, onBuy }) {
  const fallback = productFallback(product);

  return (
    <article className="product-card group">
      <div className="product-media" style={{ background: fallback.background }}>
        {product.imageUrl ? (
          <img
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : null}
        <div className="product-fallback">
          <span>{fallback.initials}</span>
        </div>
        <button title="Wishlist" className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-ink shadow">
          <Heart size={16} />
        </button>
      </div>

      <div className="space-y-3 p-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">{product.category}</p>
          <h3 className="line-clamp-2 min-h-10 text-sm font-bold">{product.name}</h3>
          <p className="text-xs text-black/60 dark:text-white/60">{product.color} | {product.rating || 4.4} stars</p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-lg font-black">Rs. {product.price}</span>
          <span className="rounded-full bg-limepop px-2 py-1 text-[11px] font-bold text-ink">AI Pick</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onCart?.(product)}
            className="flex items-center justify-center gap-1 rounded-md border border-black/10 px-2 py-2 text-xs font-bold dark:border-white/10"
          >
            <ShoppingBag size={15} /> Cart
          </button>
          <button
            type="button"
            onClick={() => onBuy?.(product)}
            className="flex items-center justify-center gap-1 rounded-md bg-accent px-2 py-2 text-xs font-bold text-white"
          >
            <Zap size={15} /> Buy
          </button>
        </div>
      </div>
    </article>
  );
}

function productFallback(product) {
  const colors = {
    "Emerald Green": ["#064e3b", "#a7f3d0"],
    "Royal Blue": ["#1d4ed8", "#bfdbfe"],
    Burgundy: ["#881337", "#fecdd3"],
    "Navy Blue": ["#111827", "#93c5fd"],
    Black: ["#09090b", "#d4d4d8"],
    Silver: ["#71717a", "#f4f4f5"]
  };
  const pair = colors[product.color] || ["#be123c", "#fff7ed"];
  const initials = (product.category || "AI").slice(0, 2).toUpperCase();
  return {
    initials,
    background: `linear-gradient(135deg, ${pair[0]}, ${pair[1]})`
  };
}
