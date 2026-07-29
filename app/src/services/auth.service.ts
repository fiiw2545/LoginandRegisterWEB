import { api } from "@/lib/api";
import type { UpdateProfileRequest } from "@/types";
import type { ApiResponse, ChangePasswordRequest } from "@/types";

export type SignUpInput = {
  username: string;
  email: string;
  password: string;
};

export type SignInInput = {
  identifier: string;
  password: string;
};

export type AuthResponse = {
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    user: {
      id: string;
      username: string;
      email: string;
      role: string;
      createdAt: string;
    };
  };
};

export async function register(data: SignUpInput) {
  const response = await api.post<AuthResponse>("/auth/register", data);

  return response.data;
}

export async function login(data: SignInInput) {
  const response = await api.post<AuthResponse>("/auth/login", data);

  return response.data;
}

export async function getMe() {
  const response = await api.get("/auth/me");

  return response.data;
}

export async function refresh(refreshToken: string) {
  const response = await api.post<AuthResponse>("/auth/refresh", {
    refreshToken,
  });

  return response.data;
}

export async function logout(refreshToken: string) {
  const response = await api.post<AuthResponse>("/auth/logout", {
    refreshToken,
  });

  return response.data;
}

export async function updateProfile(data: UpdateProfileRequest) {
  const response = await api.patch("/auth/profile", data);

  return response.data;
}

export async function changePassword(data: ChangePasswordRequest) {
  const response = await api.patch<ApiResponse<null>>(
    "/auth/change-password",
    data,
  );

  return response.data;
}

export async function updateAvatar(avatar: string) {
  const response = await api.patch("/auth/avatar", {
    avatar,
  });

  return response.data;
}

export async function resetPasswordRequest(data: {
  token: string;
  newPassword: string;
}) {
  const response = await api.post("/auth/reset-password", data);

  return response.data;
}

export async function forgotPasswordRequest(email: string) {
  const response = await api.post("/auth/forgot-password", {
    email,
  });

  return response.data;
}
