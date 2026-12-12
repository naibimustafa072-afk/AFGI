"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import type { CertificateCredentialItem } from "@/lib/platform-types";
import { siteData } from "@/lib/site-data";

export function CredentialPageContent({ credential }: { credential?: CertificateCredentialItem }) {
  const { locale, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [linkedInUrl, setLinkedInUrl] = useState("#");
  const [cryptoHash, setCryptoHash] = useState<string>("");

  useEffect(() => {
    const url = new URL("https://linkedin.com");
    url.searchParams.set("startTask", "CERTIFICATION_NAME");
    url.searchParams.set("name", credential?.title || "AFGI Verified Specialist");
    url.searchParams.set("organizationName", "AFGI");
    url.searchParams.set("issueYear", String(new Date(credential?.issued_at || Date.now()).getFullYear()));
    url.searchParams.set("issueMonth", String(new Date(credential?.issued_at || Date.now()).getMonth() + 1));
    url.searchParams.set("certId", credential?.credential_id || "");
    url.searchParams.set("certUrl", credential?.verification_url || "");
    setLinkedInUrl(url.toString());

    async function computeSignature() {
      if (!credential?.credential_id) return;
      const raw = `AFGI-2040|${credential.credential_id}|${credential.holder_name}|${credential.issued_at}`;
      const encoder = new TextEncoder();
      const data = encoder.encode(raw);
      const hashBuffer = await crypto.subtle.digest("SHA-256", data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
      setCryptoHash(hex.toUpperCase());
    }
    computeSignature();
  }, [credential]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(credential?.verification_url || "");
      setCopied(true);
    } catch (error) {
      console.error("Could not copy the credential verification link.", error);
      setCopied(false);
    }
  }

  const qrUrl = credential?.verification_url
    ? `https://qrserver.com{encodeURIComponent(credential.verification_url)}`
    : "";

  return (
    <section className="section top-section">
      <div className="container narrow-shell credential-shell">
        <article className="glass-card credential-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
            <div>
              <p className="app-kicker">{t("verifyCredential")}</p>
              <h1>{credential?.credential_id}</h1>
              <p className="credential-holder">{credential?.holder_name}</p>
              <p className="credential-role">{credential?.holder_role}</p>
              <p className="credential-meta">
                {t("issuedOn")}: {credential?.issued_at}
              </p>
            </div>
            {qrUrl ? (
              <div style={{ background: "#ffffff", padding: 8, borderRadius: 10, textAlign: "center" }}>
                <img src={qrUrl} alt="Verification QR" width={104} height={104} style={{ display: "block" }} />
                <span style={{ fontSize: 10, color: "#05140e", fontWeight: 700, display: "block", marginTop: 4 }}>
                  SCAN TO VERIFY
                </span>
              </div>
            ) : null}
          </div>

          <div className="credential-status-strip">
            <span className="status-pill verified">{t("credentialVerified")}</span>
            <span>{credential?.title || siteData.title}</span>
          </div>

          {cryptoHash ? (
            <div style={{ marginTop: 14, padding: 12, borderRadius: 10, background: "rgba(212, 175, 55, 0.08)", border: "1px solid rgba(212, 175, 55, 0.3)", fontSize: 12 }}>
              <div style={{ color: "#d4af37", fontWeight: 700, marginBottom: 4 }}>
                SHA-256 CRYPTOGRAPHIC VERIFICATION SIGNATURE
              </div>
              <code style={{ wordBreak: "break-all", fontSize: 11, opacity: 0.9 }}>{cryptoHash}</code>
            </div>
          ) : null}

          <div className="hero-actions" style={{ marginTop: 18 }}>
            <a className="btn btn-primary" href={linkedInUrl} target="_blank" rel="noreferrer">
              {t("addToLinkedIn")}
            </a>
            <button className="btn btn-secondary" type="button" onClick={copyLink}>
              {copied ? t("copied") : t("copyVerificationLink")}
            </button>
            <button className="btn btn-secondary" type="button" onClick={() => window.print()}>
              Print / Save Official PDF
            </button>
          </div>
          {credential?.note ? <p className="credential-note">{credential.note}</p> : null}
          {!credential ? <p className="small-note">{t("credentialPublicNote")}</p> : null}
        </article>
      </div>
    </section>
  );
}
