import { Hono } from "hono";
import { cors } from "hono/cors";
import { authRoutes } from "./routes/auth.js";

export const app = new Hono();

app.use(
  "*",
  cors({
    origin: "http://localhost:3000",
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
