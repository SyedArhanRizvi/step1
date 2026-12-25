"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("/api/admin/stats").then(async (res) => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load stats");
      setStats(data);
    }).catch((err) => setError(err.message));
  }, []);
  const card = "rounded-3xl border border-[#0a211f]/10 bg-white p-6 shadow-sm";
  if (error) return <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-red-700">{error}</p>;
  if (!stats) return <p>Loading traffic...</p>;
  const maxDaily = Math.max(1, ...stats.daily.map((d) => d.views));
  return (
    <div className="space-y-8">
      <div>
        <h1 className="mp-h2 font-semibold">Dashboard</h1>
        <p className="mp-body mt-2 text-[#0a211f]/70">Website traffic and blog overview for Marketing Potter.</p>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {[["Views today", stats.todayViews], ["Views (7 days)", stats.weekViews], ["Total views", stats.totalViews], ["Published blogs", stats.published], ["Draft blogs", stats.drafts]].map(([label, value]) => (
          <div key={label} className={card}><p className="text-3xl font-bold">{value}</p><p className="mt-1 text-sm text-[#0a211f]/65">{label}</p></div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className={card}>
          <h2 className="mp-h3 font-bold">Traffic - last 7 days</h2>
          {stats.daily.length === 0 ? <p className="mt-4 text-sm text-[#0a211f]/65">No visits recorded yet. Views appear here as people browse the website.</p> : (
            <div className="mt-6 flex h-40 items-end gap-2">
              {stats.daily.map((d) => (
                <div key={d._id} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-xs font-bold">{d.views}</span>
                  <div className="w-full rounded-t-xl theme-gradient-btn" style={{ height: `${Math.max(6, (d.views / maxDaily) * 110)}px` }} />
                  <span className="text-[10px] text-[#0a211f]/60">{d._id.slice(5)}</span>
                </div>
              ))}
            </div>
          )}
        </section>
        <section className={card}>
          <h2 className="mp-h3 font-bold">Top pages</h2>
          {stats.topPages.length === 0 ? <p className="mt-4 text-sm text-[#0a211f]/65">No page views yet.</p> : (
            <ul className="mt-4 space-y-3">
              {stats.topPages.map((p) => (
                <li key={p._id} className="flex items-center justify-between gap-3 text-sm">
                  <span className="min-w-0 truncate font-medium">{p._id}</span>
                  <span className="shrink-0 rounded-full bg-[#0a211f] px-3 py-1 font-bold text-[#d8ff85]">{p.views}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <Link href="/admin/blogs/new" className="theme-gradient-btn inline-flex rounded-full px-6 py-3.5 text-sm font-bold">Write a new blog</Link>
    </div>
  );
}
