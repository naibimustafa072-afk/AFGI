"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { ContributorCredentialVerification, PublicBlueprint, PublicBlueprintPeerReview } from "@/lib/database.types";
import { afghanProvinces, suiteLabels } from "@/lib/sovereign-suite";

const sectors = [
  "sector_rail", "sector_transport", "sector_energy", "sector_water", "sector_agriculture",
  "sector_health", "sector_education", "sector_urban", "sector_industry", "sector_digital"
] as const;

function isReviewRecommendation(value: string): value is PublicBlueprintPeerReview["recommendation"] {
  return value === "endorse" || value === "revise" || value === "decline";
}

export default function InnovationContent({ configured, blueprints, reviews, credentials }: { configured: boolean; blueprints: PublicBlueprint[]; reviews: PublicBlueprintPeerReview[]; credentials: ContributorCredentialVerification[] }) {
  const { t, locale } = useLanguage();
  const copy = suiteLabels[locale];
  const [voterKey, setVoterKey] = useState("");
  const [voted, setVoted] = useState<Set<string>>(new Set());
  const [voteCounts, setVoteCounts] = useState(() => new Map(blueprints.map((blueprint) => [blueprint.id, blueprint.vote_count])));
  const [voteError, setVoteError] = useState(false);
  const [reviewerId, setReviewerId] = useState("");
  const [verifiedReviewer, setVerifiedReviewer] = useState(false);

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

  useEffect(() => {
    if (!configured || !isSupabaseConfigured()) return;
    const supabase = createSupabaseBrowserClient();
    void supabase.auth.getUser().then(async ({ data, error }) => {
      if (error) {
        console.error("Could not check peer-review access:", error);
        return;
      }
      if (!data.user) return;
      setReviewerId(data.user.id);
      const { data: profile, error: profileError } = await supabase.from("engineer_profiles")
        .select("status")
        .eq("id", data.user.id)
        .maybeSingle();
      if (profileError) {
        console.error("Could not check verified engineer status:", profileError);
        return;
      }
      setVerifiedReviewer(profile?.status === "approved");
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
                    <div className="blueprint-engineering-meta">
                      <span>{blueprint.province}</span>
                      {blueprint.budget_estimate_eur !== null && <span>{new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(blueprint.budget_estimate_eur)}</span>}
                      {blueprint.timeline_months !== null && <span>{blueprint.timeline_months} {copy.months}</span>}
                      {blueprint.sustainability_score !== null && <span>{copy.esgScore}: {blueprint.sustainability_score}/100</span>}
                    </div>
                    {blueprint.technical_abstract && <p className="blueprint-abstract">{blueprint.technical_abstract}</p>}
                    <div className="blueprint-meta">
                      <a href={blueprint.repository_url} rel="noreferrer" target="_blank">{t("innovation_open_repository")} ↗</a>
                      <span>{t("innovation_license")}: {blueprint.license}</span>
                    </div>
                    {credentials.find((credential) => credential.blueprint_id === blueprint.id) && (
                      <Link className="credential-blueprint-link" href={`/credentials/${credentials.find((credential) => credential.blueprint_id === blueprint.id)?.id}`}>
                        {copy.credentials} · {copy.verifyCredential} ↗
                      </Link>
                    )}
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
                    <BlueprintReviews blueprintId={blueprint.id} reviews={reviews.filter((review) => review.blueprint_id === blueprint.id)} configured={configured} reviewerId={reviewerId} verifiedReviewer={verifiedReviewer} />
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

function BlueprintReviews({ blueprintId, reviews, configured, reviewerId, verifiedReviewer }: { blueprintId: string; reviews: PublicBlueprintPeerReview[]; configured: boolean; reviewerId: string; verifiedReviewer: boolean }) {
  const { t, locale } = useLanguage();
  const copy = suiteLabels[locale];
  const [status, setStatus] = useState("");
  const [failed, setFailed] = useState(false);

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!reviewerId || !verifiedReviewer) return;
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const recommendation = String(form.get("recommendation") || "");
    if (!isReviewRecommendation(recommendation)) {
      setFailed(true);
      setStatus(copy.reviewError);
      return;
    }
    setFailed(false);
    setStatus("");
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.from("blueprint_peer_reviews").insert({
        blueprint_id: blueprintId,
        reviewer_id: reviewerId,
        recommendation,
        technical_review: String(form.get("technical_review") || "").trim()
      });
      if (error) throw error;
      formElement.reset();
      setStatus(copy.reviewSent);
    } catch (error) {
      console.error("Could not submit the blueprint peer review:", error);
      setFailed(true);
      setStatus(copy.reviewError);
    }
  }

  return (
    <div className="blueprint-review">
      <h3>{copy.peerReviews} <span>{reviews.length}</span></h3>
      {reviews.length > 0 && (
        <div className="blueprint-review-list">
          {reviews.map((review) => (
            <article key={review.id}>
              <strong>{review.reviewer_name} · {review.reviewer_discipline}</strong>
              <span>{review.recommendation === "endorse" ? copy.endorse : review.recommendation === "revise" ? copy.revise : copy.decline}</span>
              <p>{review.technical_review}</p>
            </article>
          ))}
        </div>
      )}
      {!configured ? <p className="small-note">{t("registry_config")}</p> : verifiedReviewer ? (
        <details>
          <summary>{copy.writeReview}</summary>
          <form className="app-form" onSubmit={(event) => void submitReview(event)}>
            <label>{copy.recommendation}
              <select defaultValue="revise" name="recommendation">
                <option value="endorse">{copy.endorse}</option>
                <option value="revise">{copy.revise}</option>
                <option value="decline">{copy.decline}</option>
              </select>
            </label>
            <label>{copy.reviewNote}<textarea minLength={30} maxLength={3000} name="technical_review" required rows={3} /></label>
            <button className="app-button" type="submit">{copy.submitReview}</button>
          </form>
        </details>
      ) : <p className="small-note">{copy.verifiedReviewers}</p>}
      {status && <p className={`app-form-status${failed ? " app-form-error" : ""}`} role={failed ? "alert" : "status"}>{status}</p>}
    </div>
  );
}

function BlueprintSubmissionForm({ configured }: { configured: boolean }) {
  const { t, locale } = useLanguage();
  const copy = suiteLabels[locale];
  const [userId, setUserId] = useState("");
  const [verified, setVerified] = useState(false);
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
        console.error("Could not check innovation submission access:", error);
      } else {
        setUserId(data.user?.id || "");
        if (data.user) {
          const { data: profile, error: profileError } = await supabase.from("engineer_profiles")
            .select("status")
            .eq("id", data.user.id)
            .maybeSingle();
          if (profileError) console.error("Could not check verified blueprint author status:", profileError);
          else setVerified(profile?.status === "approved");
        }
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
        province: String(form.get("province") || ""),
        budget_estimate_eur: Number(form.get("budget_estimate_eur")),
        timeline_months: Number(form.get("timeline_months")),
        sustainability_score: Number(form.get("sustainability_score")),
        technical_abstract: String(form.get("technical_abstract") || "").trim(),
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
      ) : !verified ? (
        <div className="app-notice">{copy.verifiedAuthors} <Link href="/network/engineers">{t("registry_title")}</Link></div>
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
            <label>{copy.province}
              <select defaultValue="" name="province" required>
                <option disabled value="">{t("country_select")}</option>
                {afghanProvinces.map((province) => <option key={province} value={province}>{province}</option>)}
              </select>
            </label>
            <label>{copy.budgetEuro} *<input min="0" name="budget_estimate_eur" required step="1000" type="number" /></label>
            <label>{copy.timelineMonths} *<input min="1" max="600" name="timeline_months" required type="number" /></label>
            <label>{copy.esgScore} *<input min="0" max="100" name="sustainability_score" required step="0.1" type="number" /></label>
            <label className="wide">{copy.technicalAbstract} *<textarea maxLength={3000} minLength={30} name="technical_abstract" required rows={4} /></label>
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
