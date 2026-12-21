
import express from "express";

import {
  createOrder,
  getAllOrders,
  updateOrderStatus,
  getUserOrders,
  cancelUserOrder
} from "../controllers/orderController.js";

import {
  requireSignIn,
  isAdmin,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", requireSignIn, createOrder);
router.get("/all-orders", requireSignIn, isAdmin, getAllOrders);
router.get("/my-orders", requireSignIn, getUserOrders);
router.put("/cancel/:id", requireSignIn, cancelUserOrder);

router.put(
  "/update-status/:id",
  requireSignIn,
  isAdmin,
  updateOrderStatus
);

export default router;
