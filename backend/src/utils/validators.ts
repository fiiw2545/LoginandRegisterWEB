// src/utils/validators.ts

export const USERNAME_RE = /^[a-zA-Z0-9_]{3,20}$/;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PASSWORD_RE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

export function isValidUsername(username: string) {
  return USERNAME_RE.test(username);
}

export function isValidEmail(email: string) {
  return EMAIL_RE.test(email);
}

export function isValidPassword(password: string) {
  return PASSWORD_RE.test(password);
}
