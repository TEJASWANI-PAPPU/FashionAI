import Product from "../models/Product.js";
import { getWeather, weatherTags } from "../services/weatherService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const weatherRecommendations = asyncHandler(async (req, res) => {
  const weather = await getWeather(req.query.lat, req.query.lon);
  const tags = weatherTags(weather);
  const latestAnalysis = req.user?.colorAnalyses?.at(-1);
  const preferredColors = latestAnalysis?.recommendedColors?.slice(0, 5).map((c) => c.name) || [];

  const items = await Product.find({
    $or: [
      { tags: { $in: tags } },
      { season: { $in: tags.map((tag) => new RegExp(tag, "i")) } },
      { color: { $in: preferredColors.map((color) => new RegExp(color, "i")) } }
    ]
  }).limit(30);

  res.json({ weather, tags, preferredColors, items });
});

export const outfitRecommendations = asyncHandler(async (req, res) => {
  const occasion = req.query.occasion || "Casual";
  const weather = req.query.lat ? await getWeather(req.query.lat, req.query.lon) : { condition: "Clear", temp: 28 };
  const tags = weatherTags(weather);
  const latestAnalysis = req.user?.colorAnalyses?.at(-1);
  const colors = latestAnalysis?.recommendedColors?.slice(0, 4).map((c) => c.name) || ["Navy Blue", "Emerald Green"];

  const catalog = await Product.find({
    $or: [{ occasion: new RegExp(occasion, "i") }, { tags: { $in: tags } }, { color: { $in: colors.map((c) => new RegExp(c, "i")) } }]
  }).limit(80);

  const pick = (categories) => catalog.find((p) => categories.includes(p.category));
  const outfits = colors.slice(0, 3).map((color) => ({
    title: `${color} ${occasion} Outfit`,
    weather: weather.condition,
    color,
    items: [
      pick(["Dresses", "Sarees", "Kurtis", "Shirts", "T-Shirts"]),
      pick(["Jackets", "Hoodies"]),
      pick(["Shoes"]),
      pick(["Bags"]),
      pick(["Earrings", "Necklaces", "Watches", "Accessories"])
    ].filter(Boolean)
  }));

  res.json({ weather, outfits });
});

export const colorProducts = asyncHandler(async (req, res) => {
  const color = req.params.color;
  const items = await Product.find({ color: new RegExp(color, "i") }).limit(80);
  const grouped = items.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});
  res.json({ color, grouped, items });
});
