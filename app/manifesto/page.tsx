import type { Metadata } from "next";
import ManifestoPage from "@/components/manifesto-page";

export const metadata: Metadata = {
  title: "Vision 2040 & Open Charter | AFGI",
  description: "AFGI's global open charter for connected, sustainable development in Afghanistan."
};

export default function ManifestoRoute() {
  return <ManifestoPage />;
}
