"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage, LanguageSwitcher } from "@/components/language-provider";
import { sovereignCopy } from "@/lib/sovereign-suite";

export function SiteHeader() {
  const { t, locale } = useLanguage();
  const copy = sovereignCopy[locale];
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header" id="top">
      <nav className="nav container" aria-label={t("primary_navigation")}>
        <Link className="brand" href="/" aria-label={t("brand_home")}>
          <span className="brand-mark" aria-hidden="true">AF</span>
          <span className="brand-copy">
            <strong>AFGI</strong>
            <small>{t("brand_descriptor")}</small>
          </span>
        </Link>
        <div className={`nav-links${menuOpen ? " is-open" : ""}`}>
          <Link href="/#platform" onClick={() => setMenuOpen(false)}>{t("nav_platform")}</Link>
          <Link href="/digital-twin" onClick={() => setMenuOpen(false)}>{copy.navTwin}</Link>
          <Link href="/ai-copilot" onClick={() => setMenuOpen(false)}>{copy.navCopilot}</Link>
          <Link href="/master-plan" onClick={() => setMenuOpen(false)}>{t("nav_master_plan")}</Link>
          <Link href="/network/engineers" onClick={() => setMenuOpen(false)}>{t("module_experts")}</Link>
          <Link href="/#projects" onClick={() => setMenuOpen(false)}>{t("nav_projects")}</Link>
          <Link href="/#sectors" onClick={() => setMenuOpen(false)}>{t("nav_sectors")}</Link>
          <Link href="/charter" onClick={() => setMenuOpen(false)}>{t("nav_charter")}</Link>
          <Link href="/network/partners" onClick={() => setMenuOpen(false)}>{t("nav_partners")}</Link>
          <Link href="/innovation" onClick={() => setMenuOpen(false)}>{t("nav_innovation")}</Link>
          <Link href="/manifesto" onClick={() => setMenuOpen(false)}>{t("home_manifesto_title")}</Link>
          <Link className="nav-cta" href="/network/engineers/register" onClick={() => setMenuOpen(false)}>
            {t("join_expert")}
          </Link>
        </div>
        <div className="nav-actions">
          <LanguageSwitcher />
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t("menu_close") : t("menu_open")}
            className="menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const { t, locale } = useLanguage();
  const copy = sovereignCopy[locale];

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-block">
          <Link className="brand footer-brand" href="/">
            <span className="brand-mark" aria-hidden="true">AF</span>
            <span className="brand-copy"><strong>AFGI</strong><small>{t("brand_descriptor")}</small></span>
          </Link>
          <p>{t("footer_summary")}</p>
        </div>
        <div className="footer-contact">
          <p className="footer-label">{t("coordination_hub")}</p>
          <strong>{t("munich_germany")}</strong>
          <a href="mailto:info@afgiglobal.org">info@afgiglobal.org</a>
        </div>
        <div className="footer-quick-links">
          <p className="footer-label">{t("quick_links")}</p>
          <Link href="/manifesto">{t("manifesto_title")}</Link>
          <Link href="/network/engineers">{t("module_experts")}</Link>
          <Link href="/network/partners">{t("nav_partners")}</Link>
          <Link href="/digital-twin">{copy.navTwin}</Link>
          <Link href="/ai-copilot">{copy.navCopilot}</Link>
          <Link href="/charter">{t("nav_charter")}</Link>
          <Link href="/innovation">{t("nav_innovation")}</Link>
          <Link href="/academy">{t("nav_academy")}</Link>
          <Link href="/observatory">{t("nav_observatory")}</Link>
          <Link href="/press">{t("nav_press")}</Link>
          </div>
      </div>
      <div className="container footer-bottom" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px", paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.12)" }}>
        <p>{t("footer_disclaimer")}</p>
        <div style={{ display: "flex", gap: "20px", fontWeight: 600 }}>
          <Link href="/impressum" style={{ color: "#d4af37", textDecoration: "underline" }}>
            Impressum
          </Link>
          <Link href="/privacy" style={{ color: "#d4af37", textDecoration: "underline" }}>
            Privacy / Datenschutz
          </Link>
        </div>
        <p>© {new Date().getFullYear()} AFGI</p>
      </div>
    </footer>
  );
}
