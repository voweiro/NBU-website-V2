import type { Metadata } from "next";
import SustainabilityCentrePage from "@/components/institutes/SustainabilityCentrePage";

export const metadata: Metadata = {
  title:
    "Centre for Sustainability, Research & Innovation | Nigerian British University",
  description:
    "Explore the NBU Centre for Sustainability, Research & Innovation, its mission, objectives, and sustainability certificate programmes.",
};

export default function SustainabilityCentreRoute() {
  return (
    <main className="w-full">
      <SustainabilityCentrePage />
    </main>
  );
}
