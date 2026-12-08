import { Router } from "express";
import { createOrder, myOrders, allOrders, updateStatus } from "../controllers/orderController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.post("/", createOrder);
router.get("/mine", myOrders);
router.get("/", adminOnly, allOrders);
router.put("/:id/status", adminOnly, updateStatus);
export default router;
