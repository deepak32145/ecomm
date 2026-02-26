import express from "express";
import { Auth } from "../middleware/auth.js";
import {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} from "../controller/Order.js";

const router = express.Router();

router.post("/order/new", Auth, createOrder);
router.get("/orders/my", Auth, getMyOrders);
router.get("/orders/all", Auth, getAllOrders);
router.put("/order/status/:id", Auth, updateOrderStatus);

export default router;
