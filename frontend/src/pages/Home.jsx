import React from "react";
import { Link } from "react-router-dom";
import { Camera, CloudSun, Palette, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main>
      <section className="hero-image min-h-[74vh] px-4 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-center py-24">
          <div className="glass-panel w-fit rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.2em]">AI-powered style drops</div>
          <h1 className="editorial-text mt-5 max-w-4xl text-6xl font-black leading-[0.92] md:text-8xl">FashionAI</h1>
          <p className="mt-5 max-w-xl text-lg text-white/86">Weather-aware fits, color analysis, visual search, and a personal AI stylist for main-character dressing.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="rounded bg-accent px-5 py-3 font-semibold text-white" to="/shop">Explore Catalog</Link>
            <Link className="rounded bg-limepop px-5 py-3 font-semibold text-ink" to="/ai-studio">Analyze My Colors</Link>
          </div>
        </div>
      </section>
      <section className="trend-band px-4 py-14">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl rounded-lg bg-white/82 p-6 shadow-xl backdrop-blur dark:bg-black/62">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent">Current Mood</p>
            <h2 className="editorial-text mt-2 text-4xl font-black md:text-5xl">Street-luxe, festival-ready, climate-smart.</h2>
            <p className="mt-3 text-black/70 dark:text-white/75">Use camera search, palette scores, and local weather to build outfits that feel personal instead of generic.</p>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 md:grid-cols-4">
        {[
          ["Weather picks", CloudSun],
          ["Color analysis", Palette],
          ["Visual search", Camera],
          ["FashionBot", Sparkles]
        ].map(([label, Icon]) => (
          <div key={label} className="rounded-lg border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-white/5">
            <Icon className="mb-4 text-accent" />
            <h2 className="font-bold">{label}</h2>
          </div>
        ))}
      </section>
    </main>
  );
}
