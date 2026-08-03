import React, { useEffect, useMemo, useState } from "react";
import { Camera, SlidersHorizontal, Sparkles, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { api } from "../api/client";
import ProductCard from "../components/ProductCard";
import ImageSearch from "../components/ImageSearch";
import { demoProducts } from "../data/demoProducts";

const categories = ["", "Shirts", "T-Shirts", "Dresses", "Sarees", "Kurtis", "Jeans", "Jackets", "Hoodies", "Shoes", "Bags", "Earrings", "Necklaces", "Watches", "Accessories"];

export default function Shop() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialColor = new URLSearchParams(location.search).get("color") || "";
  const [products, setProducts] = useState(demoProducts);
  const [filters, setFilters] = useState({ search: "", category: "", color: initialColor, sort: "rating" });
  const [detected, setDetected] = useState(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(Object.entries(filters).filter(([, value]) => value));
    api
      .get(`/products?${params}`)
      .then((res) => setProducts(res.data.items?.length ? res.data.items : demoProducts))
      .catch(() => setProducts(demoProducts));
  }, [filters]);

  const visibleProducts = useMemo(() => products.length ? products : demoProducts, [products]);

  const addCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("fashionai_cart") || "[]");
    const existing = cart.find((item) => item._id === product._id);
    const next = existing
      ? cart.map((item) => item._id === product._id ? { ...item, quantity: (item.quantity || 1) + 1 } : item)
      : [...cart, { ...product, quantity: 1 }];
    localStorage.setItem("fashionai_cart", JSON.stringify(next));
    setNotice(`${product.name} added to cart`);
  };

  const buyNow = (product) => {
    addCart(product);
    navigate("/checkout");
  };

  const imageSearch = async (file) => {
    const form = new FormData();
    form.append("image", file);
    const { data } = await api.post("/products/ai/visual-search", form, { headers: { "Content-Type": "multipart/form-data" } });
    setDetected(data.detected);
    setProducts(data.items?.length ? data.items : demoProducts);
  };

  return (
    <main className="catalog-page">
      <section className="catalog-hero">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-limepop">FashionAI Catalog</p>
          <h1 className="editorial-text mt-2 text-5xl font-black leading-none md:text-7xl">Find your next fit.</h1>
          <p className="mt-4 max-w-2xl text-white/80">Search by text, camera, or gallery. Match colors, patterns, categories, and AI outfit mood in one place.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="search-shell">
          <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 shadow-sm dark:bg-white/10">
            <Sparkles className="text-accent" size={18} />
            <input
              className="min-w-0 flex-1 bg-transparent py-2 text-ink outline-none dark:text-white"
              placeholder="Search kurti, saree, sneakers, emerald..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
            {filters.search && (
              <button title="Clear search" onClick={() => setFilters({ ...filters, search: "" })}>
                <X size={18} />
              </button>
            )}
          </div>

          <ImageSearch compact onSearch={imageSearch} />

          {filters.color && (
            <div className="rounded-lg bg-limepop px-4 py-3 text-sm font-black text-ink">
              Showing {filters.color} outfits and matching products
              <button className="ml-3 underline" onClick={() => setFilters({ ...filters, color: "" })}>clear</button>
            </div>
          )}

          <div className="grid gap-2 md:grid-cols-[1fr_1fr_1fr_auto]">
            <select className="filter-control" onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
              {categories.map((category) => <option key={category} value={category}>{category || "All Categories"}</option>)}
            </select>
            <input className="filter-control" placeholder="Color e.g. Emerald Green" value={filters.color} onChange={(e) => setFilters({ ...filters, color: e.target.value })} />
            <select className="filter-control" onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
              <option value="rating">Top Rated</option>
              <option value="newest">Newest</option>
              <option value="priceAsc">Price Low</option>
              <option value="priceDesc">Price High</option>
            </select>
            <div className="flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 text-sm font-bold text-white">
              <SlidersHorizontal size={16} /> {visibleProducts.length} styles
            </div>
          </div>
        </div>

        {detected && (
          <div className="mt-4 rounded-lg border border-black/10 bg-white p-4 text-sm shadow-sm dark:border-white/10 dark:bg-white/5">
            <span className="font-bold">Visual match:</span> {detected.category || "Fashion item"} | {detected.dominantColor || "Color"} | {detected.pattern || "Pattern"}
          </div>
        )}

        {notice && (
          <button className="fixed bottom-5 right-5 z-50 rounded-lg bg-ink px-4 py-3 text-sm font-bold text-white shadow-2xl" onClick={() => setNotice("")}>
            {notice}
          </button>
        )}

        <div className="fashion-grid mt-6">
          {visibleProducts.map((product) => (
            <ProductCard key={product._id} product={product} onCart={addCart} onBuy={buyNow} />
          ))}
        </div>
      </section>
    </main>
  );
}
