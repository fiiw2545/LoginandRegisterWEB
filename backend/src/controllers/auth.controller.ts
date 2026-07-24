import type { Context } from "hono";

import { prisma } from "../lib/prisma.js";
import { hashPassword } from "../utils/password.js";
import { success, error } from "../utils/response.js";
import { comparePassword } from "../utils/password.js";
import { signToken, signRefreshToken, verifyRefreshToken } from "../lib/jwt.js";

export async function register(c: Context) {
  try {
    const body = await c.req.json();

    const { username, email, password } = body;

    // ตรวจสอบข้อมูลเบื้องต้น
    if (!username || !email || !password) {
      return error(c, "Username, email and password are required", 400);
    }

    // ตรวจสอบ email ซ้ำ
    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (existingUser) {
      return error(c, "Email already exists", 400);
    }

    // hash password
    const hashedPassword = await hashPassword(password);

    // สร้าง User
    const user = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    const accessToken = await signToken({
      id: user.id,
    });

    const refreshToken = await signRefreshToken({
      id: user.id,
    });

    return success(
      c,
      {
        accessToken,
        refreshToken,
        user,
      },
      "Register success",
    );
  } catch (err) {
    console.error(err);

    return error(c, "Internal server error", 500);
  }
}

export async function login(c: Context) {
  try {
    const body = await c.req.json();

    const { identifier, password } = body;

    if (!identifier || !password) {
      return error(c, "Username or email and password are required", 400);
    }

    // ค้นหา User จาก email
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          {
            email: identifier,
          },
          {
            username: identifier,
          },
        ],
      },
    });

    if (!user) {
      return error(c, "Invalid username/email or password", 401);
    }

    // ตรวจสอบ password
    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
      return error(c, "Invalid username/email or password", 401);
    }

    // สร้าง JWT
    const accessToken = await signToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    const refreshToken = await signRefreshToken({
      id: user.id,
    });

    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId: user.id,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    });

    return success(
      c,
      {
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
        },
      },
      "Login success",
    );
  } catch (err) {
    console.error(err);

    return error(c, "Internal server error", 500);
  }
}

export async function me(c: Context) {
  const user = c.get("user");

  const currentUser = await prisma.user.findUnique({
    where: {
      id: user.id as string,
    },
    select: {
      id: true,
      username: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });

  return success(c, currentUser, "Get profile success");
}

export async function logout(c: Context) {
  try {
    const body = await c.req.json();

    const { refreshToken } = body;

    if (!refreshToken) {
      return error(c, "Refresh token is required", 400);
    }

    await prisma.refreshToken.delete({
      where: {
        token: refreshToken,
      },
    });

    return success(c, null, "Logout success");
  } catch (err) {
    console.error("LOGOUT ERROR:", err);

    return error(c, "Logout failed", 400);
  }
}

export async function refresh(c: Context) {
  try {
    const body = await c.req.json();

    const { refreshToken } = body;

    if (!refreshToken) {
      return error(c, "Refresh token is required", 400);
    }

    // ตรวจสอบ JWT Refresh Token
    const payload = await verifyRefreshToken(refreshToken);

    // ตรวจสอบว่ามีใน Database หรือไม่
    const storedToken = await prisma.refreshToken.findUnique({
      where: {
        token: refreshToken,
      },
    });

    if (!storedToken) {
      return error(c, "Refresh token not found", 401);
    }

    // ลบ Refresh Token เก่า
    await prisma.refreshToken.delete({
      where: {
        token: refreshToken,
      },
    });

    // สร้าง Token ใหม่
    const newAccessToken = await signToken({
      id: payload.id,
    });

    const newRefreshToken = await signRefreshToken({
      id: payload.id,
    });

    // เก็บ Refresh Token ใหม่
    await prisma.refreshToken.create({
      data: {
        token: newRefreshToken,
        userId: payload.id as string,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    });

    return success(
      c,
      {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
      },
      "Refresh token success",
    );
  } catch (err) {
    console.error(err);

    return error(c, "Invalid refresh token", 401);
  }
}
