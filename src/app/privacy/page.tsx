import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <section className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <header className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-lg text-muted-foreground mt-4">
            Last updated: December 2024
          </p>
        </header>

        <div className="space-y-10">
          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">1. Introduction</h2>
            <p className="text-muted-foreground leading-relaxed">
              Welcome to DoonSpa. We are committed to protecting your personal information
              and your right to privacy. This Privacy Policy explains how we collect, use,
              disclose, and safeguard your information when you visit our website and use
              our booking services.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">2. Information We Collect</h2>
            <h3 className="text-lg font-semibold text-foreground mb-3">Personal Information</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may collect the following personal information when you create an account,
              book an appointment, or contact us:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Full name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Date of birth / Age</li>
              <li>Booking history and preferences</li>
            </ul>

            <h3 className="text-lg font-semibold text-foreground mb-3 mt-6">Payment Information</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              When you make a payment, we use Razorpay as our payment processor. We do not
              store your full payment card details on our servers. Razorpay processes
              payments securely and complies with PCI-DSS standards.
            </p>

            <h3 className="text-lg font-semibold text-foreground mb-3 mt-6">Usage Data</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We automatically collect certain information when you visit our website,
              including your IP address, browser type, pages visited, and time spent on pages.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">3. How We Use Your Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We use the information we collect for the following purposes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>To provide and manage our spa booking services</li>
              <li>To process payments and send booking confirmations</li>
              <li>To communicate with you about your appointments</li>
              <li>To send promotional emails (with your consent)</li>
              <li>To improve our website and services</li>
              <li>To comply with legal obligations</li>
            </ul>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">4. Information Sharing</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We do not sell your personal information. We may share your information with:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li><strong>Service Providers:</strong> Razorpay for payment processing, email service providers for communications</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
            </ul>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">5. Data Security</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We implement appropriate technical and organizational security measures to protect
              your personal information against unauthorized access, alteration, disclosure, or
              destruction. However, no method of transmission over the Internet or electronic
              storage is 100% secure.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">6. Your Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You have the following rights regarding your personal information:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Right to access your personal information</li>
              <li>Right to rectify inaccurate information</li>
              <li>Right to request deletion of your data</li>
              <li>Right to restrict processing</li>
              <li>Right to data portability</li>
              <li>Right to object to processing</li>
              <li>Right to withdraw consent at any time</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              To exercise these rights, please contact us at <a href="mailto:privacy@doonspa.com" className="text-primary hover:underline">privacy@doonspa.com</a>.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">7. Cookies and Tracking</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We use cookies and similar tracking technologies to track activity on our website
              and hold certain information. You can instruct your browser to refuse all cookies
              or to indicate when a cookie is being sent.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">8. Children&apos;s Privacy</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our services are not intended for children under 18. We do not knowingly collect
              personal information from children under 18. If you are a parent or guardian and
              you are aware that your child has provided us with personal information, please
              contact us.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">9. Changes to This Policy</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may update this Privacy Policy from time to time. We will notify you of any
              changes by posting the new Privacy Policy on this page and updating the &ldquo;Last
              updated&rdquo; date at the top.
            </p>
          </div>

          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">10. Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <address className="text-muted-foreground not-italic space-y-2">
              <p>Email: <a href="mailto:privacy@doonspa.com" className="text-primary hover:underline">privacy@doonspa.com</a></p>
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