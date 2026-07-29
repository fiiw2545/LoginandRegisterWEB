import { Protected } from "@/components/auth/protected";
import ChangePasswordForm from "@/components/auth/ChangePasswordForm";

export default function ChangePasswordPage() {
  return (
  <Protected>
    <ChangePasswordForm />
  </Protected>
  );
}