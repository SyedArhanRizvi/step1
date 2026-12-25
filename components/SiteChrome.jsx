"use client";
import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Form from "@/components/modal/Form";

// Public navbar/footer/popup - hidden inside the admin panel.
export default function SiteChrome({ children }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return <>{children}</>;
  return (<><Navbar /><Form />{children}<Footer /></>);
}
