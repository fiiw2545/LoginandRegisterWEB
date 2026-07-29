"use client";

import Link from "next/link";
import { ArrowRight, Wallet, Gamepad2 } from "lucide-react";

import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const { status, user } = useAuth();

  return (
    <section
      className="
        relative
        overflow-hidden
        px-4
        py-16
        sm:px-6
        sm:py-20
        lg:py-28
      "
    >
      {/* Background */}
      <div
        className="
          absolute
          inset-0
          -z-10
          bg-gradient-to-br
          from-primary/10
          via-background
          to-secondary/20
        "
      />

      <div
        className="
          mx-auto
          grid
          max-w-6xl
          items-center
          gap-12
          grid-cols-1
          md:grid-cols-2
          lg:gap-16
        "
      >
        {/* Content */}

        <div
          className="
          animate-in
          fade-in
          slide-in-from-bottom-4
          duration-700
          "
        >
          <div
            className="
              inline-flex
              items-center
              rounded-full
              border
              px-3
              py-1
              sm:px-4
              text-sm
              text-muted-foreground
            "
          >
            🚀 Digital Store
          </div>

          <h1
            className="
              mt-6
              text-3xl
              font-bold
              leading-tight
              tracking-tight
              sm:text-5xl
              lg:text-6xl
            "
          >
            {status === "authenticated" && user ? (
              `สวัสดี ${user.username}`
            ) : (
              <>
                ช้อปสินค้า
                <br />
                ดิจิทัลง่ายๆ
                <br />
                กับ FiwShop
              </>
            )}
          </h1>

          <p
            className="
              mt-5
              max-w-xl
              text-sm
              sm:text-base
              sm:text-lg
            "
          >
            ซื้อเกม ไอเทม Gift Card และบริการออนไลน์
            พร้อมระบบเติมเงินและจัดส่งอัตโนมัติ
          </p>

          <div
            className="
              mt-8
              flex
              flex-col
              gap-3
              sm:flex-row
            "
          >
            <Link href="/products">
              <Button
                size="lg"
                className="
                w-full
                sm:w-auto
                "
              >
                เลือกซื้อสินค้า
                <ArrowRight />
              </Button>
            </Link>

            {status === "authenticated" && user ? (
              <Link href="/topup">
                <Button
                  size="lg"
                  className="
                  transition-transform
                  hover:scale-105
                  animate-in
                  fade-in
                  zoom-in
                  "
                  variant="secondary"
                >
                  <Wallet />
                  เติมเงิน
                </Button>
              </Link>
            ) : (
              <Link href="/signup">
                <Button
                  size="lg"
                  className="
                  transition-transform
                  hover:scale-105
                  animate-in
                  fade-in
                  zoom-in
                  "
                  variant="secondary"
                >
                  สมัครสมาชิกฟรี
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Visual */}

        <div
          className="
            flex
            justify-center
          "
        >
          <div
            className="
            animate-in
            fade-in
            zoom-in
            duration-700

            flex
            h-56
            w-56
            sm:h-72
            sm:w-72
            items-center
            justify-center
            rounded-3xl
            border
            bg-background/60
            text-8xl
            shadow-xl

            transition
            duration-300
            hover:scale-105
            hover:shadow-2xl
            "
          >
            <Gamepad2
              className="
                h-24
                w-24
                sm:h-32
                sm:w-32
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
}
