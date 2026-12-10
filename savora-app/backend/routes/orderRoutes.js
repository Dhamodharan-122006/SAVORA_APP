// File path: backend/routes/orderRoutes.js
import express from "express";
import {
  processCheckout,
  getAllOrders,
  updateOrderStatus,
  getUserOrders,
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/checkout", processCheckout);
router.get("/kitchen", getAllOrders);
router.put("/:id/status", updateOrderStatus);
router.get("/my-orders/:userId", getUserOrders);

export default router;
