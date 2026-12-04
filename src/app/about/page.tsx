import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="relative mb-16">
          <div className="aspect-[16/9] md:aspect-[2/1] rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80"
              alt="DoonSpa Interior"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 p-8 spa-card max-w-md">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-foreground text-xl">9+ Years Experience</h4>
                <p className="text-sm text-muted-foreground">Serving since 2015</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-16">
          {/* Our Story */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
                Our Story
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6">
                A Sanctuary for Your Senses
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Founded in 2015, DoonSpa was born from a simple vision: to create a haven where
                the stresses of modern life dissolve into pure relaxation. Nestled in the heart of
                Dehradun, our spa combines ancient wellness traditions with modern therapeutic techniques.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Every treatment is thoughtfully designed by our expert therapists using premium
                organic products. From the moment you step through our doors, you&apos;ll experience
                the perfect blend of luxury, tranquility, and personalized care.
              </p>
              <Link href="/services" className="btn-spa-primary px-6 py-3 rounded-xl font-medium inline-block">
                Explore Our Services
              </Link>
            </div>
            <div className="space-y-6">
              <div className="spa-card p-6">
                <h3 className="text-xl font-bold text-foreground mb-4">
                  Our Philosophy
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  We believe that true wellness comes from a holistic approach to
                  self-care. Every treatment at DoonSpa is designed to address not
                  just the symptoms, but the root cause of stress and tension,
                  promoting lasting wellness and balance.
                </p>
              </div>

              <div className="spa-card p-6">
                <h3 className="text-xl font-bold text-foreground mb-4">
                Our Commitment
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  From the quality of our oils to the expertise of our therapists,
                  we maintain the highest standards of excellence in everything
                  we do.
                </p>
              </div>
            </div>
          </div>

          {/* Our Values */}
          <div>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
                Our Values
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  ),
                  title: "Excellence",
                  description: "We pursue excellence in every treatment, product, and interaction."
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  ),
                  title: "Care",
                  description: "Your wellbeing is at the center of every decision we make."
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  ),
                  title: "Integrity",
                  description: "We operate with honesty, transparency, and ethical practices."
                },
              ].map((value, index) => (
                <div key={index} className="spa-card p-8 text-center hover:transform hover:-translate-y-2 transition-all duration-500">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Our Team */}
          <div>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
                Meet Our Team
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Certified professionals dedicated to your wellness
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Dr. Priya Sharma", role: "Lead Therapist", specialty: "Ayurvedic & Swedish Massage", experience: "12 years" },
                { name: "Anita Verma", role: "Senior Therapist", specialty: "Aromatherapy & Hot Stone", experience: "8 years" },
                { name: "Rohit Singh", role: "Therapist", specialty: "Deep Tissue & Sports Massage", experience: "6 years" },
                { name: "Meera Patel", role: "Therapist", specialty: "Facial & Body Treatments", experience: "5 years" },
              ].map((member, index) => (
                <div key={index} className="spa-card p-6 text-center">
                  <div className="w-24 h-24 rounded-full bg-muted/50 mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-12 h-12 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-foreground">{member.name}</h3>
                  <p className="text-primary text-sm font-medium">{member.role}</p>
                  <p className="text-muted-foreground text-sm mt-1">{member.specialty}</p>
                  <p className="text-muted-foreground text-sm">{member.experience} experience</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="bg-muted/30 rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl md:text-5xl font-bold text-primary">9+</p>
                <p className="text-muted-foreground mt-2">Years of Excellence</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-bold text-primary">5000+</p>
                <p className="text-muted-foreground mt-2">Happy Clients</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-bold text-primary">12+</p>
                <p className="text-muted-foreground mt-2">Expert Therapists</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-bold text-primary">6</p>
                <p className="text-muted-foreground mt-2">Premium Services</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-foreground rounded-2xl p-8 md:p-12">
            <h2 className="text-4xl md:text-5xl font-bold text-background mb-6">
              Experience the DoonSpa Difference
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Book your first session today and discover why DoonSpa is the preferred choice
              for premium spa experiences in Dehradun.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking" className="bg-background text-foreground px-8 py-4 rounded-xl font-medium text-lg hover:bg-muted transition-colors">
                Book Appointment
              </Link>
              <Link href="/contact" className="border-2 border-background/20 text-background px-8 py-4 rounded-xl font-medium text-lg hover:border-background hover:bg-background/10 transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}