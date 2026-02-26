import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import TryCatch from "../utills/TryCatch.js";
import sendOrderStatusEmail from "../utills/sendOrderStatus.js";

export const createOrder = TryCatch(async (req, res) => {
  const { products, address, paymentMethod } = req.body;

  if (!products || products.length === 0) {
    return res.status(400).json({ message: "No products in order" });
  }
  if (!address) {
    return res.status(400).json({ message: "Delivery address is required" });
  }

  let totalAmount = 0;
  const orderProducts = [];

  for (const item of products) {
    const product = await Product.findById(item.productId);
    if (!product) {
      return res.status(404).json({ message: `Product not found: ${item.productId}` });
    }
    if (product.stock < item.qty) {
      return res.status(400).json({ message: `Insufficient stock for: ${product.title}` });
    }

    totalAmount += product.price * item.qty;
    orderProducts.push({
      product: product._id,
      title: product.title,
      image: product.images?.[0]?.url || "",
      qty: item.qty,
      price: product.price,
    });

    product.stock -= item.qty;
    product.sold = (product.sold || 0) + item.qty;
    await product.save();
  }

  const order = await Order.create({
    user: req.user._id,
    products: orderProducts,
    totalAmount,
    address,
    paymentMethod: paymentMethod || "COD",
  });

  res.status(201).json({ message: "Order placed successfully", order });
});

export const getMyOrders = TryCatch(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort("-createdAt");
  res.json({ orders });
});

export const getAllOrders = TryCatch(async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }
  const orders = await Order.find()
    .populate("user", "email")
    .sort("-createdAt");
  res.json({ orders });
});

export const updateOrderStatus = TryCatch(async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }
  const { status } = req.body;
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  ).populate("user", "email");
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  if (order.user?.email) {
    sendOrderStatusEmail({ email: order.user.email, order, status }).catch((err) =>
      console.error("Failed to send order status email:", err.message)
    );
  }

  res.json({ message: "Order status updated", order });
});
