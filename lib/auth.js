import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

const JWT_SECRET = process.env.JWT_SECRET;
export const AUTH_COOKIE = "mp_admin_token";
export const OTP_COOKIE = "mp_otp_pending";
export const TOKEN_MAX_AGE = 7 * 24 * 60 * 60; // 7 days auto-login

function secret() {
  if (!JWT_SECRET) throw new Error("JWT_SECRET is not set in environment variables");
  return JWT_SECRET;
}

export const hashPassword = (plain) => bcrypt.hash(plain, 12);
export const verifyPassword = (plain, hash) => bcrypt.compare(plain, hash);

export function signAuthToken(user) {
  return jwt.sign(
    { sub: String(user._id), email: user.email, role: user.role, name: user.fullName },
    secret(),
    { expiresIn: "7d" }
  );
}

export function signOtpToken(user) {
  return jwt.sign({ sub: String(user._id), purpose: "otp" }, secret(), { expiresIn: "10m" });
}

export function verifyToken(token) {
  try { return jwt.verify(token, secret()); } catch { return null; }
}

export function generateOtp() {
  return String(crypto.randomInt(100000, 1000000));
}

export const hashOtp = (otp) => crypto.createHash("sha256").update(String(otp)).digest("hex");

export function cookieOptions(maxAge) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  };
}

// Returns the logged-in user document or null.
export async function getCurrentUser() {
  const store = await cookies();
  const token = store.get(AUTH_COOKIE)?.value;
  if (!token) return null;
  const payload = verifyToken(token);
  if (!payload?.sub) return null;
  await connectDB();
  const user = await User.findById(payload.sub);
  if (!user || !user.isActive) return null;
  return user;
}

export function publicUser(user) {
  return { id: String(user._id), fullName: user.fullName, email: user.email, role: user.role };
}
