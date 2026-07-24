import client from "./client";

import type { ApiResponse, AuthResult, PublicUser } from "@/types";

interface RegisterInput {
  username: string;
  email: string;
  password: string;
}

interface LoginInput {
  username: string;
  password: string;
  code?: string;
}

export async function register(input: RegisterInput) {
  const { data } = await client.post<ApiResponse<AuthResult>>(
    "/auth/register",
    input,
  );

  return data;
}

export async function login(input: LoginInput) {
  const { data } = await client.post<ApiResponse<AuthResult>>(
    "/auth/login",
    input,
  );

  return data;
}

export async function getMe() {
  const { data } = await client.get<ApiResponse<PublicUser>>("/auth/me");

  return data;
}

export async function logout() {
  const { data } = await client.post<ApiResponse>("/auth/logout");

  return data;
}
