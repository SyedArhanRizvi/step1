import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { verifyToken, hashOtp, signAuthToken, cookieOptions, publicUser, AUTH_COOKIE, OTP_COOKIE, TOKEN_MAX_AGE } from "@/lib/auth";

export const runtime = "nodejs";

// Step 2: verify OTP -> sets 7-day JWT cookie (auto-login).
export async function POST(req) {
  try {
    const { otp } = await req.json();
    const store = await cookies();
    const pending = store.get(OTP_COOKIE)?.value;
    const payload = pending ? verifyToken(pending) : null;
    if (!payload?.sub || payload.purpose !== "otp") {
      return NextResponse.json({ error: "OTP session expired. Please log in again." }, { status: 401 });
    }

    await connectDB();
    const user = await User.findById(payload.sub).select("+otpHash +otpExpiresAt +otpAttempts");
    if (!user || !user.otpHash || !user.otpExpiresAt || user.otpExpiresAt < new Date()) {
      return NextResponse.json({ error: "OTP expired. Please log in again." }, { status: 401 });
    }
    if (user.otpAttempts >= 5) {
      return NextResponse.json({ error: "Too many wrong attempts. Please log in again." }, { status: 429 });
    }
    if (hashOtp(String(otp || "").trim()) !== user.otpHash) {
      user.otpAttempts += 1;
      await user.save();
      return NextResponse.json({ error: "Incorrect OTP" }, { status: 401 });
    }

    user.otpHash = undefined;
    user.otpExpiresAt = undefined;
    user.otpAttempts = 0;
    user.lastLoginAt = new Date();
    await user.save();

    store.set(AUTH_COOKIE, signAuthToken(user), cookieOptions(TOKEN_MAX_AGE));
    store.delete(OTP_COOKIE);
    return NextResponse.json({ ok: true, user: publicUser(user) });
  } catch (err) {
    console.error("verify-otp error", err);
    return NextResponse.json({ error: "OTP verification failed" }, { status: 500 });
  }
}
