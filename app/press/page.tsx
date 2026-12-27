import type { Metadata } from "next";
import PressContent from "@/components/press-content";

export const metadata: Metadata = {
  title: "Press & Media | AFGI",
  description: "Official AFGI statements, brand resources, and Munich coordination contact."
};

export default function PressPage() {
  return <PressContent />;
}
