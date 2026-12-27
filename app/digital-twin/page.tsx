import type { Metadata } from "next";
import { LeafletDigitalTwin } from "@/components/leaflet-digital-twin";

export const metadata: Metadata = {
  title: "National Digital Twin | AFGI",
  description: "Explore Afghanistan through a zoomable Leaflet map with provincial dossiers and conceptual infrastructure layers."
};

export default function DigitalTwinPage() {
  return <LeafletDigitalTwin />;
}
