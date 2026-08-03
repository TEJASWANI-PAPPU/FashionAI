import React, { useRef, useState } from "react";
import { Camera, ImagePlus, Palette, ScanFace, X } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "../api/client";

export default function AIStudio() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [analysis, setAnalysis] = useState(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState("");

  const analyze = async (file) => {
    setPreview(URL.createObjectURL(file));
    const form = new FormData();
    form.append("image", file);
    setBusy(true);
    try {
      const { data } = await api.post("/ai/color-analysis", form, { headers: { "Content-Type": "multipart/form-data" } });
      setAnalysis(data);
    } finally {
      setBusy(false);
    }
  };

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
    streamRef.current = stream;
    videoRef.current.srcObject = stream;
    setCameraOn(true);
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraOn(false);
  };

  const capture = () => {
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (!blob) return;
      analyze(new File([blob], "color-analysis.jpg", { type: "image/jpeg" }));
      stopCamera();
    }, "image/jpeg", 0.9);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <section className="studio-hero">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-accent">AI Studio</p>
        <h1 className="editorial-text mt-2 text-5xl font-black">Personal color analysis.</h1>
        <p className="mt-3 max-w-2xl text-black/70 dark:text-white/70">Use your camera or upload from gallery. Visual product search is now inside the Shop search bar.</p>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[420px_1fr]">
        <div className="rounded-lg border border-black/10 bg-white p-5 shadow-lg dark:border-white/10 dark:bg-white/5">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-black"><ScanFace className="text-accent" /> Analyze Your Palette</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <button className="tool-button justify-center" onClick={startCamera} disabled={busy}>
              <Camera size={18} /> Open Camera
            </button>
            <label className="tool-button cursor-pointer justify-center">
              <ImagePlus size={18} /> Upload Gallery
              <input className="hidden" type="file" accept="image/*" onChange={(event) => event.target.files?.[0] && analyze(event.target.files[0])} />
            </label>
          </div>

          {cameraOn && (
            <div className="mt-4 overflow-hidden rounded-lg border border-black/10 bg-black dark:border-white/10">
              <video ref={videoRef} autoPlay playsInline muted className="aspect-video w-full object-cover" />
              <div className="flex gap-2 bg-white p-2 dark:bg-ink">
                <button className="flex-1 rounded bg-accent px-3 py-2 text-sm font-bold text-white" onClick={capture}>Capture Photo & Analyze</button>
                <button className="rounded border border-black/10 px-3 py-2 dark:border-white/10" onClick={stopCamera}><X size={16} /></button>
              </div>
            </div>
          )}

          {preview && (
            <div className="selected-image-preview">
              <img src={preview} alt="Captured or uploaded analysis" />
              <span>{busy ? "Analyzing..." : "Image selected"}</span>
            </div>
          )}

          {busy && <p className="mt-4 text-sm font-bold text-accent">Analyzing your image...</p>}
        </div>

        <div className="rounded-lg border border-black/10 bg-white p-5 shadow-lg dark:border-white/10 dark:bg-white/5">
          {analysis ? <ColorResult analysis={analysis} /> : <EmptyPalette />}
        </div>
      </section>
    </main>
  );
}

function EmptyPalette() {
  return (
    <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
      <Palette className="mb-4 text-accent" size={44} />
      <h2 className="editorial-text text-4xl font-black">Your colors will appear here.</h2>
      <p className="mt-3 max-w-md text-sm text-black/60 dark:text-white/60">You will get top colors, colors to avoid, undertone, confidence, and seasonal palette.</p>
    </div>
  );
}

function ColorResult({ analysis }) {
  return (
    <div>
      <div className="mb-5 grid gap-3 sm:grid-cols-4">
        <Info label="Skin" value={analysis.skinTone} />
        <Info label="Undertone" value={analysis.undertone} />
        <Info label="Contrast" value={analysis.contrastLevel} />
        <Info label="Palette" value={analysis.seasonalPalette} />
      </div>
      <h3 className="text-lg font-black">Top Recommended Colors</h3>
      <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {analysis.recommendedColors?.map((color) => <ColorPill key={color.name} color={color} />)}
      </div>
      <h3 className="mt-6 text-lg font-black">Colors To Avoid</h3>
      <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {analysis.avoidColors?.map((color) => <ColorPill key={color.name} color={color} />)}
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-lg bg-silk p-3 dark:bg-white/10">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">{label}</p>
      <b>{value || "Pending"}</b>
    </div>
  );
}

function ColorPill({ color }) {
  return (
    <Link to={`/shop?color=${encodeURIComponent(color.name)}`} className="flex items-center justify-between rounded-lg border border-black/10 p-2 transition hover:border-accent hover:bg-rose-50 dark:border-white/10 dark:hover:bg-white/10">
      <span className="flex items-center gap-2 text-sm"><span className="h-7 w-7 rounded-md shadow-inner" style={{ background: color.hex }} /> {color.name}</span>
      <b>{color.score}%</b>
    </Link>
  );
}
