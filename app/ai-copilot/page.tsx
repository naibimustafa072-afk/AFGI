import type { Metadata } from "next";
import { EngineeringCopilot } from "@/components/sovereign-tools";

export const metadata: Metadata = {
  title: "Engineering Copilot | AFGI",
  description: "Generate an offline, multilingual first-pass engineering roadmap for Afghan provinces and infrastructure sectors."
};

export default function EngineeringCopilotPage() {
  return <EngineeringCopilot />;
}
