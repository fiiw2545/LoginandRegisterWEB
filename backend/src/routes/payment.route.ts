import { Hono } from "hono";

import { authMiddleware } from "../middleware/auth.middleware.js";

import { confirmPaymentController } from "../controllers/payment.controller.js";

const paymentRoutes = new Hono();

paymentRoutes.post("/confirm", authMiddleware, confirmPaymentController);

export default paymentRoutes;
