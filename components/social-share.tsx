"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";

export function SocialCredentialShare({ title }: { title: string }) {
  const { t, locale } = useLanguage();
  const [shareError, setShareError] = useState(false);
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", locale);
    setPageUrl(url.toString());
  }, [locale]);

  async function shareNatively() {
    setShareError(false);
    if (!navigator.share) {
      setShareError(true);
      return;
    }

    try {
      await navigator.share({ title, url: pageUrl || window.location.href });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      console.error("Could not share the AFGI credential:", error);
      setShareError(true);
    }
  }

  const linkedInUrl = pageUrl
    ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`
    : undefined;

  return (
    <div className="credential-share">
      <a aria-disabled={!linkedInUrl} className="app-button secondary" href={linkedInUrl || "#"} rel="noreferrer" target="_blank">{t("share_linkedin")}</a>
      <button className="app-button secondary" onClick={shareNatively} type="button">{t("share_other")}</button>
      {shareError && <p className="app-form-status app-form-error" role="status">{t("share_unavailable")}</p>}
    </div>
  );
}
