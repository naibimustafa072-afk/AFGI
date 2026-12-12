export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-24 space-y-6">
      <h1 className="text-3xl font-bold">Datenschutzerklärung & Privacy Policy</h1>
      
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">1. Verantwortlicher (Data Controller)</h2>
        <p>
          Mustafa Naibi — AFGI (Afghanistan Global Initiative)<br />
          München, Deutschland | E-Mail: info@afgiglobal.org
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">2. Hosting & Datenbank (Vercel & Supabase)</h2>
        <p>
          Diese Website wird über Vercel Inc. gehostet. Nutzerprofile und Projektdaten werden über 
          Supabase auf Servern innerhalb der Europäischen Union (Frankfurt am Main, eu-central-1) 
          gemäß Art. 6 Abs. 1 DSGVO gespeichert.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">3. Expertennetzwerk & KI-Funktionen</h2>
        <p>
          Registrierungsdaten im Expertennetzwerk werden erst nach manueller Prüfung veröffentlicht. 
          Anfragen im AI Copilot werden zur Antwortgenerierung an die Google Gemini API übermittelt.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">4. Ihre Rechte (DSGVO / GDPR)</h2>
        <p>
          Sie haben jederzeit das Recht auf Auskunft, Berichtigung und Löschung Ihrer gespeicherten 
          Daten unter info@afgiglobal.org.
        </p>
      </section>
    </main>
  );
}
