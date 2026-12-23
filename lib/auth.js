import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export const AUTH_COOKIE = "mp_admin_token";
export const TOKEN_MAX_AGE = 7 * 24 * 60 * 60; // 7 days auto-login
export const ENV_ADMIN_ID = "env-admin";

function secret() {
  const value = process.env.JWT_SECRET;
  if (!value) throw new Error("JWT_SECRET is not set in environment variables");
  return value;
}

export const hashPassword = (plain) => bcrypt.hash(plain, 12);
export const verifyPassword = (plain, hash) => bcrypt.compare(plain, hash);

function timingSafeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

// The admin account defined purely by environment variables.
// No account is created in the database for this login.
export function envAdminUser() {
  const email = (process.env.ADMIN_EMAIL || "").toLowerCase().trim();
  if (!email || !process.env.ADMIN_PASSWORD) return null;
  return {
    _id: ENV_ADMIN_ID,
    fullName: process.env.ADMIN_NAME || "Admin",
    email,
    phone: process.env.ADMIN_PHONE || "",
    role: "admin",
    isActive: true,
  };
}

export function verifyEnvAdmin(email, password) {
  const admin = envAdminUser();
  if (!admin) return null;
  const emailOk = timingSafeEqual(email, admin.email);
  const passwordOk = timingSafeEqual(password, process.env.ADMIN_PASSWORD);
  return emailOk && passwordOk ? admin : null;
}

export function signAuthToken(user) {
  return jwt.sign(
    { sub: String(user._id), email: user.email, role: user.role, name: user.fullName },
    secret(),
    { expiresIn: "7d" }
  );
}

export function verifyToken(token) {
  try { return jwt.verify(token, secret()); } catch { return null; }
}

export function cookieOptions(maxAge) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  };
}

// Returns the logged-in user (env admin or database user) or null.
export async function getCurrentUser() {
  const store = await cookies();
  const token = store.get(AUTH_COOKIE)?.value;
  if (!token) return null;
  const payload = verifyToken(token);
  if (!payload?.sub) return null;

  if (payload.sub === ENV_ADMIN_ID) {
    const admin = envAdminUser();
    // Token stays valid only while the env admin is still configured
    // with the same email it was issued for.
    if (!admin || admin.email !== payload.email) return null;
    return admin;
  }

  await connectDB();
  const user = await User.findById(payload.sub);
  if (!user || !user.isActive) return null;
  return user;
}

export function publicUser(user) {
  return { id: String(user._id), fullName: user.fullName, email: user.email, role: user.role };
}
