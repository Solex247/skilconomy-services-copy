import type { Metadata } from "next";
import AboutPageContent from "@/components/sections/about/AboutPageContent";

export const metadata: Metadata = {
  title: "About — Technology With Purpose. Innovation With Direction. | Skilconomy",
  description:
    "Skilconomy unifies digital services, practical industry training, and applied innovation into one connected digital ecosystem. Learn about our story, mission, and values.",
  openGraph: {
    title: "About Skilconomy — Technology With Purpose. Innovation With Direction.",
    description:
      "One ecosystem, three connected areas: Services, Training, and Labs — built to democratize digital enterprise value.",
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
