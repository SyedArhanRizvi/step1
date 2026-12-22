"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [checked, setChecked] = useState(false);
  const isLogin = pathname === "/admin/login";

  useEffect(() => {
    fetch("/api/auth/me").then(async (res) => {
      const data = await res.json().catch(() => ({}));
      setUser(data.user || null);
      setChecked(true);
      if (!data.user && !isLogin) router.replace("/admin/login");
      if (data.user && isLogin) router.replace("/admin");
    }).catch(() => setChecked(true));
  }, [isLogin, router]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  if (!checked) return <main className="min-h-screen background-color2 p-8 font-inter-tight">Loading admin panel...</main>;
  if (isLogin) return <main className="min-h-screen background-color2 font-inter-tight text-[#0a211f]">{children}</main>;
  if (!user) return null;

  return (
    <main className="min-h-screen background-color2 font-inter-tight text-[#0a211f]">
      <header className="sticky top-0 z-40 border-b border-[#0a211f]/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8">
          <Link href="/admin" className="text-lg font-bold">Marketing Potter <span className="theme-gradient-text">Admin</span></Link>
          <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            <Link href="/admin" className="rounded-full px-4 py-2 hover:bg-[#0a211f]/5">Dashboard</Link>
            <Link href="/admin/blogs" className="rounded-full px-4 py-2 hover:bg-[#0a211f]/5">Blogs</Link>
            <Link href="/admin/blogs/new" className="theme-gradient-btn rounded-full px-4 py-2">Write blog</Link>
            <span className="hidden px-2 text-[#0a211f]/60 sm:inline">{user.fullName} ({user.role})</span>
            <button type="button" onClick={logout} className="rounded-full border border-[#0a211f]/20 px-4 py-2">Logout</button>
          </nav>
        </div>
      </header>
      <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-8">{children}</div>
    </main>
  );
}
