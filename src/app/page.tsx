import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-pattern">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&q=80')] bg-cover bg-center opacity-10" />

        <div className="relative max-w-7xl mx-auto px-4 py-32 text-center">
          <div className="animate-fade-in-up max-w-4xl mx-auto">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
              Premium Spa & Wellness Center
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground tracking-tight leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              Experience True
              <br />
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Relaxation
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              Discover a sanctuary of tranquility where expert therapists and premium treatments
              nurture your body, mind, and spirit. Your journey to wellness begins here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <Link
                href="/booking"
                className="btn-spa-primary px-10 py-4 rounded-xl font-medium text-lg transition-all hover:scale-105"
              >
                Book Your Session
              </Link>
              <Link
                href="/services"
                className="btn-spa-secondary px-10 py-4 rounded-xl font-medium text-lg transition-all"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="spa-card p-8 text-center hover:transform hover:-translate-y-2 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Expert Therapists</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our certified therapists bring years of experience and specialized training
                to deliver exceptional care tailored to your needs.
              </p>
            </div>

            <div className="spa-card p-8 text-center hover:transform hover:-translate-y-2 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Premium Products</h3>
              <p className="text-muted-foreground leading-relaxed">
                We use only the finest organic oils, natural ingredients, and premium
                skincare products for all our treatments.
              </p>
            </div>

            <div className="spa-card p-8 text-center hover:transform hover:-translate-y-2 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Flexible Booking</h3>
              <p className="text-muted-foreground leading-relaxed">
                Book online 24/7 with real-time availability. Easy rescheduling and
                transparent pricing with no hidden fees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
              Popular Treatments
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Curated selection of our most loved spa experiences
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Service 1 */}
            <article className="group spa-card p-0 overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80"
                  alt="Swedish Massage"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <span className="text-sm font-medium text-primary/100 bg-primary/90 px-3 py-1 rounded-full">Most Popular</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">Swedish Massage</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Traditional massage using long strokes to relax muscles and improve circulation.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">₹2,500</span>
                  <span className="text-muted-foreground flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    60 min
                  </span>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link href="/booking" className="btn-spa-primary w-full py-3 text-center">
                  Book Now
                </Link>
              </div>
            </article>

            {/* Service 2 */}
            <article className="group spa-card p-0 overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=600&q=80"
                  alt="Aromatherapy Massage"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">Aromatherapy Massage</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Massage with essential oils to enhance relaxation and uplift your mood.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">₹3,200</span>
                  <span className="text-muted-foreground flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    90 min
                  </span>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link href="/booking" className="btn-spa-primary w-full py-3 text-center">
                  Book Now
                </Link>
              </div>
            </article>

            {/* Service 3 */}
            <article className="group spa-card p-0 overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80"
                  alt="Hot Stone Massage"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">Hot Stone Massage</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Heated stones placed on key points to melt away deep tension and stress.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">₹3,800</span>
                  <span className="text-muted-foreground flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    90 min
                  </span>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link href="/booking" className="btn-spa-primary w-full py-3 text-center">
                  Book Now
                </Link>
              </div>
            </article>
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-spa-secondary px-8 py-3 rounded-xl font-medium inline-block">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80"
                  alt="DoonSpa Interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 p-6 md:p-8 spa-card max-w-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">9+ Years Experience</h4>
                    <p className="text-sm text-muted-foreground">Serving since 2015</p>
                  </div>
                </div>
              </div>
            </div>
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
              <Link href="/about" className="btn-spa-primary px-6 py-3 rounded-xl font-medium inline-block">
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
              Trusted by Thousands
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from our valued guests about their DoonSpa experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Priya Sharma",
                role: "Regular Client",
                text: "Absolutely amazing experience! The therapists are incredibly skilled and the atmosphere is so peaceful. I leave feeling completely renewed every time.",
                rating: 5,
              },
              {
                name: "Rajesh Kumar",
                role: "First-time Visitor",
                text: "The hot stone massage was exactly what I needed after months of work stress. Professional staff, beautiful facility, and the booking process was seamless.",
                rating: 5,
              },
              {
                name: "Anita Singh",
                role: "Wellness Enthusiast",
                text: "I've tried many spas but DoonSpa stands out for their attention to detail and quality of products. The aromatherapy massage is my absolute favorite!",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div key={index} className="spa-card p-6 hover:transform hover:-translate-y-1 transition-all duration-300">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">&ldquo;{testimonial.text}&rdquo;</p>
                <div>
                  <p className="font-medium text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-background mb-6">
            Ready to Begin Your Wellness Journey?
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
      </section>
    </>
  );
}