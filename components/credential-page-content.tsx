"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import type { ContributorCredentialVerification } from "@/lib/database.types";
import { suiteLabels } from "@/lib/sovereign-suite";

export default function CredentialPageContent({ credential }: { credential: ContributorCredentialVerification }) {
  const { locale, t } = useLanguage();
  const copy = suiteLabels[locale];
  const [copied, setCopied] = useState(false);
  const [linkedInUrl, setLinkedInUrl] = useState("#");
  const credentialName = credential.kind === "contributor" ? t("verified_contributor") : copy.credentials;
  const issueDate = new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(new Date(credential.issued_at));

  useEffect(() => {
    const url = new URL("https://www.linkedin.com/profile/add");
    url.searchParams.set("startTask", "CERTIFICATION_NAME");
    url.searchParams.set("name", credential.blueprint_title || credentialName);
    url.searchParams.set("organizationName", "AFGI");
    url.searchParams.set("issueYear", String(new Date(credential.issued_at).getUTCFullYear()));
    url.searchParams.set("issueMonth", String(new Date(credential.issued_at).getUTCMonth() + 1));
    url.searchParams.set("certUrl", window.location.href);
    url.searchParams.set("certId", credential.verification_hash);
    setLinkedInUrl(url.toString());
  }, [credential, credentialName]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch (error) {
      console.error("Could not copy the credential verification link:", error);
      setCopied(false);
    }
  }

  return (
    <section className="app-section app-page">
      <div className="app-shell credential-shell">
        <p className="app-kicker">{copy.verifyCredential}</p>
        <article className="credential-card">
          <div className="credential-seal" aria-hidden="true">AFGI</div>
          <p className="profile-badge"><span aria-hidden="true">✓</span>{t("verified_contributor")}</p>
          <h1 className="app-title">{credential.display_name}</h1>
          <p className="credential-name">{credential.blueprint_title || credentialName}</p>
          <dl>
            <div><dt>{copy.issued}</dt><dd><time dateTime={credential.issued_at}>{issueDate}</time></dd></div>
            <div><dt>{copy.verifyCredential}</dt><dd>{copy.statusActive}</dd></div>
            <div className="credential-hash-row"><dt>{copy.credentialHash}</dt><dd><code>{credential.verification_hash}</code></dd></div>
          </dl>
          <div className="app-actions">
            <a className="app-button" href={linkedInUrl} rel="noreferrer" target="_blank">{copy.addLinkedIn} ↗</a>
            <button className="app-button secondary" onClick={() => void copyLink()} type="button">{copied ? t("copied") : copy.copyVerificationLink}</button>
          </div>
          {credential.kind === "contributor" && <a className="inline-link" href={`/member/${credential.subject_user_id}`}>{t("verified_contributor")} ↗</a>}
        </article>
        <p className="small-note">{copy.verifyCredential}: this page only lists credentials issued by AFGI and currently visible in the public verification register. A revoked or unlisted credential is not valid.</p>
      </div>
    </section>
  );
}
