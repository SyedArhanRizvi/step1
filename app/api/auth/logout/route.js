import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AUTH_COOKIE, OTP_COOKIE } from "@/lib/auth";
export async function POST() {
  const store = await cookies();
  store.delete(AUTH_COOKIE);
  store.delete(OTP_COOKIE);
  return NextResponse.json({ ok: true });
}
