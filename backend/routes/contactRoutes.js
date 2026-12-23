import express from "express";
import {
  submitContactMessage,
  getContactMessages,
  markMessageRead,
  deleteMessage,
} from "../controllers/contactController.js";
import { contactLimiter } from "../middleware/rateLimiter.js";
import { requireAdminAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public contact form submission (rate-limited)
router.post("/", contactLimiter, submitContactMessage);

// Protected admin-only contact management endpoints
router.get("/", requireAdminAuth, getContactMessages);
router.patch("/:id/read", requireAdminAuth, markMessageRead);
router.delete("/:id", requireAdminAuth, deleteMessage);

export default router;

