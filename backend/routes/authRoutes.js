import { Router } from "express";
import rateLimit from "express-rate-limit";
import { register, login, me, updateMe, forgotPassword, resetPassword } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

// Slows down password guessing: 20 attempts per 15 minutes per IP.
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, message: { message: "Too many attempts. Please try again in a few minutes." } });
const router = Router();

router.post("/register", limiter, register);
router.post("/login", limiter, login);
router.post("/forgot-password", limiter, forgotPassword);
router.post("/reset-password/:token", limiter, resetPassword);
router.get("/me", protect, me);
router.put("/me", protect, updateMe);

export default router;
