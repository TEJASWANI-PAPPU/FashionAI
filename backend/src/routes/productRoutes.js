import { Router } from "express";
import multer from "multer";
import {
  createProduct,
  deleteProduct,
  getProduct,
  getProducts,
  updateProduct,
  visualSearch
} from "../controllers/productController.js";
import { adminOnly, protect } from "../middleware/auth.js";

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 6 * 1024 * 1024 } });

router.get("/", getProducts);
router.post("/ai/visual-search", protect, upload.single("image"), visualSearch);
router.get("/:id", getProduct);
router.post("/", protect, adminOnly, createProduct);
router.put("/:id", protect, adminOnly, updateProduct);
router.delete("/:id", protect, adminOnly, deleteProduct);

export default router;
