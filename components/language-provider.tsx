"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { translate } from "@/lib/i18n";
import { localeCodes, type Locale } from "@/lib/translations";
import { sovereignCopy } from "@/lib/sovereign-suite";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children, initialLocale = "en" }: { children: ReactNode; initialLocale?: Locale }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const pathname = usePathname();

  function setLocale(nextLocale: Locale) {
    setLocaleState(nextLocale);
    try {
      window.localStorage.setItem("afgi-locale", nextLocale);
    } catch (error) {
      console.warn("Could not save the AFGI language preference.", error);
    }
  }

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "fa-AF" || locale === "ps" || locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  useEffect(() => {
    try {
      const savedLocale = window.localStorage.getItem("afgi-locale");
      if (savedLocale && localeCodes.includes(savedLocale as Locale)) setLocale(savedLocale as Locale);
    } catch (error) {
      console.warn("Could not restore the saved AFGI language preference.", error);
    }
  }, []);

  useEffect(() => {
    if (pathname === "/digital-twin" || pathname === "/ai-copilot") {
      const copy = sovereignCopy[locale];
      const title = pathname === "/digital-twin" ? copy.twinTitle : copy.copilotTitle;
      const description = pathname === "/digital-twin" ? copy.twinIntro : copy.copilotIntro;
      document.title = `${title} | AFGI`;
      document.querySelector('meta[name="description"]')?.setAttribute("content", description);
      return;
    }
    const routeKeys: Record<string, [string, string]> = {
      "/": ["page_title", "page_description"],
      "/manifesto": ["manifesto_title", "manifesto_page_intro"],
      "/network/engineers": ["registry_title", "registry_intro"],
      "/network/engineers/register": ["register_title", "register_intro"],
      "/auth/login": ["login_title", "login_intro"],
      "/admin": ["admin_title", "admin_intro"],
      "/charter": ["charter_title", "charter_intro"],
      "/innovation": ["innovation_title", "innovation_intro"],
      "/academy": ["academy_title", "academy_intro"],
      "/observatory": ["observatory_title", "observatory_intro"],
      "/press": ["press_title", "press_intro"],
      "/network/partners": ["partner_directory_title", "partner_directory_intro"]
    };
    const keyPair = routeKeys[pathname] ??
      (pathname.startsWith("/member/") ? ["verified_contributor", "home_registry_intro"] :
        pathname.startsWith("/charter/") ? ["certificate_title", "certificate_intro"] :
          ["page_title", "page_description"]);
    document.title = translate(locale, keyPair[0]);
    document.querySelector('meta[name="description"]')?.setAttribute("content", translate(locale, keyPair[1]));
  }, [locale, pathname]);

  const value = useMemo(
    () => ({ locale, setLocale, t: (key: string) => translate(locale, key) }),
    [locale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider.");
  return context;
}

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <details className="global-language">
      <summary aria-label={t("language_label")} title={t("language_label")}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18M5.5 6.5h13M5.5 17.5h13" /></svg>
        <span>{locale.toUpperCase()}</span>
      </summary>
      <div aria-label={t("language_label")} className="global-language-menu" role="group">
        {localeCodes.map((language) => (
          <button
            aria-pressed={locale === language}
            className={locale === language ? "is-selected" : ""}
            key={language}
            onClick={(event) => {
              setLocale(language);
              const details = event.currentTarget.closest("details");
              if (details) details.open = false;
            }}
            type="button"
          >
            <span>{language.toUpperCase()}</span>
            <span lang={language} dir={language === "fa-AF" || language === "ps" || language === "ar" ? "rtl" : "ltr"}>{t(`language_${language}`)}</span>
          </button>
        ))}
      </div>
    </details>
  );
}
