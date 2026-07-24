const USERNAME_RE = /^[a-zA-Z0-9_]{3,20}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateUsername(username: string): string {
  if (!username.trim()) {
    return "กรุณากรอกชื่อผู้ใช้";
  }

  if (!USERNAME_RE.test(username)) {
    return "ชื่อผู้ใช้ต้องมี 3-20 ตัวอักษร (a-z, A-Z, 0-9, _)";
  }

  return "";
}

export function validateEmail(email: string): string {
  if (!email.trim()) {
    return "กรุณากรอกอีเมล";
  }

  if (!EMAIL_RE.test(email)) {
    return "รูปแบบอีเมลไม่ถูกต้อง";
  }

  return "";
}

export function validatePassword(password: string): string {
  if (!password) {
    return "กรุณากรอกรหัสผ่าน";
  }

  if (password.length < 8) {
    return "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร";
  }

  if (password.length > 72) {
    return "รหัสผ่านต้องไม่เกิน 72 ตัวอักษร";
  }

  return "";
}

export function validateConfirmPassword(
  password: string,
  confirmPassword: string,
): string {
  if (!confirmPassword) {
    return "กรุณายืนยันรหัสผ่าน";
  }

  if (password !== confirmPassword) {
    return "รหัสผ่านไม่ตรงกัน";
  }

  return "";
}
