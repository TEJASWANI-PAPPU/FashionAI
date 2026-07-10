import React from "react";
import { useEffect, useState } from "react";
import { CloudSun, MapPin } from "lucide-react";
import { api } from "../api/client";
import ProductCard from "../components/ProductCard";

export default function Outfits() {
  const [data, setData] = useState(null);
  const [occasion, setOccasion] = useState("Casual");

  const load = () => {
    navigator.geolocation?.getCurrentPosition(
      ({ coords }) => fetchOutfits(coords.latitude, coords.longitude),
      () => fetchOutfits()
    );
  };

  const fetchOutfits = async (lat, lon) => {
    const params = new URLSearchParams({ occasion });
    if (lat && lon) {
      params.set("lat", lat);
      params.set("lon", lon);
    }
    const { data: result } = await api.get(`/recommendations/outfits?${params}`);
    setData(result);
  };

  useEffect(() => {
    load();
  }, [occasion]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-black">Smart Outfit Recommendations</h1>
          <p className="mt-2 flex items-center gap-2 text-sm text-black/65 dark:text-white/70"><CloudSun size={16} /> {data?.weather?.condition || "Weather-aware styling"}</p>
        </div>
        <select className="rounded border p-3 text-ink" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
          {["Casual", "Office", "Party", "Festive", "Wedding", "Travel", "College", "Date Night"].map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <button className="mb-6 flex items-center gap-2 rounded bg-jade px-4 py-2 text-white" onClick={load}><MapPin size={16} /> Use Current Location</button>
      <div className="space-y-8">
        {data?.outfits?.map((outfit) => (
          <section key={outfit.title}>
            <h2 className="mb-3 text-xl font-bold">{outfit.title}</h2>
            <div className="fashion-grid">{outfit.items.map((product) => <ProductCard key={product._id} product={product} />)}</div>
          </section>
        ))}
      </div>
    </main>
  );
}
