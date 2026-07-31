import { Hono } from "hono";
import { cors } from "hono/cors";
import { authRoutes } from "./routes/auth.js";
import type { AuthUser } from "./types/hono.js";
import orderRoutes from "../src/routes/order.route.js";
import paymentRoutes from "./routes/payment.route.js";
import adminOrderRoutes from "./routes/admin-order.route.js";
import adminDashboardRoutes from "./routes/admin.route.js";
import adminProductRoutes from "./routes/admin-product.route.js";
import adminStockRoutes from "./routes/admin-stock.route.js";

export const app = new Hono<{
  Variables: {
    user: AuthUser;
  };
}>();

app.use(
  "*",
  cors({
    origin: process.env.FRONTEND_URL,
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowHeaders: ["Content-Type", "Authorization"],
  }),
);

app.route("/api/v1/auth", authRoutes);

app.get("/", (c) => {
  return c.json({
    success: true,
    message: "Backend is running",
  });
});

app.route("/api/v1/orders", orderRoutes);
app.route("/api/v1/payments", paymentRoutes);
app.route("/api/v1/admin/orders", adminOrderRoutes);
app.route("/api/v1/admin/dashboard", adminDashboardRoutes);
app.route("/api/v1/admin/products", adminProductRoutes);
app.route("/api/v1/admin/stock-items", adminStockRoutes);
