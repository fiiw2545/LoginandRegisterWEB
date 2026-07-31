import { Hono } from "hono";

import {
  createOrder,
  getMyOrders,
  getOrderById,
  getCustomerOrderCodesController,
} from "../controllers/order.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";

const orderRoutes = new Hono();

orderRoutes.use("*", authMiddleware);

orderRoutes.post("/", createOrder);

orderRoutes.get("/me", getMyOrders);

orderRoutes.get("/:id", getOrderById);

orderRoutes.get("/:id/codes", getCustomerOrderCodesController);

export default orderRoutes;
