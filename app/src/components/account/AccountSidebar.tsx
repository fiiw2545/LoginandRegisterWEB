"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { User, ShoppingBag, Wallet, Lock } from "lucide-react";

import { cn } from "@/lib/utils";

const menuItems = [
  {
    title: "โปรไฟล์",
    description: "จัดการข้อมูลส่วนตัว",
    href: "/account/profile",
    icon: User,
  },
  {
    title: "ประวัติคำสั่งซื้อ",
    description: "ดูรายการสั่งซื้อทั้งหมด",
    href: "/account/orders",
    icon: ShoppingBag,
  },
  {
    title: "ประวัติเติมเงิน",
    description: "ตรวจสอบรายการเติมเงิน",
    href: "/account/topup-history",
    icon: Wallet,
  },
  {
    title: "เปลี่ยนรหัสผ่าน",
    description: "อัปเดตรหัสผ่านบัญชี",
    href: "/account/change-password",
    icon: Lock,
  },
];

export default function AccountSidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="
        rounded-2xl
        border
        bg-background
        p-5
        shadow-sm
      "
    >
      <h2
        className="
          mb-5
          text-lg
          font-semibold
        "
      >
        บัญชีของฉัน
      </h2>

      <nav
        className="
          space-y-3 md:space-y-2
        "
      >
        {menuItems.map((item) => {
          const Icon = item.icon;

          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                `
                group
                flex
                items-center
                gap-3
                rounded-xl
                border
                p-3
                transition-all
                duration-300
                `,
                active
                  ? `
                    border-primary
                    bg-primary/10
                  `
                  : `
                    border-transparent
                    hover:border-primary/30
                    hover:bg-muted
                  `,
              )}
            >
              <div
                className={cn(
                  `
                  flex
                  h-11
                  w-11
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  transition
                  `,
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary/10 text-primary",
                )}
              >
                <Icon
                  className="
                    h-5
                    w-5
                  "
                />
              </div>

              <div
                className="
                  flex-1
                "
              >
                <p
                  className="
                    text-sm
                    font-medium
                  "
                >
                  {item.title}
                </p>

                <p
                  className="
                    text-xs
                    text-muted-foreground
                  "
                >
                  {item.description}
                </p>
              </div>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
