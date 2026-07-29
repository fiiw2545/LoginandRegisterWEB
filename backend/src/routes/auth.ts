import { Hono } from "hono";

import {
  register,
  login,
  me,
  logout,
  refresh,
  updateProfile,
  changePassword,
  updateAvatar,
  forgotPassword,
  resetPassword,
} from "../controllers/auth.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";
import { loginRateLimit } from "../middleware/rate-limit.js";

export const authRoutes = new Hono();

authRoutes.post("/register", register);

authRoutes.post("/login", loginRateLimit, login);

authRoutes.get("/me", authMiddleware, me);

authRoutes.post("/logout", logout);

authRoutes.post("/refresh", refresh);

authRoutes.patch("/profile", authMiddleware, updateProfile);

authRoutes.patch("/change-password", authMiddleware, changePassword);

authRoutes.patch("/avatar", authMiddleware, updateAvatar);

authRoutes.post("/forgot-password", forgotPassword);
authRoutes.post("/reset-password", resetPassword);
