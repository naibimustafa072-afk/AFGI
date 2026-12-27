"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/language-provider";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function LoginForm() {
  const { t } = useLanguage();
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    if (!isSupabaseConfigured()) {
      setMessage(t("login_config"));
      return;
    }

    setSubmitting(true);
    try {
      const form = new FormData(event.currentTarget);
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: String(form.get("email") || "").trim(),
        password: String(form.get("password") || "")
      });

      if (error) {
        console.error("AFGI sign in failed:", error);
        setMessage(t("login_error"));
        return;
      }

      const next = new URLSearchParams(window.location.search).get("next");
      const safeNext = next && next.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : "/network/engineers";
      router.replace(safeNext);
      router.refresh();
    } catch (error) {
      console.error("AFGI sign in request failed:", error);
      setMessage(t("login_error"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="app-form" onSubmit={submit}>
      <div className="app-form-grid">
        <label className="wide">{t("form_email")}<input autoComplete="email" name="email" required type="email" /></label>
        <label className="wide">{t("password")}<input autoComplete="current-password" name="password" required type="password" /></label>
      </div>
      <button className="app-button" disabled={submitting} type="submit">{submitting ? t("form_sending") : t("login_submit")} <span>→</span></button>
      {message && <p className="app-form-status app-form-error" role="alert">{message}</p>}
      <p className="small-note"><Link href="/network/engineers/register">{t("registry_register")}</Link></p>
    </form>
  );
}
