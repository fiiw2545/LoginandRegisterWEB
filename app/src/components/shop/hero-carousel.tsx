"use client";

import { Button } from "@/components/ui/button";

const banners = [
  {
    title: "สินค้า Digital ราคาพิเศษ",
    description: "ซื้อเกม ไอเทม และบริการออนไลน์ได้ง่ายใน FiwShop",
  },
  {
    title: "เติมเงินรวดเร็ว",
    description: "ระบบเติมเงินอัตโนมัติ พร้อมใช้งานทันที",
  },
];

export default function Carousel() {
  return (
    <section className="px-3 py-10">
      <div
        className="
        mx-auto
        flex
        max-w-5xl
        px-3
        overflow-hidden
        transition
        duration-700
        hover:shadow-lg
        rounded-2xl
        border
        bg-gradient-to-r
        from-primary/10
        to-secondary/20
        animate-in
        fade-in
        slide-in-from-bottom-4
      "
      >
        <div
          className="
          flex
          w-full
          flex-col
          items-center
          justify-center
          p-10
          text-center
        "
        >
          <h2
            className="
            text-3xl
            font-semibold
          "
          >
            {banners[0].title}
          </h2>

          <p
            className="
            mt-3
            text-muted-foreground
          "
          >
            {banners[0].description}
          </p>

          <Button
            className="
            mt-6
            transition
            hover:scale-105
            "
          >
            ดูสินค้า
          </Button>
        </div>
      </div>
    </section>
  );
}
