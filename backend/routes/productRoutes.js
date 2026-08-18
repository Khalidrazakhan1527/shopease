const express = require("express");

const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();

// Get all products
// Public access
router.get("/", getProducts);

// Get single product
// Public access
router.get("/:id", getProduct);

// Create product
// Admin only
router.post("/", protect, admin, createProduct);

// Update product
// Admin only
router.put("/:id", protect, admin, updateProduct);

// Delete product
// Admin only
router.delete("/:id", protect, admin, deleteProduct);

module.exports = router;
