import type { Metadata } from "next";
import EngineerRegistrationForm from "@/components/engineer-registration-form";
import { RegisterPageContent } from "@/components/registry-content";

export const metadata: Metadata = {
  title: "Join the Global Contributor Network | AFGI",
  description: "Register your engineering expertise with the AFGI global contributor network."
};

export default function EngineerRegisterPage() {
  return (
    <RegisterPageContent><EngineerRegistrationForm /></RegisterPageContent>
  );
}
