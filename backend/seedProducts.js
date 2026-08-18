require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  {
    name: "Smart Watch",
    description: "Smart fitness watch with heart-rate monitoring and multiple sports modes",
    price: 2499,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    category: "Wearables",
    stock: 30
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable Bluetooth speaker with powerful sound and long battery life",
    price: 1999,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
    category: "Audio",
    stock: 25
  },
  {
    name: "Mechanical Keyboard",
    description: "RGB mechanical keyboard designed for gaming and productivity",
    price: 3499,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    category: "Computer Accessories",
    stock: 20
  },
  {
    name: "Gaming Mouse",
    description: "High precision gaming mouse with adjustable DPI and ergonomic design",
    price: 1499,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80",
    category: "Computer Accessories",
    stock: 35
  },
  {
    name: "Wireless Earbuds",
    description: "Compact wireless earbuds with clear audio and charging case",
    price: 1799,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=80",
    category: "Audio",
    stock: 40
  },
  {
    name: "Laptop Backpack",
    description: "Durable laptop backpack with multiple compartments and USB charging port",
    price: 1299,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    category: "Accessories",
    stock: 28
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    for (const product of products) {
      const existingProduct = await Product.findOne({
        name: product.name
      });

      if (existingProduct) {
        console.log(`Already exists: ${product.name}`);
      } else {
        await Product.create(product);
        console.log(`Added: ${product.name}`);
      }
    }

    console.log("Product seeding completed");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
}

seedProducts();
