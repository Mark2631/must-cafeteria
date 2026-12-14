import Link from 'next/link'

export const metadata = {
  title: 'Terms & Conditions | MUST Cafeteria Demo',
  description: 'Terms for using the MUST Cafeteria demonstration prototype.',
}

export default function TermsPage() {
  return (
    <main className="legal-shell">
      <Link className="legal-back" href="/">← Back to MUST Cafeteria</Link>
      <span className="section-kicker">DEMONSTRATION PROTOTYPE</span>
      <h1>Terms & conditions</h1>
      <p className="legal-intro">These terms apply to use of the current MUST Cafeteria demonstration. They do not create a contract with Meru University of Science and Technology.</p>
      <div className="legal-alert"><strong>Not an official service:</strong> This is a student-built prototype for demonstration and feedback. It has not been approved for live university operations. The university name and emblem are shown for contextual demonstration only and must not be taken as confirmation of university endorsement.</div>
      <h2>1. Demonstration use only</h2>
      <p>The application is provided to demonstrate a possible digital campus catering workflow. It is not a live ordering channel and no order placed here will be sent to a university cafeteria or kitchen.</p>
      <h2>2. Menu items, prices and service points</h2>
      <p>Menu names, descriptions, prices, availability, meal sessions and collection points are sample data for testing. They are not confirmed university menu details or official prices. The university's Catering Services must approve all operational information before a live launch.</p>
      <h2>3. Demo wallet</h2>
      <p>The wallet contains simulated credits for testing checkout. Demo credits have no monetary value, are not deposits or e-money, cannot be transferred, refunded, withdrawn or redeemed, and are not backed by a bank or payment provider.</p>
      <h2>4. M-Pesa simulation</h2>
      <p>The M-Pesa option is a local demonstration only. It does not connect to Safaricom Daraja, initiate an STK Push, receive payment confirmations or move money. Do not enter an M-Pesa PIN or payment credentials.</p>
      <h2>5. Orders and collection</h2>
      <p>Orders are stored only in the browser used for the demonstration. Order codes and status updates are test records. No meal will be prepared or reserved as a result of using this prototype.</p>
      <h2>6. Acceptable use</h2>
      <p>Use the prototype only for evaluation, feedback and testing. Do not attempt to interfere with the service, submit unlawful content, or enter another person's personal information without authority.</p>
      <h2>7. Privacy</h2>
      <p>Information about local browser storage and demo records is provided in the <Link href="/privacy">Privacy Notice</Link>. Please use sample data rather than real or sensitive personal information.</p>
      <h2>8. Intellectual property and branding</h2>
      <p>The prototype's code and original interface elements remain subject to their respective ownership and licensing arrangements. The university's name and emblem belong to the university and are not claimed as the developer's intellectual property. Further use of university branding in a public or operational service requires appropriate authorisation.</p>
      <h2>9. Availability and changes</h2>
      <p>The prototype may be changed, reset or unavailable during development. Demo data may be lost when browser storage is cleared or the application is updated.</p>
      <h2>10. No warranty or live-service commitment</h2>
      <p>The prototype is supplied as-is for evaluation. It does not guarantee food availability, service hours, prices, payment processing or order fulfilment.</p>
      <p className="legal-updated">Prototype terms · December 2026</p>
    </main>
  )
}
