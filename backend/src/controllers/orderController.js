import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const checkout = asyncHandler(async (req, res) => {
  const ids = req.body.items.map((item) => item.product);
  const products = await Product.find({ _id: { $in: ids } });
  const items = req.body.items.map((item) => {
    const product = products.find((p) => String(p._id) === item.product);
    return { product: item.product, quantity: item.quantity, price: product?.price || 0 };
  });
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = await Order.create({ user: req.user._id, items, total, shippingAddress: req.body.shippingAddress });
  res.status(201).json(order);
});

export const myOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate("items.product").sort("-createdAt");
  res.json(orders);
});

export const allOrders = asyncHandler(async (_req, res) => {
  const orders = await Order.find().populate("user", "name email").populate("items.product").sort("-createdAt");
  res.json(orders);
});
