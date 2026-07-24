"use client";

import { useAuth } from "@/context/auth-context";
import { Role } from "@/types";

interface RoleProtectedProps {
  children: React.ReactNode;
  role: Role;
}

export function RoleProtected({ children, role }: RoleProtectedProps) {
  const { user, status } = useAuth();

  // กำลังตรวจสอบ auth
  if (status === "loading") {
    return null;
  }

  // ยังไม่ได้ login
  if (!user) {
    return null;
  }

  // role ไม่ตรง
  if (user.role !== role) {
    return null;
  }

  return children;
}
