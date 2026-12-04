import Link from "next/link";

export default function TermsConditionsPage() {
  return (
    <section className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <header className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
            Terms & Conditions
          </h1>
          <p className="text-lg text-muted-foreground mt-4">
            Last updated: December 2024
          </p>
        </header>

        <div className="space-y-10">
          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              By accessing and using DoonSpa&apos;s website and booking services, you accept and
              agree to be bound by the terms and conditions of this agreement. If you do not
              agree to these terms, please do not use our services.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">2. Services Description</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              DoonSpa provides premium spa and wellness services including but not limited to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Massage therapies (Swedish, Aromatherapy, Hot Stone, etc.)</li>
              <li>Facial treatments and skincare services</li>
              <li>Body treatments (scrubs, wraps, steam)</li>
              <li>Online booking and appointment management</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Service availability, pricing, and durations are subject to change without notice.
              We reserve the right to modify or discontinue any service at any time.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">3. Booking and Appointments</h2>
            <h3 className="text-lg font-semibold text-foreground mb-3">Booking Process</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              All bookings are made through our online platform. A booking is confirmed only
              after successful payment of the booking amount (deposit). The remaining balance
              is payable at the spa after the service.
            </p>

            <h3 className="text-lg font-semibold text-foreground mb-3 mt-6">Booking Deposit</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A configurable deposit (default ₹1,000) is required at the time of booking to
              secure your appointment. This deposit is applied towards your total service cost.
            </p>

            <h3 className="text-lg font-semibold text-foreground mb-3 mt-6">Appointment Times</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Please arrive 10-15 minutes before your scheduled appointment. Late arrivals may
              result in a shortened treatment time to avoid impacting subsequent appointments.
              Full service charges will apply regardless of late arrival.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">4. Payment Terms</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              All payments are processed securely through Razorpay. We accept various payment
              methods including credit/debit cards, net banking, UPI, and wallets.
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Booking deposit is charged at the time of booking</li>
              <li>Remaining balance is payable at the spa after service completion</li>
              <li>All prices are in Indian Rupees (INR) and include applicable taxes</li>
              <li>Price changes will not affect confirmed bookings</li>
            </ul>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">5. Cancellation and Rescheduling</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We understand that plans can change. Our cancellation policy is as follows:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Cancellations or rescheduling more than 24 hours before appointment: Full refund of deposit</li>
              <li>Cancellations or rescheduling 2-24 hours before appointment: 50% of deposit refunded</li>
              <li>Cancellations less than 2 hours before appointment or no-show: Deposit forfeited</li>
              <li>Rescheduling is subject to availability</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              For detailed refund information, please see our <Link href="/refund" className="text-primary hover:underline">Refund & Cancellation Policy</Link>.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">6. Health and Safety</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For your safety and the safety of our therapists, please inform us of:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Any medical conditions, allergies, or injuries</li>
              <li>Pregnancy or recent surgeries</li>
              <li>Skin conditions or sensitivities</li>
              <li>Current medications that may affect treatment</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              We reserve the right to refuse or modify treatment based on health considerations.
              Consult your physician before booking if you have any health concerns.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">7. Conduct and Etiquette</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We strive to maintain a peaceful environment for all guests. Please observe:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Silence or low voices in common areas</li>
              <li>Mobile phones on silent mode</li>
              <li>Respect for other guests&apos; privacy and relaxation</li>
              <li>No outside food or beverages (except water)</li>
              <li>Appropriate attire for treatments</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              We reserve the right to refuse service to anyone who violates these guidelines
              or behaves inappropriately.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">8. Intellectual Property</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              All content on this website, including text, graphics, logos, images, and software,
              is the property of DoonSpa or its licensors and is protected by intellectual property
              laws. You may not reproduce, distribute, or create derivative works without our
              written permission.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">9. Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              To the maximum extent permitted by law, DoonSpa shall not be liable for any
              indirect, incidental, special, consequential, or punitive damages arising from
              your use of our services. Our total liability shall not exceed the amount paid
              by you for the specific service giving rise to the claim.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">10. Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              These terms shall be governed by and construed in accordance with the laws of
              India. Any disputes shall be subject to the exclusive jurisdiction of the courts
              in Dehradun, Uttarakhand.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">11. Changes to Terms</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We reserve the right to modify these terms at any time. Changes will be effective
              immediately upon posting to this page. Your continued use of our services after
              any changes constitutes acceptance of the new terms.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">12. Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you have any questions about these Terms & Conditions, please contact us:
            </p>
            <address className="text-muted-foreground not-italic space-y-2">
              <p>Email: <a href="mailto:legal@doonspa.com" className="text-primary hover:underline">legal@doonspa.com</a></p>
              <p>Phone: <a href="tel:+919876543210" className="text-primary hover:underline">+91 98765 43210</a></p>
              <p>Address: DoonSpa Wellness Center, 123 Spa Street, Dehradun, Uttarakhand 248001</p>
            </address>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/" className="btn-spa-secondary px-8 py-3 rounded-xl font-medium inline-block">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}