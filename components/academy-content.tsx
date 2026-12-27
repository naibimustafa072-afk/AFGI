"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { AcademySession, PublicAcademySession } from "@/lib/database.types";
import type { Locale } from "@/lib/translations";

const resources = [
  { title: "academy_resource_w3c", href: "https://www.w3.org/standards/" },
  { title: "academy_resource_fao", href: "https://www.fao.org/faolex/en/" },
  { title: "academy_resource_worldbank", href: "https://openknowledge.worldbank.org/" },
  { title: "academy_resource_undrr", href: "https://www.undrr.org/implementing-sendai-framework" }
] as const;

export default function AcademyContent({
  configured,
  sessions
}: {
  configured: boolean;
  sessions: PublicAcademySession[];
}) {
  const { t, locale } = useLanguage();

  return (
    <section className="app-section app-page">
      <div className="app-shell">
        <p className="app-kicker">{t("academy_kicker")}</p>
        <h1 className="app-title">{t("academy_title")}</h1>
        <p className="app-lede">{t("academy_intro")}</p>
        <div className="academy-layout">
          <section aria-labelledby="academy-sessions-title">
            <h2 className="admin-section-title" id="academy-sessions-title">{t("academy_sessions_title")}</h2>
            {!configured ? <p className="app-notice">{t("registry_config")}</p> : sessions.length === 0 ? (
              <p className="app-notice">{t("academy_empty")}</p>
            ) : (
              <div className="academy-session-list">
                {sessions.map((session) => (
                  <article className="academy-session-card" key={session.id}>
                    <p className="app-kicker">{t(`academy_type_${session.session_type}`)} · {t("academy_free")}</p>
                    <h2>{session.title}</h2>
                    <p>{session.description}</p>
                    <div className="academy-session-meta">
                      <time dateTime={session.starts_at}>{new Intl.DateTimeFormat(locale, { dateStyle: "long", timeStyle: "short" }).format(new Date(session.starts_at))}</time>
                      <span lang={session.locale} dir={session.locale === "fa-AF" || session.locale === "ps" || session.locale === "ar" ? "rtl" : "ltr"}>{t(`language_${session.locale as Locale}`)}</span>
                      <a className="inline-link" href={session.session_url} rel="noreferrer" target="_blank">{t("academy_join_session")} ↗</a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
          <AcademyProposalForm configured={configured} />
        </div>

        <section className="academy-library" aria-labelledby="academy-library-title">
          <p className="app-kicker">{t("academy_library_kicker")}</p>
          <h2 className="admin-section-title" id="academy-library-title">{t("academy_library_title")}</h2>
          <p>{t("academy_library_intro")}</p>
          <div className="resource-grid">
            {resources.map((resource) => (
              <a className="directory-card resource-card" href={resource.href} key={resource.title} rel="noreferrer" target="_blank">
                <h3>{t(resource.title)}</h3><span>{t("academy_open_resource")} ↗</span>
              </a>
            ))}
          </div>
          <p className="small-note">{t("academy_rights_note")}</p>
        </section>
      </div>
    </section>
  );
}

function AcademyProposalForm({ configured }: { configured: boolean }) {
  const { t, locale } = useLanguage();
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
      if (error) console.error("Could not check Academy proposal access:", error);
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
    const startTime = new Date(String(form.get("starts_at") || ""));
    if (Number.isNaN(startTime.getTime()) || startTime.getTime() <= Date.now()) {
      setFailed(true);
      setStatus(t("academy_future_required"));
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.from("academy_sessions").insert({
        submitted_by: userId,
        session_type: String(form.get("session_type") || "") as AcademySession["session_type"],
        title: String(form.get("title") || "").trim(),
        description: String(form.get("description") || "").trim(),
        starts_at: startTime.toISOString(),
        session_url: String(form.get("session_url") || "").trim(),
        locale,
        is_free: true,
        status: "pending"
      });
      if (error) throw error;
      formElement.reset();
      setStatus(t("academy_submit_success"));
    } catch (error) {
      console.error("Could not submit the Academy session:", error);
      setFailed(true);
      setStatus(t("academy_submit_error"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <aside className="academy-proposal-panel">
      <p className="app-kicker">{t("academy_propose_kicker")}</p>
      <h2>{t("academy_propose_title")}</h2>
      <p>{t("academy_propose_intro")}</p>
      {!configured ? <p className="app-notice">{t("registry_config")}</p> : checkingAuth ? (
        <p className="app-notice">{t("form_sending")}</p>
      ) : !userId ? (
        <div className="app-notice">{t("academy_login_required")} <Link href="/network/engineers/register">{t("registry_register")}</Link> · <Link href="/auth/login">{t("login_submit")}</Link></div>
      ) : (
        <form className="app-form" onSubmit={submit}>
          <div className="app-form-grid">
            <label className="wide">{t("academy_session_type")} *
              <select defaultValue="" name="session_type" required>
                <option disabled value="">{t("country_select")}</option>
                <option value="webinar">{t("academy_type_webinar")}</option>
                <option value="workshop">{t("academy_type_workshop")}</option>
                <option value="mentorship">{t("academy_type_mentorship")}</option>
              </select>
            </label>
            <label className="wide">{t("academy_session_title")} *<input maxLength={180} minLength={5} name="title" required /></label>
            <label className="wide">{t("academy_session_description")} *<textarea maxLength={3000} minLength={30} name="description" required rows={4} /></label>
            <label>{t("academy_session_date")} *<input name="starts_at" required type="datetime-local" /></label>
            <label>{t("academy_session_language")}<span className="language-value" lang={locale} dir={locale === "fa-AF" || locale === "ps" || locale === "ar" ? "rtl" : "ltr"}>{t(`language_${locale}`)}</span></label>
            <label className="wide">{t("academy_session_url")} *<input name="session_url" required type="url" /></label>
          </div>
          <p className="small-note">{t("academy_free_note")}</p>
          <button className="app-button" disabled={submitting} type="submit">{submitting ? t("form_sending") : t("academy_submit")}</button>
        </form>
      )}
      {status && <p className={`app-form-status${failed ? " app-form-error" : ""}`} role={failed ? "alert" : "status"}>{status}</p>}
    </aside>
  );
}
