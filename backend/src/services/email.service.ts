import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendResetPasswordEmail(email: string, token: string) {
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;

  await resend.emails.send({
    from: "FIW SHOP <onboarding@resend.dev>",

    to: email,

    subject: "Reset Password - FIW SHOP",

    html: `
      <h2>รีเซ็ตรหัสผ่าน</h2>

      <p>
        คุณได้ทำการร้องขอเปลี่ยนรหัสผ่าน
      </p>

      <p>
        กดปุ่มด้านล่างเพื่อเปลี่ยนรหัสผ่าน
      </p>

      <a href="${resetUrl}">
        Reset Password
      </a>

      <p>
        ลิงก์นี้หมดอายุภายใน 15 นาที
      </p>
    `,
  });
}
