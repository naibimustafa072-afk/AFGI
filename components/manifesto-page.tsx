"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

const pillars = [
  ["manifesto_pillar_1", "manifesto_pillar_1_desc"],
  ["manifesto_pillar_2", "manifesto_pillar_2_desc"],
  ["manifesto_pillar_3", "manifesto_pillar_3_desc"],
  ["manifesto_pillar_4", "manifesto_pillar_4_desc"],
  ["manifesto_pillar_5", "manifesto_pillar_5_desc"]
] as const;

const charter = [
  "manifesto_charter_1",
  "manifesto_charter_2",
  "manifesto_charter_3",
  "manifesto_charter_4",
  "manifesto_charter_5"
] as const;

export default function ManifestoPage() {
  const { t } = useLanguage();

  return (
    <article className="manifesto-page app-page">
      <section className="manifesto-hero">
        <div className="container">
          <p className="section-label">{t("manifesto_label")}</p>
          <h1>{t("manifesto_title")}</h1>
          <p className="manifesto-lede">{t("manifesto_page_intro")}</p>
          <span className="manifesto-mark">AFGI <i /> 2040</span>
        </div>
      </section>
      <section className="section">
        <div className="container manifesto-intro-grid">
          <div><p className="section-label">{t("manifesto_mission_title")}</p></div>
          <div>
            <h2>{t("manifesto_mission")}</h2>
            <p>{t("manifesto_intro")}</p>
          </div>
        </div>
        <div className="container manifesto-pillar-grid">
          {pillars.map(([title, description], index) => (
            <article className="manifesto-pillar" key={title}>
              <span>0{index + 1}</span><h3>{t(title)}</h3><p>{t(description)}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="manifesto-charter section">
        <div className="container manifesto-charter-grid">
          <div>
            <p className="section-label light">{t("manifesto_charter_title")}</p>
            <h2>{t("manifesto_governance_title")}</h2>
            <p>{t("manifesto_governance")}</p>
          </div>
          <ol>
            {charter.map((key) => <li key={key}>{t(key)}</li>)}
          </ol>
        </div>
      </section>
      <section className="section manifesto-join">
        <div className="container manifesto-join-inner">
          <div><p className="section-label">{t("closing_kicker")}</p><h2>{t("home_registry_title")}</h2></div>
          <Link className="button button-primary" href="/network/engineers/register">{t("registry_register")} <span>→</span></Link>
        </div>
      </section>
    </article>
  );
}
