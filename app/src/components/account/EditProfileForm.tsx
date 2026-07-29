"use client";

import { useState, useEffect } from "react";

import { User, Mail, PencilLine } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import { Button } from "@/components/ui/button";

import { useAuth } from "@/context/auth-context";

import { uploadAvatar } from "@/services/cloudinary.service";

export default function EditProfileForm() {
  const { user, editProfile, changeAvatar } = useAuth();

  const [username, setUsername] = useState(user?.username ?? "");

  const [email, setEmail] = useState(user?.email ?? "");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || "");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  if (!user) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!username.trim()) {
      setError("กรุณากรอก Username");
      return;
    }

    if (!email.trim()) {
      setError("กรุณากรอก Email");
      return;
    }

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!EMAIL_RE.test(email)) {
      setError("รูปแบบ Email ไม่ถูกต้อง");
      return;
    }

    if (username.length < 3) {
      setError("Username ต้องมีอย่างน้อย 3 ตัวอักษร");
      return;
    }

    try {
      setLoading(true);

      let avatarUrl = user.avatar;

      if (avatarFile) {
        console.log("Uploading avatar:", avatarFile);
        avatarUrl = await uploadAvatar(avatarFile);
        console.log("Cloudinary URL:", avatarUrl);
      }

      await editProfile({
        username,
        email,
      });

      if (avatarUrl) {
        await changeAvatar(avatarUrl);
      }

      setSuccess("บันทึกข้อมูลเรียบร้อย");
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.avatar) {
      setAvatarPreview(user.avatar);
    }
  }, [user]);

  return (
    <Card
      className="
        rounded-2xl
      "
    >
      {/* Header */}

      <CardHeader
        className="
            text-center
            "
      >
        <div
          className="
            flex
            flex-col
            items-center
            gap-3
            "
        >
          <div
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              bg-primary/10
            "
          >
            <PencilLine
              className="
                h-5
                w-5
                text-primary
              "
            />
          </div>

          <div>
            <CardTitle
              className="
                text-2xl
                text-center
              "
            >
              แก้ไขโปรไฟล์
            </CardTitle>

            <p
              className="
                text-sm
                text-center
                text-muted-foreground
              "
            >
              แก้ไขข้อมูลบัญชีผู้ใช้งาน
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className=" space-y-6 ">
        {/* Avatar Preview */}

        <div className=" flex flex-col items-center gap-3 rounded-xl bg-muted/40 p-6 ">
          <div className=" flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 ">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="avatar"
                className="h-24 w-24 rounded-full object-cover "
              />
            ) : (
              <User className=" h-12 w-12 text-primary " />
            )}
          </div>

          <div className=" text-center ">
            <p className=" font-semibold ">{user.username}</p>

            <p className=" text-sm text-muted-foreground ">{user.email}</p>
          </div>
        </div>

        <div className=" flex justify-center ">
          <label className="cursor-pointer rounded-lg border px-4 py-2 text-sm hover:bg-muted ">
            เปลี่ยนรูปโปรไฟล์
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];

                if (!file) return;

                setAvatarFile(file);

                const preview = URL.createObjectURL(file);

                setAvatarPreview(preview);
              }}
            />
          </label>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit} className=" mx-auto max-w-lg space-y-5 ">
          {/* Username */}

          <div
            className="
              space-y-2
            "
          >
            <Label htmlFor="username">Username</Label>

            <div
              className="
                relative
              "
            >
              <User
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
                id="username"
                value={username}
                disabled
                onChange={(e) => {
                  setUsername(e.target.value);
                  setSuccess("");
                  setError("");
                }}
                className="pl-10"
              />
            </div>
          </div>

          {/* Email */}

          <div
            className="
              space-y-2
            "
          >
            <Label htmlFor="email">Email</Label>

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
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSuccess("");
                  setError("");
                }}
                className="pl-10"
              />
            </div>
          </div>

          {error && (
            <p className=" rounded-lg bg-destructive/10 p-3 text-sm text-destructive ">
              {error}
            </p>
          )}

          {success && (
            <div className=" rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700 ">
              {success}
            </div>
          )}

          <Button
            type="submit"
            disabled={loading}
            className=" w-full sm:w-auto "
          >
            {loading ? "กำลังบันทึก..." : "บันทึกข้อมูล"}
          </Button>
        </form>

        {/* Footer */}

        <div
          className="
            rounded-xl
            border
            p-4
            text-sm
            text-muted-foreground
          "
        >
          ข้อมูลนี้ใช้สำหรับระบุตัวตนของบัญชีผู้ใช้งาน
          กรุณาตรวจสอบความถูกต้องก่อนบันทึก
        </div>
      </CardContent>
    </Card>
  );
}
