"use client";

import { User, Mail, ShieldCheck, Calendar } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

import { useAuth } from "@/context/auth-context";

export default function ProfileCard() {
  const { user } = useAuth();
  console.log(user);

  if (!user) {
    return null;
  }

  return (
  <Card className="rounded-2xl">
    <CardContent className="p-6 md:p-8">

      {/* Header */}

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex flex-col items-center gap-4 sm:flex-row">

          {/* Avatar */}

          <div
            className="
              flex
              h-28
              w-28
              items-center
              justify-center
              overflow-hidden
              rounded-full
              bg-primary/10
            "
          >
            {user.avatar ? (
              <img
                src={user.avatar}
                alt="avatar"
                className="
                  h-full
                  w-full
                  object-cover
                "
              />
            ) : (
              <User
                className="
                  h-14
                  w-14
                  text-primary
                "
              />
            )}
          </div>


          {/* User Information */}

          <div className="text-center sm:text-left">

            <h1 className="text-3xl font-bold">
              {user.username}
            </h1>

            <p className="text-sm text-muted-foreground">
              ข้อมูลบัญชีผู้ใช้งาน
            </p>

            <span
              className="
                mt-2
                inline-flex
                rounded-full
                bg-primary/10
                px-3
                py-1
                text-xs
                font-medium
                text-primary
              "
            >
              {user.role}
            </span>

          </div>

        </div>


        {/* Edit Button */}

        <Link href="/account/profile/edit">
          <Button>
            แก้ไขโปรไฟล์
          </Button>
        </Link>


      </div>


      {/* Divider */}

      <div className="my-8 border-t" />


      {/* Information */}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

        <ProfileItem
          icon={Mail}
          label="Email"
          value={user.email}
        />

        <ProfileItem
          icon={ShieldCheck}
          label="สิทธิ์ผู้ใช้"
          value={user.role}
        />

        <ProfileItem
          icon={Calendar}
          label="สมัครสมาชิก"
          value={new Date(user.createdAt).toLocaleDateString("th-TH")}
        />

      </div>


    </CardContent>
  </Card>
);

function ProfileItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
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
          h-9
          w-9
          items-center
          justify-center
          rounded-full
          bg-primary/10
        "
      >
        <Icon
          className="
            h-4
            w-4
            text-primary
          "
        />
      </div>

      <div
        className="
          min-w-0
        "
      >
        <p
          className="
            text-xs
            text-muted-foreground
          "
        >
          {label}
        </p>

        <p
          className="
            truncate
            text-sm
            font-medium
          "
        >
          {value}
        </p>
      </div>
    </div>
  );
}
}