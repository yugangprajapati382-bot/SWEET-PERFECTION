import { Router } from "express";
import { sendMessage, listMessages, markRead, subscribe } from "../controllers/contactController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = Router();
router.post("/", sendMessage);
router.post("/newsletter", subscribe);
router.get("/", protect, adminOnly, listMessages);
router.put("/:id/read", protect, adminOnly, markRead);
export default router;
