import express from "express";
import {
  getAllProjects,
  getProjectById,
  createProject,
} from "../controllers/projectController.js";
import { requireAdminAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public portfolio read endpoints
router.get("/", getAllProjects);
router.get("/:id", getProjectById);

// Protected admin-only project creation
router.post("/", requireAdminAuth, createProject);

export default router;

