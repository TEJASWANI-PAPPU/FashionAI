import { Router } from "express";
import multer from "multer";
import { analyzeColor } from "../controllers/aiController.js";
import { protect } from "../middleware/auth.js";

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 6 * 1024 * 1024 } });

router.post("/color-analysis", protect, upload.single("image"), analyzeColor);

export default router;
