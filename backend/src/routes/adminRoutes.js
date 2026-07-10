import { Router } from "express";
import { adminStats, listUsers } from "../controllers/adminController.js";
import { adminOnly, protect } from "../middleware/auth.js";

const router = Router();

router.use(protect, adminOnly);
router.get("/stats", adminStats);
router.get("/users", listUsers);

export default router;
