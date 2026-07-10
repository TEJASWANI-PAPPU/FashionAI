import { Router } from "express";
import { colorProducts, outfitRecommendations, weatherRecommendations } from "../controllers/recommendationController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.get("/weather", protect, weatherRecommendations);
router.get("/outfits", protect, outfitRecommendations);
router.get("/color/:color", protect, colorProducts);

export default router;
