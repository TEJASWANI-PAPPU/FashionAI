import React, { useRef, useState } from "react";
import { Camera, ImagePlus, ScanSearch, X } from "lucide-react";

export default function ImageSearch({ onSearch, compact = false, title = "Search by image" }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState("");

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
    streamRef.current = stream;
    videoRef.current.srcObject = stream;
    setCameraOn(true);
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraOn(false);
  };

  const capture = async () => {
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], "camera-search.jpg", { type: "image/jpeg" });
      setPreview(URL.createObjectURL(file));
      await runSearch(file);
      stopCamera();
    }, "image/jpeg", 0.9);
  };

  const runSearch = async (file) => {
    if (!preview) setPreview(URL.createObjectURL(file));
    setBusy(true);
    try {
      await onSearch(file);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={compact ? "space-y-3" : "rounded-lg border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-white/5"}>
      {!compact && <h3 className="mb-3 text-sm font-black uppercase tracking-[0.16em] text-accent">{title}</h3>}
      <div className="flex flex-wrap gap-2">
        <button type="button" className="tool-button" onClick={startCamera} disabled={busy}>
          <Camera size={17} /> Open Camera
        </button>
        <label className="tool-button cursor-pointer">
          <ImagePlus size={17} /> Gallery
          <input
            className="hidden"
            type="file"
            accept="image/*"
            onChange={(event) => event.target.files?.[0] && runSearch(event.target.files[0])}
          />
        </label>
      </div>

      {preview && (
        <div className="selected-image-preview">
          <img src={preview} alt="Selected fashion search" />
          <span>{busy ? "Searching..." : "Selected image"}</span>
        </div>
      )}

      {cameraOn && (
        <div className="mt-3 overflow-hidden rounded-lg border border-black/10 bg-black dark:border-white/10">
          <video ref={videoRef} autoPlay playsInline muted className="aspect-video w-full object-cover" />
          <div className="flex gap-2 bg-white p-2 dark:bg-ink">
            <button type="button" className="flex flex-1 items-center justify-center gap-2 rounded bg-accent px-3 py-2 text-sm font-bold text-white" onClick={capture}>
              <ScanSearch size={16} /> Capture Photo
            </button>
            <button type="button" className="rounded border border-black/10 px-3 py-2 dark:border-white/10" onClick={stopCamera}>
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
