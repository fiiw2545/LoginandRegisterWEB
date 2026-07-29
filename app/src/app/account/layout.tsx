"use client";
import { Protected } from "@/components/auth/protected";
import AccountSidebar from "@/components/account/AccountSidebar";

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Protected>
      <div className="min-h-screen bg-muted/30 py-10">
        <div className=" mx-auto flex max-w-7xl flex-col gap-6 px-4 md:flex-row">
          <aside className="w-full md:w-80">
            <AccountSidebar />
          </aside>

          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </Protected>
  );
}
