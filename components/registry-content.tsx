"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { SocialCredentialShare } from "@/components/social-share";
import type { PublicEngineerProfile } from "@/lib/database.types";
import { matchmakingCopy, sovereignCopy, suiteLabels } from "@/lib/sovereign-suite";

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
  const { t, locale } = useLanguage();
  const copy = sovereignCopy[locale];
  const matchmaking = matchmakingCopy[locale];
  const [matchProvince, setMatchProvince] = useState("");
  const [matchSector, setMatchSector] = useState("");
  const challenges = [
    { province: "Herat", sector: "energy", sectorKey: "sector_energy", keywords: ["solar", "energy", "grid", "power", "renewable"] },
    { province: "Balkh", sector: "water", sectorKey: "sector_water", keywords: ["water", "hydrology", "irrigation", "civil", "environment"] },
    { province: "Kabul", sector: "digital", sectorKey: "sector_digital", keywords: ["digital", "software", "data", "cyber", "telecom"] },
    { province: "Bamyan", sector: "rail", sectorKey: "sector_rail", keywords: ["rail", "transport", "geotechnical", "civil", "survey"] }
  ];
  const visibleChallenges = challenges.filter((challenge) =>
    (!matchProvince || challenge.province === matchProvince) && (!matchSector || challenge.sector === matchSector)
  );
  const rankedProfiles = (keywords: string[]) => profiles.map((profile) => {
    const expertiseText = [profile.discipline, ...profile.expertise].join(" ").toLowerCase();
    const score = keywords.reduce((count, keyword) => count + (expertiseText.includes(keyword) ? 1 : 0), 0);
    return { profile, score };
  }).filter((candidate) => candidate.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);

  return (
    <section className="app-section app-page">
      <div className="app-shell">
        <p className="app-kicker">{t("module_experts")}</p>
        <h1 className="app-title">{t("registry_title")}</h1>
        <p className="app-lede">{t("registry_intro")}</p>
        <p className="app-notice">{t("registry_pending")}</p>
        <Link className="app-button" href="/network/engineers/register">{t("registry_register")} <span>→</span></Link>
        <section aria-labelledby="matchmaking-title" className="matchmaking-section" id="matchmaking">
          <div className="matchmaking-heading">
            <div><p className="app-kicker">{copy.technicalGroup}</p><h2 id="matchmaking-title">{copy.matchmaking}</h2><p>{copy.openChallenges}</p></div>
            <div className="matchmaking-filters">
              <label>{copy.matchProvince}
                <select value={matchProvince} onChange={(event) => setMatchProvince(event.target.value)}>
                  <option value="">—</option>
                  {[...new Set(challenges.map((challenge) => challenge.province))].map((province) => <option key={province} value={province}>{province}</option>)}
                </select>
              </label>
              <label>{copy.matchSector}
                <select value={matchSector} onChange={(event) => setMatchSector(event.target.value)}>
                  <option value="">—</option>
                  {[...new Set(challenges.map((challenge) => challenge.sectorKey))].map((sectorKey) => {
                    const challenge = challenges.find((item) => item.sectorKey === sectorKey);
                    return <option key={sectorKey} value={challenge?.sector}>{t(sectorKey)}</option>;
                  })}
                </select>
              </label>
            </div>
          </div>
          <div className="matchmaking-grid">
            {visibleChallenges.map((challenge) => {
              const matches = rankedProfiles(challenge.keywords);
              return (
                <article className="directory-card matchmaking-card" key={`${challenge.province}-${challenge.sector}`}>
                  <p className="app-kicker">{challenge.province} · {t(challenge.sectorKey)}</p>
                  <h3>{matchmaking.challengeTitles[challenge.sector]}</h3>
                  <p>{copy.technicalGroup} · {matchmaking.conceptStage}</p>
                  {matches.length ? (
                    <div className="matchmaking-candidates">
                      {matches.map(({ profile }) => <Link href={`/member/${profile.id}`} key={profile.id}>{profile.full_name}<small>{profile.discipline} · {profile.country}</small></Link>)}
                    </div>
                  ) : <p className="matchmaking-empty">{copy.noMatches}</p>}
                  <Link className="inline-link" href="/network/engineers/register">{t("register_expert")} <span>→</span></Link>
                </article>
              );
            })}
          </div>
          <p className="small-note">{matchmaking.disclaimer}</p>
        </section>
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

export function MemberProfileContent({ profile, credentialId }: { profile: PublicEngineerProfile; credentialId?: string | null }) {
  const { t, locale } = useLanguage();
  const copy = suiteLabels[locale];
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
        {credentialId && <p><Link className="profile-share" href={`/credentials/${credentialId}`}>{copy.credentials} · {copy.verifyCredential} ↗</Link></p>}
        <a className="profile-share" href={`/member/${profile.id}/badge.svg?lang=${encodeURIComponent(locale)}`} download="afgi-global-contributor-badge.svg">{t("share_profile")} · {t("badge_download")}</a>
        {profile.portfolio_url && <p className="app-actions"><a className="inline-link" href={profile.portfolio_url} target="_blank" rel="noreferrer">{t("portfolio_url")} <span>↗</span></a></p>}
        <button className="profile-share" onClick={copyProfile} type="button">{t("copy_link")}</button>
        {copyMessage && <p className="app-form-status" role="status">{copyMessage}</p>}
        <SocialCredentialShare title={`${profile.full_name} · ${t("verified_contributor")}`} />
      </div>
    </section>
  );
}
