"use client";
import * as React from "react";
import axios from "axios";
import {
  register,
  login,
  getMe,
  refresh,
  logout,
  updateProfile,
  resetPasswordRequest,
  updateAvatar,
  changePassword as changePasswordService,
  forgotPasswordRequest,
} from "@/services/auth.service";
import {
  setAccessToken,
  getAccessToken,
  setRefreshToken,
  getRefreshToken,
  clearTokens,
} from "@/lib/auth-storage";
import { PublicUser } from "@/types";
import type { UpdateProfileRequest } from "@/types";

type SignUpInput = {
  username: string;
  email: string;
  password: string;
};

type SignInInput = {
  identifier: string;
  password: string;
  code?: string;
};

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

type AuthContextType = {
  user: PublicUser | null;

  token: string | null;

  status: AuthStatus;

  loading: boolean;

  isAuthenticated: boolean;

  signUp: (data: SignUpInput) => Promise<void>;
  signIn: (data: SignInInput) => Promise<void>;

  signOut: () => Promise<void>;
  refresh: () => Promise<void>;

  editProfile: (data: {
    username: string;
    email: string;
    avatar?: string | null;
  }) => Promise<void>;

  changePassword(data: {
    currentPassword: string;
    newPassword: string;
  }): Promise<void>;
  changeAvatar: (avatar: string) => Promise<void>;
  resetPassword: (data: {
    token: string;
    newPassword: string;
  }) => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
};

type AuthProviderProps = {
  children: React.ReactNode;
};

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = React.useState<PublicUser | null>(null);

  const [token, setAuthToken] = React.useState<string | null>(null);

  const [status, setStatus] = React.useState<AuthStatus>("loading");

  const [loading, setLoading] = React.useState(false);

  const refresh = React.useCallback(async () => {
    const accessToken = getAccessToken();

    if (!accessToken) {
      setStatus("unauthenticated");
      return;
    }

    try {
      setAuthToken(accessToken);

      const response = await getMe();

      if (!response.success || !response.data) {
        throw new Error(response.message);
      }

      setUser(response.data);
      setStatus("authenticated");
    } catch {
      clearTokens();
      setAuthToken(null);
      setUser(null);
      setStatus("unauthenticated");
    }
  }, []);

  React.useEffect(() => {
    refresh();
  }, [refresh]);

  async function signUp(data: SignUpInput) {
    setLoading(true);

    try {
      const response = await register(data);

      if (!response.data) {
        throw new Error(response.message);
      }
      setAccessToken(response.data.accessToken);
      setRefreshToken(response.data.refreshToken);
      setAuthToken(response.data.accessToken);
      setUser(response.data.user);
      setStatus("authenticated");
    } finally {
      setLoading(false);
    }
  }

  async function signIn(data: SignInInput) {
    setLoading(true);

    try {
      const response = await login(data);

      if (!response.success) {
        throw new Error(response.message);
      }

      const result = response.data;

      setAccessToken(result.accessToken);
      setRefreshToken(result.refreshToken);
      setAuthToken(result.accessToken);
      setUser(result.user);
      setStatus("authenticated");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        throw new Error(err.response?.data?.message ?? "เข้าสู่ระบบไม่สำเร็จ");
      }
      throw err;
    } finally {
      setLoading(false);
    }
  }

  async function signOut() {
    try {
      const refreshToken = getRefreshToken();

      if (refreshToken) {
        await logout(refreshToken);
      }
    } catch (err) {
      console.error("Logout API error:", err);
    } finally {
      clearTokens();

      setAuthToken(null);
      setUser(null);
      setStatus("unauthenticated");
    }
  }

  async function editProfile(data: UpdateProfileRequest) {
    try {
      const response = await updateProfile(data);

      setUser(response.data.user);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        throw new Error(err.response?.data?.message ?? "อัปเดตข้อมูลไม่สำเร็จ");
      }

      throw err;
    }
  }

  async function changePassword(data: {
    currentPassword: string;
    newPassword: string;
  }) {
    try {
      await changePasswordService(data);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        throw new Error(
          err.response?.data?.message ?? "เปลี่ยนรหัสผ่านไม่สำเร็จ",
        );
      }

      throw err;
    }
  }

  async function changeAvatar(avatar: string) {
    try {
      const response = await updateAvatar(avatar);

      setUser(response.data.user);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        throw new Error(
          err.response?.data?.message ?? "เปลี่ยนรูปโปรไฟล์ไม่สำเร็จ",
        );
      }

      throw err;
    }
  }

  async function resetPassword(data: { token: string; newPassword: string }) {
    try {
      await resetPasswordRequest(data);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        throw new Error(
          err.response?.data?.message ?? "รีเซ็ตรหัสผ่านไม่สำเร็จ",
        );
      }

      throw err;
    }
  }

  async function forgotPassword(email: string) {
    try {
      await forgotPasswordRequest(email);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        throw new Error(err.response?.data?.message ?? "ส่งคำขอไม่สำเร็จ");
      }

      throw err;
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        status,
        loading,
        isAuthenticated: !!user,
        signUp,
        signIn,
        signOut,
        refresh,
        editProfile,
        changePassword,
        changeAvatar,
        resetPassword,
        forgotPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = React.useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
