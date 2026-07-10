import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const adminStats = asyncHandler(async (_req, res) => {
  const [users, products, orders, revenue] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments(),
    Order.aggregate([{ $group: { _id: null, total: { $sum: "$total" } } }])
  ]);
  res.json({ users, products, orders, revenue: revenue[0]?.total || 0 });
});

export const listUsers = asyncHandler(async (_req, res) => {
  const users = await User.find().select("-password").sort("-createdAt");
  res.json(users);
});
