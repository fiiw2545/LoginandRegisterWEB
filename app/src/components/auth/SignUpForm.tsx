"use client";
import * as React from "react";
import Link from "next/link";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  validateUsername,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
} from "@/lib/validators";

export default function SignUpForm() {
  const [username, setUsername] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const { signUp, loading } = useAuth();
  const router = useRouter();
  const [errors, setErrors] = React.useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newErrors = {
      username: validateUsername(username),
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword: validateConfirmPassword(password, confirmPassword),
    };

    setErrors(newErrors);

    const hasError = Object.values(newErrors).some((error) => error !== "");

    if (hasError) return;

    try {
      await signUp({
        username,
        email,
        password,
      });

      router.replace("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "สมัครสมาชิกไม่สำเร็จ");
    }
  }
  const clearError = (field: keyof typeof errors) => {
    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-3 py-10">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle>สมัครสมาชิก</CardTitle>
          <CardDescription>สร้างบัญชีใหม่เพื่อเริ่มช้อปกับ Fiw</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="username"
                className="mb-2 block text-sm font-semibold"
              >
                ชื่อผู้ใช้
              </Label>

              <Input
                id="username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError(null);

                  setErrors((prev) => ({
                    ...prev,
                    username: "",
                  }));
                }}
                placeholder="3-20 ตัวอักษร (a-z, 0-9, _)"
                disabled={loading}
              />

              {errors.username && (
                <p className="text-sm text-destructive">{errors.username}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold"
              >
                อีเมล
              </Label>
              <Input
                id="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);

                  setErrors((prev) => ({
                    ...prev,
                    email: "",
                  }));
                }}
                type="email"
                placeholder="you@example.com"
                disabled={loading}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold"
              >
                รหัสผ่าน
              </Label>
              <Input
                id="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(null);
                  setErrors((prev) => ({
                    ...prev,
                    password: "",
                  }));
                }}
                type="password"
                placeholder="password"
                disabled={loading}
              />
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="confirmpassword"
                className="mb-2 block text-sm font-semibold"
              >
                ยืนยันรหัสผ่าน
              </Label>
              <Input
                id="confirmpassword"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setError(null);

                  setErrors((prev) => ({
                    ...prev,
                    confirmPassword: "",
                  }));
                }}
                type="password"
                placeholder="confirm-password"
                disabled={loading}
              />
              {errors.confirmPassword && (
                <p className="text-sm text-destructive">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}

            <Button type="submit" disabled={loading} className="w-full">
              สมัครสมาชิก
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center">
          <p className="text-center text-sm text-gray-400">
            มีบัญชีอยู่แล้ว?{" "}
            <Link
              href="/signin"
              className="font-semibold text-blue-700 hover:underline"
            >
              เข้าสู่ระบบ
            </Link>
          </p>
        </CardFooter>
      </Card>
    </main>
  );
}
