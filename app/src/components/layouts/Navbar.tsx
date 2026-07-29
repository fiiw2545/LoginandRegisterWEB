"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LogOut,
  Square,
  User,
  ShoppingBag,
  Wallet,
  Lock,
  X,
  Menu,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";

import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/ui/ModeToggle";

export default function Navbar() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const [open, setOpen] = React.useState(false);

  async function handleLogout() {
    await signOut();

    setOpen(false);

    router.push("/signin");
  }

  return (
    <header
      className="
      border-b
      bg-background/80
      backdrop-blur
      "
    >
      <nav
        className="
        mx-auto
        flex
        h-16
        max-w-6xl
        items-center
        justify-between
        px-4
        "
      >
        {/* Logo */}

        <Link
          href="/"
          className="
          flex
          items-center
          gap-2
          text-xl
          font-bold
          text-black
          dark:text-white
          "
        >
          <Image
            src="/images/shopping-bag-svgrepo-com.svg"
            alt="FIW SHOP Logo"
            width={30}
            height={30}
            priority
            className="dark:invert"
          />

          <span>FIW SHOP</span>
        </Link>

        {/* Desktop Menu */}

        <div
          className="
          hidden
          items-center
          gap-6
          md:flex
          "
        >
          <Link href="/">หน้าแรก</Link>

          <Link href="/products">สินค้า</Link>

          <Link href="/topup">เติมเงิน</Link>

          {user?.role === "ADMIN" && <Link href="/admin">Admin</Link>}
        </div>

        {/* Right Desktop */}

        <div
          className="
          hidden
          items-center
          gap-3
          md:flex
          "
        >
          <ThemeToggle />

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                className="
                    flex
                    items-center
                    gap-2
                    rounded-md
                    px-3
                    py-2
                    text-sm
                    font-medium
                    hover:bg-accent
                  "
              >
                <div
                  className=" flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-primary/10 "
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt="avatar"
                      className=" h-full w-full object-cover "
                    />
                  ) : (
                    <User size={18} className="text-primary" />
                  )}
                </div>

                {user.username}
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span
                        className="
                      font-semibold
                    "
                      >
                        {user.username}
                      </span>

                      <span
                        className="
                      text-xs
                      text-muted-foreground
                    "
                      >
                        {user.role}
                      </span>
                    </div>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuItem>
                  <Link
                    href="/account/profile"
                    className="
                    flex
                    items-center
                    "
                  >
                    <User
                      className="
                      mr-2
                      h-4
                      w-4
                    "
                    />
                    โปรไฟล์
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem>
                  <Link
                    href="/account/topup-history"
                    className="
                    flex
                    items-center
                    "
                  >
                    <Wallet
                      className="
                      mr-2
                      h-4
                      w-4
                    "
                    />
                    ประวัติเติมเงิน
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem>
                  <Link
                    href="/account/orders"
                    className="
                    flex
                    items-center
                  "
                  >
                    <ShoppingBag
                      className="
                    mr-2
                    h-4
                    w-4
                    "
                    />
                    ประวัติคำสั่งซื้อ
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem>
                  <Link
                    href="/account/change-password"
                    className="
                    flex
                    items-center
                    "
                  >
                    <Lock
                      className="
                      mr-2
                      h-4
                      w-4
                    "
                    />
                    เปลี่ยนรหัสผ่าน
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut
                    className="
                    mr-2
                    h-4
                    w-4
                  "
                  />
                  ออกจากระบบ
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link href="/signin">เข้าสู่ระบบ</Link>

              <Link
                href="/signup"
                className="
                  rounded-md
                  bg-primary
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-primary-foreground
                  hover:bg-primary/90
                  "
              >
                สมัครสมาชิก
              </Link>
            </>
          )}
        </div>

        {/* Mobile */}

        <div
          className="
          flex
          items-center
          gap-3
          md:hidden
          "
        >
          <ThemeToggle />

          <button
            onClick={() => setOpen(!open)}
            className="
            rounded-md
            border
            p-2
            "
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}

      {open && (
        <div
          className="
            border-t
            px-4
            py-5
            md:hidden
            "
        >
          <div
            className="
              flex
              flex-col
              gap-4
              "
          >
            <Link href="/" onClick={() => setOpen(false)}>
              หน้าแรก
            </Link>

            <Link href="/products" onClick={() => setOpen(false)}>
              สินค้า
            </Link>

            <Link href="/topup" onClick={() => setOpen(false)}>
              เติมเงิน
            </Link>

            {user?.role === "ADMIN" && (
              <Link href="/admin" onClick={() => setOpen(false)}>
                Admin
              </Link>
            )}

            {user ? (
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
                    "
              >
                <LogOut size={16} />
                ออกจากระบบ
              </button>
            ) : (
              <>
                <Link href="/signin">เข้าสู่ระบบ</Link>

                <Link
                  href="/signup"
                  className="
                      rounded-md
                      bg-primary
                      px-4
                      py-2
                      text-center
                      text-primary-foreground
                      "
                >
                  สมัครสมาชิก
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
