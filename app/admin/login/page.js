"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [step, setStep] = useState("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const input = "w-full rounded-xl border border-[#0a211f]/20 bg-white px-4 py-3 text-base focus:outline-none focus:border-[#ad459e]";

  async function submitCredentials(e) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      setStep("otp");
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  async function submitOtp(e) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const res = await fetch("/api/auth/verify-otp", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ otp }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "OTP verification failed");
      router.replace("/admin");
      router.refresh();
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return (
    <section className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#0a211f]/15 bg-white p-6 shadow-xl sm:p-8">
        <h1 className="mp-h3 font-bold">Marketing Potter Admin</h1>
        <p className="mt-2 text-sm text-[#0a211f]/70">
          {step === "credentials" ? "Log in with your email and password. We will email you a one-time code." : `Enter the 6-digit code sent to ${email}. It expires in 10 minutes.`}
        </p>
        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
        {step === "credentials" ? (
          <form onSubmit={submitCredentials} className="mt-6 space-y-4">
            <input type="email" required autoComplete="email" placeholder="Admin email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
            <input type="password" required autoComplete="current-password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
            <button disabled={busy} className="theme-gradient-btn w-full rounded-full py-3.5 text-sm font-bold disabled:opacity-60">
              {busy ? "Sending OTP..." : "Send OTP to my email"}
            </button>
          </form>
        ) : (
          <form onSubmit={submitOtp} className="mt-6 space-y-4">
            <input inputMode="numeric" autoComplete="one-time-code" required maxLength={6} placeholder="6-digit OTP" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} className={`${input} text-center text-2xl tracking-[0.4em]`} />
            <button disabled={busy} className="theme-gradient-btn w-full rounded-full py-3.5 text-sm font-bold disabled:opacity-60">
              {busy ? "Verifying..." : "Verify OTP and log in"}
            </button>
            <button type="button" onClick={() => setStep("credentials")} className="w-full text-sm font-semibold underline">Use a different account / resend OTP</button>
          </form>
        )}
        <p className="mt-5 text-center text-xs text-[#0a211f]/55">Login stays active for 7 days on this device.</p>
      </div>
    </section>
  );
}
