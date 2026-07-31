import { Hono } from "hono";

import { authMiddleware } from "../middleware/auth.middleware.js";

import { requireRole } from "../middleware/role.middleware.js";

import {
  getAdminProducts,
  getAdminProductDetail,
  createAdminProduct,
  updateAdminProduct,
  addAdminProductStock,
  updateAdminProductStatus,
} from "../controllers/admin-product.controller.js";

const adminProductRoutes = new Hono();

adminProductRoutes.use("*", authMiddleware, requireRole("ADMIN"));

adminProductRoutes.get("/", getAdminProducts);

adminProductRoutes.get("/:id", getAdminProductDetail);

adminProductRoutes.post("/", createAdminProduct);

adminProductRoutes.patch("/:id", updateAdminProduct);

adminProductRoutes.post("/:id/stock", addAdminProductStock);

adminProductRoutes.patch("/:id/status", updateAdminProductStatus);

export default adminProductRoutes;
