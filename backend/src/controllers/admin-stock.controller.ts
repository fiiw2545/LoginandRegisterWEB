import type { AppContext } from "../types/hono.js";

import { success, error } from "../utils/response.js";

import {
  getAllStockItems,
  deleteStockItem,
  getStockHistory,
} from "../services/admin-stock.service.js";

//ดูstock
export async function getAdminStockItems(c: AppContext) {
  try {
    const query = c.req.query();

    const stocks = await getAllStockItems({
      status: query.status as any,

      productId: query.productId,
    });

    return success(c, stocks, "Get stock items successfully");
  } catch (err) {
    console.error(err);

    return error(c, "Internal server error", 500);
  }
}
//ลบstock
export async function deleteAdminStockItem(c: AppContext) {
  try {
    const id = c.req.param("id");

    if (!id) {
      return error(c, "Stock item id is required", 400);
    }

    const stockItem = await deleteStockItem(id);

    return success(c, stockItem, "Delete stock item successfully");
  } catch (err) {
    console.error(err);

    return error(
      c,
      err instanceof Error ? err.message : "Internal server error",
      500,
    );
  }
}
//ประวัติstock
export async function getAdminStockHistory(c: AppContext) {
  try {
    const id = c.req.param("id");

    if (!id) {
      return error(c, "Stock item id is required", 400);
    }

    const history = await getStockHistory(id);

    return success(c, history, "Get stock history successfully");
  } catch (err) {
    console.error(err);

    return error(c, "Internal server error", 500);
  }
}
