"use client";

import { Wallet, CalendarDays, BadgeCheck } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const history = [
  {
    id: "#TP001",
    amount: 500,
    status: "สำเร็จ",
    date: "28/07/2026",
  },
  {
    id: "#TP002",
    amount: 200,
    status: "สำเร็จ",
    date: "25/07/2026",
  },
];

export default function TopupHistory() {
  return (
    <Card
      className="
        rounded-2xl
      "
    >
      <CardHeader>
        <CardTitle
          className="
            text-2xl
            text-center
          "
        >
          ประวัติการเติมเงิน
        </CardTitle>

        <p
          className="
            text-sm
            text-center
            text-muted-foreground
          "
        >
          รายการเติมเงินทั้งหมดของคุณ
        </p>
      </CardHeader>

      <CardContent>
        {/* Desktop */}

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
                <th className="py-3">เลขรายการ</th>

                <th>จำนวนเงิน</th>

                <th>สถานะ</th>

                <th>วันที่</th>
              </tr>
            </thead>

            <tbody>
              {history.map((item) => (
                <tr
                  key={item.id}
                  className="
                    border-b
                    last:border-none
                    transition
                    hover:bg-muted/50
                  "
                >
                  <td
                    className="
                      py-4
                      font-medium
                    "
                  >
                    {item.id}
                  </td>

                  <td
                    className="
                      font-semibold
                    "
                  >
                    ฿{item.amount.toLocaleString("th-TH")}
                  </td>

                  <td>
                    <StatusBadge status={item.status} />
                  </td>

                  <td>{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile */}

        <div
          className="
            space-y-4
            md:hidden
          "
        >
          {history.map((item) => (
            <div
              key={item.id}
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
                  <Wallet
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
                    {item.id}
                  </p>

                  <p
                    className="
                      text-sm
                      text-muted-foreground
                    "
                  >
                    รายการเติมเงิน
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
                  จำนวนเงิน
                </span>

                <span
                  className="
                    font-semibold
                  "
                >
                  ฿{item.amount.toLocaleString("th-TH")}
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

                <span>{item.date}</span>
              </div>

              <StatusBadge status={item.status} />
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
