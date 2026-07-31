import type { Role } from "../generated/prisma/enums.js";
import type { Context } from "hono";

export type AuthUser = {
  id: string;
  email: string;
  role: Role;
};

export type AppContext = Context<{
  Variables: {
    user: AuthUser;
  };
}>;
