import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Dashboard — Skilconomy",
  description: "Student learning workspace for Skilconomy Academy.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
