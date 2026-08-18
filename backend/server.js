const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// Import Routes
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const cartRoutes = require("./routes/cartRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

// Import Middleware
const protect = require("./middleware/authMiddleware");
const admin = require("./middleware/adminMiddleware");

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });

// Authentication Routes
app.use("/api/auth", authRoutes);

// Product Routes
app.use("/api/products", productRoutes);

// Order Routes
app.use("/api/orders", orderRoutes);

// Cart Routes
app.use("/api/cart", cartRoutes);

// Payment Routes
app.use("/api/payments", paymentRoutes);

// Protected Profile Route
app.get("/api/auth/profile", protect, (req, res) => {
  res.json({
    message: "You accessed a protected route",
    user: req.user
  });
});

// Admin Only Route
app.get("/api/admin/dashboard", protect, admin, (req, res) => {
  res.json({
    message: "Welcome to the admin dashboard",
    user: req.user
  });
});

// Test Route
app.get("/", (req, res) => {
  res.json({
    message: "E-Commerce API is running successfully!"
  });
});

// Server
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
