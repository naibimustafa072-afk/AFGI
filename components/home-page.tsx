"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { sovereignCopy } from "@/lib/sovereign-suite";
import VideoShowcase from "@/components/video-showcase";
import Afghanistan2040Visual from "@/components/afghanistan-2040-visual";

type PortalType = "expert" | "organization" | "partner" | "investor";
type ActivePortal = { type: PortalType; module?: string };

const portalOptions: Array<{ type: PortalType; number: string; labelKey: string }> = [
  { type: "expert", number: "01", labelKey: "join_expert" },
  { type: "organization", number: "02", labelKey: "join_organization" },
  { type: "partner", number: "03", labelKey: "become_partner" },
  { type: "investor", number: "04", labelKey: "investment_opportunities" }
];

type ModuleCard = {
  symbol: string;
  title: string;
  description: string;
  action: string;
} & ({ portal: PortalType; href?: never } | { href: string; portal?: never });

const moduleCards: ModuleCard[] = [
  { symbol: "↗", title: "module_projects", description: "module_projects_desc", action: "learn_more", portal: "investor" },
  { symbol: "⌖", title: "module_master", description: "module_master_desc", action: "view_network", href: "/master-plan" },
  { symbol: "⌁", title: "module_engineering", description: "module_engineering_desc", action: "share_expertise", portal: "expert" },
  { symbol: "◎", title: "module_experts", description: "module_experts_desc", action: "register_expert", href: "/network/engineers/register" },
  { symbol: "◇", title: "module_investor", description: "module_investor_desc", action: "investor_inquiry", portal: "investor" },
  { symbol: "▤", title: "module_orgs", description: "module_orgs_desc", action: "join_organization", portal: "organization" },
  { symbol: "⇄", title: "module_partners", description: "module_partners_desc", action: "become_partner", portal: "partner" },
  { symbol: "▤", title: "module_library", description: "module_library_desc", action: "contribute_research", portal: "partner" },
  { symbol: "◷", title: "module_tracking", description: "module_tracking_desc", action: "view_lifecycle", href: "#lifecycle" },
  { symbol: "✳", title: "module_sectors", description: "module_sectors_desc", action: "view_sectors", href: "#sectors" }
];

const regions = ["west", "north", "central", "south", "east"] as const;
const pipeline = [
  { number: "01", title: "pipeline_rail", stage: "stage_concept" },
  { number: "02", title: "pipeline_logistics", stage: "stage_exploration" },
  { number: "03", title: "pipeline_energy", stage: "stage_concept" },
  { number: "04", title: "pipeline_water", stage: "stage_exploration" }
] as const;
const capabilities = ["cap_rail", "cap_tunnels", "cap_bridges", "cap_geo", "cap_energy", "cap_standards"] as const;
const lifecycleStages = [
  { stage: "stage_concept", description: "lifecycle_concept_desc" },
  { stage: "stage_feasibility", description: "lifecycle_feasibility_desc" },
  { stage: "stage_structuring", description: "lifecycle_structuring_desc" },
  { stage: "stage_implementation", description: "lifecycle_implementation_desc" }
] as const;
const sectors = [
  "sector_rail", "sector_transport", "sector_energy", "sector_water", "sector_agriculture",
  "sector_health", "sector_education", "sector_urban", "sector_industry", "sector_digital"
] as const;
const inquirySectors = [
  "sector_infra_transport", "sector_power", "sector_water_resources", "sector_agriculture",
  "sector_health", "sector_education", "sector_digital_tech", "sector_urban_dev", "sector_industry"
] as const;

export default function HomePage() {
  const { t, locale } = useLanguage();
  const sovereign = sovereignCopy[locale];
  const [activePortal, setActivePortal] = useState<ActivePortal | null>(null);
  const [activeRegion, setActiveRegion] = useState<(typeof regions)[number]>("central");
  const openPortal = (type: PortalType, module?: string) => setActivePortal({ type, module });

  return (
    <>
      <section className="hero">
        <Afghanistan2040Visual />
        <div className="hero-grid container">
          <div className="hero-copy">
            <p className="eyebrow"><span />{t("hero_eyebrow")}</p>
            <h1>{t("hero_title")}</h1>
            <p className="hero-intro">{t("hero_subtitle")}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/manifesto">{t("manifesto_cta")} <span>→</span></Link>
              <Link className="text-link" href="/ai-copilot">{sovereign.navCopilot} <span>↗</span></Link>
              <Link className="text-link" href="/network/engineers">{t("module_experts")} <span>↓</span></Link>
            </div>
            <p className="hero-note"><span className="status-dot" />{t("hero_status")}</p>
          </div>
        </div>
        <div className="portal-wrap container">
          <p className="portal-heading">{t("portal_prompt")}</p>
          <div className="portal-grid">
            {portalOptions.map(({ type, number, labelKey }) => (
              <button className="portal-card" key={type} onClick={() => openPortal(type)} type="button">
                <span className="portal-icon" aria-hidden="true">{number}</span>
                <span className="portal-label">{t(labelKey)}</span>
                <span className="portal-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <VideoShowcase />

      <section className="intro-section section" id="platform">
        <div className="container intro-layout">
          <div>
            <p className="section-kicker">{t("platform_kicker")}</p>
            <h2>{t("platform_title")}</h2>
          </div>
          <div className="intro-copy">
            <p>{t("platform_intro")}</p>
            <p className="small-note">{t("independent_note")}</p>
          </div>
        </div>
      </section>

      <section className="section manifesto-feature">
        <div className="container manifesto-feature-grid">
          <div>
            <p className="section-label">{t("manifesto_label")}</p>
            <h2>{t("home_manifesto_title")}<br /><em>{t("manifesto_title")}</em></h2>
          </div>
          <div>
            <p>{t("home_manifesto_intro")}</p>
            <p>{t("manifesto_intro")}</p>
            <Link className="button button-dark" href="/manifesto">{t("manifesto_cta")} <span>→</span></Link>
          </div>
        </div>
      </section>

      <section className="master-plan section" id="master-plan">
        <div className="container">
          <div className="section-heading">
            <div><p className="section-kicker light">{t("master_kicker")}</p><h2>{t("master_title")}</h2></div>
            <p>{t("master_intro")}</p>
          </div>
          <div className="network-panel">
            <div className="network-visual">
              <svg className="network-lines" viewBox="0 0 760 360" role="img" aria-labelledby="network-title network-description">
                <title id="network-title">{t("network_svg_title")}</title>
                <desc id="network-description">{t("network_svg_desc")}</desc>
                <path className="network-main" d="M92 179 C180 125 218 250 312 180 S445 100 520 175 S641 220 690 140" />
                <path className="network-branch" d="M312 180 C350 115 358 78 405 54" />
                <path className="network-branch" d="M312 180 C365 250 402 287 465 310" />
                <path className="network-branch" d="M520 175 C553 115 594 86 655 65" />
              </svg>
              {regions.map((region) => (
                <button
                  aria-pressed={activeRegion === region}
                  className={`region-node node-${region}${activeRegion === region ? " is-active" : ""}`}
                  key={region}
                  onClick={() => setActiveRegion(region)}
                  type="button"
                >
                  <span /><b>{t(`region_${region}`)}</b>
                </button>
              ))}
              <div className="map-caption"><span className="map-caption-dot" /><span>{t("conceptual_map")}</span></div>
            </div>
            <aside className="region-detail" aria-live="polite">
              <p className="section-kicker">{t("planning_focus")}</p>
              <h3>{t(`region_${activeRegion}`)}</h3>
              <p>{t(`region_${activeRegion}_desc`)}</p>
              <span className="detail-rule" />
              <p className="small-note">{t("map_disclaimer")}</p>
              <button className="text-button" onClick={() => openPortal("partner", t("master_title"))} type="button">
                <span>{t("discuss_network")}</span><span className="directional" aria-hidden="true">→</span>
              </button>
            </aside>
          </div>
        </div>
      </section>
<section className="modules-section section" id="modules" style={{ background: "linear-gradient(180deg, #071a14 0%, #0b241c 100%)", padding: "80px 0", borderTop: "1px solid rgba(197, 160, 89, 0.25)", borderBottom: "1px solid rgba(197, 160, 89, 0.25)" }}>
        <div className="container">
          <div className="section-heading" style={{ marginBottom: "48px" }}>
            <p className="section-kicker" style={{ color: "#e2c275", letterSpacing: "0.14em" }}>{t("modules_kicker")}</p>
            <h2 style={{ color: "#ffffff", fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>{t("modules_title")}</h2>
            <p style={{ color: "#d6d1c4", maxWidth: "680px" }}>{t("modules_intro")}</p>
          </div>
          <div className="module-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "22px" }}>
            {moduleCards.map((module, index) => {
              const num = String(index + 1).padStart(2, "0");
              const titleText = t(module.title);
              const aiUrl = `/ai-copilot?module=${encodeURIComponent(`${num}. ${titleText}`)}&auto=1`;
              return (
                <Link
                  href={aiUrl}
                  key={module.title}
                  style={{
                    textDecoration: "none",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    background: "rgba(12, 41, 32, 0.85)",
                    border: "1px solid rgba(197, 160, 89, 0.35)",
                    borderRadius: "18px",
                    padding: "26px",
                    boxShadow: "0 12px 32px rgba(0, 0, 0, 0.35)",
                    transition: "all 0.3s ease",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                      <span style={{ fontSize: "13px", fontWeight: 800, color: "#071a14", backgroundColor: "#e2c275", padding: "4px 10px", borderRadius: "8px" }}>
                        {num}
                      </span>
                      <span style={{ fontSize: "20px", color: "#e2c275" }} aria-hidden="true">
                        {module.symbol}
                      </span>
                    </div>
                    <h3 style={{ color: "#ffffff", fontSize: "19px", fontWeight: 700, marginBottom: "10px" }}>
                      {titleText}
                    </h3>
                    <p style={{ color: "#c8c2b4", fontSize: "14px", lineHeight: "1.6", marginBottom: "22px" }}>
                      {t(module.description)}
                    </p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "14px", color: "#e2c275", fontSize: "13px", fontWeight: 700 }}>
                    <span>✨ Launch Live Map & AI</span>
                    <span>→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="projects-section section" id="projects">
        <div className="container projects-layout">
          <div className="projects-copy">
            <p className="section-kicker light">{t("projects_kicker")}</p>
            <h2>{t("projects_title")}</h2>
            <p>{t("projects_intro")}</p>
            <button className="button button-lime" onClick={() => openPortal("investor")} type="button">
              <span>{t("explore_investment")}</span><span className="directional" aria-hidden="true">→</span>
            </button>
          </div>
          <div className="pipeline-list">
            {pipeline.map(({ number, title, stage }) => (
              <button key={title} onClick={() => openPortal("investor", t(title))} type="button">
                <span>{number}</span><strong>{t(title)}</strong><span className="pipeline-tag">{t(stage)}</span>
              </button>
            ))}
            <p className="pipeline-disclaimer">{t("pipeline_disclaimer")}</p>
          </div>
        </div>
      </section>

      <section className="engineering-section section">
        <div className="container engineering-layout">
          <div>
            <p className="section-kicker">{t("engineering_kicker")}</p>
            <h2>{t("engineering_title")}</h2>
            <p className="engineering-intro">{t("engineering_intro")}</p>
          </div>
          <div className="capability-grid">
            {capabilities.map((capability, index) => (
              <div key={capability}><span>{String(index + 1).padStart(2, "0")}</span><strong>{t(capability)}</strong></div>
            ))}
          </div>
        </div>
      </section>

      <section className="lifecycle-section section" id="lifecycle">
        <div className="container">
          <div className="section-heading">
            <div><p className="section-kicker">{t("lifecycle_kicker")}</p><h2>{t("lifecycle_title")}</h2></div>
            <p>{t("lifecycle_intro")}</p>
          </div>
          <div className="lifecycle-track">
            {lifecycleStages.map(({ stage, description }, index) => (
              <div key={stage}><span>{String(index + 1).padStart(2, "0")}</span><i /><strong>{t(stage)}</strong><p>{t(description)}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sectors-section section" id="sectors">
        <div className="container">
          <div className="section-heading">
            <div><p className="section-kicker">{t("sectors_kicker")}</p><h2>{t("sectors_title")}</h2></div>
            <p>{t("sectors_intro")}</p>
          </div>
          <div className="sector-chips">{sectors.map((sector) => <span key={sector}>{t(sector)}</span>)}</div>
        </div>
      </section>

      <section className="section contributor-feature">
        <div className="container contributor-feature-grid">
          <div>
            <p className="section-label">{t("module_experts")}</p>
            <h2>{t("home_registry_title")}</h2>
          </div>
          <div>
            <p>{t("home_registry_intro")}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/network/engineers/register">{t("registry_register")} <span>→</span></Link>
              <Link className="text-link" href="/network/engineers">{t("registry_title")} <span>↗</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="closing-section">
        <div className="container closing-layout">
          <div><p className="section-kicker light">{t("closing_kicker")}</p><h2>{t("closing_title")}</h2></div>
          <div className="closing-actions">
            <button className="button button-lime" onClick={() => openPortal("expert")} type="button">{t("join_expert")} <span>→</span></button>
            <button className="button button-outline" onClick={() => openPortal("organization")} type="button">{t("join_organization")} <span>→</span></button>
          </div>
        </div>
      </section>

      <PortalInquiryDialog portal={activePortal} onClose={() => setActivePortal(null)} t={t} />
    </>
  );
}

function PortalInquiryDialog({
  portal,
  onClose,
  t
}: {
  portal: ActivePortal | null;
  onClose: () => void;
  t: (key: string) => string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!portal) return;
    setSending(false);
    setSent(false);
    setFailed(false);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, [portal]);

  if (!portal) return null;

  const titleKey = `inquiry_title_${portal.type}`;
  const descriptionKey = `inquiry_desc_${portal.type}`;
  const roleDefault = portal.type === "expert" ? "expert"
    : portal.type === "investor" ? "investor"
    : portal.type === "partner" ? "institution" : "company";

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    if (!portal) return;
    event.preventDefault();
    setSending(true);
    setFailed(false);
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("portal", portal.type);
    data.set("_subject", portal.module ? `${t(titleKey)} — ${portal.module}` : t(titleKey));
    if (portal.module) data.set("platform_module", portal.module);

    try {
      const response = await fetch("https://formspree.io/f/xoewjzdw", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      });
      if (!response.ok) {
        setFailed(true);
        return;
      }
      setSent(true);
      form.reset();
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  function closeDialog() {
    dialogRef.current?.close();
    onClose();
  }

  return (
    <dialog
      aria-labelledby="portal-dialog-title"
      className="portal-dialog"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDialog();
      }}
      ref={dialogRef}
    >
      <div className="portal-dialog-inner">
        <button aria-label={t("close")} className="portal-dialog-close" onClick={closeDialog} type="button">×</button>
        <p className="app-kicker">{t("inquiry_kicker")}</p>
        <h2 id="portal-dialog-title">{t(portal.module ? "inquiry_title_module" : titleKey)}</h2>
        <p className="portal-dialog-intro">{t(portal.module ? "inquiry_desc_module" : descriptionKey)}</p>
        {sent ? (
          <div className="portal-status" role="status">
            <strong>{t("form_success_title")}</strong><p>{t("form_success_message")}</p>
            {portal.type === "expert" && <Link href="/network/engineers/register" onClick={closeDialog}>{t("registry_register")} →</Link>}
          </div>
        ) : (
          <form className="app-form" onSubmit={submitInquiry}>
            <input name="portal" type="hidden" value={portal.type} />
            {portal.module && <input name="platform_module" type="hidden" value={portal.module} />}
            <div className="app-form-grid">
              <label>{t("form_name")} *<input autoComplete="name" maxLength={120} name="name" required /></label>
              <label>{t("form_org")}<input autoComplete="organization" maxLength={180} name="organization" /></label>
              <label>{t("form_email")} *<input autoComplete="email" maxLength={254} name="email" required type="email" /></label>
              <label>{t("form_role")} *
                <select defaultValue={roleDefault} name="role" required>
                  <option value="investor">{t("role_investor")}</option>
                  <option value="expert">{t("role_expert")}</option>
                  <option value="company">{t("role_company")}</option>
                  <option value="institution">{t("role_institution")}</option>
                  <option value="other">{t("role_other")}</option>
                </select>
              </label>
              <label className="wide">{t("form_sector")}
                <select defaultValue="" name="sector">
                  <option value="">{t("sector_all")}</option>
                  {inquirySectors.map((sector) => <option key={sector} value={t(sector)}>{t(sector)}</option>)}
                </select>
              </label>
              <label className="wide">{t("form_message")} *
                <textarea maxLength={4000} minLength={10} name="message" required rows={4} />
              </label>
            </div>
            {failed && <p className="portal-status portal-error" role="alert">{t("form_error")}</p>}
            <button className="app-button" disabled={sending} type="submit">{sending ? t("form_sending") : t("form_submit")}</button>
          </form>
        )}
      </div>
    </dialog>
  );
}
