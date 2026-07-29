import type { JWTPayload } from "jose";
import type { Context } from "hono";
import type { AuthUser } from "./hono";

declare module "hono" {
  interface ContextVariableMap {
    user: JWTPayload;
  }
}
export type AppContext = Context<{
  Variables: {
    user: AuthUser;
  };
}>;
