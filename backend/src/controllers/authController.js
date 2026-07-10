import jwt from "jsonwebtoken";
import { z } from "zod";
import User from "../models/User.js";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });

const safeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  preferences: user.preferences,
  colorAnalyses: user.colorAnalyses,
  wishlist: user.wishlist
});

export const register = asyncHandler(async (req, res) => {
  const data = registerSchema.parse(req.body);
  const existing = await User.findOne({ email: data.email });
  if (existing) throw new ApiError(409, "Email already registered");
  const user = await User.create(data);
  res.status(201).json({ token: signToken(user), user: safeUser(user) });
});

export const login = asyncHandler(async (req, res) => {
  const data = loginSchema.parse(req.body);
  const user = await User.findOne({ email: data.email }).select("+password");
  if (!user || !(await user.comparePassword(data.password))) {
    throw new ApiError(401, "Invalid email or password");
  }
  res.json({ token: signToken(user), user: safeUser(user) });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: safeUser(req.user) });
});

export const updateProfile = asyncHandler(async (req, res) => {
  req.user.name = req.body.name ?? req.user.name;
  req.user.preferences = { ...req.user.preferences?.toObject?.(), ...req.body.preferences };
  await req.user.save();
  res.json({ user: safeUser(req.user) });
});
