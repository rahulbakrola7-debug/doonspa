import Link from "next/link";
import prisma from "@/lib/prisma";

interface Service {
  id: string;
  name: string;
  description: string | null;
  price: number;
  duration: number;
  imageUrl: string | null;
  isActive: boolean;
}

async function getServices(): Promise<Service[]> {
  try {
    const services = await prisma.service.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "asc" },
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
    return services;
  } catch (error) {
    console.error("Error fetching services:", error);
    return [];
  }
}

export default async function ServicesPage() {
  const services = await getServices();

  const serviceImages: Record<string, string> = {
    "Swedish Massage": "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80",
    "Aromatherapy Massage": "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=600&q=80",
    "Hot Stone Massage": "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
    "Facial Treatment": "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80",
    "Body Scrub": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80",
    "Aroma Steam": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80",
  };

  return (
    <section className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <header className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
            Our Services
          </h1>
          <p className="text-lg text-muted-foreground mt-4">
            Discover premium spa treatments tailored for your relaxation
          </p>
        </header>

        {services.length === 0 ? (
          <div className="spa-card p-12 text-center">
            <p className="text-muted-foreground text-lg">
              No services available at the moment. Please check back later.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <article
                key={service.id}
                className="group spa-card p-0 overflow-hidden"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.imageUrl || serviceImages[service.name] || serviceImages["Swedish Massage"]}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">{service.name}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {service.description || "Premium spa treatment for your relaxation."}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">₹{(service.price / 100).toFixed(2)}</span>
                    <span className="text-muted-foreground flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {service.duration} min
                    </span>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <Link
                    href={`/services/${service.id}`}
                    className="btn-spa-primary w-full py-3 text-center"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}