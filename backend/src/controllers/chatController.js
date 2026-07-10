import axios from "axios";
import Product from "../models/Product.js";
import { asyncHandler } from "../utils/asyncHandler.js";

function localAdvice(message, profile, products) {
  const colors = profile?.colorAnalyses?.at(-1)?.recommendedColors?.slice(0, 3).map((c) => c.name).join(", ");
  const picks = products.slice(0, 3).map((p) => p.name).join(", ");
  return `FashionBot: For your question "${message}", I would start with ${colors || "navy, emerald, and burgundy"} and build a balanced outfit around ${picks || "a statement top, clean footwear, and one accessory"}. Share the occasion and weather for a sharper recommendation.`;
}

export const chat = asyncHandler(async (req, res) => {
  const { message, weather } = req.body;
  const latest = req.user.colorAnalyses?.at(-1);
  const colors = latest?.recommendedColors?.map((c) => c.name) || [];
  const products = await Product.find({
    $or: [{ color: { $in: colors.map((c) => new RegExp(c, "i")) } }, { tags: /fashion|casual|party/i }]
  }).limit(8);

  const context = `User palette: ${colors.join(", ") || "unknown"}. Weather: ${JSON.stringify(weather || {})}. Products: ${products.map((p) => `${p.name} (${p.category}, ${p.color})`).join("; ")}`;

  if (process.env.CHAT_PROVIDER === "openai" && process.env.OPENAI_API_KEY) {
    const { data } = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are FashionBot, a concise expert fashion assistant. Recommend only catalog-aware practical outfits." },
          { role: "user", content: `${context}\nQuestion: ${message}` }
        ]
      },
      { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } }
    );
    return res.json({ reply: data.choices?.[0]?.message?.content, products });
  }

  res.json({ reply: localAdvice(message, req.user, products), products });
});
