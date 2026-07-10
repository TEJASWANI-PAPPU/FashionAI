import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const colorAnalysisSchema = new mongoose.Schema(
  {
    skinTone: String,
    undertone: String,
    eyeColor: String,
    hairColor: String,
    contrastLevel: String,
    seasonalPalette: String,
    confidence: Number,
    recommendedColors: [{ name: String, hex: String, score: Number }],
    avoidColors: [{ name: String, hex: String, score: Number }]
  },
  { timestamps: true }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true, minlength: 6, select: false },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    preferences: {
      gender: String,
      favoriteCategories: [String],
      favoriteColors: [String],
      occasions: [String],
      sizes: {
        top: String,
        bottom: String,
        footwear: String
      }
    },
    colorAnalyses: [colorAnalysisSchema],
    wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }]
  },
  { timestamps: true }
);

userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

export default mongoose.model("User", userSchema);
