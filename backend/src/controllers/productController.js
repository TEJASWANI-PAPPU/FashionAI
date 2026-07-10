import axios from "axios";
import Product from "../models/Product.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const buildQuery = (query) => {
  const mongo = {};
  const facets = ["category", "color", "subColor", "pattern", "season", "occasion", "gender"];
  for (const key of facets) {
    if (query[key]) mongo[key] = new RegExp(`^${query[key]}$`, "i");
  }
  if (query.search) mongo.$text = { $search: query.search };
  if (query.minPrice || query.maxPrice) {
    mongo.price = {};
    if (query.minPrice) mongo.price.$gte = Number(query.minPrice);
    if (query.maxPrice) mongo.price.$lte = Number(query.maxPrice);
  }
  return mongo;
};

export const getProducts = asyncHandler(async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Math.min(Number(req.query.limit || 24), 100);
  const sortMap = {
    newest: "-createdAt",
    priceAsc: "price",
    priceDesc: "-price",
    rating: "-rating"
  };
  const query = buildQuery(req.query);
  const [items, total] = await Promise.all([
    Product.find(query).sort(sortMap[req.query.sort] || "-rating").skip((page - 1) * limit).limit(limit),
    Product.countDocuments(query)
  ]);
  res.json({ items, total, page, pages: Math.ceil(total / limit) });
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

export const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
});

export const deleteProduct = asyncHandler(async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

export const visualSearch = asyncHandler(async (req, res) => {
  const image = req.file;
  let aiResult = null;
  if (image && process.env.AI_SERVICE_URL) {
    try {
      const response = await axios.post(`${process.env.AI_SERVICE_URL}/visual-search`, {
        filename: image.originalname,
        mimetype: image.mimetype,
        imageBase64: image.buffer.toString("base64")
      });
      aiResult = response.data;
    } catch {
      aiResult = null;
    }
  }

  const query = {};
  if (aiResult?.category) query.category = new RegExp(aiResult.category, "i");
  if (aiResult?.dominantColor) query.color = new RegExp(aiResult.dominantColor, "i");
  if (aiResult?.pattern) query.pattern = new RegExp(aiResult.pattern, "i");
  const items = await Product.find(query).limit(24);
  res.json({ detected: aiResult || { message: "AI service unavailable, returning popular matches" }, items });
});
