import { Router } from "express";
import { stats, customers } from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = Router();
router.use(protect, adminOnly);
router.get("/stats", stats);
router.get("/customers", customers);
export default router;
