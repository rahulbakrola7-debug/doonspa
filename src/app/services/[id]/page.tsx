import Link from "next/link";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getService(id: string) {
  try {
    const service = await prisma.service.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        duration: true,
        imageUrl: true,
        isActive: true,
      },
    });
    return service;
  } catch (error) {
    console.error("Error fetching service:", error);
    return null;
  }
}

export default async function ServiceDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const service = await getService(id);

  if (!service || !service.isActive) {
    notFound();
  }

  const serviceImage =
    service.imageUrl || "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80";

  return (
    <section className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
          <span>/</span>
          <span className="text-foreground">{service.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Service Image */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <img
              src={serviceImage}
              alt={service.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Service Info */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
              {service.name}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {service.description || "Premium spa treatment for your relaxation."}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="spa-card p-6">
                <p className="text-muted-foreground text-sm mb-2">Price</p>
                <p className="text-3xl font-bold text-primary">₹{(service.price / 100).toFixed(2)}</p>
              </div>
              <div className="spa-card p-6">
                <p className="text-muted-foreground text-sm mb-2">Duration</p>
                <p className="text-3xl font-bold text-foreground">{service.duration} min</p>
              </div>
            </div>

            {/* What to expect */}
            <div className="spa-card p-6 mb-8">
              <h3 className="text-xl font-bold text-foreground mb-4">What to Expect</h3>
              <ul className="space-y-3">
                {[
                  "Consultation with your therapist to understand your needs",
                  "Private treatment room with calming ambiance",
                  "Professional therapy using premium organic products",
                  "Post-treatment refreshment and relaxation time",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={`/booking?serviceId=${service.id}`}
                className="btn-spa-primary px-8 py-4 rounded-xl font-medium text-lg text-center"
              >
                Book This Service
              </Link>
              <Link
                href="/services"
                className="btn-spa-secondary px-8 py-4 rounded-xl font-medium text-lg text-center"
              >
                Back to Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}