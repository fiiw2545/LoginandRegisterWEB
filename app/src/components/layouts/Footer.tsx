import Link from "next/link";
import { Mail } from "lucide-react";

import { FaFacebook, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="
        mt-16
        border-t
        bg-muted/30
      "
    >
      <div
        className="
          mx-auto
          grid
          max-w-6xl
          gap-8

          px-4
          py-12

          sm:px-6

          sm:grid-cols-2

          lg:grid-cols-4
        "
      >
        {/* Brand */}

        <div>
          <h2
            className="
              text-xl
              font-bold
            "
          >
            FiwShop
          </h2>

          <p
            className="
              mt-3
              max-w-xs
              text-sm
              text-muted-foreground
            "
          >
            ร้านค้าสินค้าดิจิทัล ซื้อง่าย รวดเร็ว ปลอดภัย
          </p>
        </div>

        {/* Menu */}

        <div>
          <h3
            className="
              font-semibold
            "
          >
            เมนู
          </h3>

          <div
            className="
              mt-3
              flex
              flex-col
              gap-2
              text-sm
            "
          >
            <Link
              href="/"
              className="
                text-muted-foreground
                transition
                hover:text-primary
              "
            >
              หน้าแรก
            </Link>

            <Link
              href="/products"
              className="
                text-muted-foreground
                transition
                hover:text-primary
              "
            >
              สินค้า
            </Link>

            <Link
              href="/topup"
              className="
                text-muted-foreground
                transition
                hover:text-primary
              "
            >
              เติมเงิน
            </Link>
          </div>
        </div>

        {/* Support */}

        <div>
          <h3
            className="
              font-semibold
            "
          >
            ช่วยเหลือ
          </h3>

          <div
            className="
              mt-3
              flex
              flex-col
              gap-2
              text-sm
            "
          >
            <Link
              href="/contact"
              className="
              text-muted-foreground
              transition
              hover:text-primary
              "
            >
              ติดต่อเรา
            </Link>

            <Link
              href="/faq"
              className="
              text-muted-foreground
              transition
              hover:text-primary
              "
            >
              FAQ
            </Link>
          </div>
        </div>

        {/* Social */}

        <div>
          <h3
            className="
              font-semibold
            "
          >
            ติดตามเรา
          </h3>

          <div
            className="
              mt-3
              flex
              gap-4
            "
          >
            <Link
              href="#"
              className="
              transition
              hover:text-primary
              "
            >
              <FaFacebook
                className="
                  h-5
                  w-5
                "
              />
            </Link>

            <Link
              href="#"
              className="
              transition
              hover:text-primary
              "
            >
              <FaInstagram
                className="
                  h-5
                  w-5
                "
              />
            </Link>

            <Link
              href="#"
              className="
              transition
              hover:text-primary
              "
            >
              <Mail
                className="
                  h-5
                  w-5
                "
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright */}

      <div
        className="
          border-t
          py-5
          text-center
          text-sm
          text-muted-foreground
        "
      >
        © 2026 FiwShop. All rights reserved.
      </div>
    </footer>
  );
}
