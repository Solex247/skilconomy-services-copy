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
    <div
      className="relative min-h-screen w-full flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 selection:bg-blue-100 selection:text-blue-900"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 36%, #E4F4FF 48%, #B5E0FF 62%, #70C5FF 78%, #38AEFF 90%, #19A1FF 100%)",
      }}
    >
      {/* Main Auth Content Container */}
      <div className="relative z-10 w-full flex justify-center">
        {children}
      </div>
    </div>
  );
}
