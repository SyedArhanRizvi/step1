import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import {
  verifyPassword,
  verifyEnvAdmin,
  signAuthToken,
  cookieOptions,
  publicUser,
  AUTH_COOKIE,
  TOKEN_MAX_AGE,
} from "@/lib/auth";

export const runtime = "nodejs";

// Simple in-memory throttle: 5 failed attempts locks the email+IP for
// 15 minutes. (Per-instance on serverless, but slows brute force down.)
const attempts = new Map();
const MAX_FAILURES = 5;
const LOCK_MS = 15 * 60 * 1000;

function throttleKey(req, email) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return `${email}|${ip}`;
}

function isLocked(key) {
  const entry = attempts.get(key);
  if (!entry) return false;
  if (entry.lockedUntil && entry.lockedUntil > Date.now()) return true;
  if (entry.lockedUntil) attempts.delete(key);
  return false;
}

function recordFailure(key) {
  const entry = attempts.get(key) || { failures: 0, lockedUntil: 0 };
  entry.failures += 1;
  if (entry.failures >= MAX_FAILURES) entry.lockedUntil = Date.now() + LOCK_MS;
  attempts.set(key, entry);
}

// Email + password -> 7-day JWT cookie. No OTP, no account creation:
// the env admin (ADMIN_EMAIL/ADMIN_PASSWORD) always works, and existing
// database users (admin/editor) log in with their bcrypt password.
export async function POST(req) {
  try {
    // Fail fast with a clear message: without JWT_SECRET no login token
    // can be signed, even with correct credentials.
    if (!process.env.JWT_SECRET) {
      console.error("login error: JWT_SECRET is not set");
      return NextResponse.json(
        { error: "Server misconfiguration: JWT_SECRET is not set. Add it in Vercel (Production) and redeploy." },
        { status: 500 }
      );
    }
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }
    const normalizedEmail = String(email).toLowerCase().trim();
    const key = throttleKey(req, normalizedEmail);
    if (isLocked(key)) {
      return NextResponse.json(
        { error: "Too many failed attempts. Try again in 15 minutes." },
        { status: 429 }
      );
    }

    let user = verifyEnvAdmin(normalizedEmail, String(password));

    if (!user && (process.env.MONGODB_URL || process.env.MONGODB_URI)) {
      await connectDB();
      const dbUser = await User.findOne({ email: normalizedEmail }).select("+password");
      if (dbUser && dbUser.isActive && (await verifyPassword(String(password), dbUser.password))) {
        dbUser.lastLoginAt = new Date();
        await dbUser.save();
        user = dbUser;
      }
    }

    if (!user) {
      recordFailure(key);
      // Small delay to slow down password guessing.
      await new Promise((resolve) => setTimeout(resolve, 400));
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    attempts.delete(key);
    const store = await cookies();
    store.set(AUTH_COOKIE, signAuthToken(user), cookieOptions(TOKEN_MAX_AGE));
    return NextResponse.json({ ok: true, user: publicUser(user) });
  } catch (err) {
    console.error("login error", err);
    return NextResponse.json(
      { error: "Login failed. Check server environment variables (JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD)." },
      { status: 500 }
    );
  }
}
