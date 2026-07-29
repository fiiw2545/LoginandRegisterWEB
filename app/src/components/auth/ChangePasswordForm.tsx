"use client";

import { useState } from "react";
import { Lock, ShieldCheck } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useAuth } from "@/context/auth-context";

export default function ChangePasswordForm() {
  const { changePassword, loading } = useAuth();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    if (newPassword.length < 8) {
      setError("รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("รหัสผ่านใหม่ไม่ตรงกัน");
      return;
    }

    try {
      await changePassword({
        currentPassword,
        newPassword,
      });

      setSuccess("เปลี่ยนรหัสผ่านสำเร็จ");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "เปลี่ยนรหัสผ่านไม่สำเร็จ");
    }
  }

  return (
    <Card
      className="
        rounded-2xl
      "
    >
      <CardHeader>
        <CardTitle
          className="
            text-center
            text-2xl
          "
        >
          เปลี่ยนรหัสผ่าน
        </CardTitle>

        <p
          className="
            text-center
            text-sm
            text-muted-foreground
          "
        >
          กำหนดรหัสผ่านใหม่เพื่อความปลอดภัยของบัญชี
        </p>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="
            mx-auto
            max-w-md
            space-y-5
          "
        >
          <PasswordField
            id="currentPassword"
            label="รหัสผ่านปัจจุบัน"
            value={currentPassword}
            onChange={setCurrentPassword}
          />

          <PasswordField
            id="newPassword"
            label="รหัสผ่านใหม่"
            value={newPassword}
            onChange={setNewPassword}
          />

          <PasswordField
            id="confirmPassword"
            label="ยืนยันรหัสผ่านใหม่"
            value={confirmPassword}
            onChange={setConfirmPassword}
          />

          {error && <p className="text-sm text-destructive">{error}</p>}

          {success && <p className="text-sm text-green-600">{success}</p>}

          <div
            className="
              rounded-xl
              bg-muted/50
              p-4
              text-sm
            "
          >
            <div
              className="
                flex
                items-center
                gap-2
                font-medium
              "
            >
              <ShieldCheck
                className="
                  h-4
                  w-4
                  text-primary
                "
              />
              คำแนะนำ
            </div>

            <ul
              className="
                mt-2
                list-disc
                space-y-1
                pl-5
                text-muted-foreground
              "
            >
              <li>ใช้รหัสผ่านอย่างน้อย 8 ตัวอักษร</li>

              <li>หลีกเลี่ยงการใช้รหัสผ่านซ้ำ</li>
            </ul>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="
              w-full
              sm:w-auto
              -mt-3
            "
          >
            {loading ? "กำลังบันทึก..." : "บันทึกรหัสผ่านใหม่"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function PasswordField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div
      className="
        space-y-2
      "
    >
      <Label htmlFor={id}>{label}</Label>

      <div
        className="
          relative
        "
      >
        <Lock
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
          id={id}
          type="password"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="
            pl-10
          "
        />
      </div>
    </div>
  );
}
