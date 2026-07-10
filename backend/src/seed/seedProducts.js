import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import { generateProducts } from "../../../database/sampleProducts.js";

async function seed() {
  await connectDB();
  await Product.deleteMany({});
  const products = generateProducts(Number(process.env.SEED_PRODUCT_COUNT || 700));
  await Product.insertMany(products);

  const adminEmail = "admin@fashionai.dev";
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({
      name: "FashionAI Admin",
      email: adminEmail,
      password: "Admin@123",
      role: "admin"
    });
  }

  console.log(`Seeded ${products.length} products`);
  console.log("Admin login: admin@fashionai.dev / Admin@123");
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
