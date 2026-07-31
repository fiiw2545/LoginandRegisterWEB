import type { AppContext } from "../types/hono.js";

import { success, error } from "../utils/response.js";

import { OrderStatus, PaymentStatus } from "../generated/prisma/client.js";

import {
  getAllOrders,
  getOrderByIdForAdmin,
  updateOrderStatus,
} from "../services/admin-order.service.js";

export async function getAdminOrders(c: AppContext) {
  try {
    const query = c.req.query();

    const orders = await getAllOrders({
      page: Number(query.page) || 1,
      limit: Number(query.limit) || 20,
      status: query.status as OrderStatus,
      paymentStatus: query.paymentStatus as PaymentStatus,
      search: query.search,
    });

    return success(c, orders, "Get all orders successfully");
  } catch (err) {
    console.error(err);

    return error(c, "Internal server error", 500);
  }
}

export async function getAdminOrderDetail(c: AppContext) {
  try {
    const id = c.req.param("id");

    if (!id) {
      return error(c, "Order id is required", 400);
    }

    const order = await getOrderByIdForAdmin(id);

    if (!order) {
      return error(c, "Order not found", 404);
    }

    return success(c, order, "Get order detail successfully");
  } catch (err) {
    console.error(err);

    return error(c, "Internal server error", 500);
  }
}

export async function updateAdminOrderStatus(c: AppContext) {
  try {
    const id = c.req.param("id");

    if (!id) {
      return error(c, "Order id is required", 400);
    }

    const body = await c.req.json();

    const { status } = body;

    if (!status) {
      return error(c, "Status is required", 400);
    }

    // Admin เปลี่ยนได้เฉพาะ 2 สถานะ
    if (status !== OrderStatus.COMPLETED && status !== OrderStatus.CANCELLED) {
      return error(c, "Invalid status", 400);
    }

    const order = await updateOrderStatus(id, status);

    return success(c, order, "Order status updated successfully");
  } catch (err) {
    console.error(err);

    return error(
      c,
      err instanceof Error ? err.message : "Internal server error",
      500,
    );
  }
}
