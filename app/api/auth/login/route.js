import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { verifyPassword, hashPassword, generateOtp, hashOtp, signOtpToken, cookieOptions, OTP_COOKIE } from "@/lib/auth";
import { sendOtpEmail } from "@/lib/mailer";

export const runtime = "nodejs";

// Step 1: email + password -> sends OTP to the user's email.
export async function POST(req) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) return NextResponse.json({ error: "Email and password are required" }, { status: 400 });

    await connectDB();
    let user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");

    // First-run bootstrap: if no users exist yet and the credentials match the
    // ADMIN_* environment variables, create the admin account automatically.
    if (!user) {
      const count = await User.countDocuments();
      if (
        count === 0 &&
        process.env.ADMIN_EMAIL &&
        email.toLowerCase().trim() === process.env.ADMIN_EMAIL.toLowerCase() &&
        password === process.env.ADMIN_PASSWORD
      ) {
        user = await User.create({
          fullName: process.env.ADMIN_NAME || "Admin",
          email: process.env.ADMIN_EMAIL.toLowerCase(),
          phone: process.env.ADMIN_PHONE || "",
          role: "admin",
          password: await hashPassword(password),
        });
        user = await User.findById(user._id).select("+password");
      }
    }

    if (!user || !user.isActive || !(await verifyPassword(password, user.password))) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const otp = generateOtp();
    user.otpHash = hashOtp(otp);
    user.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
    user.otpAttempts = 0;
    await user.save();

    await sendOtpEmail(user.email, user.fullName, otp);

    const store = await cookies();
    store.set(OTP_COOKIE, signOtpToken(user), cookieOptions(10 * 60));
    return NextResponse.json({ ok: true, message: "OTP sent to your email" });
  } catch (err) {
    console.error("login error", err);
    return NextResponse.json({ error: "Login failed. Check server environment variables (MONGODB_URL, JWT_SECRET, SMTP_*)." }, { status: 500 });
  }
}
