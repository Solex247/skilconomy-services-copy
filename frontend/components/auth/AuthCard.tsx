"use client";

import * as React from "react";
import Link from "next/link";
import { SkilconomyLogo } from "@/components/layout/SkilconomyLogo";

interface AuthCardProps {
  children: React.ReactNode;
  className?: string;
}

export function AuthCard({ children, className = "" }: AuthCardProps) {
  return (
    <div className="w-full max-w-[460px] mx-auto">
      {/* Brand Icon & Heading */}
      <div className="flex flex-col items-center text-center mb-6 sm:mb-8">
        <Link
          href="/"
          className="group relative flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-md shadow-blue-500/5 border border-slate-100 p-2.5 mb-4 transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:ring-offset-2"
          aria-label="Skilconomy Home"
        >
          <SkilconomyLogo size={36} className="h-10 w-10" />
        </Link>
        <h1 className="text-xl sm:text-2xl font-black text-[#0066FF] tracking-tight mb-1">
          Skilconomy Ltd
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium max-w-xs sm:max-w-sm leading-relaxed">
          Building digital value through technology, practical skills and innovation.
        </p>
      </div>

      {/* Main Centered Card */}
      <div
        className={`bg-white/80 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-xl shadow-blue-900/5 border border-white/80 relative z-10 transition-all ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
