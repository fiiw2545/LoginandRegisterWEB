// src/types/index.ts

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T | null;
}

export type Role = "USER" | "ADMIN";

export interface PublicUser {
  id: string;
  username: string;
  email: string;
  role: string;
}

export interface AuthResult {
  accessToken: string;
  refreshToken: string;
  user: PublicUser;
}
