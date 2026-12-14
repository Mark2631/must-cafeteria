import Link from 'next/link'

export const metadata = {
  title: 'Privacy Notice | MUST Cafeteria Demo',
  description: 'Privacy information for the MUST Cafeteria demonstration prototype.',
}

export default function PrivacyPage() {
  return (
    <main className="legal-shell">
      <Link className="legal-back" href="/">← Back to MUST Cafeteria</Link>
      <span className="section-kicker">DEMONSTRATION PROTOTYPE</span>
      <h1>Privacy notice</h1>
      <p className="legal-intro">This notice explains how the current MUST Cafeteria demonstration handles information entered while testing the prototype.</p>
      <div className="legal-alert"><strong>Important:</strong> This is a student-built prototype, not an approved privacy notice for an operational Meru University service. The application is not connected to a live university database, account system, payment gateway or M-Pesa service.</div>
      <h2>1. Who is responsible?</h2>
      <p>This prototype is being developed for demonstration and evaluation. It has not been formally adopted by Meru University of Science and Technology. The university has not been represented as the operator or data controller of this demo.</p>
      <h2>2. Information used in this demo</h2>
      <p>When testing the ordering flow, you may enter an order name and an optional phone number. The prototype also creates sample order records, menu preferences, demo wallet balances and transaction entries.</p>
      <h2>3. Where is the information stored?</h2>
      <p>The demo stores this information in local browser storage on the device and browser where it is being used. The current demo does not send these records to a university server or a connected payment provider. Anyone with access to the same browser profile may be able to view the saved demo information.</p>
      <h2>4. External content</h2>
      <p>Food photographs are loaded from Wikimedia Commons. When a photo is requested, your browser connects to Wikimedia and may share ordinary connection metadata such as your IP address and browser information with that host. The demo does not send order records or wallet entries to Wikimedia. The prototype does not currently load remote font files.</p>
      <h2>5. Please do not enter sensitive information</h2>
      <p>Use test names and non-personal sample details. Do not enter passwords, student registration numbers, identification numbers, real payment credentials, health information or other sensitive personal data.</p>
      <h2>6. Demo wallet and payment records</h2>
      <p>Wallet credits are simulated test values with no cash value. Top-ups do not charge a card, bank account or M-Pesa account. The M-Pesa option only creates a local simulated payment record. No STK Push is sent and no real payment is made.</p>
      <h2>7. Retention and clearing demo information</h2>
      <p>Records remain in the browser until they are cleared, browser data is removed or the prototype is reset. Use the “Reset demo” control in the Wallet or Management area to clear demo orders, wallet activity, cart contents and menu changes from this browser.</p>
      <h2>8. Production data protection requirements</h2>
      <p>Before any real deployment, the responsible institution and service provider must define the data controller and processor roles, lawful purposes and bases for processing, required notices and consent mechanisms, retention periods, security controls, access rights, processor agreements, breach handling and any required Data Protection Impact Assessment or ODPC registration. Children's data, if ever processed, requires additional safeguards and appropriate parental or guardian involvement.</p>
      <h2>9. Your choices</h2>
      <p>You can avoid entering personal information, close the page, or reset the demo data stored in this browser. Do not treat this prototype notice as a substitute for a formal university privacy notice or legal advice.</p>
      <h2>10. Contact</h2>
      <p>For questions about the university itself, use the official <a href="https://www.must.ac.ke/contacts/" target="_blank" rel="noreferrer">MUST contacts page</a>. This prototype does not operate an official university support desk.</p>
      <p className="legal-updated">Prototype notice · December 2026</p>
    </main>
  )
}
