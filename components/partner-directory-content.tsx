"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { PartnerInstitution, ProjectConsortium, PublicPartnerInstitution, PublicProjectConsortium } from "@/lib/database.types";
import { afghanProvinces, suiteLabels } from "@/lib/sovereign-suite";

export default function PartnerDirectoryContent({
  configured,
  partners,
  consortia
}: {
  configured: boolean;
  partners: PublicPartnerInstitution[];
  consortia: PublicProjectConsortium[];
}) {
  const { t, locale } = useLanguage();
  const copy = suiteLabels[locale];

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
        <section className="consortium-section" id="consortium">
          <p className="app-kicker">{copy.technicalAssistance}</p>
          <h2>{copy.consortiumTitle}</h2>
          <p>{copy.consortiumIntro}</p>
          <p className="small-note">Approved active milestones are shown publicly. Do not include private or commercially sensitive information.</p>
          {consortia.length > 0 && (
            <div className="directory-grid">
              {consortia.map((consortium) => (
                <article className="directory-card" key={consortium.id}>
                  <p className="app-kicker">{consortium.province} · {consortium.sector} · {copy[consortium.status === "active" ? "statusActive" : "statusCompleted"]}</p>
                  <h3>{consortium.project_title}</h3>
                  <p>{consortium.institutions}</p>
                  <p>{consortium.technical_assistance}</p>
                  <time dateTime={consortium.updated_at}>{new Date(consortium.updated_at).toLocaleDateString(locale)}</time>
                </article>
              ))}
            </div>
          )}
          <ConsortiumProposalForm configured={configured} />
        </section>
        <PartnerSubmissionForm configured={configured} />
      </div>
    </section>
  );
}

function ConsortiumProposalForm({ configured }: { configured: boolean }) {
  const { t, locale } = useLanguage();
  const copy = suiteLabels[locale];
  const [userId, setUserId] = useState("");
  const [proposals, setProposals] = useState<ProjectConsortium[]>([]);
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
    void supabase.auth.getUser().then(async ({ data, error }) => {
      if (error) {
        console.error("Could not check consortium submission access:", error);
        setCheckingAuth(false);
        return;
      }
      if (!data.user) {
        setCheckingAuth(false);
        return;
      }
      setUserId(data.user.id);
      const { data: ownProposals, error: proposalError } = await supabase.from("project_consortia")
        .select("*")
        .eq("submitted_by", data.user.id)
        .order("created_at", { ascending: false });
      if (proposalError) console.error("Could not load the user's consortium proposals:", proposalError);
      else setProposals(ownProposals ?? []);
      setCheckingAuth(false);
    });
  }, [configured]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!userId) return;
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setSubmitting(true);
    setFailed(false);
    setStatus("");
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase.from("project_consortia").insert({
        submitted_by: userId,
        project_title: String(form.get("project_title") || "").trim(),
        province: String(form.get("province") || ""),
        sector: String(form.get("sector") || ""),
        institutions: String(form.get("institutions") || "").trim(),
        technical_assistance: String(form.get("technical_assistance") || "").trim(),
        status: "proposed"
      }).select("*").single();
      if (error) throw error;
      formElement.reset();
      setProposals((current) => [data, ...current]);
      setStatus(t("partner_submit_success"));
    } catch (error) {
      console.error("Could not submit consortium proposal:", error);
      setFailed(true);
      setStatus(t("partner_submit_error"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="consortium-form-wrap">
      {!configured ? <p className="app-notice">{t("registry_config")}</p> : checkingAuth ? (
        <p className="app-notice">{t("form_sending")}</p>
      ) : !userId ? (
        <div className="app-notice">{t("partner_login_required")} <Link href="/auth/login">{t("login_submit")}</Link> · <Link href="/network/engineers/register">{t("registry_register")}</Link></div>
      ) : (
        <form className="app-form" onSubmit={(event) => void submit(event)}>
          <div className="app-form-grid">
            <label>{copy.projectTitle} *<input maxLength={180} minLength={5} name="project_title" required /></label>
            <label>{copy.province} *
              <select defaultValue="" name="province" required>
                <option disabled value="">{t("country_select")}</option>
                {afghanProvinces.map((province) => <option key={province} value={province}>{province}</option>)}
              </select>
            </label>
            <label>{t("form_sector")} *
              <select defaultValue="" name="sector" required>
                <option disabled value="">{t("country_select")}</option>
                {["sector_energy", "sector_water", "sector_rail", "sector_transport", "sector_digital", "sector_agriculture", "sector_industry", "sector_education"].map((sector) => <option key={sector} value={sector}>{t(sector)}</option>)}
              </select>
            </label>
            <label className="wide">{copy.institutions} *<textarea maxLength={1000} minLength={2} name="institutions" required rows={2} /></label>
            <label className="wide">{copy.technicalAssistance} *<textarea maxLength={3000} minLength={20} name="technical_assistance" required rows={4} /></label>
          </div>
          <button className="app-button" disabled={submitting} type="submit">{submitting ? t("form_sending") : copy.submitProposal}</button>
        </form>
      )}
      {proposals.length > 0 && (
        <div className="consortium-own-status">
          <h3>{copy.proposalStatus}</h3>
          {proposals.map((proposal) => (
            <p key={proposal.id}><strong>{proposal.project_title}</strong> · {copy[proposal.status === "proposed" ? "statusProposed" : proposal.status === "reviewing" ? "statusReviewing" : proposal.status === "active" ? "statusActive" : proposal.status === "completed" ? "statusCompleted" : "statusDeclined"]}</p>
          ))}
        </div>
      )}
      {status && <p className={`app-form-status${failed ? " app-form-error" : ""}`} role={failed ? "alert" : "status"}>{status}</p>}
    </div>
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
