"use client";

import { useState } from "react";

import { Mail } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import { Button } from "@/components/ui/button";

import { useAuth } from "@/context/auth-context";

export default function ForgotPassword() {
  const { forgotPassword } = useAuth();

  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("กรุณากรอก Email");

      return;
    }

    try {
      setLoading(true);

      await forgotPassword(email);

      setSuccess("หาก Email นี้มีอยู่ในระบบ จะมีลิงก์รีเซ็ตรหัสผ่านถูกส่งไป");
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card
      className="
        w-full
        max-w-md
        rounded-2xl
      "
    >
      <CardHeader>
        <CardTitle
          className="
            text-center
          "
        >
          ลืมรหัสผ่าน
        </CardTitle>

        <p
          className="
            text-center
            text-sm
            text-muted-foreground
          "
        >
          กรอก Email เพื่อรับลิงก์ตั้งรหัสผ่านใหม่
        </p>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="
            space-y-5
          "
        >
          <div className="space-y-2">
            <label>Email</label>

            <div
              className="
                relative
              "
            >
              <Mail
                className="
                  absolute
                  left-3
                  top-1/2
                  h-4
                  w-4
                  -translate-y-1/2
                  text-muted-foreground
                "
              />

              <Input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                  setSuccess("");
                }}
                className="
                  pl-10
                "
                placeholder="example@email.com"
              />
            </div>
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

          <Button
            type="submit"
            disabled={loading}
            className="
              w-full
            "
          >
            {loading ? "กำลังส่ง..." : "ส่งลิงก์รีเซ็ตรหัสผ่าน"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
