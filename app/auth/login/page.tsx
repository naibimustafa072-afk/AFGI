import type { Metadata } from "next";
import LoginForm from "@/components/login-form";
import { LoginPageContent } from "@/components/registry-content";

export const metadata: Metadata = {
  title: "Sign in | AFGI"
};

export default function LoginPage() {
  return <LoginPageContent><LoginForm /></LoginPageContent>;
}
