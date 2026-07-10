import axios from "axios";
import { asyncHandler } from "../utils/asyncHandler.js";

export const analyzeColor = asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "Image is required" });
  const fallback = {
    skinTone: "Medium",
    undertone: "Neutral Warm",
    eyeColor: "Dark Brown",
    hairColor: "Black",
    contrastLevel: "High",
    seasonalPalette: "Deep Autumn",
    confidence: 0.82,
    recommendedColors: [
      { name: "Emerald Green", hex: "#046307", score: 98 },
      { name: "Royal Blue", hex: "#4169e1", score: 96 },
      { name: "Burgundy", hex: "#800020", score: 94 },
      { name: "Teal", hex: "#008080", score: 92 },
      { name: "Mustard", hex: "#ffdb58", score: 90 },
      { name: "Ivory", hex: "#fffff0", score: 88 },
      { name: "Plum", hex: "#673147", score: 87 },
      { name: "Forest Green", hex: "#228b22", score: 86 },
      { name: "Charcoal", hex: "#36454f", score: 84 },
      { name: "Copper", hex: "#b87333", score: 82 }
    ],
    avoidColors: [
      { name: "Icy Pink", hex: "#f8c8dc", score: 38 },
      { name: "Ash Gray", hex: "#b2beb5", score: 40 },
      { name: "Neon Yellow", hex: "#ffff00", score: 43 },
      { name: "Powder Blue", hex: "#b0e0e6", score: 45 },
      { name: "Pastel Lavender", hex: "#d8bfd8", score: 47 },
      { name: "Cool Beige", hex: "#d8cab8", score: 48 },
      { name: "Mint Ice", hex: "#d5f5e3", score: 50 },
      { name: "Silver", hex: "#c0c0c0", score: 51 },
      { name: "Pale Peach", hex: "#ffe5b4", score: 52 },
      { name: "Light Taupe", hex: "#b38b6d", score: 53 }
    ]
  };

  let analysis = fallback;
  if (process.env.AI_SERVICE_URL) {
    try {
      const { data } = await axios.post(`${process.env.AI_SERVICE_URL}/color-analysis`, {
        filename: req.file.originalname,
        mimetype: req.file.mimetype,
        imageBase64: req.file.buffer.toString("base64")
      });
      analysis = data;
    } catch {
      analysis = fallback;
    }
  }

  req.user.colorAnalyses.push(analysis);
  await req.user.save();
  res.json(analysis);
});
