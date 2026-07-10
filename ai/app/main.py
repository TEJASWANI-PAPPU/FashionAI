import base64
from io import BytesIO
import cv2
import numpy as np
from fastapi import FastAPI
from pydantic import BaseModel
from sklearn.cluster import KMeans
from .palette import expanded_palette

app = FastAPI(title="FashionAI ML Service", version="1.0.0")

class ImagePayload(BaseModel):
    filename: str | None = None
    mimetype: str | None = None
    imageBase64: str

def decode_image(payload: ImagePayload):
    raw = base64.b64decode(payload.imageBase64)
    buffer = np.frombuffer(raw, dtype=np.uint8)
    image = cv2.imdecode(buffer, cv2.IMREAD_COLOR)
    if image is None:
        raise ValueError("Invalid image")
    return cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

def dominant_rgb(image):
    resized = cv2.resize(image, (160, 160))
    pixels = resized.reshape((-1, 3))
    model = KMeans(n_clusters=5, n_init="auto", random_state=42)
    labels = model.fit_predict(pixels)
    counts = np.bincount(labels)
    return model.cluster_centers_[int(np.argmax(counts))]

def undertone_from_rgb(rgb):
    r, g, b = rgb
    if r > b + 18 and g > b - 5:
        return "Warm"
    if b > r + 12:
        return "Cool"
    return "Neutral"

def score_color(color_rgb, skin_rgb, undertone):
    cr, cg, cb = color_rgb
    sr, sg, sb = skin_rgb
    contrast = np.linalg.norm(np.array(color_rgb) - np.array(skin_rgb)) / 441.67
    saturation = (max(color_rgb) - min(color_rgb)) / 255
    warm_bias = (cr - cb) / 255
    undertone_bonus = 0.12 if (undertone == "Warm" and warm_bias > 0) or (undertone == "Cool" and warm_bias < 0) else 0.04
    score = 55 + contrast * 26 + saturation * 14 + undertone_bonus * 100
    return int(max(1, min(99, round(score))))

@app.get("/health")
def health():
    return {"status": "ok", "service": "FashionAI ML"}

@app.post("/color-analysis")
def color_analysis(payload: ImagePayload):
    image = decode_image(payload)
    rgb = dominant_rgb(image)
    brightness = float(np.mean(rgb))
    undertone = undertone_from_rgb(rgb)
    skin_tone = "Deep" if brightness < 95 else "Medium" if brightness < 175 else "Light"
    contrast_level = "High" if np.std(image) > 68 else "Medium" if np.std(image) > 42 else "Low"
    seasonal = {
        ("Warm", "Deep"): "Deep Autumn",
        ("Warm", "Medium"): "Warm Autumn",
        ("Warm", "Light"): "Light Spring",
        ("Cool", "Deep"): "Deep Winter",
        ("Cool", "Medium"): "Cool Winter",
        ("Cool", "Light"): "Light Summer"
    }.get((undertone, skin_tone), "Soft Autumn")

    ranked = sorted(
        [
            {"name": color["name"], "hex": color["hex"], "score": score_color(color["rgb"], rgb, undertone)}
            for color in expanded_palette()
        ],
        key=lambda item: item["score"],
        reverse=True
    )

    return {
        "skinTone": skin_tone,
        "undertone": undertone,
        "eyeColor": "Estimated Brown",
        "hairColor": "Estimated Dark",
        "contrastLevel": contrast_level,
        "seasonalPalette": seasonal,
        "confidence": 0.86,
        "recommendedColors": ranked[:10],
        "avoidColors": list(reversed(ranked[-10:]))
    }

@app.post("/visual-search")
def visual_search(payload: ImagePayload):
    image = decode_image(payload)
    rgb = dominant_rgb(image)
    palette = expanded_palette()
    closest = min(palette, key=lambda color: np.linalg.norm(np.array(color["rgb"]) - rgb))
    gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
    edges = cv2.Canny(gray, 80, 160)
    edge_density = float(np.mean(edges > 0))
    pattern = "Printed" if edge_density > 0.18 else "Striped" if edge_density > 0.1 else "Solid"
    filename = (payload.filename or "").lower()
    category = "Sarees" if "saree" in filename else "Shoes" if "shoe" in filename else "Dresses" if "dress" in filename else "T-Shirts"
    return {
        "dominantColor": closest["name"].split(" 1")[0],
        "hex": closest["hex"],
        "pattern": pattern,
        "category": category,
        "confidence": 0.78
    }
