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
    <main className="flex min-h-screen items-center justify-center px-3 py-10">
      <Card className="w-full max-w-sm">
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
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-blue-300 focus:bg-white ${
                    errors.identifier
                      ? "border-red-400 bg-red-50"
                      : "border-gray-200 bg-gray-100"
                  }`}
                />
                {errors.identifier && (
                  <p className="mt-1.5 text-xs text-red-500">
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
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-blue-300 focus:bg-white ${
                    errors.password
                      ? "border-red-400 bg-red-50"
                      : "border-gray-200 bg-gray-100"
                  }`}
                />
                {errors.password && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.password}
                  </p>
                )}
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              <Button
                type="submit"
                disabled={loading}
                className="mt-2 w-full rounded-xl bg-gray-900 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-black"
              >
                {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="justify-center">
            <p className="mt-5 text-center text-sm text-gray-400">
              ยังไม่มีบัญชี?{" "}
              <Link
                href="/signup"
                className="font-semibold text-blue-700 hover:underline"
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
