import express from "express";

import {
  createCategoryController,
  getAllCategoryController,
  updateCategoryController,
  deleteCategoryController,
} from "../controllers/categoryController.js";
import { isAdmin, requireSignIn } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create Category
router.post("/create-category", requireSignIn, isAdmin, createCategoryController);

// Get All Categories
router.get("/all-category", getAllCategoryController);

// Update Category
router.put("/update-category/:id", requireSignIn, isAdmin, updateCategoryController);

// Delete Category
router.delete("/delete-category/:id", requireSignIn, isAdmin, deleteCategoryController);

export default router;
