import { Hono } from "hono";

import { authMiddleware } from "../middleware/auth.middleware.js";

import { requireRole } from "../middleware/role.middleware.js";
import {
  getAdminOrders,
  getAdminOrderDetail,
  updateAdminOrderStatus,
} from "../controllers/admin-order.controller.js";

const adminOrderRoutes = new Hono();

adminOrderRoutes.use("*", authMiddleware, requireRole("ADMIN"));

adminOrderRoutes.get("/", getAdminOrders);

adminOrderRoutes.get("/:id", getAdminOrderDetail);

adminOrderRoutes.patch("/:id/status", updateAdminOrderStatus);

export default adminOrderRoutes;
