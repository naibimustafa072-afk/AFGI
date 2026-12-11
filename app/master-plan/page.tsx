import type { Metadata } from "next";
import { SmartCityOperatingSystem } from "@/components/smart-city-operating-system";

export const metadata: Metadata = {
  title: "Smart City Operating System | AFGI",
  description: "Explore a multilingual smart-city governance architecture and phased provincial transformation roadmap."
};

export default function MasterPlanPage() {
  return (
    <section className="app-section app-page">
      <div className="app-shell twin-shell">
        <SmartCityOperatingSystem />
      </div>
    </section>
  );
}
