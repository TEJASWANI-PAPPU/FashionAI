import { Heart, ShoppingBag } from "lucide-react";

export default function ProductCard({ product, onCart }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl dark:border-white/10 dark:bg-white/5">
      <div className="aspect-[3/4] bg-neutral-200">
        <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={product.imageUrl} alt={product.name} loading="lazy" />
      </div>
      <div className="space-y-2 p-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold">{product.name}</h3>
            <p className="text-xs text-black/60 dark:text-white/60">{product.category} · {product.color}</p>
          </div>
          <button title="Wishlist" className="shrink-0 rounded border border-black/10 p-2 dark:border-white/10"><Heart size={16} /></button>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-bold">₹{product.price}</span>
          <button title="Add to cart" onClick={() => onCart?.(product)} className="rounded bg-ink p-2 text-white dark:bg-white dark:text-ink">
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
