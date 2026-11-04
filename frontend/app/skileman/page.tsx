import type { Metadata } from "next";
import SkilemanPageContent from "@/components/sections/skileman/SkilemanPageContent";

export const metadata: Metadata = {
  title: "Skileman — Skilconomy Flagship Initiative",
  description:
    "Skileman is Skilconomy's flagship initiative: empowering 3 billion skilled people and training 1 billion more through unified talent, learning, and enterprise infrastructure.",
  openGraph: {
    title: "Skileman — Empowering 3 Billion Skilled People",
    description:
      "Strategic flagship narrative: connecting professional discovery, work, learning, commerce, and global human productivity.",
    type: "website",
    url: "https://skilconomy.com/skileman",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skileman — Skilconomy Flagship Initiative",
    description:
      "Strategic flagship narrative: connecting professional discovery, work, learning, commerce, and global human productivity.",
  },
};

export default function SkilemanPage() {
  return <SkilemanPageContent />;
}
