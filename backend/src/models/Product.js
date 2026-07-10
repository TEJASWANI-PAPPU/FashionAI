import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, text: true },
    category: { type: String, required: true, index: true },
    color: { type: String, required: true, index: true },
    subColor: { type: String, index: true },
    pattern: { type: String, index: true },
    season: { type: String, index: true },
    occasion: { type: String, index: true },
    gender: { type: String, enum: ["Women", "Men", "Unisex"], index: true },
    price: { type: Number, required: true, index: true },
    rating: { type: Number, default: 4.2, index: true },
    imageUrl: { type: String, required: true },
    tags: [{ type: String, index: true }],
    description: { type: String, text: true },
    stock: { type: Number, default: 100 },
    visualEmbedding: [Number]
  },
  { timestamps: true }
);

productSchema.index({ name: "text", description: "text", tags: "text", color: "text", category: "text" });

export default mongoose.model("Product", productSchema);
