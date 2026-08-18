const Payment = require("../models/Payment");
const Order = require("../models/Order");

// Create Test Payment
const createPayment = async (req, res) => {
  try {
    const { orderId, paymentMethod } = req.body;

    if (!orderId || !paymentMethod) {
      return res.status(400).json({
        message: "Order ID and payment method are required"
      });
    }

    const allowedMethods = ["COD", "CARD", "UPI"];

    if (!allowedMethods.includes(paymentMethod)) {
      return res.status(400).json({
        message: "Invalid payment method"
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    if (
      order.user.toString() !== req.user.userId &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "You are not authorized to pay for this order"
      });
    }

    if (order.status === "Cancelled") {
      return res.status(400).json({
        message: "Cannot pay for a cancelled order"
      });
    }

    const existingPayment = await Payment.findOne({
      order: orderId,
      paymentStatus: "Paid"
    });

    if (existingPayment) {
      return res.status(400).json({
        message: "Order has already been paid"
      });
    }

    const transactionId =
      "TEST_" +
      Date.now() +
      "_" +
      Math.floor(Math.random() * 10000);

    const payment = await Payment.create({
      user: order.user,
      order: order._id,
      amount: order.totalAmount,
      paymentMethod,
      paymentStatus: "Paid",
      transactionId
    });

    if (order.status === "Pending") {
      order.status = "Processing";
      await order.save();
    }

    res.status(201).json({
      message: "Payment successful",
      payment,
      order: {
        id: order._id,
        status: order.status,
        totalAmount: order.totalAmount
      }
    });
  } catch (error) {
    res.status(500).json({
      message: "Payment failed",
      error: error.message
    });
  }
};

// Get My Payments
const getMyPayments = async (req, res) => {
  try {
    const payments = await Payment.find({
      user: req.user.userId
    })
      .populate("order")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: payments.length,
      payments
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch payments",
      error: error.message
    });
  }
};

// Get All Payments - Admin
const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("user", "name email")
      .populate("order")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: payments.length,
      payments
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch all payments",
      error: error.message
    });
  }
};

module.exports = {
  createPayment,
  getMyPayments,
  getAllPayments
};
