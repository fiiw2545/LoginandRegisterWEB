import type { Role } from "../generated/prisma/enums.js";

export type AuthUser = {
  id: string;
  email: string;
  role: Role;
};