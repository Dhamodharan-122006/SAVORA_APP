// File path: backend/routes/menuRoutes.js
import express from "express";
import {
  getMenuItems,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "../controllers/menuController.js";

const router = express.Router();

// The 4 Pillars of CRUD!
router.get("/", getMenuItems); // Read
router.post("/", addMenuItem); // Create
router.put("/:id", updateMenuItem); // Update
router.delete("/:id", deleteMenuItem); // Soft Delete (Toggle Visibility)

export default router;
