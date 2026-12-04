import Link from "next/link";

export default function HomePage() {
  return (
    <section className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <header className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
            DoonSpa
          </h1>
          <p className="text-lg text-muted-foreground mt-4">
            Premium spa booking experience
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <Link
              href="/services"
              className="spa-card p-6 hover:transform hover:translate-y-2 hover:box-shadow-lg transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Explore Services
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Discover our premium spa treatments and therapies
              </p>
            </Link>
          </div>

          <div>
            <Link
              href="/about"
              className="spa-card p-6 hover:transform hover:translate-y-2 hover:box-shadow-lg transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-foreground mb-4">
                About Us
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Learn about our spa&apos;s story and philosophy
              </p>
            </Link>
          </div>

          <div>
            <Link
              href="/contact"
              className="spa-card p-6 hover:transform hover:translate-y-2 hover:box-shadow-lg transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Contact Us
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Get in touch with our team
              </p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}