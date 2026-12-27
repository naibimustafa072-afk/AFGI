"use client";

import { useLanguage } from "@/components/language-provider";

export default function PressContent() {
  const { t } = useLanguage();

  return (
    <section className="app-section app-page">
      <div className="app-shell">
        <p className="app-kicker">{t("press_kicker")}</p>
        <h1 className="app-title">{t("press_title")}</h1>
        <p className="app-lede">{t("press_intro")}</p>
        <div className="press-kit-grid">
          <article className="app-card press-card">
            <p className="app-kicker">{t("press_statement_kicker")}</p>
            <h2>{t("press_statement_title")}</h2>
            <p>{t("press_statement")}</p>
            <p className="small-note">{t("footer_disclaimer")}</p>
          </article>
          <article className="app-card press-card">
            <p className="app-kicker">{t("press_assets_kicker")}</p>
            <h2>{t("press_assets_title")}</h2>
            <p>{t("press_assets_intro")}</p>
            <a className="app-button" download="afgi-mark.svg" href="/afgi-mark.svg">{t("press_download_mark")}</a>
          </article>
          <article className="app-card press-card">
            <p className="app-kicker">{t("coordination_hub")}</p>
            <h2>{t("munich_germany")}</h2>
            <p>{t("press_contact_intro")}</p>
            <a className="inline-link" href="mailto:info@afgiglobal.org">{t("press_contact_email")}: info@afgiglobal.org</a>
          </article>
        </div>
      </div>
    </section>
  );
}
