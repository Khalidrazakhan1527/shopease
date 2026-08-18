const express = require("express");

const {
  createOrder,
  getMyOrders,
  getOrder,
  trackOrder,
  getAllOrders,
  updateOrderStatus,
  cancelOrder
} = require("../controllers/orderController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();

// Create Order - Logged-in users
router.post("/", protect, createOrder);

// Get My Orders - Logged-in users
router.get("/my-orders", protect, getMyOrders);

// Get All Orders - Admin only
router.get("/", protect, admin, getAllOrders);

// Track Order - Logged-in users
router.get("/track/:shortId", protect, trackOrder);

// Get Single Order - Logged-in user / Admin
router.get("/:id", protect, getOrder);

// Update Order Status - Admin only
router.put("/:id/status", protect, admin, updateOrderStatus);

// Cancel Order - Order owner
router.put("/:id/cancel", protect, cancelOrder);

module.exports = router;
