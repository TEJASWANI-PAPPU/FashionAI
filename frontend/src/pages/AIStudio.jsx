import { useState } from "react";
import { Camera, Upload } from "lucide-react";
import { api } from "../api/client";

export default function AIStudio() {
  const [analysis, setAnalysis] = useState(null);
  const [visual, setVisual] = useState(null);

  const upload = async (file, mode) => {
    const form = new FormData();
    form.append("image", file);
    const url = mode === "visual" ? "/products/ai/visual-search" : "/ai/color-analysis";
    const { data } = await api.post(url, form, { headers: { "Content-Type": "multipart/form-data" } });
    mode === "visual" ? setVisual(data) : setAnalysis(data);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-black">AI Studio</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-white/5">
          <PaletteUpload title="Advanced Color Analysis" icon={Upload} onFile={(file) => upload(file, "color")} />
          {analysis && <ColorResult analysis={analysis} />}
        </section>
        <section className="rounded-lg border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-white/5">
          <PaletteUpload title="Camera or Gallery Visual Search" icon={Camera} onFile={(file) => upload(file, "visual")} />
          {visual && <pre className="mt-4 overflow-auto rounded bg-black p-4 text-sm text-white">{JSON.stringify(visual.detected, null, 2)}</pre>}
        </section>
      </div>
    </main>
  );
}

function PaletteUpload({ title, icon: Icon, onFile }) {
  return (
    <div>
      <h2 className="mb-4 flex items-center gap-2 font-bold"><Icon size={18} /> {title}</h2>
      <input className="block w-full rounded border p-3 text-sm" accept="image/*" capture="environment" type="file" onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])} />
    </div>
  );
}

function ColorResult({ analysis }) {
  return (
    <div className="mt-5">
      <div className="mb-4 grid gap-2 text-sm sm:grid-cols-3">
        <span>Skin: <b>{analysis.skinTone}</b></span>
        <span>Undertone: <b>{analysis.undertone}</b></span>
        <span>Palette: <b>{analysis.seasonalPalette}</b></span>
      </div>
      <h3 className="font-bold">Top Recommended Colors</h3>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {analysis.recommendedColors?.map((color) => <ColorPill key={color.name} color={color} />)}
      </div>
      <h3 className="mt-5 font-bold">Colors To Avoid</h3>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {analysis.avoidColors?.map((color) => <ColorPill key={color.name} color={color} />)}
      </div>
    </div>
  );
}

function ColorPill({ color }) {
  return (
    <div className="flex items-center justify-between rounded border border-black/10 p-2 dark:border-white/10">
      <span className="flex items-center gap-2"><span className="h-5 w-5 rounded" style={{ background: color.hex }} /> {color.name}</span>
      <b>{color.score}%</b>
    </div>
  );
}
