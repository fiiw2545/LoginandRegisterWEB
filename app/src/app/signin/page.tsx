"use client";

import SignInForm from "@/components/auth/SignInForm";

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-3 py-10">
      <div className="w-full max-w-sm">
        <SignInForm />
      </div>
    </main>
  );
}
