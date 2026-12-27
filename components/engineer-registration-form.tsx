"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function EngineerRegistrationForm() {
  const { t } = useLanguage();
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(false);
    setMessage("");

    if (!isSupabaseConfigured()) {
      setError(true);
      setMessage(t("register_config"));
      return;
    }

    const form = event.currentTarget;
    const values = new FormData(form);
    const expertise = String(values.get("expertise") || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 15);
    const email = String(values.get("email") || "").trim();
    const password = String(values.get("password") || "");

    setSubmitting(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            account_type: "engineer",
            full_name: String(values.get("full_name") || "").trim(),
            discipline: String(values.get("discipline") || "").trim(),
            country: String(values.get("country") || "").trim(),
            expertise,
            availability: String(values.get("availability") || "remote"),
            portfolio_url: String(values.get("portfolio_url") || "").trim(),
            cv_url: String(values.get("cv_url") || "").trim(),
            bio: String(values.get("bio") || "").trim()
          }
        }
      });

      if (signUpError) throw signUpError;
      form.reset();
      setMessage(t("register_success"));
    } catch (submitError) {
      console.error("Engineer registration failed:", submitError);
      setError(true);
      setMessage(t("register_error"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="app-form" onSubmit={submit}>
      <div className="app-form-grid">
        <label>{t("form_name")}<input autoComplete="name" maxLength={120} name="full_name" required /></label>
        <label>{t("form_email")}<input autoComplete="email" maxLength={254} name="email" required type="email" /></label>
        <label>{t("password")}<input autoComplete="new-password" minLength={10} name="password" required type="password" /></label>
        <label>{t("discipline")}<input maxLength={100} name="discipline" required /></label>
        <label>{t("country")}<input autoComplete="country-name" maxLength={100} name="country" required /></label>
        <label>{t("availability")}
          <select defaultValue="remote" name="availability">
            <option value="remote">{t("remote")}</option>
            <option value="on_site">{t("on_site")}</option>
            <option value="hybrid">{t("hybrid")}</option>
          </select>
        </label>
        <label className="wide">{t("expertise")}<input maxLength={1000} name="expertise" placeholder={t("expertise_example")} /></label>
        <label>{t("portfolio_url")}<input name="portfolio_url" type="url" /></label>
        <label>{t("cv_url")}<input name="cv_url" type="url" /></label>
        <label className="wide">{t("bio")}<textarea maxLength={1200} name="bio" rows={4} /></label>
      </div>
      <p className="app-notice">{t("auth_password_min")} {t("register_review_note")}</p>
      <button className="app-button" disabled={submitting} type="submit">{submitting ? t("form_sending") : t("register_submit")} <span>→</span></button>
      {message && <p className={`app-form-status${error ? " app-form-error" : ""}`} role={error ? "alert" : "status"}>{message}</p>}
      <p className="small-note">{t("login_intro")} <Link href="/auth/login">{t("login_submit")}</Link></p>
    </form>
  );
}
