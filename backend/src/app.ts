import { Hono } from "hono";
import { cors } from "hono/cors";
import { authRoutes } from "./routes/auth.js";
import type { AuthUser } from "./types/้hono.js";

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
