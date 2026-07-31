import { Hono } from "hono";

import { authMiddleware } from "../middleware/auth.middleware.js";

import { requireRole } from "../middleware/role.middleware.js";

import {
  getAdminStockItems,
  deleteAdminStockItem,
  getAdminStockHistory,
} from "../controllers/admin-stock.controller.js";

const adminStockRoutes = new Hono();

adminStockRoutes.use("*", authMiddleware, requireRole("ADMIN"));

adminStockRoutes.get("/", getAdminStockItems);

adminStockRoutes.delete("/:id", deleteAdminStockItem);

adminStockRoutes.get("/:id/history", getAdminStockHistory);

export default adminStockRoutes;
