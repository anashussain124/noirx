import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { servicesConfig } from "@/config/services";

export default function ServicesPage() {
  // Group services by category
  const categories = Array.from(new Set(servicesConfig.map((s) => s.category)));

  return (
    <div className="flex flex-col min-h-screen py-32 bg-cream dark:bg-noir">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          <SectionHeading title="Our Services" subtitle="Luxury Offerings" />
          <p className="mx-auto max-w-2xl text-lg text-noir/70 dark:text-cream/70 font-light leading-relaxed mt-6">
            A curated selection of premium grooming, styling, and wellness treatments designed to elevate your personal aesthetic.
          </p>
        </div>

        <div className="space-y-32">
          {categories.map((category) => (
            <div key={category} className="animate-in fade-in duration-1000">
              <h2 className="text-3xl font-serif text-noir dark:text-cream border-b border-noir/10 dark:border-cream/10 pb-4 mb-10">
                {category}
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {servicesConfig
                  .filter((service) => service.category === category)
                  .map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
