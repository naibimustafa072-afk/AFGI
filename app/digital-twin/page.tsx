import type { Metadata } from "next";
import { DigitalTwin } from "@/components/sovereign-tools";

export const metadata: Metadata = {
  title: "National Digital Twin | AFGI",
  description: "Explore a conceptual, interactive 3D terrain view of Afghanistan's infrastructure and resource systems."
};

export default function DigitalTwinPage() {
  return <DigitalTwin />;
}
