"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useAuth } from "@/context/auth-context";
import { isValidPassword } from "@/utils/validator";

export default function ResetPasswordPage() {
  const router = useRouter();

  const { resetPassword } = useAuth();

  const searchParams = useSearchParams();

  const token = searchParams.get("token");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  if (!token) {
    return <div>Reset Token ไม่ถูกต้อง</div>;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!password || !confirmPassword) {
      setError("กรุณากรอกรหัสผ่าน");
      return;
    }

    if (password !== confirmPassword) {
      setError("รหัสผ่านไม่ตรงกัน");
      return;
    }
    if (!isValidPassword(password)) {
      setError(
        "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร และประกอบด้วยตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ และตัวเลข",
      );

      return;
    }

    try {
      setLoading(true);

      await resetPassword({
        token,
        newPassword: password,
      });

      setSuccess("เปลี่ยนรหัสผ่านสำเร็จ");

      setTimeout(() => {
        router.push("/signin");
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        flex
        min-h-screen
        items-center
        justify-center
        p-4
      "
    >
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>ตั้งรหัสผ่านใหม่</CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label>รหัสผ่านใหม่</label>

              <Input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
              />
              <p
                className=" text-xs text-muted-foreground "
              >
                รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร และประกอบด้วย A-Z, a-z
                และตัวเลข
              </p>
            </div>

            <div className="space-y-2">
              <label>ยืนยันรหัสผ่านใหม่</label>

              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                }}
              />
              <p
                className=" text-xs text-muted-foreground "
              >
                รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร และประกอบด้วย A-Z, a-z
                และตัวเลข
              </p>
            </div>

            {error && (
              <p
                className="
                  rounded-lg
                  bg-destructive/10
                  p-3
                  text-sm
                  text-destructive
                "
              >
                {error}
              </p>
            )}

            {success && (
              <p
                className="
                  rounded-lg
                  bg-green-50
                  p-3
                  text-sm
                  text-green-700
                "
              >
                {success}
              </p>
            )}

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "กำลังบันทึก..." : "เปลี่ยนรหัสผ่าน"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
