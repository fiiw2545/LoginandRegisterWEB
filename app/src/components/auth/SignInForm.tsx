"use client";

import * as React from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [identifier, setIdentifier] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<{
    identifier?: string;
    password?: string;
  }>({});
  const { signIn, loading } = useAuth();
  const router = useRouter();
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newErrors: typeof errors = {};
    if (identifier.trim().length === 0) {
      newErrors.identifier = "กรุณากรอกชื่อผู้ใช้หรืออีเมล";
    }
    if (password.length === 0) {
      newErrors.password = "กรุณากรอกรหัสผ่าน";
    }

    setError(null);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      await signIn({
        identifier,
        password,
      });

      router.replace("/");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "ชื่อผู้ใช้/อีเมล หรือรหัสผ่านไม่ถูกต้อง",
      );
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-3 py-10">
      <Card
        className="
        w-full
        max-w-sm
        "
      >
        <>
          <CardHeader className="text-center">
            <CardTitle>เข้าสู่ระบบ</CardTitle>
            <CardDescription>ยินดีต้อนรับกลับสู่ FIW SHOP</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
              <div>
                <Label
                  htmlFor="identifier"
                  className="mb-2 block text-sm font-semibold"
                >
                  ชื่อผู้ใช้ หรือ อีเมล
                </Label>
                <Input
                  id="identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => {
                    setIdentifier(e.target.value);
                    setError(null);

                    setErrors((prev) => ({
                      ...prev,
                      identifier: "",
                    }));
                  }}
                  placeholder="ชื่อผู้ใช้ หรือ you@example.com"
                  autoComplete="username"
                  className={`
  w-full
  rounded-xl
  border
  px-4
  py-3
  text-sm
  outline-none
  transition-colors

  focus:border-primary
  focus:bg-background

  ${
    errors.identifier
      ? "border-destructive bg-destructive/10"
      : "border-input bg-background"
  }
`}
                />
                {errors.identifier && (
                  <p className="text-sm text-destructive">
                    {errors.identifier}
                  </p>
                )}
              </div>

              <div>
                <Label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold"
                >
                  รหัสผ่าน
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(null);

                    setErrors((prev) => ({
                      ...prev,
                      password: "",
                    }));
                  }}
                  placeholder="กรอกรหัสผ่านของคุณ"
                  autoComplete="current-password"
                  className={`
                    w-full
                    rounded-xl
                    border
                    px-4
                    py-3
                    text-sm
                    outline-none
                    transition-colors

                    focus:border-primary
                    focus:bg-background

                ${
                  errors.password
                    ? "border-destructive bg-destructive/10"
                    : "border-input bg-background"
                }
                `}
                />
                {errors.password && (
                  <p className="text-sm text-destructive">{errors.password}</p>
                )}
              </div>

              {error && <p className="text-sm text-destructive">{error}</p>}

              <Button type="submit" disabled={loading} className="w-full">
                {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
              </Button>
            </form>
          </CardContent>
          <CardFooter
            className="
              flex
              flex-col
              items-center
              gap-4
            "
          >
            <Link
              href="/forgot-password"
              className="
                text-sm
                text-primary
                hover:underline
              "
            >
              ลืมรหัสผ่าน?
            </Link>

            <p
              className="
                text-center
                text-sm
                text-muted-foreground
              "
            >
              ยังไม่มีบัญชี?{" "}
              <Link
                href="/signup"
                className="
                  font-semibold
                  text-primary
                  hover:underline
                "
              >
                สมัครสมาชิก
              </Link>
            </p>
          </CardFooter>
        </>
      </Card>
    </main>
  );
}
