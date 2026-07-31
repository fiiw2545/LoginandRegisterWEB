import type { AppContext } from "../types/hono.js";

import { success, error } from "../utils/response.js";

import { confirmPayment } from "../services/payment.service.js";

export async function confirmPaymentController(c: AppContext) {
  try {
    const user = c.get("user");

    const body = await c.req.json();

    const { orderId } = body;

    if (!orderId) {
      return error(c, "Order id required", 400);
    }

    const payment = await confirmPayment(orderId, user.id);

    return success(c, payment, "Payment successful");
  } catch (err) {
    console.error(err);

    return error(
      c,
      err instanceof Error ? err.message : "Internal server error",
      500,
    );
  }
}
