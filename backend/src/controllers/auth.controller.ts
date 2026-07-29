import type { AppContext } from "../types/context.js";

import { prisma } from "../lib/prisma.js";
import { hashPassword } from "../utils/password.js";
import { success, error } from "../utils/response.js";
import { comparePassword } from "../utils/password.js";
import { signToken, signRefreshToken, verifyRefreshToken } from "../lib/jwt.js";
import { generateResetToken } from "../utils/token.js";
import { hashResetToken } from "../utils/token.js";
import { sendResetPasswordEmail } from "../services/email.service.js";
import {
  isValidUsername,
  isValidEmail,
  isValidPassword,
} from "../utils/validators.js";

export async function register(c: AppContext) {
  try {
    const body = await c.req.json();

    const { username, email, password } = body;

    // ตรวจสอบข้อมูลเบื้องต้น
    if (!username || !email || !password) {
      return error(c, "Username, email and password are required", 400);
    }

    if (!isValidUsername(username)) {
      return error(
        c,
        "Username ต้องมี 3-20 ตัวอักษร และใช้ได้เฉพาะ a-z A-Z 0-9 _",
        400,
      );
    }

    if (!isValidEmail(email)) {
      return error(c, "รูปแบบ Email ไม่ถูกต้อง", 400);
    }

    if (!isValidPassword(password)) {
      return error(
        c,
        "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร และประกอบด้วยตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ และตัวเลข",
        400,
      );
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
        avatar: true,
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

export async function login(c: AppContext) {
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
          createdAt: user.createdAt,
        },
      },
      "Login success",
    );
  } catch (err) {
    console.error(err);

    return error(c, "Internal server error", 500);
  }
}

export async function me(c: AppContext) {
  const user = c.get("user");

  const currentUser = await prisma.user.findUnique({
    where: {
      id: user.id as string,
    },
    select: {
      id: true,
      username: true,
      email: true,
      avatar: true,
      role: true,
      createdAt: true,
    },
  });

  return success(c, currentUser, "Get profile success");
}

export async function logout(c: AppContext) {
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

export async function refresh(c: AppContext) {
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

export async function updateProfile(c: AppContext) {
  try {
    const payload = c.get("user") as {
      id: string;
      email: string;
      role: string;
    };

    console.log("JWT Payload:", payload);

    const userId = payload.id;

    if (!userId) {
      return error(c, "Unauthorized", 401);
    }

    const body = await c.req.json();

    const { username, email } = body;

    if (!username || !email) {
      return error(c, "Username และ Email จำเป็นต้องกรอก", 400);
    }

    if (!isValidEmail(email)) {
      return error(c, "รูปแบบ Email ไม่ถูกต้อง", 400);
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        email,
        NOT: {
          id: userId,
        },
      },
    });

    if (existingUser) {
      return error(c, "Email ถูกใช้งานแล้ว", 409);
    }

    const updatedUser = await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        email,
      },
      select: {
        id: true,
        username: true,
        avatar: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    return success(
      c,
      {
        user: updatedUser,
      },
      "Profile updated successfully",
    );
  } catch (err) {
    console.error("UPDATE PROFILE ERROR:", err);

    return error(c, "เกิดข้อผิดพลาด", 500);
  }
}

export async function changePassword(c: AppContext) {
  try {
    const user = c.get("user");

    console.log(user);

    const userId = user.id;

    const body = await c.req.json();

    const { currentPassword, newPassword } = body;

    // ตรวจสอบข้อมูล
    if (!currentPassword || !newPassword) {
      return error(c, "กรุณากรอกรหัสผ่านปัจจุบันและรหัสผ่านใหม่", 400);
    }

    // ตรวจสอบความยาว Password ใหม่

    if (!isValidPassword(newPassword)) {
      return error(
        c,
        "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร และประกอบด้วยตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ และตัวเลข",
        400,
      );
    }

    // ค้นหา User

    const existingUser = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!existingUser) {
      return error(c, "ไม่พบข้อมูลผู้ใช้งาน", 404);
    }

    // ตรวจสอบ Password เดิม

    const isPasswordValid = await comparePassword(
      currentPassword,
      existingUser.password,
    );

    if (!isPasswordValid) {
      return error(c, "รหัสผ่านปัจจุบันไม่ถูกต้อง", 401);
    }

    // Hash Password ใหม่

    const hashedPassword = await hashPassword(newPassword);

    // Update Password

    await prisma.user.update({
      where: {
        id: userId,
      },

      data: {
        password: hashedPassword,
      },
    });

    return success(c, null, "เปลี่ยนรหัสผ่านสำเร็จ");
  } catch (err) {
    console.error("CHANGE PASSWORD ERROR:", err);

    return error(c, "เกิดข้อผิดพลาด", 500);
  }
}

export async function updateAvatar(c: AppContext) {
  try {
    const user = c.get("user");

    const userId = user.id;

    const body = await c.req.json();

    const { username, email, avatar } = body;

    if (!avatar) {
      return error(c, "Avatar is required", 400);
    }

    const updatedUser = await prisma.user.update({
      where: {
        id: userId,
      },

      data: {
        username,
        email,
        avatar,
      },

      select: {
        id: true,
        username: true,
        email: true,
        avatar: true,
        role: true,
        createdAt: true,
      },
    });

    return success(
      c,
      {
        user: updatedUser,
      },
      "Avatar updated successfully",
    );
  } catch (err) {
    console.error("UPDATE AVATAR ERROR:", err);

    return error(c, "เกิดข้อผิดพลาด", 500);
  }
}

export async function forgotPassword(c: AppContext) {
  try {
    const body = await c.req.json();

    const { email } = body;

    if (!email) {
      return error(c, "Email is required", 400);
    }
    if (!isValidEmail(email)) {
      return error(c, "รูปแบบ Email ไม่ถูกต้อง", 400);
    }

    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    // ไม่บอกว่า Email มีหรือไม่มี
    if (!user) {
      return success(
        c,
        null,
        "หาก Email นี้มีอยู่ในระบบ จะมีลิงก์รีเซ็ตรหัสผ่านถูกส่งไป",
      );
    }

    // ลบ Token เก่า
    await prisma.passwordResetToken.deleteMany({
      where: {
        userId: user.id,
      },
    });

    const rawToken = generateResetToken();

    const hashedToken = hashResetToken(rawToken);

    await prisma.$transaction([
      prisma.passwordResetToken.deleteMany({
        where: {
          expiresAt: {
            lt: new Date(),
          },
        },
      }),

      prisma.passwordResetToken.deleteMany({
        where: {
          userId: user.id,
        },
      }),

      prisma.passwordResetToken.create({
        data: {
          token: hashedToken,
          userId: user.id,
          expiresAt: new Date(Date.now() + 15 * 60 * 1000),
        },
      }),
    ]);

    await sendResetPasswordEmail(user.email, rawToken);

    if (process.env.NODE_ENV === "development") {
      return success(
        c,
        {
          token: rawToken,
        },
        "Reset token created",
      );
    }

    return success(
      c,
      null,
      "หาก Email นี้มีอยู่ในระบบ จะมีลิงก์รีเซ็ตรหัสผ่านถูกส่งไป",
    );
  } catch (err) {
    console.error(err);

    return error(c, "Internal server error", 500);
  }
}

export async function resetPassword(c: AppContext) {
  try {
    const body = await c.req.json();

    const { token, newPassword } = body;

    const hashedToken = hashResetToken(token);

    if (!token || !newPassword) {
      return error(c, "Token และ Password ใหม่จำเป็นต้องกรอก", 400);
    }

    if (!isValidPassword(newPassword)) {
      return error(
        c,
        "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร และประกอบด้วยตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ และตัวเลข",
        400,
      );
    }

    // ค้นหา Reset Token
    const resetToken = await prisma.passwordResetToken.findUnique({
      where: {
        token: hashedToken,
      },
    });

    if (!resetToken) {
      return error(c, "Reset Token ไม่ถูกต้อง", 400);
    }

    // ตรวจสอบหมดอายุ
    if (resetToken.expiresAt < new Date()) {
      await prisma.passwordResetToken.delete({
        where: {
          token: hashedToken,
        },
      });

      return error(c, "Reset Token หมดอายุ", 400);
    }

    // Hash Password ใหม่
    const hashedPassword = await hashPassword(newPassword);

    // Update Password + ลบ Reset Token + Logout ทุกอุปกรณ์ + ลบ Token หมดอายุ
    await prisma.$transaction([
      prisma.user.update({
        where: {
          id: resetToken.userId,
        },
        data: {
          password: hashedPassword,
        },
      }),

      prisma.passwordResetToken.delete({
        where: {
          token: hashedToken,
        },
      }),

      prisma.refreshToken.deleteMany({
        where: {
          userId: resetToken.userId,
        },
      }),

      prisma.passwordResetToken.deleteMany({
        where: {
          expiresAt: {
            lt: new Date(),
          },
        },
      }),
    ]);

    return success(c, null, "รีเซ็ตรหัสผ่านสำเร็จ");
  } catch (err) {
    console.error(err);

    return error(c, "เกิดข้อผิดพลาด", 500);
  }
}
