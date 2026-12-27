import type { Metadata } from "next";
import { LanguageProvider } from "@/components/language-provider";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import "leaflet/dist/leaflet.css";
import "./app.css";
import "../styles.css";

export const metadata: Metadata = {
  title: "AFGI — Afghanistan Global Infrastructure & Railway Hub",
  description: "An independent global collaboration hub for infrastructure, engineering, research, and sustainable development in Afghanistan.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://afgiglobal.org")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <LanguageProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}

