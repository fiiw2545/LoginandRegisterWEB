"use client";
import * as React from "react";
import Link from "next/link";
import { LogOut, Moon, Square } from "lucide-react";
import { useTheme } from "next-themes";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { setTheme } = useTheme();
  const { user, signOut } = useAuth();
  const router = useRouter();

  async function handleLogout() {
    await signOut();

    router.push("/signin");
  }

  return (
    <header className="border-b">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Square size={22} className="fill-black dark:fill-white" />

            <span>Zuka</span>
          </Link>

          {/* Menu */}
          <div className="flex items-center gap-4">
            <Link href="/">หน้าแรก</Link>

            <Link href="/products">สินค้า</Link>

            <Link href="/topup">เติมเงิน</Link>

            {user?.role === "ADMIN" && <Link href="/admin">Admin</Link>}
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Dark Mode */}
          <button
            onClick={() => setTheme("dark")}
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-md
              border
              hover:bg-gray-100
              dark:hover:bg-gray-800
            "
          >
            <Moon size={18} />
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">{user.username}</span>

              <button
                onClick={handleLogout}
                className="
          flex
          items-center
          gap-2
          rounded-md
          border
          px-3
          py-2
          text-sm
          hover:bg-gray-100
          dark:hover:bg-gray-800
        "
              >
                <LogOut size={16} />
                ออกจากระบบ
              </button>
            </div>
          ) : (
            <>
              <Link href="/signin">เข้าสู่ระบบ</Link>

              <Link
                href="/signup"
                className="
          rounded-md
          bg-black
          px-4
          py-2
          text-sm
          font-medium
          text-white
          hover:bg-gray-800
          dark:bg-white
          dark:text-black
          dark:hover:bg-gray-200
        "
              >
                สมัครสมาชิก
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
