import express from "express";
import {
  createProductController,
  getAllProductsController,
  deleteProductController,
  updateProductController,
} from "../controllers/productController.js";
import upload from "../middleware/upload.js";
import { isAdmin, requireSignIn } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create-product", requireSignIn, isAdmin, upload.single("image"), createProductController);
router.get("/all-products", getAllProductsController);
router.delete("/delete-product/:id", requireSignIn, isAdmin, deleteProductController);
router.put("/update-product/:id", requireSignIn, isAdmin, upload.single("image"), updateProductController);

export default router;
