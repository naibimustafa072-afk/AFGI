import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum — AFGI Global",
  robots: { index: false, follow: false },
};

export default function ImpressumPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16 space-y-6">
      <h1 className="text-3xl font-bold">Impressum</h1>
      <p className="text-neutral-400">
        Angaben gemäß § 5 DDG — Nicht-kommerzielle Bildungs- und Forschungsinitiative (Non-Commercial Initiative)
      </p>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Verantwortlicher Betreiber</h2>
        <p>
          AFGI – Afghanistan Global Initiative<br />
          Mustafa Naibi<br />
          Waltramstraße 1<br />
          81547 München, Deutschland
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Kontakt</h2>
        <p>
          E-Mail: info@afgiglobal.org<br />
          Website: https://afgiglobal.org
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <p>
          Mustafa Naibi<br />
          Waltramstraße 1<br />
          81547 München, Deutschland
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Haftungsausschluss & Hinweis zum Projektstatus</h2>
        <p>
          Diese Plattform dient ausschließlich der internationalen wissenschaftlichen, technologischen und entwicklungspolitischen Vernetzung. Es werden keine kommerziellen Dienstleistungen angeboten. Alle dargestellten Infrastrukturkonzepte und Projektmodelle (Vision 2040) befinden sich in der konzeptionellen Machbarkeitsphase und stellen keine verbindlichen Finanz- oder Investitionszusagen dar.
        </p>
      </section>
    </main>
  );
}
