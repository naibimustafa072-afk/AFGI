"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { SocialCredentialShare } from "@/components/social-share";
import type { PublicEngineerProfile } from "@/lib/database.types";

export function RegisterPageContent({ children }: { children: ReactNode }) {
  const { t } = useLanguage();

  return (
    <section className="app-section app-page">
      <div className="app-shell">
        <p className="app-kicker">{t("module_experts")}</p>
        <h1 className="app-title">{t("register_title")}</h1>
        <p className="app-lede">{t("register_intro")}</p>
        <div className="badge-preview"><span aria-hidden="true">✓</span>{t("verified_contributor")}</div>
        {children}
      </div>
    </section>
  );
}

export function LoginPageContent({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  return (
    <section className="auth-layout app-page">
      <div className="auth-card">
        <p className="app-kicker">AFGI</p>
        <h1>{t("login_title")}</h1>
        <p>{t("login_intro")}</p>
        {children}
      </div>
    </section>
  );
}

export function EngineerDirectory({
  profiles,
  configured
}: {
  profiles: PublicEngineerProfile[];
  configured: boolean;
}) {
  const { t } = useLanguage();

  return (
    <section className="app-section app-page">
      <div className="app-shell">
        <p className="app-kicker">{t("module_experts")}</p>
        <h1 className="app-title">{t("registry_title")}</h1>
        <p className="app-lede">{t("registry_intro")}</p>
        <p className="app-notice">{t("registry_pending")}</p>
        <Link className="app-button" href="/network/engineers/register">{t("registry_register")} <span>→</span></Link>
        {!configured ? (
          <p className="app-notice">{t("registry_config")}</p>
        ) : profiles.length === 0 ? (
          <p className="app-notice">{t("registry_empty")}</p>
        ) : (
          <div className="directory-grid">
            {profiles.map((profile) => (
              <article className="directory-card" key={profile.id}>
                <h2><Link href={`/member/${profile.id}`}>{profile.full_name}</Link></h2>
                <p>{profile.discipline}</p>
                <p>{profile.country} · {t(profile.availability)}</p>
                <div className="tag-list">{profile.expertise.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function MemberProfileContent({ profile }: { profile: PublicEngineerProfile }) {
  const { t, locale } = useLanguage();
  const [copyMessage, setCopyMessage] = useState("");
  const initials = profile.full_name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const profileUrl = typeof window === "undefined" ? `/member/${profile.id}` : window.location.href;

  async function copyProfile() {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopyMessage(t("copied"));
    } catch (error) {
      console.error("Could not copy contributor profile link:", error);
      setCopyMessage(t("copy_error"));
    }
  }

  return (
    <section className="app-section app-page">
      <div className="app-shell">
        <Link className="inline-link" href="/network/engineers">{t("registry_title")} <span>→</span></Link>
        <div className="profile-top">
          <span className="profile-avatar" aria-hidden="true">{initials}</span>
          <div><p className="app-kicker">{t("verified_contributor")}</p><h1 className="app-title">{profile.full_name}</h1></div>
        </div>
        <div className="app-card-grid">
          <article className="app-card"><h2>{t("discipline")}</h2><p>{profile.discipline}</p></article>
          <article className="app-card"><h2>{t("country")}</h2><p>{profile.country}</p></article>
          <article className="app-card"><h2>{t("availability")}</h2><p>{t(profile.availability)}</p></article>
        </div>
        {profile.bio && <div className="app-prose"><h2>{t("bio")}</h2><p>{profile.bio}</p></div>}
        <h2 className="admin-section-title">{t("expertise")}</h2>
        <div className="tag-list">{profile.expertise.map((item) => <span key={item}>{item}</span>)}</div>
        <div className="profile-badge"><span aria-hidden="true">✓</span>{t("verified_contributor")}</div>
        <a className="profile-share" href={`/member/${profile.id}/badge.svg?lang=${encodeURIComponent(locale)}`} download="afgi-global-contributor-badge.svg">{t("share_profile")} · {t("badge_download")}</a>
        {profile.portfolio_url && <p className="app-actions"><a className="inline-link" href={profile.portfolio_url} target="_blank" rel="noreferrer">{t("portfolio_url")} <span>↗</span></a></p>}
        <button className="profile-share" onClick={copyProfile} type="button">{t("copy_link")}</button>
        {copyMessage && <p className="app-form-status" role="status">{copyMessage}</p>}
        <SocialCredentialShare title={`${profile.full_name} · ${t("verified_contributor")}`} />
      </div>
    </section>
  );
}
