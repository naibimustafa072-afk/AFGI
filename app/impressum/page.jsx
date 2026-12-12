export default function ImpressumPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-24 space-y-6">
      <h1 className="text-3xl font-bold">Impressum</h1>
      <p className="text-sm text-neutral-500">
        Nicht-kommerzielle Bildungs- und Forschungsinitiative (Non-Commercial Initiative)
      </p>
      
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">AFGI — Afghanistan Global Initiative</h2>
        <p>Initiative & Koordination:</p>
        <p>
          Mustafa Naibi<br />
          München, Deutschland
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
          Diese Plattform dient ausschließlich der internationalen wissenschaftlichen, 
          technologischen und entwicklungspolitischen Vernetzung. Es werden keine 
          kommerziellen Dienstleistungen angeboten.
        </p>
      </section>
    </main>
  );
}
