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
  avatar?: string | null;
  role: string;
  createdAt: string;
}

export interface AuthResult {
  accessToken: string;
  refreshToken: string;
  user: PublicUser;
}

export interface UpdateProfileRequest {
  username: string;
  email: string;
  avatar?: string | null;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}
