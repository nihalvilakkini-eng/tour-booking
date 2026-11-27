"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function SiteShell({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  
  const isSpecialPage = 
    pathname.startsWith("/operator") || 
    pathname.startsWith("/admin") || 
    pathname.startsWith("/messages") || 
    pathname.startsWith("/notifications");

  if (isSpecialPage) {
    return (
      <div className="site-content flex min-h-screen w-full max-w-full flex-1 flex-col bg-[#0b1116] text-slate-100 m-0 p-0 overflow-x-hidden">
        {children}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full max-w-full flex-col bg-[#0b1116] text-slate-100 m-0 p-0 overflow-x-hidden">
      <Navbar />
      <div className="site-content flex w-full max-w-full flex-1 flex-col bg-[#0b1116] text-slate-100 m-0 p-0">{children}</div>
      <Footer />
    </div>
  );
}
