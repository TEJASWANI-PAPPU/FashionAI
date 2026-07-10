import { useEffect, useState } from "react";
import { api } from "../api/client";
import ProductCard from "../components/ProductCard";
import { demoProducts } from "../data/demoProducts";

const categories = ["", "Shirts", "T-Shirts", "Dresses", "Sarees", "Kurtis", "Jeans", "Jackets", "Hoodies", "Shoes", "Bags", "Earrings", "Necklaces", "Watches", "Accessories"];

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({ search: "", category: "", sort: "rating" });

  useEffect(() => {
    const params = new URLSearchParams(Object.entries(filters).filter(([, value]) => value));
    api.get(`/products?${params}`).then((res) => setProducts(res.data.items?.length ? res.data.items : demoProducts)).catch(() => setProducts(demoProducts));
  }, [filters]);

  const addCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("fashionai_cart") || "[]");
    localStorage.setItem("fashionai_cart", JSON.stringify([...cart, { ...product, quantity: 1 }]));
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 rounded-lg bg-ink p-6 text-white dark:bg-white dark:text-ink">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-limepop dark:text-accent">FashionAI edit</p>
        <h1 className="editorial-text mt-2 text-4xl font-black">Shop by vibe, weather, and color score.</h1>
      </div>
      <div className="mb-6 flex flex-col gap-3 md:flex-row">
        <input className="min-w-0 flex-1 rounded border p-3 text-ink" placeholder="Search products, colors, tags" onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
        <select className="rounded border p-3 text-ink" onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
          {categories.map((category) => <option key={category} value={category}>{category || "All Categories"}</option>)}
        </select>
        <select className="rounded border p-3 text-ink" onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
          <option value="rating">Top Rated</option>
          <option value="newest">Newest</option>
          <option value="priceAsc">Price Low</option>
          <option value="priceDesc">Price High</option>
        </select>
      </div>
      <div className="fashion-grid">
        {products.map((product) => <ProductCard key={product._id} product={product} onCart={addCart} />)}
      </div>
    </main>
  );
}
