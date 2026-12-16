"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { SocialCredentialShare } from "@/components/social-share";
import { getCountryOptions, worldMapPoints } from "@/lib/countries";
import type { PublicCharterCountryCount } from "@/lib/database.types";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type CharterProfile = {
  id: string;
  full_name: string;
  discipline: string;
  country_code: string;
  signed_at: string;
};

export function CharterPageContent({
  configured,
  countryCounts
}: {
  configured: boolean;
  countryCounts: PublicCharterCountryCount[];
}) {
  const { t, locale } = useLanguage();
  const [selectedCountry, setSelectedCountry] = useState("");
  const countries = getCountryOptions(locale);
  const counts = [...countryCounts].sort((a, b) => b.signatories - a.signatories);
  const total = counts.reduce((sum, item) => sum + item.signatories, 0);

  return (
    <section className="app-section app-page">
      <div className="app-shell">
        <p className="app-kicker">{t("charter_kicker")}</p>
        <h1 className="app-title">{t("charter_title")}</h1>
        <p className="app-lede">{t("charter_intro")}</p>
        <div className="charter-impact-stats">
          <div className="admin-stat"><strong>{total.toLocaleString(locale)}</strong><span>{t("charter_total_signatories")}</span></div>
          <div className="admin-stat"><strong>{counts.length.toLocaleString(locale)}</strong><span>{t("charter_countries_reached")}</span></div>
        </div>

        <section className="charter-map-panel" aria-labelledby="charter-map-title">
          <div className="charter-map-heading">
            <div><p className="app-kicker">{t("charter_live")}</p><h2 id="charter-map-title">{t("charter_map_title")}</h2></div>
            <p>{t("charter_map_note")}</p>
          </div>
          <div className="charter-map-layout">
            <div className="charter-map" role="img" aria-label={t("charter_map_accessible")}>
              <svg aria-hidden="true" viewBox="0 0 100 70">
                <path d="M7 16 15 9 25 10 30 16 25 23 22 31 16 34 12 27 7 25ZM29 37 36 39 40 47 38 56 34 65 30 58 29 49ZM43 19 47 14 53 16 56 21 54 28 49 29 47 35 44 31 43 25ZM48 31 55 30 59 35 58 42 61 47 57 57 53 63 50 54 48 46 45 41ZM54 15 65 10 77 13 83 19 92 20 95 27 91 33 84 32 78 39 71 37 68 43 63 42 61 35 57 33 56 26 52 24ZM76 48 84 48 89 53 86 59 80 58 77 54Z" />
                <path className="map-grid-line" d="M5 35h90M50 5v60M18 10l63 50M81 10 18 60" />
              </svg>
              {counts.map((item) => {
                const point = worldMapPoints[item.country_code];
                if (!point) return null;
                const name = countries.find((country) => country.code === item.country_code)?.name ?? item.country_code;
                return (
                  <button
                    aria-label={`${name}: ${item.signatories} ${t("charter_signatory_count")}`}
                    className={`charter-map-point${selectedCountry === item.country_code ? " is-active" : ""}`}
                    key={item.country_code}
                    onClick={() => setSelectedCountry(item.country_code)}
                    style={{ left: `${point[0]}%`, top: `${point[1]}%` }}
                    title={`${name}: ${item.signatories}`}
                    type="button"
                  />
                );
              })}
              <span className="charter-map-legend">{t("charter_map_legend")}</span>
            </div>
            <div className="charter-country-list" aria-label={t("charter_country_counts")}>
              {counts.length === 0 ? <p className="app-notice">{t("charter_empty")}</p> : counts.map((item) => {
                const name = countries.find((country) => country.code === item.country_code)?.name ?? item.country_code;
                return (
                  <button
                    aria-pressed={selectedCountry === item.country_code}
                    className={selectedCountry === item.country_code ? "is-selected" : ""}
                    key={item.country_code}
                    onClick={() => setSelectedCountry(item.country_code)}
                    type="button"
                  >
                    <span>{name}</span><strong>{item.signatories.toLocaleString(locale)}</strong>
                  </button>
                );
              })}
              {selectedCountry && (
                <p className="charter-selected-country">
                  {countries.find((country) => country.code === selectedCountry)?.name ?? selectedCountry}
                  {" · "}
                  {counts.find((item) => item.country_code === selectedCountry)?.signatories.toLocaleString(locale) ?? 0}
                  {" "}
                  {t("charter_signatory_count")}
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="charter-sign-form-panel">
          <div><p className="app-kicker">{t("charter_sign_kicker")}</p><h2>{t("charter_sign_title")}</h2><p>{t("charter_sign_intro")}</p></div>
          <CharterSignatoryForm configured={configured} countries={countries} />
        </section>
      </div>
    </section>
  );
}

function CharterSignatoryForm({ configured, countries }: { configured: boolean; countries: ReturnType<typeof getCountryOptions> }) {
  const { t, locale } = useLanguage();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [website, setWebsite] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    if (!configured || !isSupabaseConfigured()) {
      setErrorMessage(t("charter_config"));
      return;
    }
    if (website) return;

    const form = new FormData(event.currentTarget);
    setSubmitting(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase.from("charter_signatories").insert({
        full_name: String(form.get("full_name") || "").trim(),
        discipline: String(form.get("discipline") || "").trim(),
        country_code: String(form.get("country_code") || "").toUpperCase(),
        locale,
        consent_public: form.get("consent_public") === "on"
      }).select("id").single();
      if (error) throw error;
      router.push(`/charter/${data.id}`);
    } catch (error) {
      console.error("Could not record the Vision 2040 Charter signature:", error);
      setErrorMessage(t("charter_submit_error"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="app-form" onSubmit={submit}>
      <div className="app-form-grid">
        <label>{t("form_name")} *<input autoComplete="name" maxLength={120} name="full_name" required /></label>
        <label>{t("discipline")} *<input maxLength={120} name="discipline" required /></label>
        <label className="wide">{t("country")} *
          <select defaultValue="" name="country_code" required>
            <option disabled value="">{t("country_select")}</option>
            {countries.map((country) => <option key={country.code} value={country.code}>{country.name}</option>)}
          </select>
        </label>
        <label className="charter-honeypot" aria-hidden="true">
          {t("form_website")}<input autoComplete="off" name="website" onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} />
        </label>
        <label className="charter-consent wide">
          <input name="consent_public" required type="checkbox" />
          <span>{t("charter_consent")}</span>
        </label>
      </div>
      <p className="small-note">{t("charter_public_note")}</p>
      <button className="app-button" disabled={submitting || !configured} type="submit">{submitting ? t("form_sending") : t("charter_sign_submit")}</button>
      {errorMessage && <p className="app-form-status app-form-error" role="alert">{errorMessage}</p>}
    </form>
  );
}

export function CharterCertificateContent({ profile }: { profile: CharterProfile }) {
  const { t, locale } = useLanguage();
  const countries = getCountryOptions(locale);
  const country = countries.find((item) => item.code === profile.country_code)?.name ?? profile.country_code;
  const certificateUrl = `/charter/${profile.id}/certificate.svg?lang=${encodeURIComponent(locale)}`;

  return (
    <section className="app-section app-page">
      <div className="app-shell certificate-shell">
        <p className="app-kicker">{t("certificate_kicker")}</p>
        <h1 className="app-title">{t("certificate_title")}</h1>
        <p className="app-lede">{t("certificate_intro")}</p>
        <article className="supporter-certificate">
          <span className="certificate-overline">{t("certificate_overline")}</span>
          <span className="certificate-seal" aria-hidden="true">✓</span>
          <p>{t("certificate_awarded_to")}</p>
          <h2>{profile.full_name}</h2>
          <p>{t("certificate_supporter_role")}</p>
          <div className="certificate-detail">{profile.discipline} · {country}</div>
          <p>{t("certificate_charter_message")}</p>
          <span className="certificate-date">{new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(new Date(profile.signed_at))}</span>
          <span className="certificate-id">{profile.id.slice(0, 8).toUpperCase()}</span>
        </article>
        <div className="app-actions">
          <a className="app-button" download="afgi-vision-2040-certificate.svg" href={certificateUrl}>{t("certificate_download")}</a>
          <Link className="app-button secondary" href={`/charter/${profile.id}`}>{t("certificate_view_link")}</Link>
        </div>
        <SocialCredentialShare title={t("certificate_title")} />
        <p className="small-note">{t("certificate_verification_note")}</p>
      </div>
    </section>
  );
}
