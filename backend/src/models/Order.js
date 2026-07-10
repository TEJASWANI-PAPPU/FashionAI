import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
        quantity: { type: Number, required: true, min: 1 },
        price: { type: Number, required: true }
      }
    ],
    shippingAddress: {
      line1: String,
      city: String,
      state: String,
      postalCode: String,
      country: String
    },
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: ["Placed", "Packed", "Shipped", "Delivered", "Cancelled"],
      default: "Placed",
      index: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
