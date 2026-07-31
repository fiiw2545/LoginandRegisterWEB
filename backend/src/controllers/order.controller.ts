import type { AppContext } from "../types/hono.js";

import { success, error } from "../utils/response.js";

import {
  createOrder as createOrderService,
  getOrdersByUserId,
  getOrderById as getOrderByIdService,
  getCustomerOrderCodes,
} from "../services/order.service.js";

// POST /orders
export async function createOrder(c: AppContext) {
  try {
    const user = c.get("user");

    const body = await c.req.json();

    const { items } = body;

    if (!items || !Array.isArray(items)) {
      return error(c, "Invalid order items", 400);
    }

    const order = await createOrderService(user.id, items);

    return success(c, order, "Create order successfully");
  } catch (err) {
    console.error(err);

    return error(
      c,
      err instanceof Error ? err.message : "Internal server error",
      500,
    );
  }
}

// GET /orders/me
export async function getMyOrders(c: AppContext) {
  try {
    const user = c.get("user");

    const orders = await getOrdersByUserId(user.id);

    return success(c, orders, "Get my orders successfully");
  } catch (err) {
    console.error(err);

    return error(c, "Internal server error", 500);
  }
}

// GET /orders/:id
export async function getOrderById(c: AppContext) {
  try {
    const user = c.get("user");

    const id = c.req.param("id");

    if (!id) {
      return error(c, "Order id is required", 400);
    }

    const order = await getOrderByIdService(id, user.id);

    if (!order) {
      return error(c, "Order not found", 404);
    }

    return success(c, order, "Get order detail successfully");
  } catch (err) {
    console.error(err);

    return error(c, "Internal server error", 500);
  }
}
// GET /:id/codes
export async function getCustomerOrderCodesController(c: AppContext) {
  try {
    const user = c.get("user");

    const orderId = c.req.param("id");

    if (!orderId) {
      return error(c, "Order id is required", 400);
    }

    const order = await getCustomerOrderCodes(orderId, user.id);

    return success(c, order, "Get order codes successfully");
  } catch (err) {
    console.error(err);

    return error(
      c,
      err instanceof Error ? err.message : "Internal server error",
      500,
    );
  }
}
