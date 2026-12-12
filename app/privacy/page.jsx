export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16 space-y-6">
      <h1 className="text-3xl font-bold">Datenschutzerklärung & Privacy Policy</h1>
      <p className="text-neutral-400">
        Informationen zur Verarbeitung personenbezogener Daten gemäß Art. 13 DSGVO (GDPR)
      </p>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">1. Verantwortlicher (Data Controller)</h2>
        <p>
          Mustafa Naibi — AFGI (Afghanistan Global Initiative)<br />
          Waltramstraße 1, 81547 München, Deutschland<br />
          E-Mail: info@afgiglobal.org
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">2. Hosting & Datenbank (Vercel & Supabase)</h2>
        <p>
          Diese Website wird über Vercel Inc. gehostet. Nutzerprofile, Projektdaten und Unterzeichnungen der Charta 2040 werden über Supabase auf europäischen Servern (Frankfurt am Main, EU) gemäß Art. 6 Abs. 1 lit. a und b DSGVO sicher gespeichert.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">3. Expertennetzwerk, Charta 2040 & KI-Funktionen</h2>
        <p>
          Registrierungsdaten im Expertennetzwerk sowie Einträge der offenen Charta 2040 (Name, Fachgebiet, Land) werden erst nach aktiver Einwilligung und Prüfung veröffentlicht. Eingaben im AI Copilot werden zur Antwortgenerierung an die Google Gemini API übermittelt; bitte geben Sie im Chat keine sensiblen personenbezogenen Daten ein.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">4. Ihre Rechte (DSGVO / GDPR)</h2>
        <p>
          Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Einschränkung sowie Löschung Ihrer gespeicherten Daten sowie das Recht auf Widerruf Ihrer Einwilligung unter info@afgiglobal.org.
        </p>
      </section>
    </main>
  );
}
