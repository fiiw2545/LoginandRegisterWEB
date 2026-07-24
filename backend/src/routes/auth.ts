import { Hono } from "hono";

import {
  register,
  login,
  me,
  logout,
  refresh,
} from "../controllers/auth.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";

export const authRoutes = new Hono();

authRoutes.post("/register", register);

authRoutes.post("/login", login);

authRoutes.get("/me", authMiddleware, me);

authRoutes.post("/logout", logout);

authRoutes.post("/refresh", refresh);
