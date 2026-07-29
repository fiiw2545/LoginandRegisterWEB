import type { Context, Next } from "hono";
import type { Role } from "../generated/prisma/enums.js";
import { verifyToken } from "../lib/jwt.js";

export async function authMiddleware(c: Context, next: Next) {
  const authorization = c.req.header("Authorization");

  if (!authorization) {
    return c.json(
      {
        success: false,
        message: "Missing authorization header",
      },
      401,
    );
  }

  const token = authorization.replace("Bearer ", "");

  try {
    const payload = await verifyToken(token);

    c.set("user", {
      id: payload.id as string,
      email: payload.email as string,
      role: payload.role as Role,
    });

    await next();
  } catch (error) {
    return c.json(
      {
        success: false,
        message: "Invalid token",
      },
      401,
    );
  }
}
