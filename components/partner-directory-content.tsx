"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { PartnerInstitution, PublicPartnerInstitution } from "@/lib/database.types";

export default function PartnerDirectoryContent({
  configured,
  partners
}: {
  configured: boolean;
  partners: PublicPartnerInstitution[];
}) {
  const { t } = useLanguage();

  return (
    <section className="app-section app-page">
      <div className="app-shell">
        <p className="app-kicker">{t("module_partners")}</p>
        <h1 className="app-title">{t("partner_directory_title")}</h1>
        <p className="app-lede">{t("partner_directory_intro")}</p>
        {!configured ? <p className="app-notice">{t("registry_config")}</p> : partners.length === 0 ? (
          <p className="app-notice">{t("partner_directory_empty")}</p>
        ) : (
          <div className="directory-grid">
            {partners.map((partner) => (
              <article className="directory-card" key={partner.id}>
                <p className="app-kicker">{partner.institution_type}</p>
                <h2>{partner.name}</h2>
                <p>{partner.country}</p>
                <p>{partner.summary}</p>
                {partner.website_url && <a className="inline-link" href={partner.website_url} rel="noreferrer" target="_blank">{t("admin_website")} ↗</a>}
              </article>
            ))}
          </div>
        )}
        <PartnerSubmissionForm configured={configured} />
      </div>
    </section>
  );
}

function PartnerSubmissionForm({ configured }: { configured: boolean }) {
  const { t } = useLanguage();
  const [userId, setUserId] = useState("");
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!configured || !isSupabaseConfigured()) {
      setCheckingAuth(false);
      return;
    }
    const supabase = createSupabaseBrowserClient();
    void supabase.auth.getUser().then(({ data, error }) => {
      if (error) console.error("Could not check partner submission access:", error);
      else setUserId(data.user?.id || "");
      setCheckingAuth(false);
    });
  }, [configured]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setFailed(false);
    if (!userId) return;
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setSubmitting(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.from("partner_institutions").insert({
        submitted_by: userId,
        name: String(form.get("name") || "").trim(),
        institution_type: String(form.get("institution_type") || "").trim(),
        country: String(form.get("country") || "").trim(),
        website_url: String(form.get("website_url") || "").trim() || null,
        summary: String(form.get("summary") || "").trim(),
        status: "pending"
      });
      if (error) throw error;
      formElement.reset();
      setStatus(t("partner_submit_success"));
    } catch (error) {
      console.error("Could not submit the partner institution:", error);
      setFailed(true);
      setStatus(t("partner_submit_error"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="partner-submit-panel">
      <p className="app-kicker">{t("partner_submit_kicker")}</p>
      <h2>{t("partner_submit_title")}</h2>
      <p>{t("partner_submit_intro")}</p>
      {!configured ? <p className="app-notice">{t("registry_config")}</p> : checkingAuth ? (
        <p className="app-notice">{t("form_sending")}</p>
      ) : !userId ? (
        <div className="app-notice">{t("partner_login_required")} <Link href="/network/engineers/register">{t("registry_register")}</Link> · <Link href="/auth/login">{t("login_submit")}</Link></div>
      ) : (
        <form className="app-form" onSubmit={submit}>
          <div className="app-form-grid">
            <label>{t("form_name")} *<input maxLength={180} name="name" required /></label>
            <label>{t("admin_type")} *<input maxLength={80} name="institution_type" required /></label>
            <label>{t("country")} *<input maxLength={100} name="country" required /></label>
            <label>{t("admin_website")}<input name="website_url" type="url" /></label>
            <label className="wide">{t("admin_summary")} *<textarea maxLength={1800} minLength={10} name="summary" required rows={4} /></label>
          </div>
          <p className="small-note">{t("partner_review_note")}</p>
          <button className="app-button" disabled={submitting} type="submit">{submitting ? t("form_sending") : t("partner_submit")}</button>
        </form>
      )}
      {status && <p className={`app-form-status${failed ? " app-form-error" : ""}`} role={failed ? "alert" : "status"}>{status}</p>}
    </section>
  );
}
