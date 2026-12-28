const sections = [
  ["1. Verantwortlicher", "Mustafa Naibi — AFGI (Afghanistan Global Initiative), Waltramstraße 1, 81547 München, Deutschland. E-Mail: info@afgiglobal.org"],
  ["2. Hosting & Datenbank", "Diese Website wird über Vercel Inc. gehostet. Nutzerprofile, Projektdaten und Unterzeichnungen der Charta 2040 werden über Supabase auf europäischen Servern (Frankfurt am Main, EU) gemäß Art. 6 Abs. 1 lit. a und b DSGVO gespeichert."],
  ["3. Expertennetzwerk, Charta 2040 & KI-Funktionen", "Registrierungsdaten im Expertennetzwerk sowie Einträge der Charta 2040 (Name, Fachgebiet, Land) werden erst nach Einwilligung und Prüfung veröffentlicht. Eingaben im AI Copilot werden zur Antwortgenerierung an die Google Gemini API übermittelt. Bitte geben Sie dort keine sensiblen Daten ein."],
  ["4. Ihre Rechte", "Sie haben das Recht auf Auskunft, Berichtigung, Einschränkung und Löschung Ihrer Daten sowie auf Widerruf Ihrer Einwilligung unter info@afgiglobal.org."],
  ["5. Anmeldung und Cookies", "Für die Anmeldung werden technisch notwendige Cookies gesetzt (§ 25 Abs. 2 TDDDG)."],
  ["6. Kartendienste", "Die Kartenansicht (Digital Twin) lädt Inhalte von externen Anbietern (u. a. OpenFreeMap, Amazon Web Services, Esri). Dabei wird Ihre IP-Adresse an diese Anbieter übermittelt."],
  ["7. Drittländer und Speicherdauer", "Bei der Nutzung von Vercel, Google und anderen Anbietern können Daten in die USA übermittelt werden. Personenbezogene Daten werden gelöscht, wenn sie nicht mehr benötigt werden oder Sie die Löschung verlangen, sofern keine gesetzlichen Pflichten entgegenstehen."],
  ["8. Beschwerderecht", "Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren, z. B. beim Bayerischen Landesamt für Datenschutzaufsicht (BayLDA) in Ansbach."],
];

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16 space-y-6">
      <h1 className="text-3xl font-bold">Datenschutzerklärung</h1>
      <p className="text-neutral-400">Informationen zur Verarbeitung personenbezogener Daten gemäß Art. 13 DSGVO</p>
      {sections.map(([title, text]) => (
        <section key={title} className="space-y-2">
          <h2 className="text-xl font-semibold">{title}</h2>
          <p>{text}</p>
        </section>
      ))}
    </main>
  );
}
