import { SignJWT, jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

const refreshSecret = new TextEncoder().encode(process.env.JWT_REFRESH_SECRET);
// Access Token
export async function signToken(payload: Record<string, unknown>) {
  return await new SignJWT(payload)
    .setProtectedHeader({
      alg: "HS256",
    })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(secret);
}
// Refresh Token
export async function signRefreshToken(payload: Record<string, unknown>) {
  return await new SignJWT(payload)
    .setProtectedHeader({
      alg: "HS256",
    })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(refreshSecret);
}
// Verify Access Token
export async function verifyToken(token: string) {
  const { payload } = await jwtVerify(token, secret);

  return payload;
}
// Verify Refresh Token
export async function verifyRefreshToken(token: string) {
  const { payload } = await jwtVerify(token, refreshSecret);

  return payload;
}
