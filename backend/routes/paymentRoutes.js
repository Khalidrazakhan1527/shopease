const express = require("express");

const {
  createPayment,
  getMyPayments,
  getAllPayments
} = require("../controllers/paymentController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();

// Create Test Payment
router.post("/", protect, createPayment);

// Get My Payments
router.get("/my-payments", protect, getMyPayments);

// Get All Payments - Admin only
router.get("/", protect, admin, getAllPayments);

module.exports = router;
