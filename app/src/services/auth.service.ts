import { api } from "@/lib/api";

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
