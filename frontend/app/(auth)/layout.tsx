import * as React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authentication | Skilconomy",
  description: "Secure access to Skilconomy Digital Platform.",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#EBF5FF] via-[#F4F9FF] to-white overflow-hidden selection:bg-blue-100 selection:text-blue-900">
      {/* Ambient background glow and subtle contour auras matching brand visual language */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-300/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-32 h-[450px] w-[450px] rounded-full bg-cyan-300/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-blue-100/40 blur-[140px]"
      />

      {/* Main Auth Content Container */}
      <div className="relative z-10 w-full flex justify-center">
        {children}
      </div>
    </div>
  );
}
