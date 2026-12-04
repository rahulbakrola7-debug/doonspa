import Link from "next/link";

export default function RefundCancellationPage() {
  return (
    <section className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <header className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
            Refund & Cancellation Policy
          </h1>
          <p className="text-lg text-muted-foreground mt-4">
            Last updated: December 2024
          </p>
        </header>

        <div className="space-y-10">
          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">1. Overview</h2>
            <p className="text-muted-foreground leading-relaxed">
              At DoonSpa, we understand that circumstances may require you to cancel or
              reschedule your appointment. This policy outlines the terms and conditions
              for cancellations, rescheduling, and refunds to ensure fairness for both
              our guests and our therapists.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">2. Booking Deposit</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A booking deposit is required to secure all appointments. The default deposit
              amount is <strong>₹1,000</strong> (configurable by admin) per service booked.
              This deposit is applied towards your total service cost.
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>The deposit is charged at the time of booking confirmation</li>
              <li>The deposit is non-transferable to another person</li>
              <li>The deposit is applied as a credit towards your final bill</li>
            </ul>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">3. Cancellation Policy</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Refund eligibility depends on when you cancel relative to your appointment time:
            </p>

            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-muted/30">
                    <th className="text-left p-3 font-semibold text-foreground">Time Before Appointment</th>
                    <th className="text-left p-3 font-semibold text-foreground">Refund Amount</th>
                    <th className="text-left p-3 font-semibold text-foreground">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-muted/30">
                    <td className="p-3">More than 24 hours</td>
                    <td className="p-3 text-primary font-medium">100% of deposit</td>
                    <td className="p-3 text-muted-foreground">Full refund to original payment method</td>
                  </tr>
                  <tr className="border-b border-muted/30">
                    <td className="p-3">2 to 24 hours</td>
                    <td className="p-3 text-warning font-medium">50% of deposit</td>
                    <td className="p-3 text-muted-foreground">Partial refund to original payment method</td>
                  </tr>
                  <tr className="border-b border-muted/30">
                    <td className="p-3">Less than 2 hours / No-show</td>
                    <td className="p-3 text-red-600 font-medium">0% (Deposit forfeited)</td>
                    <td className="p-3 text-muted-foreground">No refund; deposit covers therapist time</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              <strong>Note:</strong> Time is calculated based on the appointment start time in
              Indian Standard Time (IST).
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">4. Rescheduling Policy</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You may reschedule your appointment subject to availability:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li><strong>More than 24 hours before:</strong> Free rescheduling, deposit transferred to new appointment</li>
              <li><strong>2 to 24 hours before:</strong> One-time rescheduling allowed with 50% deposit retention; new deposit required for new slot</li>
              <li><strong>Less than 2 hours before:</strong> Treated as cancellation; deposit forfeited</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Rescheduled appointments are subject to the same cancellation policy based on
              the new appointment time.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">5. How to Cancel or Reschedule</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You can cancel or reschedule through any of these methods:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li><strong>Online:</strong> Log in to your account at <Link href="/my-bookings" className="text-primary hover:underline">My Bookings</Link></li>
              <li><strong>Phone:</strong> Call us at <a href="tel:+919876543210" className="text-primary hover:underline">+91 98765 43210</a></li>
              <li><strong>Email:</strong> Write to <a href="mailto:bookings@doonspa.com" className="text-primary hover:underline">bookings@doonspa.com</a></li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Please have your booking reference number ready. Cancellations are processed
              based on the timestamp of your request.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">6. Refund Process</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Approved refunds are processed as follows:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li><strong>Payment Method:</strong> Refunded to the original payment method (Razorpay)</li>
              <li><strong>Timeline:</strong> 5-10 business days for the refund to appear in your account</li>
              <li><strong>Notification:</strong> You will receive an email confirmation when the refund is initiated</li>
              <li><strong>Bank Processing:</strong> Additional time may be required by your bank/card issuer</li>
            </ul>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">7. Exceptions and Special Circumstances</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may consider exceptions to this policy in the following cases:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li><strong>Medical Emergency:</strong> With valid documentation, full refund may be granted</li>
              <li><strong>Spa Closure:</strong> If we must close unexpectedly, full refund or rescheduling offered</li>
              <li><strong>Therapist Unavailability:</strong> If your assigned therapist is unavailable, we will offer rescheduling or full refund</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Exception requests must be made within 48 hours of the appointment time and
              require management approval.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">8. Gift Cards and Packages</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Gift Cards:</strong> Non-refundable, but transferable. Valid for 12 months from purchase.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Prepaid Packages:</strong> Refundable on a pro-rata basis for unused services,
              minus a 10% administration fee. Package validity cannot be extended.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">9. Dispute Resolution</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you disagree with a refund decision, you may:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
              <li>Request a review by emailing <a href="mailto:refunds@doonspa.com" className="text-primary hover:underline">refunds@doonspa.com</a></li>
              <li>Escalate to management within 7 days of the decision</li>
              <li>Final decision will be communicated within 10 business days</li>
            </ol>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">10. Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For any questions about this Refund & Cancellation Policy, please contact us:
            </p>
            <address className="text-muted-foreground not-italic space-y-2">
              <p>Email: <a href="mailto:refunds@doonspa.com" className="text-primary hover:underline">refunds@doonspa.com</a></p>
              <p>Phone: <a href="tel:+919876543210" className="text-primary hover:underline">+91 98765 43210</a></p>
              <p>Address: DoonSpa Wellness Center, 123 Spa Street, Dehradun, Uttarakhand 248001</p>
            </address>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Office hours: Monday - Saturday, 9:00 AM - 8:00 PM
            </p>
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