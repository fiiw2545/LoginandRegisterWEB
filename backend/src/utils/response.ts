import type { Context } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";

export function success(
  c: Context,
  data: unknown,
  message: string = "Success",
) {
  return c.json({
    success: true,
    message,
    data,
  });
}

export function error(
  c: Context,
  message: string = "Error",
  status: ContentfulStatusCode = 400,
) {
  return c.json(
    {
      success: false,
      message,
    },
    status,
  );
}
