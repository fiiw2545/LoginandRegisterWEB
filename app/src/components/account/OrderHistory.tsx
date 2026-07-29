"use client";

import { Package, CalendarDays, BadgeCheck } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const orders = [
  {
    id: "#10001",
    product: "Steam Wallet 100 THB",
    price: 100,
    status: "สำเร็จ",
    date: "28/07/2026",
  },
  {
    id: "#10002",
    product: "Google Play Card",
    price: 150,
    status: "สำเร็จ",
    date: "27/07/2026",
  },
];

export default function OrderHistory() {
  return (
    <Card
      className="
        rounded-2xl
      "
    >
      <CardHeader>
        <CardTitle
          className="
            text-2xl text-center
          "
        >
          ประวัติคำสั่งซื้อ
        </CardTitle>

        <p
          className="
            text-sm
            text-center
            text-muted-foreground
          "
        >
          รายการสินค้าที่คุณเคยสั่งซื้อ
        </p>
      </CardHeader>

      <CardContent>
        {/* Desktop Table */}

        <div
          className="
            hidden
            md:block
            overflow-x-auto
          "
        >
          <table
            className="
              w-full
              text-left
            "
          >
            <thead
              className="
                border-b
              "
            >
              <tr
                className="
                  text-sm
                  text-muted-foreground
                "
              >
                <th className="py-3">Order</th>

                <th>สินค้า</th>

                <th>ราคา</th>

                <th>สถานะ</th>

                <th>วันที่</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="
                    border-b
                    last:border-none
                    transition
                    hover:bg-muted/50
                  "
                >
                  <td className="py-4 font-medium">{order.id}</td>

                  <td>{order.product}</td>

                  <td
                    className="
                      font-semibold
                    "
                  >
                    ฿{order.price.toLocaleString("th-TH")}
                  </td>

                  <td>
                    <StatusBadge status={order.status} />
                  </td>

                  <td>{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card */}

        <div
          className="
            space-y-4
            md:hidden
          "
        >
          {orders.map((order) => (
            <div
              key={order.id}
              className="
                rounded-xl
                border
                p-4
                space-y-4
                transition
                hover:bg-muted/50
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-3
                "
              >
                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-primary/10
                  "
                >
                  <Package
                    className="
                      h-5
                      w-5
                      text-primary
                    "
                  />
                </div>

                <div>
                  <p
                    className="
                      font-medium
                    "
                  >
                    {order.id}
                  </p>

                  <p
                    className="
                      text-sm
                      text-muted-foreground
                    "
                  >
                    {order.product}
                  </p>
                </div>
              </div>

              <div
                className="
                  flex
                  justify-between
                  text-sm
                "
              >
                <span
                  className="
                    text-muted-foreground
                  "
                >
                  ราคา
                </span>

                <span
                  className="
                    font-semibold
                  "
                >
                  ฿{order.price.toLocaleString("th-TH")}
                </span>
              </div>

              <div
                className="
                  flex
                  justify-between
                  items-center
                  text-sm
                "
              >
                <span
                  className="
                    text-muted-foreground
                  "
                >
                  วันที่
                </span>

                <span>{order.date}</span>
              </div>

              <StatusBadge status={order.status} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className="
        inline-flex
        items-center
        gap-1
        rounded-full
        bg-green-100
        px-3
        py-1
        text-xs
        font-medium
        text-green-700
        dark:bg-green-900/30
        dark:text-green-400
      "
    >
      <BadgeCheck
        className="
          h-3.5
          w-3.5
        "
      />

      {status}
    </span>
  );
}
