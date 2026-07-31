import type { AppContext } from "../types/hono.js";

import { error } from "../utils/response.js";

export function requireRole(role: "USER" | "ADMIN") {
  return async (c: AppContext, next: () => Promise<void>) => {
    const user = c.get("user");

    if (!user) {
      return error(c, "Unauthorized", 401);
    }

    if (user.role !== role) {
      return error(c, "Forbidden", 403);
    }

    await next();
  };
}
