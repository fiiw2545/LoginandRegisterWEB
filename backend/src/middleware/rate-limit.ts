import { rateLimiter } from "hono-rate-limiter";

export const loginRateLimit = rateLimiter({
  windowMs: 60 * 1000, // 1 นาที

  limit: 5, // 5 ครั้งต่อ 1 นาที

  standardHeaders: "draft-6",

  keyGenerator: (c) => {
    return c.req.header("x-forwarded-for") || "unknown";
  },

  handler: (c) => {
    return c.json(
      {
        success: false,
        message: "ลองใหม่อีกครั้งภายหลัง",
      },
      429,
    );
  },
});
