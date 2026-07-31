import type { AppContext } from "../types/hono.js";

import { success, error } from "../utils/response.js";

import { getDashboardStats } from "../services/admin-dashboard.service.js";

export async function getAdminDashboard(c: AppContext) {
  try {
    const stats = await getDashboardStats();

    return success(c, stats, "Get dashboard successfully");
  } catch (err) {
    console.error(err);

    return error(c, "Internal server error", 500);
  }
}
