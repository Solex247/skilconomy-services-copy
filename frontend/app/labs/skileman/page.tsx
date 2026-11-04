import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Skileman Flagship — Skilconomy",
  description: "Skilconomy's flagship initiative: empowering 3 billion skilled people.",
};

export default function LabsSkilemanRedirect() {
  redirect("/skileman");
}
