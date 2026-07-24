"use client";
import * as React from "react";
import {
  register,
  login,
  getMe,
  refresh,
  logout,
} from "@/services/auth.service";
import {
  setAccessToken,
  getAccessToken,
  setRefreshToken,
  getRefreshToken,
  clearTokens,
} from "@/lib/auth-storage";
import { PublicUser } from "@/types";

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

      setUser(response.data.user);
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

      console.log("REGISTER RESPONSE:", response);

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
      throw err;
    } finally {
      setLoading(false);
    }
  }

  async function signOut() {
    const refreshToken = getRefreshToken();

    if (refreshToken) {
      await logout(refreshToken);
    }

    clearTokens();

    setAuthToken(null);
    setUser(null);
    setStatus("unauthenticated");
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
