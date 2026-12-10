"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { PublicBlueprint } from "@/lib/database.types";

const sectors = [
  "sector_rail", "sector_transport", "sector_energy", "sector_water", "sector_agriculture",
  "sector_health", "sector_education", "sector_urban", "sector_industry", "sector_digital"
] as const;

export default function InnovationContent({ configured, blueprints }: { configured: boolean; blueprints: PublicBlueprint[] }) {
  const { t, locale } = useLanguage();
  const [voterKey, setVoterKey] = useState("");
  const [voted, setVoted] = useState<Set<string>>(new Set());
  const [voteCounts, setVoteCounts] = useState(() => new Map(blueprints.map((blueprint) => [blueprint.id, blueprint.vote_count])));
  const [voteError, setVoteError] = useState(false);

  useEffect(() => {
    if (!configured || !isSupabaseConfigured()) return;
    let key = "";
    try {
      key = window.localStorage.getItem("afgi-blueprint-voter") || "";
      if (!key) {
        key = crypto.randomUUID();
        window.localStorage.setItem("afgi-blueprint-voter", key);
      }
    } catch (error) {
      console.error("Could not initialize the local voting key:", error);
      return;
    }

    setVoterKey(key);
    const supabase = createSupabaseBrowserClient();
    void supabase.rpc("get_voter_blueprint_votes", { target_voter_key: key }).then(({ data, error }) => {
      if (error) {
        console.error("Could not load previous blueprint votes:", error);
        return;
      }
      setVoted(new Set(data.map((vote) => vote.blueprint_id)));
    });
  }, [configured]);

  async function vote(blueprintId: string) {
    if (!voterKey || voted.has(blueprintId)) return;
    setVoteError(false);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.from("blueprint_votes").insert({ blueprint_id: blueprintId, voter_key: voterKey });
      if (error && error.code !== "23505") throw error;
      setVoted((current) => new Set(current).add(blueprintId));
      if (!error) setVoteCounts((current) => new Map(current).set(blueprintId, (current.get(blueprintId) || 0) + 1));
    } catch (error) {
      console.error("Could not record the blueprint vote:", error);
      setVoteError(true);
    }
  }

  return (
    <section className="app-section app-page">
      <div className="app-shell">
        <p className="app-kicker">{t("innovation_kicker")}</p>
        <h1 className="app-title">{t("innovation_title")}</h1>
        <p className="app-lede">{t("innovation_intro")}</p>
        <p className="app-notice">{t("innovation_open_source_note")}</p>

        <div className="innovation-layout">
          <section aria-labelledby="blueprints-title">
            <h2 className="admin-section-title" id="blueprints-title">{t("innovation_blueprints")}</h2>
            {!configured ? <p className="app-notice">{t("registry_config")}</p> : blueprints.length === 0 ? (
              <p className="app-notice">{t("innovation_empty")}</p>
            ) : (
              <div className="blueprint-grid">
                {blueprints.map((blueprint) => (
                  <article className="directory-card blueprint-card" key={blueprint.id}>
                    <p className="app-kicker">{t(blueprint.sector)}</p>
                    <h2>{blueprint.title}</h2>
                    <p>{blueprint.summary}</p>
                    <div className="blueprint-meta">
                      <a href={blueprint.repository_url} rel="noreferrer" target="_blank">{t("innovation_open_repository")} ↗</a>
                      <span>{t("innovation_license")}: {blueprint.license}</span>
                    </div>
                    <button
                      aria-pressed={voted.has(blueprint.id)}
                      className="blueprint-vote"
                      disabled={!voterKey || voted.has(blueprint.id)}
                      onClick={() => void vote(blueprint.id)}
                      type="button"
                    >
                      <span aria-hidden="true">↑</span>{t(voted.has(blueprint.id) ? "innovation_voted" : "innovation_upvote")}
                      <strong>{(voteCounts.get(blueprint.id) || 0).toLocaleString(locale)}</strong>
                    </button>
                  </article>
                ))}
              </div>
            )}
            {voteError && <p className="app-form-status app-form-error" role="alert">{t("innovation_vote_error")}</p>}
          </section>
          <BlueprintSubmissionForm configured={configured} />
        </div>
      </div>
    </section>
  );
}

function BlueprintSubmissionForm({ configured }: { configured: boolean }) {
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
      if (error) {
        console.error("Could not check innovation submission access:", error);
      } else {
        setUserId(data.user?.id || "");
      }
      setCheckingAuth(false);
    });
  }, [configured]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFailed(false);
    setStatus("");
    if (!userId) return;

    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setSubmitting(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.from("blueprint_submissions").insert({
        submitted_by: userId,
        title: String(form.get("title") || "").trim(),
        sector: String(form.get("sector") || ""),
        summary: String(form.get("summary") || "").trim(),
        repository_url: String(form.get("repository_url") || "").trim(),
        license: String(form.get("license") || "").trim(),
        status: "pending"
      });
      if (error) throw error;
      formElement.reset();
      setStatus(t("innovation_submit_success"));
    } catch (error) {
      console.error("Could not submit the open blueprint:", error);
      setFailed(true);
      setStatus(t("innovation_submit_error"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <aside className="blueprint-submit-panel">
      <p className="app-kicker">{t("innovation_submit_kicker")}</p>
      <h2>{t("innovation_submit_title")}</h2>
      <p>{t("innovation_submit_intro")}</p>
      {!configured ? <p className="app-notice">{t("registry_config")}</p> : checkingAuth ? (
        <p className="app-notice">{t("form_sending")}</p>
      ) : !userId ? (
        <div className="app-notice">{t("innovation_login_required")} <Link href="/network/engineers/register">{t("registry_register")}</Link> · <Link href="/auth/login">{t("login_submit")}</Link></div>
      ) : (
        <form className="app-form" onSubmit={submit}>
          <div className="app-form-grid">
            <label className="wide">{t("innovation_blueprint_name")} *<input maxLength={180} minLength={5} name="title" required /></label>
            <label className="wide">{t("innovation_sector")} *
              <select defaultValue="" name="sector" required>
                <option disabled value="">{t("country_select")}</option>
                {sectors.map((sector) => <option key={sector} value={sector}>{t(sector)}</option>)}
              </select>
            </label>
            <label className="wide">{t("innovation_summary")} *<textarea maxLength={3000} minLength={30} name="summary" required rows={4} /></label>
            <label className="wide">{t("innovation_repository")} *<input name="repository_url" required type="url" /></label>
            <label className="wide">{t("innovation_license")} *<input maxLength={80} name="license" placeholder={t("innovation_license_hint")} required /></label>
          </div>
          <p className="small-note">{t("innovation_review_note")}</p>
          <button className="app-button" disabled={submitting} type="submit">{submitting ? t("form_sending") : t("innovation_submit")}</button>
        </form>
      )}
      {status && <p className={`app-form-status${failed ? " app-form-error" : ""}`} role={failed ? "alert" : "status"}>{status}</p>}
    </aside>
  );
}
