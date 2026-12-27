"use client";

import { useLanguage } from "@/components/language-provider";
import {
  reviewBlueprint,
  reviewAcademySession,
  reviewCharterSignatory,
  reviewEngineer,
  reviewPartner,
  saveObservatoryMetric,
  scheduleMeeting,
  signOut,
  updateInquiryStatus,
  updateConsortiumStatus
} from "@/app/actions";
import type {
  BlueprintSubmission,
  CollaborationInquiry,
  CoordinationMeeting,
  AdminCountryParticipation,
  AcademySession,
  CharterSignatory,
  ProjectConsortium,
  EngineerProfile,
  ObservatoryMetric,
  PartnerInstitution,
  ReviewStatus
} from "@/lib/database.types";
import { suiteLabels } from "@/lib/sovereign-suite";

type PrivateDetails = { user_id: string; contact_email: string; cv_url: string | null };

type Props = {
  configured: boolean;
  authorized?: boolean;
  engineers?: EngineerProfile[];
  privateDetails?: PrivateDetails[];
  partners?: PartnerInstitution[];
  blueprints?: BlueprintSubmission[];
  inquiries?: CollaborationInquiry[];
  meetings?: CoordinationMeeting[];
  countryStats?: AdminCountryParticipation[];
  charterSignatories?: CharterSignatory[];
  academySessions?: AcademySession[];
  observatoryMetrics?: ObservatoryMetric[];
  consortia?: ProjectConsortium[];
};

function ReviewActions({
  action,
  id,
  t
}: {
  action: (formData: FormData) => void | Promise<void>;
  id: string;
  t: (key: string) => string;
}) {
  return (
    <div className="admin-actions">
      {(["approved", "rejected"] as const satisfies readonly ReviewStatus[]).map((status) => (
        <form action={action} key={status}>
          <input name="id" type="hidden" value={id} />
          <button data-action={status === "approved" ? "approve" : "reject"} name="status" value={status}>
            {t(status === "approved" ? "approve" : "reject")}
          </button>
        </form>
      ))}
    </div>
  );
}

export function AdminDashboard({
  configured,
  authorized = false,
  engineers = [],
  privateDetails = [],
  partners = [],
  blueprints = [],
  inquiries = [],
  meetings = [],
  countryStats = [],
  charterSignatories = [],
  academySessions = [],
  observatoryMetrics = [],
  consortia = []
}: Props) {
  const { t, locale } = useLanguage();
  const copy = suiteLabels[locale];

  if (!configured) {
    return <AdminMessage title={t("admin_title")} message={t("admin_config")} />;
  }
  if (!authorized) {
    return <AdminMessage title={t("admin_title")} message={t("admin_access")} actionLabel={t("admin_login")} />;
  }

  const privateByUser = new Map(privateDetails.map((detail) => [detail.user_id, detail]));
  const pendingEngineers = engineers.filter((engineer) => engineer.status === "pending");
  const pendingPartners = partners.filter((partner) => partner.status === "pending");
  const pendingBlueprints = blueprints.filter((blueprint) => blueprint.status === "pending");
  const activeInquiries = inquiries.filter((inquiry) => inquiry.status !== "closed");
  const pendingAcademySessions = academySessions.filter((session) => session.status === "pending");

  return (
    <section className="app-section app-page">
      <div className="app-shell">
        <div className="admin-header">
          <div><p className="app-kicker">{t("coordination_hub")}</p><h1 className="app-title">{t("admin_title")}</h1><p className="app-lede">{t("admin_intro")}</p></div>
          <form action={signOut}><button className="app-button secondary" type="submit">{t("sign_out")}</button></form>
        </div>

        <div className="admin-stats">
          <AdminStat label={t("admin_engineers")} value={engineers.length} />
          <AdminStat label={t("admin_partners")} value={partners.length} />
          <AdminStat label={t("admin_inquiries")} value={activeInquiries.length} />
          <AdminStat label={t("admin_countries")} value={countryStats.length} />
          <AdminStat label={t("charter_total_signatories")} value={charterSignatories.filter((item) => item.status === "approved").length} />
        </div>

        <section className="admin-panel">
          <h2 className="admin-section-title">{t("admin_country_breakdown")}</h2>
          {countryStats.length === 0 ? <p className="small-note">{t("no_pending")}</p> : (
            <table className="admin-table">
              <thead><tr><th>{t("country")}</th><th>{t("admin_engineers")}</th><th>{t("admin_partners")}</th></tr></thead>
              <tbody>{countryStats.map((country) => <tr key={country.country}>
                <td>{country.country}</td><td>{country.engineers}</td><td>{country.organizations}</td>
              </tr>)}</tbody>
            </table>
          )}
        </section>

        <section className="admin-panel">
          <h2 className="admin-section-title">{t("admin_charter_signatories")}</h2>
          {charterSignatories.length === 0 ? <p className="small-note">{t("no_pending")}</p> : (
            <table className="admin-table"><thead><tr><th>{t("form_name")}</th><th>{t("discipline")} / {t("country")}</th><th>{t("admin_status")}</th><th>{t("admin_review")}</th></tr></thead>
              <tbody>{charterSignatories.map((signatory) => (
                <tr key={signatory.id}>
                  <td>{signatory.full_name}<p>{new Date(signatory.signed_at).toLocaleDateString(locale)}</p></td>
                  <td>{signatory.discipline}<p>{signatory.country_code}</p></td>
                  <td>{t(`status_${signatory.status}`)}</td>
                  <td><ReviewActions action={reviewCharterSignatory} id={signatory.id} t={t} /></td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </section>

        <section className="admin-panel">
          <h2 className="admin-section-title">{t("admin_academy_sessions")}</h2>
          {pendingAcademySessions.length === 0 ? <p className="small-note">{t("no_pending")}</p> : (
            <table className="admin-table"><thead><tr><th>{t("academy_session_title")}</th><th>{t("academy_session_type")}</th><th>{t("academy_session_date")}</th><th>{t("admin_review")}</th></tr></thead>
              <tbody>{pendingAcademySessions.map((session) => (
                <tr key={session.id}>
                  <td>{session.title}<p>{session.description}</p></td>
                  <td>{t(`academy_type_${session.session_type}`)}</td>
                  <td><time dateTime={session.starts_at}>{new Date(session.starts_at).toLocaleString(locale)}</time></td>
                  <td><ReviewActions action={reviewAcademySession} id={session.id} t={t} /></td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </section>

        <section className="admin-panel">
          <h2 className="admin-section-title">{t("admin_observatory_metrics")}</h2>
          {observatoryMetrics.length > 0 && (
            <table className="admin-table"><thead><tr><th>{t("admin_metric")}</th><th>{t("admin_value")}</th><th>{t("admin_source")}</th><th>{t("admin_status")}</th></tr></thead>
              <tbody>{observatoryMetrics.map((metric) => (
                <tr key={metric.id}>
                  <td>{t(`observatory_metric_${metric.metric_key}`)}<p>{metric.region} · {metric.sector}</p></td>
                  <td>{metric.value.toLocaleString(locale)} {metric.unit}</td>
                  <td><a href={metric.source_url} rel="noreferrer" target="_blank">{metric.source_title} ↗</a></td>
                  <td>{t(metric.is_published ? "status_published" : "status_draft")}</td>
                </tr>
              ))}</tbody>
            </table>
          )}
          <form action={saveObservatoryMetric} className="admin-meeting-form app-form">
            <div className="app-form-grid">
              <label>{t("admin_metric")} *
                <select defaultValue="" name="metric_key" required>
                  <option disabled value="">{t("country_select")}</option>
                  {(["solar", "wind", "water", "transit"] as const).map((key) => <option key={key} value={key}>{t(`observatory_metric_${key}`)}</option>)}
                </select>
              </label>
              <label>{t("country")} / {copy.province} *<input defaultValue="National" maxLength={80} minLength={2} name="region" required /></label>
              <label>{t("form_sector")} *
                <select defaultValue="general" name="sector" required>
                  <option value="general">{t("module_sectors")}</option>
                  {(["energy", "water", "rail", "digital", "agriculture", "minerals", "education"] as const).map((sector) => (
                    <option key={sector} value={sector}>{t(sector === "minerals" ? "sector_industry" : sector === "digital" ? "sector_digital" : `sector_${sector}`)}</option>
                  ))}
                </select>
              </label>
              <label>{t("admin_value")} *<input min="0" name="value" required step="any" type="number" /></label>
              <label>{t("admin_unit")} *<input maxLength={32} name="unit" required /></label>
              <label>{t("admin_observed_on")} *<input name="observed_on" required type="date" /></label>
              <label className="wide">{t("admin_source")} *<input maxLength={180} name="source_title" required /></label>
              <label className="wide">{t("admin_source_url")} *<input name="source_url" required type="url" /></label>
              <label className="admin-publish-control"><input name="is_published" type="checkbox" />{t("admin_publish_metric")}</label>
            </div>
            <button className="app-button" type="submit">{t("admin_save_metric")}</button>
          </form>
        </section>

        <section className="admin-panel">
          <h2 className="admin-section-title">{t("admin_engineers")}</h2>
          {pendingEngineers.length === 0 ? <p className="small-note">{t("no_pending")}</p> : (
            <table className="admin-table">
              <thead><tr><th>{t("form_name")}</th><th>{t("discipline")} / {t("country")}</th><th>{t("form_email")} / {t("cv_url")}</th><th>{t("admin_review")}</th></tr></thead>
              <tbody>{pendingEngineers.map((engineer) => {
                const details = privateByUser.get(engineer.id);
                return (
                  <tr key={engineer.id}>
                    <td>{engineer.full_name}<p>{engineer.bio}</p></td>
                    <td>{engineer.discipline}<p>{engineer.country} · {t(engineer.availability)}</p><p>{engineer.expertise.join(", ")}</p></td>
                    <td>{details?.contact_email}{details?.cv_url && <p><a href={details.cv_url} rel="noreferrer" target="_blank">{t("cv_url")} ↗</a></p>}</td>
                    <td><ReviewActions action={reviewEngineer} id={engineer.id} t={t} /></td>
                  </tr>
                );
              })}</tbody>
            </table>
          )}

          <h2 className="admin-section-title">{t("admin_partners")}</h2>
          {pendingPartners.length === 0 ? <p className="small-note">{t("no_pending")}</p> : (
            <table className="admin-table"><thead><tr><th>{t("form_name")}</th><th>{t("admin_type")} / {t("country")}</th><th>{t("admin_website_summary")}</th><th>{t("admin_review")}</th></tr></thead>
              <tbody>{pendingPartners.map((partner) => <tr key={partner.id}>
                <td>{partner.name}</td><td>{partner.institution_type}<p>{partner.country}</p></td>
                <td>{partner.website_url && <a href={partner.website_url} rel="noreferrer" target="_blank">{t("admin_website")} ↗</a>}<p>{partner.summary}</p></td>
                <td><ReviewActions action={reviewPartner} id={partner.id} t={t} /></td>
              </tr>)}</tbody>
            </table>
          )}

          <h2 className="admin-section-title">{t("admin_blueprints")}</h2>
          {pendingBlueprints.length === 0 ? <p className="small-note">{t("no_pending")}</p> : (
            <table className="admin-table"><thead><tr><th>{t("admin_blueprint_title")}</th><th>{t("admin_summary")}</th><th>{t("admin_repository_license")}</th><th>{t("admin_review")}</th></tr></thead>
              <tbody>{pendingBlueprints.map((blueprint) => <tr key={blueprint.id}>
                <td>{blueprint.title}<p>{blueprint.sector} · {blueprint.province}</p></td>
                <td>{blueprint.summary}<p>{blueprint.technical_abstract}</p><p>{blueprint.budget_estimate_eur === null ? copy.notAssessed : `${blueprint.budget_estimate_eur.toLocaleString(locale)} EUR`} · {blueprint.timeline_months ?? "—"} {copy.months} · ESG {blueprint.sustainability_score ?? "—"}</p></td>
                <td><a href={blueprint.repository_url} rel="noreferrer" target="_blank">{t("admin_repository")} ↗</a><p>{blueprint.license}</p></td>
                <td><ReviewActions action={reviewBlueprint} id={blueprint.id} t={t} /></td>
              </tr>)}</tbody>
            </table>
          )}

          <h2 className="admin-section-title">{t("admin_inquiries")}</h2>
          {inquiries.length === 0 ? <p className="small-note">{t("no_pending")}</p> : (
            <table className="admin-table"><thead><tr><th>{t("admin_contact")}</th><th>{t("admin_inquiry")}</th><th>{t("admin_status")}</th></tr></thead>
              <tbody>{inquiries.map((inquiry) => <tr key={inquiry.id}>
                <td>{inquiry.contact_name}<p><a href={`mailto:${inquiry.contact_email}`}>{inquiry.contact_email}</a></p></td>
                <td>{inquiry.inquiry_type}<p>{inquiry.organization}</p><p>{inquiry.message}</p></td>
                <td>
                  <form action={updateInquiryStatus} className="admin-actions">
                    <input name="id" type="hidden" value={inquiry.id} />
                    <select aria-label={t("admin_status")} defaultValue={inquiry.status} name="status">
                      <option value="new">{t("status_new")}</option><option value="reviewing">{t("status_reviewing")}</option><option value="responded">{t("status_responded")}</option><option value="closed">{t("status_closed")}</option>
                    </select>
                    <button type="submit">{t("mark_reviewing")}</button>
                  </form>
                </td>
              </tr>)}</tbody>
            </table>
          )}

          <h2 className="admin-section-title">{copy.consortiumTitle}</h2>
          {consortia.length === 0 ? <p className="small-note">{t("no_pending")}</p> : (
            <table className="admin-table"><thead><tr><th>{copy.projectTitle}</th><th>{copy.province} / {t("form_sector")}</th><th>{copy.institutions} / {copy.technicalAssistance}</th><th>{copy.proposalStatus}</th></tr></thead>
              <tbody>{consortia.map((consortium) => (
                <tr key={consortium.id}>
                  <td>{consortium.project_title}</td>
                  <td>{consortium.province}<p>{consortium.sector}</p></td>
                  <td>{consortium.institutions}<p>{consortium.technical_assistance}</p></td>
                  <td>
                    <form action={updateConsortiumStatus} className="admin-actions">
                      <input name="id" type="hidden" value={consortium.id} />
                      <select aria-label={copy.proposalStatus} defaultValue={consortium.status} name="status">
                        <option value="proposed">{copy.statusProposed}</option>
                        <option value="reviewing">{copy.statusReviewing}</option>
                        <option value="active">{copy.statusActive}</option>
                        <option value="completed">{copy.statusCompleted}</option>
                        <option value="declined">{copy.statusDeclined}</option>
                      </select>
                      <button type="submit">{copy.proposalStatus}</button>
                    </form>
                  </td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </section>

        <section>
          <h2 className="admin-section-title">{t("admin_meetings")}</h2>
          <form action={scheduleMeeting} className="admin-meeting-form app-form">
            <div className="app-form-grid">
              <label>{t("meeting_title")}<input maxLength={180} name="title" required /></label>
              <label>{t("meeting_time")}<input name="starts_at" required type="datetime-local" /></label>
              <label className="wide">{t("meeting_url")}<input name="meeting_url" type="url" /></label>
              <label className="wide">{t("meeting_notes")}<textarea maxLength={2000} name="notes" rows={3} /></label>
            </div>
            <button className="app-button" type="submit">{t("schedule_meeting")}</button>
          </form>
          {meetings.map((meeting) => <article className="directory-card" key={meeting.id}>
            <h3>{meeting.title}</h3><p>{new Date(meeting.starts_at).toLocaleString(locale)}</p>
            {meeting.meeting_url && <a href={meeting.meeting_url} rel="noreferrer" target="_blank">{t("meeting_url")} ↗</a>}
            {meeting.notes && <p>{meeting.notes}</p>}
          </article>)}
        </section>
      </div>
    </section>
  );
}

function AdminStat({ label, value }: { label: string; value: number }) {
  return <div className="admin-stat"><strong>{value}</strong><span>{label}</span></div>;
}

function AdminMessage({ title, message, actionLabel }: { title: string; message: string; actionLabel?: string }) {
  const { t } = useLanguage();
  return (
    <section className="app-section app-page"><div className="app-shell">
      <p className="app-kicker">{t("coordination_hub")}</p><h1 className="app-title">{title}</h1><p className="app-notice">{message}</p>
      {actionLabel && <a className="app-button" href="/auth/login?next=%2Fadmin">{actionLabel}</a>}
    </div></section>
  );
}
