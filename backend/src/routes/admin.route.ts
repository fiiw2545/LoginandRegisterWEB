import { Hono } from "hono";

import { authMiddleware } from "../middleware/auth.middleware.js";
import { requireRole } from "../middleware/role.middleware.js";

import { getAdminDashboard } from "../controllers/admin-dashboard.controller.js";

const adminDashboardRoutes = new Hono();

adminDashboardRoutes.use("*", authMiddleware, requireRole("ADMIN"));

adminDashboardRoutes.get("/", getAdminDashboard);

export default adminDashboardRoutes;
