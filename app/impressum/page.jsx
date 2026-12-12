export default function ImpressumPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-24 space-y-6">
      <h1 className="text-3xl font-bold">Impressum</h1>
      <p className="text-sm text-neutral-500">Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz)</p>
      
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">AFGI — Afghanistan Global Initiative</h2>
        <p>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV:</p>
        <p>
          Mustafa Naibi<br />
          [Straße und Hausnummer in München]<br />
          [PLZ] München, Deutschland
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Kontakt</h2>
        <p>E-Mail: info@afgiglobal.org</p>
        <p>Website: https://afgiglobal.org</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Haftungsausschluss</h2>
        <p>
          Die Inhalte dieser Plattform dienen der internationalen wissenschaftlichen, technologischen 
          und entwicklungspolitischen Zusammenarbeit. Trotz sorgfältiger inhaltlicher Kontrolle 
          übernehmen wir keine Haftung für die Inhalte externer Links.
        </p>
      </section>
    </main>
  );
}
