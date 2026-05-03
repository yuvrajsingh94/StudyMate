import express from "express";
import { 
  deleteStudyMaterial, 
  generateStudyMaterial, 
  getStudyHistory,
  getAIInsights // 🔥 NEW IMPORT
} from "../controllers/aiController.js";

import isAuthenticated from "../middleware/isAuthenticated.js";

const router = express.Router();

// Generate new content
router.post("/generate", isAuthenticated, generateStudyMaterial);

// Fetch previous history
router.get("/history", isAuthenticated, getStudyHistory);

// Delete study history item
router.delete("/history/:id", isAuthenticated, deleteStudyMaterial);

// 🔥 NEW ROUTE: AI INSIGHTS
router.get("/insights", isAuthenticated, getAIInsights);

export default router;