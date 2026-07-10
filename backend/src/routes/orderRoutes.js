import { Router } from "express";
import { allOrders, checkout, myOrders } from "../controllers/orderController.js";
import { adminOnly, protect } from "../middleware/auth.js";

const router = Router();

router.post("/checkout", protect, checkout);
router.get("/mine", protect, myOrders);
router.get("/", protect, adminOnly, allOrders);

export default router;
